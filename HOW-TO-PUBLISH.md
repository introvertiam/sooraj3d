# How to Publish a New Guide on sooraj3d.com

Adding a new tutorial article and optional downloadable pack takes 3 quick steps:

## 1. Drop Attachments into `public/downloads/` (Optional)

Place any `.zip`, `.pdf`, or `.pptx` pack inside `public/downloads/`, for example:
`public/downloads/my-starter-pack.zip`

## 2. Add a Markdown File in `src/content/guides/`

Create a new `.md` file such as `src/content/guides/my-new-guide.md` with the collection frontmatter:

```markdown
---
order: 5
title: "My New Guide Title"
description: "Short 1-2 sentence summary shown in SEO meta tags and the hero lede."
badge: "New"
metaBadge: "WORKFLOW GUIDE"
coverClass: "sage-art"
coverEyebrow: "Workflow · Guide"
coverTitle: "My New Guide"
tags:
  - "Workflow"
  - "4 Steps"
  - "5 min read"
stepsSummary:
  - "First concise takeaway"
  - "Second concise takeaway"
  - "Third concise takeaway"
readTime: "5 min read"
downloadFile: "/downloads/my-starter-pack.zip"
downloadLabel: "Download pack (.zip)"
prevGuide:
  href: "/guides/sooraj3d-prompt-deck-kit"
  label: "Prompt Templates & Pre-Launch Checklists"
---

## STEP 01 — First Step Title

Write your step content here. Use fenced code blocks with an optional label comment:

<!-- code: terminal · example -->
\`\`\`bash
npm run build
\`\`\`
```

This automatically updates:
- The homepage `#skills` grid
- The `/guides/my-new-guide` article route and sticky Table of Contents
- `/sitemap.xml`

## 3. Commit & Push to GitHub

Commit your changes and push (or sync) to GitHub. When connected to Cloudflare Pages (`Build command: npm run build`, `Output directory: dist`), your new guide deploys automatically to `https://sooraj3d.com`.
