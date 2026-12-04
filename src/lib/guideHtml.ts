export interface TocItem {
  id: string;
  label: string;
  badge?: string;
}

export interface EnhancedGuide {
  html: string;
  tocItems: TocItem[];
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'");
}

function stripTags(input: string): string {
  return decodeHtmlEntities(input.replace(/<[^>]+>/g, '')).trim();
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(input: string): string {
  return escapeHtml(input).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/**
 * Strips dangerous raw HTML elements (<script>, <iframe>, <object>, <embed>,
 * <style>, <form>, <base>, <meta>, <link>), inline event handlers (on*=),
 * and unsafe URI schemes (javascript:, vbscript:, data:) from rendered HTML.
 */
function sanitizeGuideHtml(html: string): string {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '')
    .replace(/<\/?(?:iframe|object|embed|applet|base|meta|link|form)\b[^>]*>/gi, '')
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(
      /\s+(href|src)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi,
      (_match, attr: string, dq?: string, sq?: string, uq?: string) => {
        const rawUrl = (dq ?? sq ?? uq ?? '').trim();
        const normalized = decodeHtmlEntities(rawUrl).replace(/[\s\u0000-\u001F]+/g, '').toLowerCase();
        if (
          normalized.startsWith('javascript:') ||
          normalized.startsWith('vbscript:') ||
          normalized.startsWith('data:')
        ) {
          return ` ${attr}="#"`;
        }
        return ` ${attr}="${escapeAttr(decodeHtmlEntities(rawUrl))}"`;
      }
    );
}

function transformCodeBoxes(html: string): string {
  return html.replace(
    /(?:<!--\s*code:\s*([^>]+?)\s*-->\s*)?<pre([^>]*)><code([^>]*)>([\s\S]*?)<\/code><\/pre>/gi,
    (_match, commentLabel: string | undefined, preAttrs: string, codeAttrs: string, codeInner: string) => {
      let label = commentLabel?.trim();
      if (!label) {
        const langMatch =
          preAttrs.match(/data-language="([^"]+)"/i) ||
          codeAttrs.match(/language-([a-z0-9_-]+)/i);
        label = langMatch ? langMatch[1] : 'code';
      }
      const plainCode = stripTags(codeInner);
      return `<div class="code-box"><div class="code-bar"><span>${escapeHtml(label)}</span><button class="copy-btn" type="button">Copy</button></div><pre>${escapeHtml(plainCode)}</pre></div>`;
    }
  );
}

/**
 * Splits rendered Markdown HTML at <h2> boundaries into `.step-card` sections,
 * sanitizes unsafe tags/attributes, extracts step/prompt badges, and upgrades
 * fenced code blocks into `.code-box` components with 1-click Copy buttons.
 */
export function enhanceGuideHtml(rawHtml: string): EnhancedGuide {
  const withCodeBoxes = transformCodeBoxes(rawHtml);
  const sanitizedHtml = sanitizeGuideHtml(withCodeBoxes);
  const headingRegex = /<h2([^>]*)>([\s\S]*?)<\/h2>/gi;

  const matches: Array<{
    index: number;
    fullLength: number;
    attrs: string;
    innerHtml: string;
  }> = [];

  let match: RegExpExecArray | null;
  while ((match = headingRegex.exec(sanitizedHtml)) !== null) {
    matches.push({
      index: match.index,
      fullLength: match[0].length,
      attrs: match[1] ?? '',
      innerHtml: match[2] ?? '',
    });
  }

  if (matches.length === 0) {
    return {
      html: `<section class="step-card">${sanitizedHtml}</section>`,
      tocItems: [],
    };
  }

  const tocItems: TocItem[] = [];
  const chunks: string[] = [];

  const leading = sanitizedHtml.slice(0, matches[0].index).trim();
  if (leading) {
    chunks.push(`<section class="step-card">${leading}</section>`);
  }

  for (let i = 0; i < matches.length; i++) {
    const current = matches[i];
    const next = matches[i + 1];
    const bodyStart = current.index + current.fullLength;
    const bodyEnd = next ? next.index : sanitizedHtml.length;
    const bodyHtml = sanitizedHtml.slice(bodyStart, bodyEnd).trim();

    const plainTitle = stripTags(current.innerHtml);
    const idMatch = current.attrs.match(/\bid="([^"]+)"/i);

    let badge: string | undefined;
    let displayTitleHtml = current.innerHtml;
    let cleanTitle = plainTitle;
    let sectionId = idMatch ? idMatch[1] : slugify(plainTitle);

    const prefixed = plainTitle.match(/^(STEP\s+\d+|PROMPT\s+\d+|CHECKLIST)\s+[—–-]\s+(.+)$/i);
    if (prefixed) {
      badge = prefixed[1].toUpperCase();
      cleanTitle = prefixed[2].trim();
      displayTitleHtml = escapeHtml(cleanTitle);

      const stepNumMatch = badge.match(/^STEP\s+0*(\d+)$/i);
      const promptNumMatch = badge.match(/^PROMPT\s+0*(\d+)$/i);
      if (stepNumMatch) {
        sectionId = `step-${stepNumMatch[1]}`;
      } else if (promptNumMatch) {
        sectionId = `prompt-${promptNumMatch[1]}`;
      } else if (badge === 'CHECKLIST') {
        sectionId = 'checklist';
      }
    }

    tocItems.push({
      id: sectionId,
      label: badge ? `${badge.replace(/^0+/, '')}: ${cleanTitle}` : cleanTitle,
      badge,
    });

    const stepHeadHtml = badge
      ? `<div class="step-head"><span class="step-num">${escapeHtml(badge)}</span><h2>${displayTitleHtml}</h2></div>`
      : `<div class="step-head"><h2>${displayTitleHtml}</h2></div>`;

    chunks.push(`<section class="step-card" id="${escapeAttr(sectionId)}">${stepHeadHtml}${bodyHtml}</section>`);
  }

  return {
    html: chunks.join('\n'),
    tocItems,
  };
}
