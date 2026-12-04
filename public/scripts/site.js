const THEME_KEY = 'sooraj3d_theme';

function onReady(fn) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fn, { once: true });
  } else {
    fn();
  }
}

function applyTheme(theme) {
  const safeTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = safeTheme;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', safeTheme === 'dark' ? '#111917' : '#f6f4ef');
  }

  const toggleBtn = document.getElementById('theme-toggle');
  const toggleLabel = document.getElementById('theme-toggle-label');
  if (toggleBtn) {
    const isDark = safeTheme === 'dark';
    toggleBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    toggleBtn.setAttribute('aria-label', isDark ? 'Switch to normal mode' : 'Switch to dark mode');
    if (toggleLabel) {
      toggleLabel.textContent = isDark ? 'Normal' : 'Dark';
    }
  }
}

onReady(() => {
  const initialTheme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  applyTheme(initialTheme);

  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      try {
        localStorage.setItem(THEME_KEY, nextTheme);
      } catch {
        // Storage disabled in private mode or strict browser policy
      }
    });
  }

  document.querySelectorAll('.code-box').forEach((box) => {
    const copyBtn = box.querySelector('.copy-btn');
    const pre = box.querySelector('pre');
    if (!copyBtn || !pre) return;

    copyBtn.addEventListener('click', async () => {
      const text = pre.textContent || '';
      try {
        await navigator.clipboard.writeText(text);
        const orig = copyBtn.textContent || 'Copy';
        copyBtn.textContent = 'Copied!';
        copyBtn.classList.add('copied');
        setTimeout(() => {
          copyBtn.textContent = orig;
          copyBtn.classList.remove('copied');
        }, 1800);
      } catch {
        const sel = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(pre);
        if (sel) {
          sel.removeAllRanges();
          sel.addRange(range);
        }
        copyBtn.textContent = 'Selected (Ctrl+C)';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2200);
      }
    });
  });

  const tocLinks = Array.from(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const byId = new Map();
    for (const link of tocLinks) {
      const href = link.getAttribute('href');
      if (href && /^#[a-zA-Z0-9_-]+$/.test(href)) {
        byId.set(href.slice(1), link);
      }
    }

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            tocLinks.forEach((a) => a.classList.remove('active'));
            const match = byId.get(entry.target.id);
            if (match) match.classList.add('active');
          }
        }
      },
      { rootMargin: '-18% 0px -68% 0px' }
    );

    byId.forEach((_, id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
  }
});
