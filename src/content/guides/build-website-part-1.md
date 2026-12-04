---
order: 1
title: "Build Your Website with AI (Part 1: Build, SEO & Pages)"
cardTitle: "Build Website with AI (Part 1)"
description: "Everything in Part 1 from zero to a complete, mobile-responsive multi-page AstroJS portfolio website: tools setup, Vercel design.md, skills & Astro MCP, logo & favicon, required legal/error pages, On-Page SEO, JSON-LD FAQ, and Google Analytics."
cardDescription: "From an empty folder to a complete, mobile-responsive AstroJS portfolio with design.md, skills, SEO, FAQ schema, and GA4."
badge: "Part 1 · New"
metaBadge: "PART 01 OF 02"
coverClass: ""
coverEyebrow: "Part 01 · Build"
coverTitle: "Build Your Website with AI"
tags:
  - "Part 01"
  - "7 Steps"
  - "10 min read"
stepsSummary:
  - "Install Git, Node.js, and scaffold a clean AstroJS MPA project"
  - "Add design.md, agent skills, Astro MCP, logo, and legal/error pages"
  - "Ship On-Page SEO, FAQPage JSON-LD schema, and GA4 analytics"
readTime: "10 min read"
prevGuide:
  href: "/#skills"
  label: "All Sooraj 3D Guides"
nextGuide:
  href: "/guides/cloudflare-domain-part-2"
  label: "Deploy Free on Cloudflare & Connect Domain"
faqSchema:
  - question: "Do I need coding knowledge to build a portfolio website with AI?"
    answer: "No. With AstroJS, a structured design.md reference, and an AI coding agent connected to Astro Docs MCP, you can scaffold, style, and verify a complete multi-page portfolio website using clear prompts."
  - question: "Why use AstroJS instead of a heavy single-page app framework?"
    answer: "AstroJS outputs pure static HTML by default with zero unnecessary client-side JavaScript hydration, delivers dedicated MPA URLs for SEO, and deploys natively to Cloudflare Pages on the free tier."
---

## STEP 01 — Why AstroJS + Essential Links Checklist

Before installing tools or writing prompts, lock in the architecture. Most portfolio and tutorial websites do not need a heavy client-side JavaScript bundle. **AstroJS** keeps the site fast, search-friendly, and simple to maintain over time.

- **Pure Static HTML by Default:** Astro ships zero unnecessary JavaScript hydration overhead, giving you fast Core Web Vitals out of the box.
- **Strict Multi-Page Application (MPA):** Every page—such as `/about`, `/contact`, and `/guides/build-website-part-1`—renders as its own dedicated HTML route rather than hiding behind single-page client routing.
- **Native Cloudflare Compatibility:** Static builds export cleanly to a `dist/` folder for instant global CDN delivery on Cloudflare Pages (covered in Part 2).

Bookmark these official links before you start:

- **Vercel `design.md`:** [getdesign.md/vercel/design-md](https://getdesign.md/vercel/design-md)
- **Web Design Guidelines Skill:** [skills.sh/vercel-labs/agent-skills/web-design-guidelines](https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines)
- **Tailwind v4 Docs Skill:** [skills.sh/lombiq/tailwind-agent-skills/tailwind-4-docs](https://www.skills.sh/lombiq/tailwind-agent-skills/tailwind-4-docs)
- **AstroJS Docs:** [docs.astro.build/en/getting-started/](https://docs.astro.build/en/getting-started/)
- **Astro Docs MCP Server:** [docs.astro.build/en/guides/build-with-ai/#astro-docs-mcp-server](https://docs.astro.build/en/guides/build-with-ai/#astro-docs-mcp-server)
- **Logo & Favicon Tools:** [logofa.st](https://logofa.st/) and RealFaviconGenerator

## STEP 02 — Install Git, Node.js, IDE & Open Your Domain Folder

Install your core workstation tools in order so terminal commands and AI agents work without path errors:

1. **Git** — version control so every milestone is easy to save and roll back.
2. **Node.js (LTS)** — provides `node`, `npm`, and `npx` for AstroJS and Wrangler.
3. **Antigravity IDE (or VS Code)** — your editor and integrated terminal.
4. **AI Coding Agent** — Antigravity Agent Chat, Claude Code, or Gemini CLI.

Next, create and open an empty folder named after your planned domain (for example, `sooraj3d.com`) inside your IDE. Naming the folder after the domain keeps local workspaces, Git repositories, and deployment projects aligned.

<div class="callout warn">
  <b>Do not buy the domain yet</b>
  Finish building, testing, and previewing your website locally first. Wait until Part 2—once your live <code>.pages.dev</code> preview works on desktop and mobile—before spending money on a domain name.
</div>

## STEP 03 — Scaffold AstroJS, Add `design.md`, Skills & Astro MCP

Inside your empty domain folder, initialize a fresh AstroJS project using the Basic template and initialize Git when prompted:

<!-- code: terminal · step 1 -->
```bash
npm create astro@latest .
```

Once Astro is installed, pull in a clean design reference and install the agent skills so your coding agent follows verified accessibility, layout, and Tailwind/CSS conventions:

<!-- code: terminal · design.md + skills -->
```bash
npx getdesign@latest add vercel
```

Install `web-design-guidelines` and `tailwind-4-docs` into `.agents/skills/`, and enable the **Astro Docs MCP server** in your IDE/agent configuration so your agent queries live Astro v5+ documentation instead of guessing outdated APIs.

## STEP 04 — Run the Build Prompt & Iterate Mobile Responsiveness

With `design.md`, agent skills, and the Astro Docs MCP server active, paste a clear, structured prompt to build your Multi-Page Application:

<!-- code: prompt · build portfolio mpa -->
```text
Build a clean Multi-Page Application (output: 'static') portfolio website for sooraj3d.com using AstroJS.
Consult Astro Docs MCP, design.md, web-design-guidelines, and tailwind-4-docs before writing code.
Create dedicated routes for /, /about, /contact, /privacy-policy, /terms, /404, and /500, plus a Markdown Content Collection for step-by-step guides.
Keep the design original—do not copy any external site verbatim. Ensure zero horizontal overflow at 390px mobile width and clean semantic HTML with accessible focus states.
```

Start the local dev server to inspect every section on desktop and at `390px` mobile width:

<!-- code: terminal · preview locally -->
```bash
npm run dev
```

<div class="callout info">
  <b>Save context tokens</b>
  Start a New Conversation (or run <code>/clear</code>) for each targeted follow-up fix—such as auditing 390px mobile overflow, adding new pages, or polishing copy—so your agent stays focused and avoids stale context.
</div>

## STEP 05 — Logo, Favicon & Required MPA Legal + Error Pages

A real site needs recognizable branding and complete trust and error routes before it goes public:

1. Create a crisp vector mark on [logofa.st](https://logofa.st/), generate multi-size icons via RealFaviconGenerator into `public/`, remove starter placeholder icons, and wire the favicon `<link>` tags into your shared layout `<head>`.
2. Add your required trust and error pages so every footer link and broken URL lands cleanly:

<!-- code: prompt · required pages + error screens -->
```text
Create dedicated Astro pages for /about, /contact, /privacy-policy, and /terms, plus branded 404.astro and 500.astro error pages using the shared site layout.
Link /about, /contact, /privacy-policy, and /terms cleanly in the footer, and give both 404 and 500 clear recovery buttons back to / and the guides.
```

## STEP 06 — On-Page SEO, OG Meta Tags & JSON-LD FAQ Section

Search engines and link previews rely on clear page-level metadata, descriptive copy, and structured schema. Run this prompt to tighten your On-Page SEO across every page:

<!-- code: prompt · on-page seo & og tags -->
```text
Audit all pages in src/layouts/BaseLayout.astro and src/pages/ for On-Page SEO:
- Set unique <title> tags and <meta name="description"> under 160 characters aligned to primary and supporting keywords.
- Add canonical URLs (<link rel="canonical">) pointing to https://sooraj3d.com and full Open Graph / Twitter meta tags.
- Ensure every <img> has descriptive alt text, clean semantic URL slugs, and at least 600 words of clear explanatory copy on key landing and guide pages.
```

Add a valid `FAQPage` JSON-LD block inside `<head>` on your main guide or landing page so search engines can parse your key beginner answers:

<!-- code: html · json-ld faqpage schema -->
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Do I need coding knowledge to build a portfolio website with AI?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. With AstroJS, a structured design.md reference, and an AI coding agent connected to Astro Docs MCP, you can scaffold, style, and verify a complete multi-page portfolio website using clear prompts."
      }
    },
    {
      "@type": "Question",
      "name": "Why use AstroJS instead of a heavy single-page app framework?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "AstroJS outputs pure static HTML by default with zero unnecessary client-side JavaScript hydration, delivers dedicated MPA URLs for SEO, and deploys natively to Cloudflare Pages on the free tier."
      }
    }
  ]
}
</script>
```

## STEP 07 — Add Google Analytics (GA4), Commit Git & Verify Build

Create a GA4 property at [analytics.google.com](https://analytics.google.com), copy your Measurement ID (`G-...`), and place the Google tag snippet inside the shared `<head>` of `src/layouts/BaseLayout.astro`.

Before moving to Part 2, commit your clean local repository to Git and confirm every item on this launch-readiness checklist passes:

<ul class="checklist">
  <li>Mobile Responsive (<code>390px</code> mobile and desktop layouts show zero horizontal overflow)</li>
  <li>Favicon &amp; Logo wired cleanly in <code>&lt;head&gt;</code> with starter icons removed</li>
  <li>On-Page SEO meta tags, canonical URLs, and <code>FAQPage</code> JSON-LD schema verified</li>
  <li>MPA trust routes (<code>/about</code>, <code>/contact</code>, <code>/privacy-policy</code>, <code>/terms</code>) plus custom <code>404</code> and <code>500</code> pages linked and tested</li>
  <li>Clean <code>npm run build</code> completes with zero errors</li>
</ul>
