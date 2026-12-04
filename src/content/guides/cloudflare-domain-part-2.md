---
order: 2
title: "Deploy Free & Connect Your .com Domain (Part 2: Launch & Indexing)"
cardTitle: "Cloudflare & Domain (Part 2)"
description: "Everything needed to push your AstroJS portfolio live for $0 hosting on Cloudflare Pages, register and wire your .com domain, fix duplicate .pages.dev indexing, and submit to Google & Bing."
cardDescription: "Deploy free on Cloudflare Pages, connect your .com + www domain, prevent duplicate .pages.dev indexing, and submit sitemaps."
badge: "Part 2 · Launch"
metaBadge: "PART 02 OF 02"
coverClass: "amber-art"
coverEyebrow: "Part 02 · Launch"
coverTitle: "Cloudflare & Domain"
tags:
  - "Part 02"
  - "7 Steps"
  - "9 min read"
stepsSummary:
  - "Authenticate Wrangler and preview your static Astro build on .pages.dev"
  - "Register your .com domain and connect @ + www in Cloudflare Pages"
  - "Block duplicate .pages.dev indexing with _headers and submit sitemaps"
readTime: "9 min read"
prevGuide:
  href: "/guides/build-website-part-1"
  label: "Build Your Website with AI (Part 1)"
nextGuide:
  href: "/guides/omniroute-free-gateway"
  label: "OmniRoute Free AI Gateway"
---

## STEP 01 — Cloudflare Pages vs Workers + Essential Launch Links

With your static AstroJS build passing locally, you can host the entire website for **$0/month** on Cloudflare. Cloudflare's free tier includes up to **100,000 requests per day**, a global CDN, automatic HTTPS/SSL certificates, instant cache purges, and first-class Astro support.

Choose the right target before deploying:

- **Cloudflare Pages:** Best for static sites—portfolios, blogs, documentation, and step-by-step guides exported to `dist/`.
- **Cloudflare Workers:** Only needed when your app runs server-side APIs, database queries, or user authentication.

Keep these official launch links open while working through Part 2:

- **Instant Domain Search:** [instantdomainsearch.com](https://instantdomainsearch.com/)
- **Astro Cloudflare Deploy Guide:** [docs.astro.build/en/guides/deploy/cloudflare/](https://docs.astro.build/en/guides/deploy/cloudflare/)
- **Cloudflare Dashboard:** [dash.cloudflare.com/login](https://dash.cloudflare.com/login)
- **Google Search Console:** [search.google.com/search-console/about](https://search.google.com/search-console/about)
- **Bing Webmaster Tools:** [bing.com/webmasters/about](https://www.bing.com/webmasters/about)

## STEP 02 — Authenticate Wrangler & Deploy Your Preview

Log in to your Cloudflare account from the terminal using Wrangler so you can push preview builds straight from your workspace:

<!-- code: terminal · wrangler login -->
```bash
npx wrangler login
```

Next, make sure your Astro project has static output configured (`site: 'https://sooraj3d.com'`), a clean `deploy` script in `package.json`, a canonical `sitemap.xml`, `robots.txt`, and `public/_headers`:

<!-- code: prompt · prepare static cloudflare deploy -->
```text
Configure astro.config.mjs with output: 'static' and site: 'https://sooraj3d.com'.
Add a deploy script in package.json: "deploy": "astro build && wrangler pages deploy dist --project-name=sooraj3d".
Create public/robots.txt pointing Sitemap to https://sooraj3d.com/sitemap.xml, ensure sitemap.xml uses canonical https://sooraj3d.com URLs (never .pages.dev), and create public/_headers with X-Robots-Tag: noindex for https://sooraj3d.pages.dev/*.
Run npm run build to confirm dist/ compiles cleanly.
```

Deploy your first preview and open the generated `.pages.dev` URL on both desktop and your phone before purchasing any domain:

<!-- code: terminal · deploy preview -->
```bash
npm run deploy
```

## STEP 03 — Choose & Register Your `.com` Domain Safely

Once your `.pages.dev` preview looks crisp and every page works properly, pick a clean domain name:

- Stick to **`.com`** when available, include your brand or core keyword cleanly, keep it short, and avoid hyphens or confusing spellings.
- Check availability fast on [instantdomainsearch.com](https://instantdomainsearch.com/).
- Register through **Namecheap** (card) or **GoDaddy / BigRock / Hostinger** (UPI or card).
- Select a **1-year plan**, double-check the exact spelling at checkout, turn **Auto-Renew OFF** while testing, and only complete purchase after your preview site is already working.

## STEP 04 — Connect Cloudflare DNS & Activate Custom Domains (`@` + `www`)

Point your new `.com` domain to Cloudflare so SSL, CDN caching, and custom routing work seamlessly:

1. In **Cloudflare Dashboard -> Domains -> Add a Domain**, enter `sooraj3d.com`, choose the **Free** plan, and verify your email if prompted.
2. Delete old placeholder DNS records imported from the registrar, add a temporary `A` record (`@` pointing to `8.8.8.8`), and copy the **2 Cloudflare nameservers**.
3. Log in to your domain registrar and replace the default nameservers with Cloudflare's 2 nameservers (propagation typically takes 10–30 minutes).
4. Open **Workers & Pages -> your project -> Settings -> Custom Domains** and add both `sooraj3d.com` and `www.sooraj3d.com`. Cloudflare provisions SSL automatically and replaces the temporary record with your Pages routing.

## STEP 05 — Critical Fix: Prevent Duplicate Content on `.pages.dev` (or `.workers.dev`)

Because Cloudflare keeps your `.pages.dev` preview URL live even after connecting a custom domain, search engines can accidentally index both URLs as duplicate content.

If deploying on **Cloudflare Pages**, create `public/_headers` with the **exact 2-space indent** before `X-Robots-Tag`:

<!-- code: text · public/_headers -->
```text
https://sooraj3d.pages.dev/*
  X-Robots-Tag: noindex
```

If deploying on **Cloudflare Workers**, disable the default `*.workers.dev` route inside your Worker's **Settings -> Domains & Routes** in the Cloudflare Dashboard as soon as your custom domain is active.

<div class="callout warn">
  <b>Re-deploy after editing public/_headers</b>
  Changes in <code>public/_headers</code> only take effect on Cloudflare Pages after a fresh build and upload. Run <code>npm run deploy</code> immediately after editing <code>public/_headers</code>.
</div>

## STEP 06 — Verify Headers, `robots.txt` & `sitemap.xml` Live

Open your browser DevTools Network tab (or run `curl -I`) against both your preview URL and your live `.com` domain to verify everything before submitting to search engines:

<ul class="checklist">
  <li>DevTools Network response on <code>https://sooraj3d.pages.dev</code> includes <code>X-Robots-Tag: noindex</code></li>
  <li>DevTools Network response on <code>https://sooraj3d.com</code> does NOT include <code>noindex</code></li>
  <li><code>/robots.txt</code> returns <code>200 OK</code> and points <code>Sitemap:</code> to <code>https://sooraj3d.com/sitemap.xml</code></li>
  <li><code>/sitemap.xml</code> lists canonical <code>https://sooraj3d.com/...</code> URLs only</li>
</ul>

## STEP 07 — Submit to Google Search Console, Bing Webmaster & FAQ

Finish your launch by telling Google and Bing to crawl your canonical domain:

1. **Google Search Console:** Add a **Domain property** for `sooraj3d.com`, verify ownership via the Cloudflare DNS `TXT` record on `@`, submit `https://sooraj3d.com/sitemap.xml`, and use **URL Inspection -> Request Indexing** on your homepage and key guide pages.
2. **Bing Webmaster Tools:** Use the **1-click Import from Google Search Console** option—this feeds Bing, DuckDuckGo, Yahoo, and AI search assistants that rely on Bing's index.

<div class="callout info">
  <b>Launch &amp; Indexing FAQ</b>
  New domains typically progress through discovery, indexing, and steady organic ranking over 4–6 months as you publish helpful guides. Watch your GA4 real-time analytics as early search and YouTube referral traffic starts arriving.
</div>
