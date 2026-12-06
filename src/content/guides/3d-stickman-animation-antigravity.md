---
order: 5
title: "Viral 3D Stickman Shorts with Antigravity (Free Rick's Clips Style)"
cardTitle: "3D Stickman Shorts (Free)"
description: "Make viral Rick's Clips style 3D background + 2D stickman Shorts free using Google Antigravity, 5 agent skills, and Three.js—no Blender required."
cardDescription: "Build Rick's Clips style 3D rooms with 2D stickman animations for free in Google Antigravity using Three.js, 5 skills, and a 10-second demo workflow."
badge: "New · Free"
metaBadge: "3D ANIMATION GUIDE"
coverClass: "amber-art"
coverEyebrow: "3D Shorts · Antigravity"
coverTitle: "3D Stickman Shorts"
tags:
  - "3D Animation"
  - "5 Steps"
  - "8 min read"
stepsSummary:
  - "Open Google Antigravity with Gemini 4 Neon and install the 5 required skills"
  - "Download the Google Drive resource pack and collect 2–3 reference Shorts"
  - "Generate a 10-second audio demo first, then scale into a monetizable series"
readTime: "8 min read"
prevGuide:
  href: "/guides/premium-prompts-for-website"
  label: "Premium Prompts for Website"
nextGuide:
  href: "/"
  label: "Back to Sooraj 3D Home"
faqSchema:
  - question: "Do I need Blender or an expensive graphics card to make 3D stickman Shorts?"
    answer: "No. By pairing Google Antigravity (free plan with Gemini 4 Neon) with Three.js and the 5 workflow skills below, the AI writes and verifies the 3D room, lighting, camera angles, and 2D stickman animation directly in code."
  - question: "Are 3D stickman Shorts built with Antigravity and Three.js monetizable on YouTube?"
    answer: "Yes. Because you generate your own original 3D scenes, lighting, scripts, and animations from code rather than re-uploading someone else's clips, the output is 100% original content eligible for Shorts AdSense, Creator Rewards, and sponsorships."
---

<div class="callout info">
  <b>Resource Pack &amp; Video Walkthrough</b>
  Download the complete style guide, reference pack, and starter files from the <a href="https://drive.google.com/file/d/1ab3CHWhpVfLaF4MxMfUOCG2QiIs4Ju9E/view?usp=sharing" target="_blank" rel="noopener noreferrer">Google Drive Resource Pack</a>. The full YouTube video walkthrough will be embedded right here once published.
</div>

## STEP 01 — Why the 3D Room + 2D Stickman Style Works

Simple **3D background + 2D stickman** Shorts—like the Rick's Clips style—regularly pull millions of views without months of Blender modeling or burning paid coding credits. Two mechanics drive the growth and monetization:

1. **Instant Scroll-Stopper:** When viewers scroll past realistic 3D room lighting paired with expressive 2D stickman characters acting out a story, retention and replay rates jump immediately.
2. **100% Original Content:** Instead of clipping or re-uploading existing videos, you generate your own 3D environment, camera cuts, audio, and animation in code—keeping your channel eligible for **YouTube Shorts AdSense**, **TikTok Creator Rewards** (with 60+ second stories), and **brand sponsorships / affiliate links**.

## STEP 02 — Setup Google Antigravity, Gemini 4 Neon & 5 Skills

Download and open [Google Antigravity](https://antigravity.google) on your computer, then create a **new, dedicated project folder** for your stickman series so references, scripts, and generated scenes stay organized.

Inside Antigravity, select **Gemini 4 Neon** as your model—it is available on the free tier, responds quickly, and avoids burning through credits while iterating on scenes.

Next, install these **5 Antigravity skills** in your workspace so the agent can code Three.js scenes, study reference frames, reverse-engineer pacing, direct camera motion, and visually test its own renders:

1. **Three.js Skills** — [github.com/CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) — Builds the 3D room, props, shaders, lighting, and camera setup in code.
2. **Watch** — [github.com/bradautomates/claude-video (`skills/watch`)](https://github.com/bradautomates/claude-video/tree/main/skills/watch) — Lets your AI agent inspect reference videos frame-by-frame with synced timing.
3. **REA Video** — [github.com/JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) — Reverse-engineers viral videos shot-by-shot to extract pacing, cuts, and visual structure.
4. **Shot Director** — [github.com/AustinZ21/cinematic-skills](https://github.com/AustinZ21/cinematic-skills) — Applies real cinematic camera framing, start/end positions, and smooth movement.
5. **Webapp Testing** — [github.com/anthropics/skills (`skills/webapp-testing`)](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) — Allows the agent to open, screenshot, and test its own rendered scenes to catch visual glitches before export.

<!-- code: terminal · quick skill install commands -->
```bash
# Install the core skills into your project workspace
npx skills add https://github.com/CloudAI-X/threejs-skills
npx skills add https://github.com/bradautomates/claude-video --skill watch
npx skills add https://github.com/JuneYaooo/rea-video
npx skills add https://github.com/AustinZ21/cinematic-skills
npx skills add https://github.com/anthropics/skills --skill webapp-testing
```

## STEP 03 — Collect References & Download the Resource Pack

A short one-line text prompt will only give generic results. Teach the agent the exact visual style first:

1. Download the ready-made style guide and starter files from the [Google Drive Resource Pack](https://drive.google.com/file/d/1ab3CHWhpVfLaF4MxMfUOCG2QiIs4Ju9E/view?usp=sharing).
2. Download **2 to 3 viral stickman Shorts** in the exact style you want to replicate and place them inside a `references/` folder in your project (along with screenshots or a frame contact sheet).
3. Use a **Reverse Engineer Any Style (REAS)** prompt to lock in the visual rules before generating your first scene:

<!-- code: prompt · reverse engineer any style (reas) -->
```text
Study the downloaded videos and contact sheet inside my references/ folder using the watch and rea-video skills.
Document the exact style rules into a Markdown style guide covering:
1. Environment & Props: 100% realistic 3D room/world with depth, soft shadows, and atmospheric lighting.
2. Characters: Crisp 2D stickman characters positioned cleanly inside the 3D world with natural scale, contact shadows, and expressive poses.
3. Camera & Pacing: Match shot duration, camera angles, zoom speed, and cut rhythm 1-to-1 with the reference contact sheet.
```

## STEP 04 — Generate a 10-Second Test Demo First

<div class="callout warn">
  <b>Do not generate a full 60-second video on your first try</b>
  Always test your setup with a 10-second demo first. Once the 3D lighting, stickman proportions, and camera cuts match the style, scaling up to 30–60 seconds takes a fraction of the time.
</div>

Attach your **`.md` / PDF style guide** and **`references/` folder** inside Antigravity chat with **Gemini 4 Neon** selected, then run this prompt:

<!-- code: prompt · 10-second demo with audio -->
```text
Study the attached style guide and my references/ folder carefully.
Using Three.js and Shot Director, build a 10-second vertical (9:16) demo scene with audio in this exact 1-to-1 style:
- Realistic 3D room environment with proper depth and warm/moody lighting.
- Expressive 2D stickman character reacting naturally inside the 3D space.
- Verify the rendered frames with webapp-testing so there are zero clipping, lighting, or layout errors.
```

If any moment feels stiff or slow after previewing, tweak it with a direct follow-up prompt instead of starting over:

<!-- code: prompt · quick shot refinement -->
```text
In Shot 2, make the stickman's reaction much more expressive and speed up the camera push-in by 30% to match the punchline beat.
```

## STEP 05 — Lock Your Template & Launch a Viral Shorts Series

Once your 10-second demo matches the Rick's Clips look, turn that working build into a repeatable content pipeline:

1. **Lock Your Base Template:** Save the working Three.js room, lighting rig, and stickman rig. For Episode 2 and beyond, you only swap the story script and camera cues—the visual look is already dialed in.
2. **Write Punchy 30–50 Second Stories:** Hook viewers in the first 2 seconds with relatable setups (*"POV: When you try to save $1..."*, *"Never Trust This Type of Friend"*, or *"What Happens If..."*).
3. **Iterate Shot-by-Shot:** Refine timing, expressions, and audio beats directly in Antigravity chat before final recording/export.
4. **Publish Consistently Across Platforms:** Upload **3 to 5 Shorts per week** to YouTube Shorts, Instagram Reels, and TikTok. Recurring stickman characters and consistent 3D room lighting build instant feed recognition—driving followers, ad revenue, and sponsor inquiries.

## CHECKLIST — Stickman Short Production Checklist

<ul class="checklist">
  <li>Dedicated project folder created in <a href="https://antigravity.google" target="_blank" rel="noopener noreferrer">Google Antigravity</a> with <strong>Gemini 4 Neon</strong> selected</li>
  <li>All <strong>5 skills</strong> installed (<code>threejs-skills</code>, <code>watch</code>, <code>rea-video</code>, <code>cinematic-skills</code>, <code>webapp-testing</code>)</li>
  <li>Style guide &amp; assets downloaded from the <a href="https://drive.google.com/file/d/1ab3CHWhpVfLaF4MxMfUOCG2QiIs4Ju9E/view?usp=sharing" target="_blank" rel="noopener noreferrer">Google Drive Resource Pack</a> and 2–3 reference Shorts placed in <code>references/</code></li>
  <li>10-second 9:16 test demo verified visually with audio before generating full 30–60s episodes</li>
  <li>Template saved for fast multi-episode production across YouTube Shorts, Reels, and TikTok</li>
</ul>
