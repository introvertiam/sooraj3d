const STYLES = [];
const EMAIL_STORAGE_KEY = 'sooraj3d_brief_email';
const EMAIL_REGEX = /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/;

function onReady(fn) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fn, { once: true });
  } else {
    fn();
  }
}

function isSafeRelativeUrl(raw, requiredPrefix = '/') {
  if (!raw || typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (!trimmed.startsWith(requiredPrefix) || trimmed.startsWith('//')) return false;
  if (/[\u0000-\u001F\u007F]/.test(trimmed)) return false;
  return true;
}

function isSafeMediaUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (isSafeRelativeUrl(trimmed, '/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function sanitizeEmailInput(raw) {
  return raw
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .trim()
    .slice(0, 254);
}

function isValidEmail(email) {
  return email.length > 0 && email.length <= 254 && EMAIL_REGEX.test(email);
}

function readStoredEmail() {
  try {
    const stored = localStorage.getItem(EMAIL_STORAGE_KEY) || '';
    const cleaned = sanitizeEmailInput(stored);
    return isValidEmail(cleaned) ? cleaned : '';
  } catch {
    return '';
  }
}

function writeStoredEmail(email) {
  try {
    localStorage.setItem(EMAIL_STORAGE_KEY, email);
  } catch {
    // Storage disabled in private mode or strict browser policy
  }
}

onReady(() => {
  const grid = document.getElementById('grid');
  const filtersEl = document.getElementById('filters');
  const sheet = document.getElementById('sheet');
  const shVideo = document.getElementById('sh-video');
  const shMeta = document.getElementById('sh-meta');
  const shTitle = document.getElementById('sh-title');
  const shLook = document.getElementById('sh-look');
  const shHow = document.getElementById('sh-how');
  const shPrompt = document.getElementById('sh-prompt');
  const shFallback = document.getElementById('sh-fallback');
  const shTextarea = document.getElementById('sh-textarea');
  const shCopy = document.getElementById('sh-copy');
  const shStatus = document.getElementById('sh-status');
  const shClose = document.getElementById('sh-close');
  const shPrev = document.getElementById('sh-prev');
  const shNext = document.getElementById('sh-next');

  const gate = document.getElementById('gate');
  const gateClose = document.getElementById('gate-close');
  const gateForm = document.getElementById('gate-form');
  const gateEmail = document.getElementById('gate-email');
  const gateErr = document.getElementById('gate-err');
  const gateSubmit = document.getElementById('gate-submit');
  const openBrief = document.getElementById('open-brief');

  let activeFamily = 'All';
  let currentIndex = -1;
  let pendingDownload = '';
  let isSubmittingGate = false;

  function filteredStyles() {
    if (activeFamily === 'All') return STYLES;
    return STYLES.filter((s) => (s.family || 'Preset') === activeFamily);
  }

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.replaceChildren();
    if (!STYLES.length) return;

    const counts = new Map([['All', STYLES.length]]);
    for (const s of STYLES) {
      const fam = s.family || 'Preset';
      counts.set(fam, (counts.get(fam) || 0) + 1);
    }

    const fragment = document.createDocumentFragment();
    counts.forEach((count, family) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.setAttribute('aria-pressed', family === activeFamily ? 'true' : 'false');

      btn.append(document.createTextNode(`${family} `));
      const span = document.createElement('span');
      span.textContent = String(count);
      btn.appendChild(span);

      btn.addEventListener('click', () => {
        activeFamily = family;
        renderFilters();
        renderGrid();
      });
      fragment.appendChild(btn);
    });
    filtersEl.replaceChildren(fragment);
  }

  function renderEmptyGrid() {
    if (!grid) return;
    const wrap = document.createElement('div');
    wrap.className = 'empty-lib';

    const inner = document.createElement('div');
    const kicker = document.createElement('p');
    kicker.className = 'kicker';
    kicker.textContent = 'Style Library';

    const heading = document.createElement('h3');
    heading.textContent = 'Your styles will appear here';

    const desc = document.createElement('p');
    desc.textContent =
      'Ready for your own motion & web prompts. Add entries to STYLES when you publish them, or read the full build & deploy guides above.';

    inner.append(kicker, heading, desc);

    const cta = document.createElement('a');
    cta.className = 'pill pine';
    cta.href = '#skills';
    cta.textContent = 'Read Step-by-Step Guides';

    wrap.append(inner, cta);
    grid.replaceChildren(wrap);
  }

  function renderGrid() {
    if (!grid) return;
    const list = filteredStyles();
    if (!list.length) {
      renderEmptyGrid();
      return;
    }

    const fragment = document.createDocumentFragment();
    list.forEach((item, idx) => {
      const numText = item.num || String(idx + 1).padStart(2, '0');
      const famText = item.family || 'Style';

      const card = document.createElement('article');
      card.className = 'card';

      const thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.className = item.tall ? 'thumb tall' : 'thumb';
      thumb.setAttribute('aria-label', `Preview ${item.title}`);

      if (isSafeMediaUrl(item.poster)) {
        const img = document.createElement('img');
        img.src = item.poster.trim();
        img.alt = `${item.title} preview`;
        img.loading = 'lazy';
        thumb.appendChild(img);
      }

      const fallback = document.createElement('span');
      fallback.className = 'thumb-fallback';
      const tfNum = document.createElement('span');
      tfNum.className = 'tf-num';
      tfNum.textContent = numText;
      const tfFam = document.createElement('span');
      tfFam.className = 'tf-fam';
      tfFam.textContent = famText;
      fallback.append(tfNum, tfFam);
      thumb.appendChild(fallback);

      if (item.ratio) {
        const ratioSpan = document.createElement('span');
        ratioSpan.className = 'ratio';
        ratioSpan.textContent = item.ratio;
        thumb.appendChild(ratioSpan);
      }

      thumb.addEventListener('click', () => openSheet(idx));

      const body = document.createElement('div');
      body.className = 'card-body';

      const meta = document.createElement('div');
      meta.className = 'meta';
      const metaNum = document.createElement('span');
      metaNum.className = 'num';
      metaNum.textContent = numText;
      const metaFam = document.createElement('span');
      metaFam.textContent = item.family || 'Preset';
      meta.append(metaNum, metaFam);

      const h3 = document.createElement('h3');
      h3.textContent = item.title;

      const p = document.createElement('p');
      p.textContent = item.look || '';

      const openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className = 'pill sm';
      openBtn.textContent = 'View prompt';
      openBtn.addEventListener('click', () => openSheet(idx));

      body.append(meta, h3, p, openBtn);
      card.append(thumb, body);
      fragment.appendChild(card);
    });

    grid.replaceChildren(fragment);
  }

  function openSheet(index) {
    const list = filteredStyles();
    if (!sheet || !list[index]) return;
    currentIndex = index;
    const item = list[index];
    sheet.classList.toggle('tall', Boolean(item.tall));

    if (shVideo) {
      if (isSafeMediaUrl(item.video)) {
        shVideo.src = item.video.trim();
        shVideo.hidden = false;
      } else {
        shVideo.removeAttribute('src');
        shVideo.hidden = true;
      }
    }

    if (shMeta) {
      const numSpan = document.createElement('span');
      numSpan.className = 'num';
      numSpan.textContent = item.num || '';
      const famSpan = document.createElement('span');
      famSpan.textContent = item.family || '';
      shMeta.replaceChildren(numSpan, famSpan);
    }

    if (shTitle) shTitle.textContent = item.title || '';
    if (shLook) shLook.textContent = item.look || '';

    if (shHow) {
      if (item.how) {
        const label = document.createElement('b');
        label.textContent = 'How to use: ';
        shHow.replaceChildren(label, document.createTextNode(item.how));
      } else {
        shHow.replaceChildren();
      }
    }

    if (shPrompt) shPrompt.textContent = item.prompt || '';
    if (shTextarea) shTextarea.value = item.prompt || '';
    if (shFallback) shFallback.hidden = true;
    if (shStatus) shStatus.textContent = '';
    if (typeof sheet.showModal === 'function') sheet.showModal();
  }

  if (shClose && sheet) {
    shClose.addEventListener('click', () => sheet.close());
    sheet.addEventListener('click', (e) => {
      if (e.target === sheet) sheet.close();
    });
  }

  if (shPrev) {
    shPrev.addEventListener('click', () => {
      const list = filteredStyles();
      if (!list.length) return;
      openSheet((currentIndex - 1 + list.length) % list.length);
    });
  }

  if (shNext) {
    shNext.addEventListener('click', () => {
      const list = filteredStyles();
      if (!list.length) return;
      openSheet((currentIndex + 1) % list.length);
    });
  }

  if (shCopy) {
    shCopy.addEventListener('click', async () => {
      const text = shPrompt ? shPrompt.textContent || '' : '';
      try {
        await navigator.clipboard.writeText(text);
        if (shStatus) shStatus.textContent = 'Copied to clipboard!';
      } catch {
        if (shFallback) shFallback.hidden = false;
        if (shTextarea) {
          shTextarea.focus();
          shTextarea.select();
        }
        if (shStatus) shStatus.textContent = 'Select and copy below.';
      }
    });
  }

  function openGate(downloadHref) {
    pendingDownload = isSafeRelativeUrl(downloadHref, '/downloads/') ? downloadHref.trim() : '';
    if (gateErr) gateErr.textContent = '';
    if (gate && typeof gate.showModal === 'function') {
      gate.showModal();
    }
  }

  document.querySelectorAll('[data-gate-download]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('data-gate-download') || '';
      if (!isSafeRelativeUrl(href, '/downloads/')) {
        e.preventDefault();
        return;
      }
      if (!readStoredEmail()) {
        e.preventDefault();
        openGate(href);
      }
    });
  });

  if (openBrief) {
    openBrief.addEventListener('click', (e) => {
      e.preventDefault();
      openGate('');
    });
  }

  if (gateClose && gate) {
    gateClose.addEventListener('click', () => gate.close());
    gate.addEventListener('click', (e) => {
      if (e.target === gate) gate.close();
    });
  }

  if (gateForm && gateEmail && gateErr && gate) {
    gateForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isSubmittingGate) return;
      isSubmittingGate = true;
      if (gateSubmit) gateSubmit.disabled = true;

      const email = sanitizeEmailInput(gateEmail.value);
      gateEmail.value = email;

      if (!isValidEmail(email)) {
        gateErr.textContent = 'Enter a valid email address to continue.';
        isSubmittingGate = false;
        if (gateSubmit) gateSubmit.disabled = false;
        gateEmail.focus();
        return;
      }

      writeStoredEmail(email);
      gateErr.textContent = '';
      gate.close();

      if (isSafeRelativeUrl(pendingDownload, '/downloads/')) {
        const a = document.createElement('a');
        a.href = pendingDownload;
        a.download = '';
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
      pendingDownload = '';

      setTimeout(() => {
        isSubmittingGate = false;
        if (gateSubmit) gateSubmit.disabled = false;
      }, 400);
    });
  }

  renderFilters();
  renderGrid();
});
