I have initialized a new AstroJS project, use astro docs mcp and tailwind-4-docs & web-design-guidelines skills for creating the website. Build the ENTIRE website inside this workspace in clean Multi-Page Application (MPA) architecture (`output: 'static'`) strictly following every visual rule, CSS token, stylesheet, SVG coordinate, layout structure, and page content in this single master file. Do NOT redesign, do NOT add dark-mode toggles, extra libraries, dummy Style Library items, or a "Make it yours" form.

Name: Sooraj 3D
Domain: sooraj3d.com
Hosting Target: Cloudflare Pages (`https://sooraj3d.com` + `https://www.sooraj3d.com`)

========================================================================
1. PROJECT STRUCTURE TO CREATE IN ASTROJS
========================================================================
Create these exact routes and static files:
- `astro.config.mjs` (static output `site: 'https://sooraj3d.com'`)
- `src/styles/site.css` (exact CSS verbatim from Section 3 below)
- `src/layouts/BaseLayout.astro` (shared header, footer, Google Fonts `Young Serif` + `Figtree`, `<head>` SEO/OG/canonical/favicon/GA4 slot, and copy-button + TOC scroll script)
- `src/content.config.ts` (Astro Content Collection schema for `guides` with Zod validation)
- `src/content/guides/` (Markdown guide files rendered automatically — future articles only need a new `.md` file here!):
  - `src/content/guides/build-website-part-1.md`
  - `src/content/guides/cloudflare-domain-part-2.md`
  - `src/content/guides/omniroute-free-gateway.md`
  - `src/content/guides/sooraj3d-prompt-deck-kit.md`
- `src/pages/index.astro` (Homepage — dynamically renders Guides grid from `getCollection('guides')` sorted by `order`)
- `src/pages/guides/[slug].astro` (Dynamic editorial article route rendering any Markdown guide with sticky TOC generated from headings, `.step-card` styling, 1-click Copy buttons on code blocks, optional `.zip`/`.pdf` download button from `public/downloads/`, and Prev/Next nav)
- `src/pages/about.astro`
- `src/pages/contact.astro`
- `src/pages/privacy-policy.astro`
- `src/pages/terms.astro`
- `src/pages/404.astro`
- `src/pages/500.astro`
- `public/downloads/` (folder for downloadable `.zip`, `.pdf`, `.pptx` attachments linked via frontmatter `downloadFile`)
- `public/sooraj.svg` (clean circular avatar illustration matching `#6b9e8a` / `#16211e` / `#f0a05c` below so the avatar renders with zero external dependencies until replaced with a photo)
- `public/_headers` (exact 2-space indented `X-Robots-Tag: noindex` rule)
- `public/robots.txt`
- `public/sitemap.xml` (or `@astrojs/sitemap` configured with `https://sooraj3d.com`, auto-including all guide slugs)

========================================================================
2. VISUAL SYSTEM (WARM PAPER, DEEP PINE & TERRACOTTA — LIGHT THEME ONLY)
========================================================================
External font dependency ONLY (`Young Serif` 400 + `Figtree` 400/500/600/700):
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Young+Serif&family=Figtree:wght@400;500;600;700&display=swap">
```

Color Tokens:
- `--bg`: `#f6f4ef` (warm paper background)
- `--card`: `#ffffff` (all cards, dialogs, TOC, inputs)
- `--ink`: `#16211e` (deep forest-charcoal primary text & `.code-box` background)
- `--soft`: `#4c5b55` (secondary text)
- `--line`: `#dfd9cd` (borders & dividers)
- `--sage`: `#6b9e8a` (avatar disc backdrop, brand SVG swoosh, focus glow)
- `--pine`: `#145c4b` (primary guide buttons, links, active TOC border, focus ring; hover `--pine-dk`: `#0e4739`)
- `--amber`: `#f0a05c` (main CTA pills, "New" badges, curly arrow, avatar arcs; hover `--amber-dk`: `#df8b46`)
- `--terracotta`: `#c8523b` (kickers, step badges, double hero underline, markers, ticks)
- `--seafoam`: `#9fd0c7` (small arc on avatar disc & `.copy-btn.copied`)
- `--shadow`: `0 1px 2px rgba(22,33,30,0.04), 0 12px 32px -12px rgba(22,33,30,0.16)`

Signature SVG Flourishes (USE EXACT `<path>` VALUES):
1. Header Brand (`Sooraj 3D`) underline SVG (`stroke="#6b9e8a"`):
   `<svg viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden="true"><path d="M3 9 C 30 2, 70 2, 117 6" fill="none" stroke="#6b9e8a" stroke-width="3" stroke-linecap="round"/></svg>`
2. Hero Avatar Disc 3-arc SVG overlay (`#f0a05c` + `#9fd0c7`):
   `<svg viewBox="0 0 400 400" aria-hidden="true"><path d="M 62 300 A 170 170 0 0 1 70 92" fill="none" stroke="#f0a05c" stroke-width="7" stroke-linecap="round"/><path d="M 40 250 A 190 190 0 0 1 44 170" fill="none" stroke="#f0a05c" stroke-width="4" stroke-linecap="round" opacity="0.55"/><path d="M 330 320 A 172 172 0 0 1 300 352" fill="none" stroke="#9fd0c7" stroke-width="7" stroke-linecap="round"/></svg>`
3. Hero H1 `"Sooraj"` double underline SVG (`stroke="#c8523b"`):
   `<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12 C 50 5, 120 4, 196 9" fill="none" stroke="#c8523b" stroke-width="4" stroke-linecap="round"/><path d="M30 17 C 80 12, 130 12, 170 14" fill="none" stroke="#c8523b" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/></svg>`
4. Featured Card Curly Arrow SVG (`stroke="#f0a05c"`):
   `<svg class="arrow" viewBox="0 0 70 90" aria-hidden="true"><path d="M40 4 C 62 18, 58 40, 38 40 C 22 40, 24 22, 40 26 C 58 32, 56 62, 26 82" fill="none" stroke="#f0a05c" stroke-width="3" stroke-linecap="round"/><path d="M26 82 L 30 68 M26 82 L 40 78" fill="none" stroke="#f0a05c" stroke-width="3" stroke-linecap="round"/></svg>`

Default Avatar SVG (`public/sooraj.svg`) so `<img src="/sooraj.svg">` works cleanly out of the box:
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
  <rect width="600" height="600" fill="#6b9e8a"/>
  <circle cx="300" cy="300" r="230" fill="#79ac98"/>
  <circle cx="300" cy="300" r="190" fill="#6b9e8a"/>
  <path d="M122 600 A178 178 0 0 1 478 600 Z" fill="#16211e"/>
  <circle cx="300" cy="240" r="88" fill="#f6f4ef"/>
  <path d="M196 230 A104 96 0 0 1 404 230" fill="none" stroke="#16211e" stroke-width="18" stroke-linecap="round"/>
  <rect x="184" y="208" width="28" height="66" rx="12" fill="#f0a05c"/>
  <rect x="388" y="208" width="28" height="66" rx="12" fill="#f0a05c"/>
</svg>
```

========================================================================
3. COMPLETE VERBATIM STYLESHEET (`src/styles/site.css`)
========================================================================
Use this exact CSS verbatim (do not alter tokens, spacing, shadows, radii, or breakpoints):

```css
/* Sooraj 3D (sooraj3d.com) — Warm Paper, Deep Pine & Terracotta Design System */
:root {
  color-scheme: light;
  --bg: #f6f4ef;
  --card: #ffffff;
  --ink: #16211e;
  --soft: #4c5b55;
  --line: #dfd9cd;
  --sage: #6b9e8a;
  --pine: #145c4b;
  --pine-dk: #0e4739;
  --amber: #f0a05c;
  --amber-dk: #df8b46;
  --terracotta: #c8523b;
  --seafoam: #9fd0c7;
  --serif: "Young Serif", Georgia, "Times New Roman", serif;
  --sans: "Figtree", system-ui, -apple-system, "Segoe UI", sans-serif;
  --shadow: 0 1px 2px rgba(22,33,30,0.04), 0 12px 32px -12px rgba(22,33,30,0.16);
}

* { box-sizing: border-box; }
[hidden] { display: none !important; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 400 17px/1.6 var(--sans); }
.wrap {
  max-width: 1120px;
  margin: 0 auto;
  padding-left: max(20px, env(safe-area-inset-left, 0px));
  padding-right: max(20px, env(safe-area-inset-right, 0px));
}
a { color: inherit; }
:focus-visible { outline: 3px solid var(--pine); outline-offset: 3px; border-radius: 6px; }

/* nav */
.nav { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding-block: 26px; }
.brand { font: 400 26px var(--serif); text-decoration: none; position: relative; padding-bottom: 4px; white-space: nowrap; }
.brand svg { position: absolute; left: -4px; bottom: -6px; width: 112%; height: 14px; }
.links { display: flex; align-items: center; gap: 26px; font-weight: 500; font-size: 15px; }
.links a { text-decoration: none; }
.links a:not(.pill):hover,
.links a[aria-current="page"] { color: var(--pine); }
.pill {
  background: var(--amber);
  color: var(--ink);
  text-decoration: none;
  font-weight: 600;
  padding: 11px 22px;
  border-radius: 999px;
  transition: background 0.15s;
  border: 0;
  cursor: pointer;
  font-size: 15px;
  font-family: var(--sans);
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.pill:hover { background: var(--amber-dk); }
.pill.pine { background: var(--pine); color: #fff; }
.pill.pine:hover { background: var(--pine-dk); }
.pill.ghost { background: transparent; border: 1.5px solid var(--line); }
.pill.ghost:hover { border-color: var(--soft); background: transparent; }
.pill.sm { padding: 9px 18px; font-size: 14px; }

/* hero */
.hero { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 56px; align-items: center; padding-block: 40px 70px; }
.disc { position: relative; width: min(400px, 100%); aspect-ratio: 1; justify-self: center; }
.disc img { position: absolute; inset: 8%; width: 84%; height: 84%; border-radius: 50%; object-fit: cover; display: block; background: var(--sage); }
.disc svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.hero h1 { font: 400 clamp(44px, 5.4vw, 66px)/1.02 var(--serif); margin: 0 0 22px; letter-spacing: -0.01em; }
.hero h1 .u { position: relative; white-space: nowrap; }
.hero h1 .u svg { position: absolute; left: 0; bottom: -14px; width: 100%; height: 20px; }
.hero .intro { font-size: clamp(21px, 2.3vw, 27px); line-height: 1.35; margin: 0 0 28px; max-width: 30ch; color: var(--ink); }
.hero .intro a { text-decoration-thickness: 2px; text-underline-offset: 4px; text-decoration-color: var(--terracotta); font-weight: 600; }
.hero .row { display: flex; flex-wrap: wrap; gap: 12px; }

/* featured card */
.feature {
  position: relative;
  background: var(--card);
  border-radius: 26px;
  box-shadow: var(--shadow);
  padding: 44px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: 44px;
  align-items: center;
}
.feature .arrow { position: absolute; right: 38px; top: -64px; width: 70px; height: 90px; }
.kicker { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--terracotta); margin: 0 0 10px; }
.feature h2 { font: 400 clamp(32px, 4vw, 44px)/1.05 var(--serif); margin: 0 0 16px; }
.feature p { margin: 0 0 14px; color: var(--soft); max-width: 46ch; }
.feature p strong { color: var(--ink); font-weight: 600; }
.feature .pill { margin-top: 10px; }
.shot {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  background: linear-gradient(135deg, #145c4b 0%, #6b9e8a 100%);
  aspect-ratio: 16 / 9;
  max-width: 100%;
  box-shadow: 0 18px 40px -18px rgba(22,33,30,0.42);
  border: 0;
  padding: 24px;
  display: grid;
  place-items: center;
  width: 100%;
  text-decoration: none;
  color: #fff;
}
.shot img, .shot video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; z-index: 2; }
.shot-preview { position: relative; z-index: 1; text-align: center; }
.shot-preview span { display: inline-block; font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; background: rgba(255,255,255,0.18); padding: 4px 12px; border-radius: 999px; margin-bottom: 10px; }
.shot-preview b { display: block; font: 400 clamp(22px, 2.4vw, 28px)/1.15 var(--serif); }
.play { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: 64px; height: 64px; border-radius: 50%; background: rgba(255,255,255,0.92); display: grid; place-items: center; box-shadow: 0 6px 20px rgba(0,0,0,0.3); z-index: 3; }
.play::after { content: ""; border-left: 18px solid var(--ink); border-top: 11px solid transparent; border-bottom: 11px solid transparent; margin-left: 5px; }

/* guides / skill library */
.skills { padding-block: 72px 0; scroll-margin-top: 20px; }
.skills-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px 40px; flex-wrap: wrap; margin-bottom: 28px; }
.skills-head h2 { font: 400 clamp(32px, 4vw, 44px)/1.05 var(--serif); margin: 0; }
.skills-lede { margin: 8px 0 0; max-width: 52ch; color: var(--soft); }
.skills-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
.skill-card {
  background: var(--card);
  border-radius: 22px;
  box-shadow: var(--shadow);
  padding: 14px;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s, box-shadow 0.2s;
  scroll-margin-top: 20px;
}
.skill-card:hover { transform: translateY(-3px); box-shadow: 0 1px 2px rgba(22,33,30,0.05), 0 20px 40px -14px rgba(22,33,30,0.22); }
.skill-shot {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 18px;
  border-radius: 14px;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  background: linear-gradient(135deg, #145c4b 0%, #4b8471 100%);
  color: #fff;
}
.skill-shot.amber-art { background: linear-gradient(135deg, #a64430 0%, #f0a05c 100%); }
.skill-shot.sage-art { background: linear-gradient(135deg, #16211e 0%, #508470 100%); }
.skill-shot.seafoam-art { background: linear-gradient(135deg, #145c4b 0%, #6b9e8a 65%, #9fd0c7 100%); }
.skill-shot img, .skill-shot video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; z-index: 2; }
.skill-art { position: relative; z-index: 1; }
.skill-art small { display: inline-block; font: 700 11px var(--sans); letter-spacing: 0.1em; text-transform: uppercase; background: rgba(255,255,255,0.2); padding: 4px 10px; border-radius: 999px; margin-bottom: 8px; }
.skill-art strong { display: block; font: 400 clamp(20px, 2.2vw, 24px)/1.15 var(--serif); max-width: 24ch; }
.skill-badge {
  position: absolute;
  left: 12px;
  top: 12px;
  z-index: 3;
  background: var(--amber);
  color: var(--ink);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 5px 11px;
  border-radius: 999px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}
.skill-body { display: flex; flex-direction: column; flex: 1; padding: 20px 14px 10px; }
.skill-tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 12px; }
.skill-tags span { font-size: 12px; font-weight: 600; color: var(--pine); background: #e6f0ec; border-radius: 999px; padding: 3px 10px; }
.skill-body h3 { font: 400 clamp(24px, 2.5vw, 30px)/1.12 var(--serif); margin: 0 0 10px; }
.skill-body h3 a { text-decoration: none; }
.skill-body h3 a:hover { color: var(--pine); }
.skill-body > p:not(.skill-tags) { margin: 0 0 12px; color: var(--soft); font-size: 16px; }
.skill-body > p strong { color: var(--ink); font-weight: 600; }
.skill-steps-mini {
  margin: 4px 0 18px;
  background: var(--bg);
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 14.5px;
  list-style: none;
  display: grid;
  gap: 6px;
  color: var(--ink);
}
.skill-steps-mini li { display: flex; gap: 8px; }
.skill-steps-mini b { color: var(--terracotta); font-weight: 700; font-variant-numeric: tabular-nums; flex: none; }
.skill-actions { margin-top: auto; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.skill-dl-link { font-size: 14px; font-weight: 600; color: var(--pine); text-decoration: none; padding: 8px 6px; }
.skill-dl-link:hover { text-decoration: underline; text-underline-offset: 3px; }

/* library */
.lib { padding-block: 88px 20px; scroll-margin-top: 20px; }
.lib-head { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 18px; margin-bottom: 28px; }
.lib-head h2 { font: 400 clamp(32px, 4vw, 44px)/1.05 var(--serif); margin: 0; }
.lib-head p { margin: 8px 0 0; color: var(--soft); max-width: 52ch; }
.filters { display: flex; flex-wrap: wrap; gap: 8px; }
.chip { font: 600 14px var(--sans); color: var(--ink); background: var(--card); border: 1.5px solid var(--line); border-radius: 999px; padding: 7px 14px; cursor: pointer; }
.chip span { color: var(--soft); margin-left: 4px; font-variant-numeric: tabular-nums; }
.chip[aria-pressed="true"] { background: var(--ink); color: #fff; border-color: var(--ink); }
.chip[aria-pressed="true"] span { color: #b9c9c3; }

.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 22px; }
.empty-lib {
  grid-column: 1 / -1;
  background: var(--card);
  border-radius: 22px;
  box-shadow: var(--shadow);
  padding: 40px 32px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.empty-lib h3 { font: 400 28px/1.15 var(--serif); margin: 0 0 8px; }
.empty-lib p { margin: 0; color: var(--soft); max-width: 52ch; }

.card { background: var(--card); border-radius: 20px; box-shadow: var(--shadow); overflow: hidden; display: grid; grid-template-rows: auto 1fr; min-width: 0; }
.thumb { position: relative; display: grid; place-items: center; width: 100%; aspect-ratio: 16 / 9; max-width: 100%; border: 0; padding: 0; background: linear-gradient(135deg, #16211e 0%, #145c4b 100%); cursor: pointer; color: #fff; }
.thumb img, .thumb video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; z-index: 2; }
.thumb-fallback { position: relative; z-index: 1; text-align: center; }
.thumb-fallback .tf-num { display: block; font: 400 28px var(--serif); color: var(--amber); }
.thumb-fallback .tf-fam { font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.85; }
.thumb.tall { overflow: hidden; }
.thumb.tall::before { content: ""; position: absolute; inset: -20px; background: var(--pbg) center / cover; filter: blur(18px) brightness(0.65); }
.thumb.tall img, .thumb.tall video { object-fit: contain; z-index: 2; }
.thumb .ratio { position: absolute; z-index: 3; top: 10px; left: 10px; font: 700 11px var(--sans); letter-spacing: 0.06em; color: #fff; background: rgba(0,0,0,0.55); padding: 5px 8px; border-radius: 6px; }
.card-body { padding: 20px 22px 22px; display: grid; gap: 8px; align-content: start; }
.meta { display: flex; gap: 10px; font-size: 13px; color: var(--soft); font-weight: 600; }
.meta .num { color: var(--terracotta); font-variant-numeric: tabular-nums; }
.card h3 { font: 400 26px/1.15 var(--serif); margin: 0; }
.card p { margin: 0; color: var(--soft); font-size: 15px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.card .pill { justify-self: start; margin-top: 8px; }
@media (min-width: 880px) {
  .card:only-child { grid-column: 1 / -1; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); grid-template-rows: auto; }
  .card:only-child .thumb { height: 100%; aspect-ratio: auto; min-height: 320px; }
  .card:only-child .card-body { padding: 34px 36px; align-content: center; gap: 12px; }
  .card:only-child h3 { font-size: 34px; }
  .card:only-child p { -webkit-line-clamp: 6; }
}
.soon { margin: 22px 0 0; color: var(--soft); font-size: 15px; }

/* more from me */
.more { padding-block: 82px 30px; scroll-margin-top: 20px; }
.more h2 { font: 400 clamp(30px, 3.6vw, 40px)/1.1 var(--serif); margin: 0 0 26px; }
.trio { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px; }
.mini { background: var(--card); border-radius: 20px; box-shadow: var(--shadow); padding: 26px 26px 24px; display: grid; gap: 10px; align-content: start; min-width: 0; }
.mini .ico { width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; }
.mini h3 { font: 400 23px/1.2 var(--serif); margin: 4px 0 0; }
.mini p { margin: 0 0 8px; color: var(--soft); font-size: 15px; }
.mini a { font-weight: 600; text-decoration: none; color: var(--pine); }
.mini a:hover { text-decoration: underline; text-underline-offset: 3px; }
footer { padding-block: 42px 46px; color: var(--soft); font-size: 14px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; border-top: 1px solid var(--line); margin-top: 60px; }
.foot-links { display: flex; flex-wrap: wrap; gap: 18px; }
.foot-links a { text-decoration: none; }
.foot-links a:hover { color: var(--pine); text-decoration: underline; text-underline-offset: 3px; }

/* dialogs */
dialog { width: min(860px, calc(100vw - 24px)); max-height: calc(100dvh - 24px); padding: 0; border: 0; border-radius: 22px; background: var(--card); color: var(--ink); overflow: auto; box-shadow: 0 30px 80px -20px rgba(22,33,30,0.45); }
dialog::backdrop { background: rgba(22,33,30,0.55); backdrop-filter: blur(3px); }
.sv { position: relative; aspect-ratio: 16 / 9; max-width: 100%; background: #16211e; }
.sv video { width: 100%; height: 100%; display: block; }
#sheet.tall .sv { aspect-ratio: 9 / 16; width: min(100%, calc(64dvh * 9 / 16)); margin-inline: auto; }
#sheet.tall .sv video { object-fit: contain; }
.close { position: absolute; top: 12px; right: 12px; z-index: 2; width: 40px; height: 40px; border-radius: 50%; border: 0; background: rgba(255,255,255,0.92); color: var(--ink); font: 600 22px var(--sans); cursor: pointer; }
.sb { padding: 26px 30px 28px; display: grid; gap: 18px; }
.sb h4 { font: 400 clamp(28px, 4vw, 38px)/1.1 var(--serif); margin: 6px 0 10px; }
.sb .look { margin: 0; color: var(--soft); max-width: 72ch; }
.how { margin: 0; background: var(--bg); border-radius: 14px; padding: 14px 18px; }
.how b { font-weight: 700; }
.prompt-preview { display: grid; gap: 8px; }
.prompt-preview pre { margin: 0; background: var(--bg); border: 1px solid var(--line); border-radius: 14px; padding: 14px 16px; max-height: 220px; overflow: auto; font: 13px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; color: var(--ink); }
.fallback { display: grid; gap: 8px; }
.fallback textarea { width: 100%; min-height: 140px; font: 12px/1.4 ui-monospace, Menlo, monospace; color: var(--ink); background: var(--card); border: 1.5px solid var(--line); border-radius: 12px; padding: 12px 14px; }
.foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; border-top: 1px solid var(--line); padding-top: 18px; }
.foot .nav2 { display: flex; gap: 8px; }
.status { color: var(--pine); font-weight: 600; font-size: 15px; min-height: 1.4em; }

dialog#gate { width: min(460px, calc(100vw - 24px)); }
.gate { padding: 34px 32px 28px; display: grid; gap: 14px; }
.gate h3 { font: 400 30px/1.1 var(--serif); margin: 0; }
.gate p { margin: 0; color: var(--soft); }
.gate .kicker { color: var(--terracotta); margin: 0; }
label.field { display: grid; gap: 6px; font-weight: 600; font-size: 15px; }
.gate input[type=email] { width: 100%; font: 400 17px/1.4 var(--sans); color: var(--ink); background: var(--card); border: 1.5px solid var(--line); border-radius: 12px; padding: 12px 14px; }
.gate input[type=email]:focus-visible { outline: none; border-color: var(--sage); box-shadow: 0 0 0 4px rgba(107,158,138,0.22); }
.gate .pill { justify-content: center; width: 100%; }
.gate .fine { font-size: 13px; color: var(--soft); }
.gate .err { color: #b3261e; font-weight: 600; font-size: 14px; min-height: 1.2em; }
.gate .x { position: absolute; top: 10px; right: 12px; background: transparent; border: 0; font-size: 26px; line-height: 1; color: var(--soft); cursor: pointer; padding: 6px 10px; border-radius: 10px; }

/* Editorial Article & Static Pages */
.article-hero { padding-block: 36px 28px; border-bottom: 1px solid var(--line); }
.crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; color: var(--soft); margin-bottom: 16px; }
.crumbs a { text-decoration: none; color: var(--pine); }
.crumbs a:hover { text-decoration: underline; text-underline-offset: 3px; }
.article-hero h1 { font: 400 clamp(34px, 4.4vw, 52px)/1.06 var(--serif); margin: 0 0 16px; max-width: 24ch; }
.article-lede { font-size: clamp(18px, 2.1vw, 21px); line-height: 1.48; color: var(--soft); max-width: 60ch; margin: 0 0 20px; }
.article-meta-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 18px; font-size: 14px; font-weight: 600; color: var(--soft); }
.article-meta-bar .badge { background: var(--amber); color: var(--ink); font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 4px 12px; border-radius: 999px; }

.article-layout { display: grid; grid-template-columns: 260px minmax(0, 1fr); gap: 36px; padding-block: 34px 16px; align-items: start; }
.toc { position: sticky; top: 22px; background: var(--card); border-radius: 22px; box-shadow: var(--shadow); padding: 20px; }
.toc-title { font-size: 12.5px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--terracotta); margin: 0 0 12px; }
.toc ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
.toc a { display: block; text-decoration: none; font-size: 14.5px; font-weight: 500; line-height: 1.35; color: var(--soft); padding: 7px 10px; border-radius: 10px; border-left: 3px solid transparent; transition: background 0.14s, color 0.14s, border-color 0.14s; }
.toc a:hover, .toc a.active { color: var(--ink); background: var(--bg); font-weight: 600; border-left-color: var(--pine); }
.toc-cta { margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--line); display: grid; gap: 8px; }
.toc-cta .pill { justify-content: center; width: 100%; }

.prose { min-width: 0; display: grid; gap: 24px; }
.page-shell { padding-block: 36px 20px; display: grid; gap: 24px; max-width: 780px; }
.step-card { background: var(--card); border-radius: 22px; box-shadow: var(--shadow); padding: 28px 30px; scroll-margin-top: 22px; }
.step-head { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-bottom: 12px; }
.step-num { font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--terracotta); background: #fde9e4; padding: 4px 11px; border-radius: 999px; }
.step-card h2 { font: 400 clamp(24px, 2.8vw, 30px)/1.14 var(--serif); margin: 0; }
.step-card p { margin: 0 0 14px; color: var(--soft); }
.step-card p:last-child { margin-bottom: 0; }
.step-card strong { color: var(--ink); font-weight: 600; }
.step-card a { color: var(--pine); font-weight: 600; text-underline-offset: 3px; }
.step-card ul, .step-card ol { margin: 0 0 14px; padding-left: 22px; display: grid; gap: 8px; color: var(--soft); }
.step-card li::marker { color: var(--terracotta); font-weight: 700; }
.step-card li strong { color: var(--ink); }
.step-card code { font: 13.5px ui-monospace, Menlo, monospace; color: var(--pine); background: var(--bg); border: 1px solid var(--line); padding: 2px 6px; border-radius: 6px; }

.callout { margin: 16px 0; padding: 14px 18px; border-radius: 14px; border-left: 4px solid var(--sage); background: var(--bg); font-size: 15.5px; color: var(--ink); }
.callout.warn { border-left-color: var(--amber-dk); background: #fdf1eb; }
.callout.info { border-left-color: var(--pine); }
.callout b { display: block; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--terracotta); margin-bottom: 4px; }

.code-box { margin: 16px 0 4px; border-radius: 14px; overflow: hidden; border: 1px solid var(--line); background: #16211e; }
.code-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 9px 14px; background: rgba(255,255,255,0.07); border-bottom: 1px solid rgba(255,255,255,0.12); font: 600 12px ui-monospace, Menlo, monospace; color: #b9c9c3; }
.copy-btn { font: 600 13px var(--sans); color: var(--ink); background: var(--amber); border: 0; border-radius: 999px; padding: 5px 14px; cursor: pointer; transition: background 0.14s; }
.copy-btn:hover { background: var(--amber-dk); }
.copy-btn.copied { background: var(--seafoam); color: var(--ink); }
.code-box pre { margin: 0; padding: 16px 18px; overflow-x: auto; font: 400 13.5px/1.55 ui-monospace, Menlo, monospace; color: #f6f4ef; white-space: pre-wrap; word-break: break-word; }

.checklist { list-style: none !important; padding-left: 0 !important; }
.checklist li { display: flex; align-items: flex-start; gap: 10px; padding: 11px 14px; background: var(--bg); border-radius: 12px; color: var(--ink); }
.checklist li::before { content: "✓"; font-weight: 700; color: var(--terracotta); }

.part-nav { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; margin-top: 8px; }
.part-link { display: grid; gap: 5px; text-decoration: none; background: var(--card); border-radius: 20px; box-shadow: var(--shadow); padding: 20px 22px; transition: transform 0.15s; }
.part-link:hover { transform: translateY(-2px); }
.part-link small { font-size: 12.5px; font-weight: 700; letter-spacing: 0.1em; color: var(--terracotta); text-transform: uppercase; }
.part-link strong { font: 400 21px/1.2 var(--serif); color: var(--ink); }

@media (max-width: 920px) {
  .article-layout { grid-template-columns: 1fr; gap: 24px; }
  .toc { position: static; }
}
@media (max-width: 860px) {
  .links a:not(.pill) { display: none; }
  .hero { grid-template-columns: 1fr; gap: 30px; padding-block: 10px 60px; }
  .disc { width: min(280px, 80%); }
  .feature { grid-template-columns: 1fr; padding: 28px 22px; gap: 28px; }
  .feature .arrow { display: none; }
  .skills-grid, .trio, .grid, .part-nav { grid-template-columns: 1fr; }
  .skills { padding-block: 48px 0; }
  .step-card { padding: 22px 18px; }
  .sb { padding: 20px 18px 22px; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .pill, .skill-card, .part-link { transition: none; }
  .skill-card:hover { transform: none; }
}
```

========================================================================
4. CLIENT-SIDE SCRIPTS
========================================================================
Include this shared script on every page (`BaseLayout.astro`) so `.code-box .copy-btn` copies cleanly and `.toc a[href^="#"]` highlights while scrolling:
```js
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.code-box').forEach((box) => {
    const copyBtn = box.querySelector('.copy-btn');
    const pre = box.querySelector('pre');
    if (!copyBtn || !pre) return;
    copyBtn.addEventListener('click', async () => {
      const text = pre.textContent;
      try {
        await navigator.clipboard.writeText(text);
        const orig = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        copyBtn.classList.add('copied');
        setTimeout(() => { copyBtn.textContent = orig; copyBtn.classList.remove('copied'); }, 1800);
      } catch (e) {
        const sel = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(pre);
        sel.removeAllRanges();
        sel.addRange(range);
        copyBtn.textContent = 'Selected (Ctrl+C)';
        setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2200);
      }
    });
  });

  const tocLinks = Array.from(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const byId = new Map(tocLinks.map((a) => [a.getAttribute('href').slice(1), a]));
    const obs = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          tocLinks.forEach((a) => a.classList.remove('active'));
          const match = byId.get(entry.target.id);
          if (match) match.classList.add('active');
        }
      }
    }, { rootMargin: '-18% 0px -68% 0px' });
    byId.forEach((_, id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
  }
});
```

========================================================================
5. HOMEPAGE EXACT CONTENT & STRUCTURE (`src/pages/index.astro`)
========================================================================
Header Nav Links: `Style Library` (`/#library`), `Guides` (`/#skills`), `Newsletter` (`/#more`), `YouTube` (`https://www.youtube.com/@sooraj3d`), amber CTA pill `Get the AI Brief` (`/#more`).
Footer: `© Sooraj 3D · sooraj3d.com` + links to `/about`, `/contact`, `/privacy-policy`, `/terms`.

1. Hero (`.wrap.hero`):
   - Left `.disc`: 3-arc SVG + `<img src="/sooraj.svg" alt="Sooraj 3D avatar">`
   - Right:
     - `<h1>Hey, I'm <span class="u">Sooraj<svg ...></svg></span></h1>`
     - `<p class="intro">I make videos about <a href="#skills">AI tools</a>, 3D, and building websites &amp; projects from scratch.</p>`
     - Buttons: `.pill.pine` `Read the Step-by-Step Guides` (`#skills`) + `.pill.ghost` `Style Library` (`#library`).

2. Featured Card (`.wrap > .feature`):
   - Curly amber arrow SVG top-right.
   - Kicker: `New · Free`
   - Heading: `The Style Library`
   - Copy: `<strong>Direct prompts you can copy.</strong> Each style comes with a ready-to-use prompt you can paste straight into Antigravity IDE or Claude.` / `Browse upcoming styles in the library below, or follow my 2-part guide series to build and launch your own portfolio website.`
   - CTA `.pill`: `Go to Style Library` (`#library`)
   - Right `.shot` link (`#library`): preview tile `Style Library` / `Direct Prompts & Visual Presets`.

3. Step-by-Step Guides (`#skills.wrap.skills`):
   - Kicker: `Learn & Read · Full Tutorials`
   - H2: `Step-by-Step Guides`
   - Lede: `Every workflow has its own full article page with prerequisites, steps, copyable prompts, and checklists.`
   - Dynamically query `getCollection('guides')` sorted ascending by `order` and render the 2-column `.skills-grid` of `.skill-card` items (starting with these 4 initial guides):
     - Guide 1 (`build-website-part-1.md`): Badge `Part 1 · New`, tags `['Part 01', '7 Steps', '10 min read']`, title `Build Website with AI (Part 1)`, 3-line mini steps, primary `.pill.pine` `Read full guide →` (`/guides/build-website-part-1`) + optional secondary `.skill-dl-link` (`Download pack (.zip)` when `downloadFile` is set).
     - Guide 2 (`cloudflare-domain-part-2.md`, `.amber-art`): Badge `Part 2 · Launch`, tags `['Part 02', '7 Steps', '9 min read']`, title `Cloudflare & Domain (Part 2)`, 3-line mini steps, primary `.pill.pine` `Read full guide →` (`/guides/cloudflare-domain-part-2`) + optional secondary `.skill-dl-link`.
     - Guide 3 (`omniroute-free-gateway.md`, `.sage-art`): Tags `['Workflow', '4 Steps', '5 min read']`, title `OmniRoute Free Gateway`, primary `.pill.pine` `Read full guide →` (`/guides/omniroute-free-gateway`) + optional secondary `.skill-dl-link`.
     - Guide 4 (`sooraj3d-prompt-deck-kit.md`, `.seafoam-art`): Tags `['Toolkit', '5 Prompts', '6 min read']`, title `Sooraj 3D Prompt & Deck Kit`, primary `.pill.pine` `Read full guide →` (`/guides/sooraj3d-prompt-deck-kit`) + optional secondary `.skill-dl-link`.

4. Style Library (`#library.wrap.lib`):
   - H2: `Styles`, lede: `Pick a style and copy its direct prompt — no extra steps.`
   - Client script keeps `const STYLES = [];` (zero dummy data). When empty, `#grid` renders `.empty-lib`:
     - Kicker: `Style Library`
     - H3: `Your styles will appear here`
     - Body: `Ready for your own motion & web prompts. Add entries to STYLES when you publish them, or read the full build & deploy guides above.`
     - Button `.pill.pine`: `Read Step-by-Step Guides` (`#skills`).
   - Include `#sheet` (`<dialog id="sheet">`) supporting video preview + `.prompt-preview` + direct `#sh-copy` (`Copy prompt`) + Prev/Next + `.fallback`. **NO "Make it yours" form.**
   - Include `#gate` (`<dialog id="gate">`) for optional email capture on `.zip` pack links.

5. More from me (`#more.wrap.more`):
   - H2: `More from me`
   - `.trio` 2-col grid:
     - Card 1: Mail icon tile (`#fbe7da` / `#c8523b`), `Sooraj's AI Brief`, `A weekly email with new website guides, 3D workflows, and the AI tools worth your time.`, `Subscribe free →`.
     - Card 2: YouTube icon tile (`#e2f0eb` / `#145c4b`), `Sooraj 3D on YouTube`, `Watch the 2-part portfolio build & deploy journey plus weekly tutorials from zero to launch.`, `Watch on YouTube →` (`https://www.youtube.com/@sooraj3d`).

========================================================================
6. FULL GUIDE CONTENT COLLECTION (`src/content/guides/*.md` + `[slug].astro`)
========================================================================
Define a `guides` collection in `src/content.config.ts` using Astro `glob` loader (`base: './src/content/guides'`) with schema fields:
`order` (number), `title`, `description`, `badge` (optional), `metaBadge` (string e.g. `"PART 01 OF 02"`), `coverClass` (optional `"" | "amber-art" | "sage-art" | "seafoam-art"`), `coverEyebrow`, `coverTitle`, `tags` (string[]), `stepsSummary` (string[3]), `readTime`, `downloadFile` (optional path under `/downloads/...`), `downloadLabel` (optional), `prevGuide` (optional `{ href, label }`), `nextGuide` (optional `{ href, label }`).

In `src/pages/guides/[slug].astro`, automatically:
- Render `<section class="wrap article-hero">` (`.crumbs` + `h1` + `.article-lede` + `.article-meta-bar` with `.badge`, readTime, `By Sooraj 3D`).
- Generate `<aside class="toc">` dynamically from the Markdown `headings` (`h2`), plus `.toc-cta` (Next/Prev `.pill.pine.sm` + Download `.pill.ghost.sm` if `downloadFile` is present).
- Render `<article class="prose">` wrapping each `<h2>` step section visually in `.step-card` styling, injecting the `.code-box` bar + `<button class="copy-btn" type="button">Copy</button>` automatically on every fenced code block, plus bottom `<nav class="part-nav">`.
*(This makes future publishing effortless: adding any new `.md` file to `src/content/guides/` and dropping attachments into `public/downloads/` updates the homepage, `/guides/<slug>`, TOC, and sitemap automatically on push!)*

------------------------------------------------------------------------
GUIDE 1: `src/content/guides/build-website-part-1.md` (`order: 1`)
Title: `Build Your Website with AI (Part 1: Build, SEO & Pages)`
Meta: `PART 01 OF 02` · `7 Steps` · `10 min read` · `By Sooraj 3D`
Lede: `Everything in Part 1 from zero to a complete, mobile-responsive multi-page AstroJS portfolio website: tools setup, Vercel design.md, skills & Astro MCP, logo & favicon, required legal/error pages, On-Page SEO, JSON-LD FAQ, and Google Analytics.`
Prev/Next `.part-nav`: Back (`/#skills` All Sooraj 3D Guides) | Next (`/guides/cloudflare-domain-part-2` Deploy Free on Cloudflare & Connect Domain)
------------------------------------------------------------------------

- **Step 1 (`#step-1` — STEP 01): Why AstroJS + Essential Links Checklist**
  - Explain why AstroJS is ideal:
    - Pure Static HTML by Default: No unnecessary JavaScript hydration overhead — fast Core Web Vitals out of the box.
    - Strict Multi-Page Application (MPA): Clean dedicated URLs per page (`/about`, `/guides/...`) instead of single-page routes.
    - Native Cloudflare Compatibility: Built cleanly for static export and instant global CDN delivery (covered in Part 2).
  - Curated Official Links list:
    - Vercel design.md: `https://getdesign.md/vercel/design-md`
    - Web Design Guidelines Skill: `https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines`
    - Tailwind v4 Docs Skill: `https://www.skills.sh/lombiq/tailwind-agent-skills/tailwind-4-docs`
    - AstroJS Docs (`https://docs.astro.build/en/getting-started/`) & Astro Docs MCP Server (`https://docs.astro.build/en/guides/build-with-ai/#astro-docs-mcp-server`)
    - Logo & Favicon: `https://logofa.st/` & RealFaviconGenerator

- **Step 2 (`#step-2` — STEP 02): Install Git, Node.js, IDE & Open Your Domain Folder**
  - Ordered essentials: 1. Git, 2. Node.js (LTS), 3. Antigravity IDE (or VS Code), 4. AI Coding Agent (Antigravity Agent Chat, Claude Code, or Gemini CLI).
  - Open an empty folder named after your domain (`sooraj3d.com`).
  - Warning callout (`Do not buy the domain yet`): Finish building and testing your local website first before registering the domain in Part 2.

- **Step 3 (`#step-3` — STEP 03): Scaffold AstroJS, Add `design.md`, Skills & Astro MCP**
  - Code box (`terminal · step 1`): `npm create astro@latest .` (choose Basic template + initialize Git).
  - Code box (`terminal · design.md + skills`): `npx getdesign@latest add vercel`
  - Install `web-design-guidelines` & `tailwind-4-docs` into `.agents/skills/` and add the Astro Docs MCP server so the agent reads live Astro v5+ docs.

- **Step 4 (`#step-4` — STEP 04): Run the Build Prompt & Iterate Mobile Responsiveness**
  - Code box (`prompt · build portfolio mpa`): Paste the clean AstroJS + MCP + skills build prompt targeting `sooraj3d.com` as an accessible mobile-responsive MPA without copying any external UI verbatim.
  - Code box (`terminal · preview locally`): `npm run dev`
  - Info callout (`Save context tokens`): Start a New Conversation (or `/clear`) for each targeted fix (such as 390px mobile overflow checks).

- **Step 5 (`#step-5` — STEP 05): Logo, Favicon & Required MPA Legal + Error Pages**
  - 1. Create logo/mark on `https://logofa.st/`, generate multi-size icons via RealFaviconGenerator into `public/`, and wire tags into `<head>`.
  - 2. Code box (`prompt · required pages + error screens`): Prompt requesting `/about`, `/contact`, `/privacy-policy`, `/terms`, plus branded `404.astro` and `500.astro` error pages linked cleanly in header/footer.

- **Step 6 (`#step-6` — STEP 06): On-Page SEO, OG Meta Tags & JSON-LD FAQ Section**
  - Code box (`prompt · on-page seo & og tags`): Prompt setting main/supporting keywords, unique `<title>`, `<meta description>` under 160 chars, canonical URLs, Open Graph tags, descriptive `alt` tags, clean semantic URLs, and 600 words of clear explanatory copy on key landing/guide pages.
  - Code box (`html · json-ld faqpage schema`): Complete valid `<script type="application/ld+json">` `FAQPage` block answering common beginner questions ("Do I need coding knowledge to build a portfolio website with AI?", "Why use AstroJS instead of a heavy single-page app framework?").

- **Step 7 (`#step-7` — STEP 07): Add Google Analytics (GA4), Commit Git & Verify Build**
  - Create GA4 property at `https://analytics.google.com`, paste measurement tag in shared `<head>`, commit to Git, and verify `.checklist`:
    - Mobile Responsive (`390px` + desktop zero overflow)
    - Favicon & Logo wired in `<head>`
    - SEO & `FAQPage` JSON-LD schema
    - MPA routes + custom `404` & `500` pages linked & tested
    - Clean `npm run build` with zero errors

------------------------------------------------------------------------
GUIDE 2: `src/content/guides/cloudflare-domain-part-2.md` (`order: 2`)
Title: `Deploy Free & Connect Your .com Domain (Part 2: Launch & Indexing)`
Meta: `PART 02 OF 02` · `7 Steps` · `9 min read` · `By Sooraj 3D`
Lede: `Everything needed to push your AstroJS portfolio live for $0 hosting on Cloudflare Pages, register and wire your .com domain, fix duplicate .pages.dev indexing, and submit to Google & Bing.`
Prev/Next `.part-nav`: Prev (`/guides/build-website-part-1`) | Next (`/guides/omniroute-free-gateway`)
------------------------------------------------------------------------

- **Step 1 (`#step-1` — STEP 01): Cloudflare Pages vs Workers + Essential Launch Links**
  - Explain Cloudflare free tier: up to 100,000 requests/day free, global CDN, auto HTTPS, instant cache purges, first-class Astro support.
  - Use **Cloudflare Pages** for static sites (portfolios, blogs, guides); use **Workers** only for server-side APIs/databases/auth.
  - Official Links: `https://instantdomainsearch.com/`, `https://docs.astro.build/en/guides/deploy/cloudflare/`, `https://dash.cloudflare.com/login`, `https://search.google.com/search-console/about`, `https://www.bing.com/webmasters/about`.

- **Step 2 (`#step-2` — STEP 02): Authenticate Wrangler & Deploy Your Preview**
  - Code box: `npx wrangler login`
  - Code box (`prompt · prepare static cloudflare deploy`): Configure static output + Wrangler `deploy` script, create `public/robots.txt` (`Sitemap: https://sooraj3d.com/sitemap.xml`), canonical `sitemap.xml` (never `.pages.dev`), create `public/_headers` with `X-Robots-Tag: noindex`, run `npm run build`.
  - Code box: `npm run deploy` (test `.pages.dev` preview on desktop & phone first).

- **Step 3 (`#step-3` — STEP 03): Choose & Register Your `.com` Domain Safely**
  - `.com` only, include keyword/brand cleanly, keep short, avoid hyphens, check on `https://instantdomainsearch.com/`.
  - Registrars: Namecheap (card), GoDaddy / BigRock / Hostinger (UPI/card). Pick 1-year plan, double-check spelling, turn Auto-Renew OFF, buy only after preview works.

- **Step 4 (`#step-4` — STEP 04): Connect Cloudflare DNS & Activate Custom Domains (`@` + `www`)**
  - 1. Cloudflare -> Domains -> Add a Domain (`sooraj3d.com`, Free plan, verify email).
  - 2. Delete old placeholder DNS records, add temporary `A` record (`@`, `8.8.8.8`), copy 2 Cloudflare nameservers.
  - 3. Replace nameservers at registrar (10–30 min propagation).
  - 4. Workers & Pages -> project -> Settings -> Custom Domains -> add both `sooraj3d.com` and `www.sooraj3d.com`.

- **Step 5 (`#step-5` — STEP 05): Critical Fix: Prevent Duplicate Content on `.pages.dev` (or `.workers.dev`)**
  - If Cloudflare Pages: Code box (`public/_headers`):
    ```text
    https://sooraj3d.pages.dev/*
      X-Robots-Tag: noindex
    ```
  - If Cloudflare Workers: Disable `*.workers.dev` route in Cloudflare Dashboard after connecting custom domain.
  - Warning callout (`Re-deploy after editing public/_headers`): Run `npm run deploy` immediately after editing `_headers`.

- **Step 6 (`#step-6` — STEP 06): Verify Headers, `robots.txt` & `sitemap.xml` Live**
  - `.checklist`:
    - DevTools Network on `.pages.dev` shows `X-Robots-Tag: noindex`
    - DevTools Network on `sooraj3d.com` does NOT show `noindex`
    - `/robots.txt` points to `https://sooraj3d.com/sitemap.xml`
    - `/sitemap.xml` uses canonical `https://sooraj3d.com/...` URLs

- **Step 7 (`#step-7` — STEP 07): Submit to Google Search Console, Bing Webmaster & FAQ**
  - 1. Google Search Console: Domain property -> verify via Cloudflare DNS `TXT` record (`@`) -> submit `sitemap.xml` -> URL Inspection -> Request Indexing on homepage & key guides.
  - 2. Bing Webmaster Tools: 1-click Import from Google Search Console (feeds Bing, DuckDuckGo, Yahoo, AI search).
  - Info callout (`Launch & Indexing FAQ`): Typical ranking progression over 4–6 months; check GA4 real-time analytics as traffic grows.

------------------------------------------------------------------------
GUIDE 3: `src/content/guides/omniroute-free-gateway.md` (`order: 3`)
Title: `OmniRoute Free AI Gateway: Automatic Fallback for Coding Agents`
Meta: `WORKFLOW GUIDE` · `4 Steps` · `5 min read` · `By Sooraj 3D`
Prev/Next `.part-nav`: Prev (`/guides/cloudflare-domain-part-2`) | Next (`/guides/sooraj3d-prompt-deck-kit`)
------------------------------------------------------------------------
- Step 1 (`#step-1`): Install Node.js LTS, Claude Code CLI, and `npm install -g omniroute`.
- Step 2 (`#step-2`): Run `omniroute`, open local dashboard, change default admin password, connect free-tier providers (OpenRouter, Nvidia NIM, Kiro AI, Agent Router). Info callout noting free quotas depend on provider limits.
- Step 3 (`#step-3`): Create fallback combo named `ai` with 2–4 coding models ordered by priority so `429` rate limits auto-failover.
- Step 4 (`#step-4`): Launch session via `omniroute run claude --model ai`.

------------------------------------------------------------------------
GUIDE 4: `src/content/guides/sooraj3d-prompt-deck-kit.md` (`order: 4`)
Title: `Prompt Templates & Pre-Launch Checklists`
Meta: `TOOLKIT · REFERENCE` · `5 Prompts` · `6 min read` · `By Sooraj 3D`
Prev/Next `.part-nav`: Prev (`/guides/omniroute-free-gateway`) | Next (`/`)
------------------------------------------------------------------------
- Prompt 1 (`#prompt-1`): Mobile & Interactive Controls Audit (`390px` & desktop overflow check + Copy button check).
- Prompt 2 (`#prompt-2`): Publish Step-by-Step Guide Articles (Part 1 & Part 2 Astro routes with sticky TOC, warnings, copyable `.code-box`).
- Prompt 3 (`#prompt-3`): Wire Custom Favicon Across Pages (clean `<head>` icon tags in shared layout + remove starter favicons).
- Prompt 4 (`#prompt-4`): Add Google Analytics (GA4) in base layout `<head>`.
- Checklist (`#checklist`): Complete 5-point Part 1 + Part 2 Build & Launch Checklist (logofa.st + RealFaviconGenerator, 600-word SEO + FAQ JSON-LD, legal + `404`/`500` + GA4, Cloudflare + `.com` + `www`, `_headers` `noindex` / `.workers.dev` disabled + Search Console & Bing).

========================================================================
7. REQUIRED TRUST & ERROR PAGES (ALL STYLED WITH `.wrap.page-shell` > `.step-card`)
========================================================================
- **`/about` (`about.astro`):** "About Sooraj 3D" — "Building websites, 3D visuals, and practical AI workflows in public — documented cleanly step by step so anyone can follow along." Explains sooraj3d.com mission + CTA links to Part 1 Guide & Contact.
- **`/contact` (`contact.astro`):** "Contact Sooraj 3D" — Direct contact slot (`hello@sooraj3d.com` placeholder) + YouTube `@sooraj3d`, 2–3 business day response note.
- **`/privacy-policy` (`privacy-policy.astro`):** Clear privacy statement explaining written guides require zero login, optional email downloads/newsletter use, and analytics/cookies disclosure.
- **`/terms` (`terms.astro`):** Terms of use allowing adaptation of shared prompts/workflow templates for personal or commercial work while prohibiting verbatim redistribution of full written guides as paid bundles.
- **`/404` (`404.astro`):** Custom branded `Error 404 — Page not found` with buttons back to `/` and `/guides/build-website-part-1`.
- **`/500` (`500.astro`):** Custom branded `Error 500 — Something went wrong` with buttons back to `/` and `/contact`.

========================================================================
8. PRODUCTION DEPLOY & EDGE CONFIG FILES
========================================================================
Create these exact files inside `public/` and configure Astro deploy:

1. `public/_headers` (EXACT 2-space indent before `X-Robots-Tag`):
```text
https://sooraj3d.pages.dev/*
  X-Robots-Tag: noindex
```

2. `public/robots.txt`:
```text
User-agent: *
Allow: /

Sitemap: https://sooraj3d.com/sitemap.xml
```

3. `public/sitemap.xml` (or `@astrojs/sitemap` output listing all canonical routes):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://sooraj3d.com/</loc></url>
  <url><loc>https://sooraj3d.com/guides/build-website-part-1</loc></url>
  <url><loc>https://sooraj3d.com/guides/cloudflare-domain-part-2</loc></url>
  <url><loc>https://sooraj3d.com/guides/omniroute-free-gateway</loc></url>
  <url><loc>https://sooraj3d.com/guides/sooraj3d-prompt-deck-kit</loc></url>
  <url><loc>https://sooraj3d.com/about</loc></url>
  <url><loc>https://sooraj3d.com/contact</loc></url>
  <url><loc>https://sooraj3d.com/privacy-policy</loc></url>
  <url><loc>https://sooraj3d.com/terms</loc></url>
</urlset>
```

4. `package.json` & GitHub Auto-Deploy to Cloudflare Pages (Recommended Workflow):
   - Add `"deploy": "astro build && wrangler pages deploy dist --project-name=sooraj3d"` so CLI deploys work too, AND support automatic GitHub -> Cloudflare Pages deployment (connect repo once in Cloudflare Dashboard -> Workers & Pages -> Create -> Connect to Git; Build command: `npm run build`; Output directory: `dist`).
   - Also create a short `HOW-TO-PUBLISH.md` inside the repo showing how Sooraj adds any future article & resource in 3 steps: (1) drop `.zip`/`.pdf` in `public/downloads/`, (2) add `.md` file in `src/content/guides/` referencing `downloadFile: "/downloads/your-file.zip"`, (3) commit & push/sync to GitHub (auto-deploys to `sooraj3d.com`, compatible with Pages CMS / Decap CMS later).

5. Before finishing, run `npm run build`, fix any TypeScript/Astro/CSS/link issues, verify mobile responsiveness (`390px`) and desktop layout, and confirm every `.copy-btn`, `.toc` link, and Content Collection guide route compiles cleanly.
