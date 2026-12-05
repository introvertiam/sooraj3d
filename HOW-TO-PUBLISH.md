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
  href: "/guides/premium-prompts-for-website"
  label: "Premium Prompts for Website"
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

## 3. Build, Deploy Live & Push to GitHub

Understand what each command in `package.json` does before running it:

- **`npm run build`** (`astro build`): Builds your static site locally into `dist/` to check for errors. **It does not upload anything online.**
- **`npm run deploy`** (`astro build && wrangler deploy`): Runs `astro build` automatically **and** uploads `dist/` directly to Cloudflare using `wrangler.jsonc`, making your site live right away (you do not need to run `npm run build` separately before it).
- **`git push origin main`**: Backs up your source code to GitHub—and if your Cloudflare project has Git auto-deploy connected (`Build command: npm run build`, `Output directory: dist`), pushing to `main` also triggers an automatic live deploy.

### Recommended Commands

1. **Deploy live right away from your terminal:**

```bash
npm run deploy
```

*(Optional: preview the built `dist/` site locally first with `npm run preview`.)*

2. **Save and push all changes to GitHub step by step** *(so your code is backed up and future Git auto-deploys never overwrite your live site with older code)*:

```bash
# Step 1: Check all changed/new/deleted files (make sure no private files like .env are listed)
git status

# Step 2: Stage ALL changes (modified, new, and deleted files)
git add -A

# Step 3: Commit staged changes with a clear message
git commit -m "Update website guides, SEO, security, and deploy config"

# Step 4: Push to GitHub main branch
git push origin main
```
