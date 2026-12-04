---
order: 4
title: "Prompt Templates & Pre-Launch Checklists"
cardTitle: "Sooraj 3D Prompt & Deck Kit"
description: "Copy-paste audit prompts for mobile responsiveness, guide publishing, custom favicons, Google Analytics, plus the complete 5-point Part 1 + Part 2 launch checklist."
badge: ""
metaBadge: "TOOLKIT · REFERENCE"
coverClass: "seafoam-art"
coverEyebrow: "Toolkit · Reference"
coverTitle: "Sooraj 3D Prompt & Deck Kit"
tags:
  - "Toolkit"
  - "5 Prompts"
  - "6 min read"
stepsSummary:
  - "Audit 390px mobile overflow, interactive Copy buttons, and guide routes"
  - "Wire custom favicons and GA4 tags cleanly in your shared BaseLayout"
  - "Run the complete 5-point Part 1 + Part 2 pre-launch checklist"
readTime: "6 min read"
prevGuide:
  href: "/guides/omniroute-free-gateway"
  label: "OmniRoute Free AI Gateway"
nextGuide:
  href: "/"
  label: "Back to Sooraj 3D Home"
---

## PROMPT 01 — Mobile & Interactive Controls Audit (`390px` + Desktop)

Run this prompt in a fresh conversation after your initial build so your agent checks real viewport widths and verifies every interactive button on the page:

<!-- code: prompt · mobile & controls audit -->
```text
Audit the built site at 390px mobile width and desktop (1280px+):
1. Verify zero horizontal overflow across /, /guides/*, /about, /contact, /privacy-policy, /terms, /404, and /500.
2. Confirm every .code-box .copy-btn copies the <pre> text cleanly, switches to "Copied!", and falls back gracefully if Clipboard API is unavailable.
3. Confirm sticky TOC anchor links highlight accurately as sections enter the viewport.
Fix any clipped cards, overflowing <pre> blocks, or misaligned touch targets.
```

## PROMPT 02 — Publish Step-by-Step Guide Articles

Use this prompt when adding or upgrading Astro guide routes with a sticky Table of Contents, callout warnings, and copyable code boxes:

<!-- code: prompt · publish guide routes -->
```text
Create or update the Astro guide route src/pages/guides/[slug].astro backed by the guides Content Collection in src/content/guides/*.md.
Render a sticky left TOC generated from section headings, wrap each step section in .step-card styling, preserve warning/info .callout blocks, and attach a .code-bar with a 1-click Copy button to every code block.
Include previous/next navigation at the bottom and verify npm run build passes cleanly.
```

## PROMPT 03 — Wire Custom Favicon Across Pages

Once you export your vector mark from `logofa.st` and icon set from RealFaviconGenerator into `public/`, use this prompt to wire them cleanly across every route:

<!-- code: prompt · wire custom favicon -->
```text
Update src/layouts/BaseLayout.astro <head> to link our custom favicon files from public/ (/favicon.svg, /favicon.ico, and any apple-touch-icon / manifest files present).
Remove any default starter Astro favicon assets that are no longer used, and verify every page loads the custom icon in the browser tab.
```

## PROMPT 04 — Add Google Analytics (GA4) in Base Layout

Paste your GA4 Measurement ID cleanly into the shared layout head so page views track across the homepage, guides, and trust pages without duplicating scripts:

<!-- code: prompt · add ga4 tracking -->
```text
Add Google Analytics 4 (GA4) gtag.js tracking inside the <head> of src/layouts/BaseLayout.astro using Measurement ID G-YOUR_ID_HERE.
Ensure it loads on every page via BaseLayout.astro, leaves zero duplicate script tags, and builds cleanly with npm run build.
```

## CHECKLIST — Complete 5-Point Part 1 + Part 2 Build & Launch Checklist

Verify every milestone before sharing your new `.com` website publicly:

<ul class="checklist">
  <li><strong>Logo &amp; Favicon:</strong> Brand mark created with logofa.st, multi-size icons generated via RealFaviconGenerator into <code>public/</code>, and starter icons removed.</li>
  <li><strong>SEO &amp; Structured Data:</strong> 600+ words of clear explanatory copy on key pages, unique meta titles/descriptions, canonical URLs, Open Graph tags, and valid <code>FAQPage</code> JSON-LD schema.</li>
  <li><strong>Trust, Error Pages &amp; Analytics:</strong> <code>/about</code>, <code>/contact</code>, <code>/privacy-policy</code>, <code>/terms</code>, <code>/404</code>, and <code>/500</code> live and linked, plus GA4 configured in <code>BaseLayout.astro</code>.</li>
  <li><strong>Cloudflare &amp; Custom Domain:</strong> Static Astro build deployed free to Cloudflare Pages with both <code>sooraj3d.com</code> and <code>www.sooraj3d.com</code> active over HTTPS.</li>
  <li><strong>Indexing Protection &amp; Submission:</strong> <code>public/_headers</code> returning <code>X-Robots-Tag: noindex</code> on <code>.pages.dev</code> (or <code>*.workers.dev</code> disabled), <code>robots.txt</code> + <code>sitemap.xml</code> verified, and submitted to Google Search Console + Bing Webmaster Tools.</li>
</ul>
