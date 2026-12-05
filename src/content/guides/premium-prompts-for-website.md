---
order: 4
title: "Premium Prompts for Website — Build, Mobile, SEO & Security Kit"
cardTitle: "Premium Prompts for Website"
description: "Universal, interview-first AI prompts for any kind of website (portfolio, SaaS, blog, store, or agency): custom architecture builder, mobile & dark-mode fixes, content & downloads safety, SEO & anti-duplicate indexing, security/anti-hacking audit, and verification commands."
cardDescription: "Universal interview-first prompts for any website: custom builder, mobile + dark mode, content safety, SEO, anti-hacking audit, and commands."
badge: "Updated"
metaBadge: "PREMIUM PROMPT KIT"
coverClass: "seafoam-art"
coverEyebrow: "Toolkit · Premium"
coverTitle: "Premium Prompts for Website"
tags:
  - "Toolkit"
  - "6 Prompts + Commands"
  - "11 min read"
stepsSummary:
  - "Choose your own site type, stack, and design via AI interview (zero clones)"
  - "Fix universal post-build bugs: mobile overflow, theme flicker, UX, and content safety"
  - "Lock down SEO, anti-duplicate indexing, security/anti-hacking, and live checks"
readTime: "11 min read"
prevGuide:
  href: "/guides/omniroute-free-gateway"
  label: "OmniRoute Free AI Gateway"
nextGuide:
  href: "/"
  label: "Back to Sooraj 3D Home"
faqSchema:
  - question: "Do these prompts force a specific framework or folder structure?"
    answer: "No. Every prompt is stack-agnostic and interview-first. The AI asks about your website type, preferred tech stack, hosting provider, and features first, then builds an original architecture tailored to your project."
  - question: "Will these prompts copy someone else's website or expose private setups?"
    answer: "No. They do not contain private templates, internal file layouts, or hardcoded site code. Each prompt generates fresh, original code based solely on your answers."
---

<div class="callout info">
  <b>Universal &amp; Zero-Clone Rule</b>
  Every website is different—a portfolio, SaaS app, blog, agency site, or store should never be forced into someone else's template or file layout. Every prompt below uses <strong>Choice &amp; Interview Mode</strong>: paste it into your AI, pick the options that fit <em>your</em> project, and get an original build, SEO setup, and security audit made for your stack.
</div>

## PROMPT 01 — Custom Website Prompt Generator (Choice & Interview Mode)

**Problem it solves:** Getting a generic template clone, the wrong framework for your goals, or bloated code when starting from zero.

Paste this into your AI **before writing any code**. It lets you choose your website type, design direction, and stack—then generates a custom Master Prompt built strictly for you:

<!-- code: prompt · 01 universal website builder -->
```text
You are a senior web architect and UI engineer.
DO NOT assume a fixed framework, folder layout, or design template, and DO NOT copy any existing website's colors, SVGs, copy, or structure. Do NOT write code yet.

First, interview me with these numbered choices and wait for my answers:
1. Website Type & Goal:
   (Portfolio / Personal Brand / Blog or Guides / SaaS or Web App / Agency or Business / E-commerce / Landing Page) + the #1 action visitors should take.
2. Brand & Domain:
   Brand name, target audience, and domain name (or "not registered yet").
3. Preferred Tech Stack (or ask you to recommend the best fit):
   (Static MPA like Astro / React or Next.js / Vue or Nuxt / Plain HTML+CSS+JS / Other).
4. Visual Direction (choose your own):
   - Theme mode: Light-only, Dark-only, or Light + Dark toggle.
   - Mood & color palette (e.g., warm editorial, minimal monochrome, bold high-contrast, dark tech, playful).
   - Typography vibe (serif + sans, geometric sans, monospace accents, etc.).
5. Pages & Features Needed:
   List the pages and optional features you want (e.g., Home, About, Contact, Pricing, Blog/Guides, Project Showcase, Search/Filters, Newsletter, Downloadables, Forms/Auth).
6. Hosting & Analytics Target:
   Where you plan to deploy (Cloudflare, Vercel, Netlify, GitHub Pages, VPS, or undecided) and whether you need analytics.

After I answer, generate ONE self-contained, production-ready "Master Build Prompt" tailored strictly to my choices that enforces:
- Live official docs / MCP consultation (so no outdated APIs are hallucinated) plus accessibility and CSS best practices.
- Clean architecture suited to my chosen website type—never forcing unnecessary client-side JS or rigid templates.
- Original design tokens, semantic HTML landmarks, accessible focus states, and zero lorem ipsum or copied external designs.
```

## PROMPT 02 — Mobile Overflow (`320px–1440px`), Theme Flicker & Controls Audit

**Problem it solves:** Post-build UI bugs that break real devices—horizontal scrollbars on `320px`/`390px` phones caused by long URLs or code blocks, grid cards overflowing narrow viewports, dark/light theme flash on load, private-browsing storage errors, and broken Copy or interactive buttons.

Run this in a fresh conversation after your initial build works:

<!-- code: prompt · 02 mobile, theme & controls audit -->
```text
Audit my built website across 320px, 390px, 768px, and 1280px+ viewports. First check what framework, CSS system, and interactive controls exist in my project, then fix every issue:

1. Zero Horizontal Overflow:
   - Prevent viewport overflow (`overflow-x: clip` on root containers), set `min-width: 0` on flex/grid children, and cap media/SVGs (`max-width: 100%`).
   - Wrap long URLs, inline code tokens, headings, and table/code blocks cleanly (`overflow-wrap: anywhere` where needed; horizontal scroll strictly inside `<pre>`/code containers, never the page).
   - Make responsive CSS grids shrink safely below 360px (e.g., `minmax(min(300px, 100%), 1fr)`).
   - Add `touch-action: manipulation` on interactive buttons/links and respect safe-area insets on notched mobile screens.

2. Zero-Flicker Theme Handling (if Light/Dark mode is used):
   - Apply the saved or system (`prefers-color-scheme`) theme and `<meta name="theme-color">` before first paint so users never see a flash of the wrong theme.
   - Wrap `localStorage` reads/writes in `try/catch` so strict privacy browsers or private mode never throw runtime errors.
   - Ensure theme toggles expose accurate `aria-pressed` and `aria-label` states.

3. Interactive Controls & Navigation:
   - Verify every Copy button copies cleanly via `navigator.clipboard.writeText`, shows clear feedback, and falls back gracefully (selection or readonly textarea) if Clipboard API is unavailable.
   - Verify modals/dialogs, mobile menus, filters, and any Table of Contents scroll highlighting work cleanly with keyboard (`Tab`, `Escape`) and touch.
```

## PROMPT 03 — Content, Media & Downloads Architecture (Choice + Safety Mode)

**Problem it solves:** Hardcoding pages that should be scalable, or leaving Markdown/CMS rendering, file downloads, and media URLs exposed to XSS, broken links, or path-traversal risks.

<!-- code: prompt · 03 content & downloads safety -->
```text
Before building or refactoring my content system, ask me which approach fits my website:
1. How do I want to manage content?
   (Static Markdown/MDX files / Local JSON or TypeScript data / Headless CMS / Database / Purely static pages).
2. What content types do I have?
   (Articles or guides / Portfolio case studies / Products / Videos / Downloadable files / None).

Once I choose, design an architecture suited to my stack (using clean conventions—do NOT copy any external site's file layout) and enforce these safety rules:
- Schema & Frontmatter Validation: validate required fields, dates, slugs, and asset paths at build or runtime so malformed entries fail loudly instead of breaking production.
- Safe Path & URL Validation: reject protocol-relative URLs (`//...`), whitespace/control characters, `javascript:`, `vbscript:`, and `data:` URIs in links, media, and download paths.
- Safe HTML / Markdown Sanitization: if rendering Markdown or rich HTML, sanitize output to strip dangerous tags (`<script>`, `<iframe>`, `<object>`, `<embed>`, `<applet>`, `<base>`, `<meta>`, `<link>`, `<form>`, `<style>`) and inline `on*=` event handlers.
- Clean UX: generate clean slugs, Prev/Next or category navigation if applicable, and verify the full production build passes with zero warnings or broken links.
```

## PROMPT 04 — Custom Branding, Icons & Clean Analytics (Choice Mode)

**Problem it solves:** Default starter icons left behind in deployed assets, missing mobile/apple touch icons, duplicate tracking scripts, or analytics blocked silently by security headers.

<!-- code: prompt · 04 branding, favicons & analytics -->
```text
Wire my custom brand icons and analytics cleanly without leaving leftover starter assets.
First ask me:
1. Which icon/manifest files I want to use (SVG favicon, `.ico`, Apple touch icon, PNG icons, web manifest) and where my assets live in this project.
2. Which analytics/tag tool I use (Google Analytics 4 `G-...`, Google Tag Manager `GTM-...`, privacy-first analytics like Plausible/Umami, or none).

After I reply:
- Wire only the verified icon files into the shared document `<head>`, remove unused starter template icons, and ensure zero 404 requests in DevTools Network.
- Validate tracking IDs against strict format patterns before injecting scripts, render them once in the shared layout (zero duplicate tags), and keep scripts out of pages that shouldn't load them if requested.
- If a Content Security Policy (CSP) is configured, explicitly tell me which script, connect, and image domains must be allowed so analytics do not get blocked silently.
```

## PROMPT 05 — Complete SEO, Sitemaps & Anti-Duplicate Indexing (Choice & Interview Mode)

**Problem it solves:** Staging or preview URLs (`.pages.dev`, `.workers.dev`, `.vercel.app`, `.netlify.app`) getting indexed alongside your real domain, trailing-slash canonical mismatches, unescaped XML in sitemaps, `/robot.txt` typos returning 404, missing legal/error pages, and unwanted AI scraper traffic.

<!-- code: prompt · 05 universal seo & indexing audit -->
```text
Audit and implement complete Technical + On-Page SEO tailored strictly to my website and hosting platform.
DO NOT hardcode another site's domain, routes, or host-specific assumptions. Ask me these questions first:
1. Primary canonical domain (e.g., `https://example.com`) and whether `www` should redirect to apex (or vice versa).
2. Hosting platform (Cloudflare Workers / Cloudflare Pages / Vercel / Netlify / GitHub Pages / VPS or Nginx / Other).
3. Website type, core pages, and primary keywords/topics I want to rank for.
4. AI Crawler policy: block AI training bots (`GPTBot`, `ClaudeBot`, `CCBot`, `Bytespider`, `Google-Extended`, `Amazonbot`, `Applebot-Extended`, `meta-externalagent`) in `robots.txt`, allow them, or customize per bot?

After I answer, inspect my project and implement everything appropriate for my stack & host:
- Page Metadata & Canonicals: unique `<title>`, `<meta name="description">` (<=160 chars), trailing-slash-consistent `<link rel="canonical">`, Open Graph + Twitter cards, and descriptive `alt` text on images.
- Escaped Structured Data (JSON-LD): add relevant schema (`WebSite`, `Organization`/`Person`, `Article`, `FAQPage`, or `Product`), escaping `<`, `>`, and `&` (`\u003c`, `\u003e`, `\u0026`) inside script tags.
- Sitemaps & Robots: generate valid XML sitemap(s) (`sitemap.xml` / `sitemap-index.xml`) with XML entity escaping, excluding `404`/`500`/private routes; configure `robots.txt` pointing to the canonical sitemap and applying my AI-bot choice; add a `/robot.txt` -> `/robots.txt` `301` redirect if my host supports redirect rules.
- Prevent Duplicate Preview Indexing:
  - Configure `X-Robots-Tag: noindex` ONLY on staging/preview hostnames (never on the production domain), OR instruct me on the exact host setting to disable default preview subdomains (e.g., `.workers.dev`, `.pages.dev`, `.vercel.app`, `.netlify.app`).
- Essential Trust & Error Routes: ensure working custom `404` (returning real HTTP `404`, not soft `200`), `500` (if supported), and standard trust/legal pages (`/about`, `/contact`, `/privacy-policy`, `/terms`) exist and are linked cleanly.
```

## PROMPT 06 — Full Security & "Anti-Hacking" Audit (Universal Code, Headers & Repo)

**Problem it solves:** Leaving a website vulnerable to XSS, clickjacking, MIME-sniffing, open redirects, CSRF/API exposure, vulnerable dependencies, leaked API keys/private prompts in Git, or a broken CSP that blocks your own fonts or scripts.

<!-- code: prompt · 06 universal security & anti-hacking audit -->
```text
Perform a thorough security and anti-hacking audit of my entire repository before I push or deploy.
First inspect the repo's stack and ask me:
1. Hosting platform (so header/redirect rules match my host's exact syntax).
2. Does this site have forms, user login/auth, API routes, file uploads, or a database—or is it purely static?
3. Which external domains are intentionally used (fonts, analytics, embeds, CDNs, APIs)?
4. Are there any private notes, master prompts, `.env` files, or internal docs in the folder that must NEVER be committed or deployed?

After I answer, audit and fix every layer for my stack:
1. HTTP Security Headers (using my host's native config—headers file, `vercel.json`, `netlify.toml`, Nginx/server middleware, etc.):
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY` (or `SAMEORIGIN` only if intentionally framed)
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy` disabling unused hardware APIs (`camera=(), microphone=(), geolocation=(), payment=(), usb=()`)
   - `Strict-Transport-Security: max-age=31536000; includeSubDomains` (for HTTPS production)
   - `Content-Security-Policy`: enforce `default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests;` while explicitly allowing ONLY my verified font, script, image, and connect origins. Flag any inline `<script>` or `<style>` that would be blocked and fix it cleanly so zero CSP errors appear in DevTools.

2. Application & Client-Side Security:
   - XSS & Injection: audit every raw HTML sink (`innerHTML`, `outerHTML`, `document.write`, `dangerouslySetInnerHTML`, `set:html`, template interpolation, `eval()`, `new Function()`). Replace unsafe DOM HTML writes with `textContent` / safe DOM APIs, and verify JSON-LD and Markdown sanitization.
   - Links & Redirects: enforce `rel="noopener noreferrer"` on all `target="_blank"` links, and validate relative/redirect URLs against open-redirect (`//evil.com`) and `javascript:`/`data:` injection.
   - Forms, APIs & Auth (if present): check input length/format validation, server-side validation, rate limiting, CSRF protection, parameterized DB queries, and zero exposed admin endpoints or secret keys in client bundles.

3. Secrets, Dependencies & Git Hygiene:
   - Verify `.gitignore` excludes `.env*`, build outputs, caches, and any private files/prompts.
   - Scan tracked files for hardcoded API keys, tokens, passwords, or private credentials.
   - Check dependency vulnerabilities (`npm audit` or my package manager's audit tool) and list exact fixes.
   - Deliver a clear PASS / FAIL audit summary with exact files and fixes applied.
```

## Essential Terminal Commands (Security, Build, Deploy & Live Verification)

Use the commands that match your stack and host—skip anything that does not apply to your project.

### 1. Pre-Push Security, Secret & Dependency Audit

Run these from your project root before committing to GitHub or deploying:

<!-- code: terminal · security & secret audit -->
```bash
# 1. Check production dependencies for known vulnerabilities (Node/npm)
npm audit --omit=dev

# 2. Check full dependency tree (including build/deploy CLIs)
npm audit

# 3. Inspect Git status to ensure NO private files (.env, private docs, keys) are tracked
git status --short

# 4. Scan project source for risky DOM/JS execution patterns (adjust folders if needed)
grep -rnE --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=.next --exclude-dir=build \
  "innerHTML|outerHTML|document\.write|eval\(|new Function|dangerouslySetInnerHTML|set:html" .

# 5. Scan for accidentally hardcoded API keys, tokens, or private keys
grep -rnE --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=.next --exclude-dir=build \
  "AIza[0-9A-Za-z_-]{35}|sk-[0-9A-Za-z]{20,}|ghp_[0-9A-Za-z]{36}|AKIA[0-9A-Z]{16}|-----BEGIN (RSA|EC|OPENSSH|PRIVATE) KEY-----" .

# 6. Run your production build and inspect the generated output folder
npm run build
```

<div class="callout warn">
  <b>Keep private files out of public repos</b>
  Never commit <code>.env</code> files, API keys, private master prompts, or internal notes to a public repository. Verify they are listed in <code>.gitignore</code> (or stored outside the project folder) before pushing.
</div>

### 2. Local Preview & Deploy Commands (Pick Your Host)

<!-- code: terminal · preview & deploy options -->
```bash
# Preview your production build locally before deploying
npm run preview

# Cloudflare Workers (Static Assets)
npx wrangler login
npm run build && npx wrangler deploy

# Cloudflare Pages
npx wrangler pages deploy dist --project-name=YOUR_PROJECT

# Vercel / Netlify (if using their CLI)
npx vercel --prod
npx netlify deploy --prod
```

### 3. Live Production Verification (`curl`)

Run these against your live domain right after deploying to verify security headers, indexing rules, redirects, sitemaps, and error status codes:

<!-- code: terminal · live curl checks -->
```bash
# 1. Inspect HTTP status & Security Headers (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy)
curl -sI https://yourdomain.com

# 2. Confirm your primary domain does NOT return X-Robots-Tag: noindex
curl -sI https://yourdomain.com | grep -i x-robots-tag || echo "OK: primary domain is indexable"

# 3. Confirm any preview/staging URL DOES block search indexing (replace with your preview URL)
curl -sI https://your-preview-url.example.dev | grep -i x-robots-tag

# 4. Verify /robot.txt typo redirects 301 -> /robots.txt
curl -sI https://yourdomain.com/robot.txt | grep -iE "HTTP/|location:"

# 5. Inspect live robots.txt and sitemap(s)
curl -s https://yourdomain.com/robots.txt
curl -s https://yourdomain.com/sitemap-index.xml || curl -s https://yourdomain.com/sitemap.xml | head -n 30

# 6. Verify missing URLs return true HTTP 404 (not a 200 soft-404)
curl -sI https://yourdomain.com/this-page-does-not-exist | head -n 5
```

## CHECKLIST — Universal Pre-Launch & Post-Deploy Checklist

<ul class="checklist">
  <li><strong>Choice &amp; Originality:</strong> Architecture, design system, and copy fit your specific website type and brand—never cloned from another site or exposing private prompts.</li>
  <li><strong>Responsive &amp; UX Polish:</strong> Zero horizontal overflow across <code>320px</code>, <code>390px</code>, <code>768px</code>, and <code>1280px+</code>; zero theme flicker; keyboard focus, modals, and copy/nav controls verified.</li>
  <li><strong>Content, Branding &amp; Analytics:</strong> Custom favicons wired cleanly, starter icons removed, content/downloads validated against unsafe URLs/XSS, and analytics verified unblocked in DevTools.</li>
  <li><strong>SEO &amp; Indexing Lock:</strong> Unique titles/descriptions, canonical URLs, escaped JSON-LD schema, valid sitemap + <code>robots.txt</code>, preview URLs blocked from indexing, and real HTTP <code>404</code> on missing routes.</li>
  <li><strong>Security &amp; Anti-Hacking:</strong> Security headers + tailored <code>CSP</code> active on your host, unsafe DOM/injection sinks audited, <code>npm audit</code> clean, and zero secrets or private files in Git or build output.</li>
  <li><strong>Live Verification &amp; Submission:</strong> All <code>curl</code> checks pass on your live domain, and your canonical sitemap is submitted to Google Search Console and Bing Webmaster Tools.</li>
</ul>
