---
version: alpha
name: Dark-Gold Storytelling — Frame (video / frame layer)
description: >
  Dedicated Dark-Gold Parable & Motivational Storytelling frame preset inspired by viral
  2D vector narrative reels: obsidian night ground (#12100E), warm walnut architecture (#1B1713),
  volumetric SVG gradient overhead spotlighting (zero blur / zero mix-blend-mode), parchment
  plaques (#EAE2CE), coral depletion warnings (#E56B55), rim-lit cream-and-gold rigged 2D SVG
  characters (#F5F0E6 + #E5A93C), and literary Vietnamese-safe Lora serif captions with gold
  keyword emphasis.
unit: the frame — 1080×1920 (9:16) primary; 1920×1080 (16:9) documented
principle: single evolving visual metaphor · volumetric SVG light · WCAG AA/AAA contrast · zero emoji
---

# Dark-Gold Storytelling — Frame (Narrative / Parable Edition)

## Overview

**Dark-Gold Storytelling (`dark-gold-story`)** is an explicit optional theme (separate from default `creative-mode`) designed for psychological parables, motivational stories, habit/productivity narratives, and character-driven `9:16` Shorts/Reels/TikTok (with `16:9` horizontal support).

Instead of bright paper grids, every frame uses an **obsidian night stage (`#12100E`)**, **layered architectural silhouettes (`#1B1713` / `#26201A`)**, **volumetric overhead SVG `<linearGradient>` spotlights**, **rim-lit minimalist 2D characters (`#F5F0E6` fill + `#E5A93C` gold rim stroke)**, **transparent SVG glass cylinders / rising-or-draining metaphors**, and **literary serif captions (`Lora`)** with **Gold (`#E5A93C`)** keyword accents.

---

## Palette & WCAG AA/AAA Contrast Matrix (100% Verified)

| Role | Name | Hex | Contrast & Usage Rule |
|---|---|---|---|
| Ground (Main) | `obsidian` | `#12100E` | Primary dark room canvas (`100%` of scenes) |
| Architecture 1 | `walnut` | `#1B1713` | Back walls, cabinets, bookshelves, desk surfaces |
| Architecture 2 | `umber` | `#26201A` | Foreground counter trim, drawer outlines, window frames |
| Primary Text / Char | `cream` | `#F5F0E6` | Narrative serif captions & character body fill (`15.8:1` AAA on `#12100E`) |
| Accent 1 (Hero Gold) | `gold` | `#E5A93C` | Keyword highlights, rim-light stroke, `DAY` badges, chart strokes (`8.9:1` AAA on `#12100E`; pair with `#12100E` ink when used as button background) |
| Accent 2 (Climax) | `gold-bright` | `#F2C14E` | Climax sunburst rays, `+1%` callouts, glowing eyes (`11.1:1` AAA on `#12100E`) |
| Plaque Ground | `parchment` | `#EAE2CE` | Vintage rounded label plaques (`RICE`, `COMFORT ZONE`, `HŨ GẠO`, `VÙNG AN TOÀN`) — ALWAYS pair with `bronze-ink` `#3B2808` (`10.8:1` AAA) & `2.5px` `#C8922A` border |
| Accent 3 (Warning) | `coral-warn` | `#E56B55` | `TOO HIGH` ruler brackets, `NO GROWTH` alerts, low `STRENGTH` gauge (`5.8:1` AA on `#12100E`) |
| Secondary Label | `muted-sand` | `#C7BEB0` | Secondary ruler ticks, brackets, muted annotations (`9.6:1` AAA on `#12100E` — NEVER use dim grey `< #8F877B` for text) |

---

## Shapes, Softly Rounded Corners & Lighting Rules

1. **Softly Rounded 4 Corners Everywhere (NEVER sharp `0px` corners):**
   - End-card / featured story cards & stage frames: **`18px–24px`**.
   - Vintage plaques (`RICE`, `COMFORT ZONE`), `DAY` counters, `STRENGTH` meter tracks, `NO GROWTH` badges: **`10px–16px`**.
   - Action pills (`+ Follow`, `Following`, `TRAINING`, `MORNING RUN`): **`999px`**.
2. **Fast-Capture Safe Volumetric Spotlight (Zero `blur`, Zero `mix-blend-mode`):**
   - Build overhead pendant cones using SVG `<polygon>` or `<path>` filled with `<linearGradient>` (`#E5A93C` `stop-opacity="0.24"` at lamp down to `stop-opacity="0"` at floor) + optional `<radialGradient>` floor pool (`stop-opacity="0.18"` → `0`).
   - **NEVER use CSS `filter: blur(...)` or CSS `mix-blend-mode`** on scene elements so HyperFrames `--experimental-fast-capture` (`drawElementImage`) stays active and fast.
   - **Deep Top-Lit Chiaroscuro & 2-Layer Glass Depth:** For tall containers like rice/grain jars, keep only the top ~20% brightly illuminated (`#FAF2DC` → `#AE9C78`) and fall off rapidly into deep warm shadow (`#362D22` → `#191511`) across the lower 60%. Always split glass containers into a **back rim/wall behind the subject** and a **front curved rim + specular sheen in front of the subject**.
   - **Box-Free Floating Serif Captions:** Reveal `Lora` `700` words **word-by-word** synced to Whisper timestamps, floating cleanly without ugly bordered rectangles, using layered dark `text-shadow` (`0 2px 6px #000, 0 5px 18px rgba(0,0,0,0.92)`) over shadowed canvas areas (never placing naked text directly over bright highlights).

---

## Typography, Vietnamese Diacritics & Zero-Emoji Contract

- **Narrative Captions & Vintage Plaques:** `Lora` (`600`, `700`, `line-height: 1.30`, Vietnamese + Latin local `.woff2` subsets loaded via `@font-face` inside `<template><style>` with `font-display: block`). Safe for all stacked Vietnamese uppercase/lowercase diacritics (`Ể, Ằ, Ấ, Ứ, Ộ`).
- **UI Pills, Status Badges & Labels:** `Be Vietnam Pro` (`600–800`, `line-height: 1.16`).
- **Counters (`DAY 01 → DAY 120`, `+1%`):** `JetBrains Mono` (`700–800`) or `Lora` (`700`, `font-variant-numeric: tabular-nums`).
- **Zero Unicode Emoji:** NEVER use Unicode emoji (`✓`, `👑`, `✨`, `🌙`, `📱`) — Chromium on Windows renders fallback/monochrome glyphs inconsistently. Always draw crowns, checkmarks, moons, stars, phones, and notifications as crisp inline `<svg>`.

---

## Rigged 2D Storytelling, Hybrid Puppet Craft & TikTok Safe Zone (`1080×1920 @ 60fps`)

1. **Follow `character-puppet-rig` & `motion-design` (Zero MS-Paint Primitives):**
   - Render at **`60fps`** for smooth physical motion.
   - **NEVER** hand-code animals, detailed rooms, sofas, or complex organic objects out of raw `<circle>`/`<ellipse>`/`<rect>` primitives.
   - Use **Clean Environment Plates + Chroma-Despilled Pose Sprites (`image-generator` + `cv2` green-spill suppression)** for rich storybook characters & rooms, **Multi-Bone Kinematic Humanoid SVG Rigs** (`pelvis -> torso -> head` + 2-segment arms/legs with joint caps at exact `(0,0)` origins) for expressive stick-figure acting/running/climbing, or **Lottie (`window.__hfLottie`)** when using vector exports.
   - Drive every move with Disney principles: crouch anticipation, parabolic arc, impact squash-and-stretch, particle splash bursts, sinusoidal walk/run cycles, and breathing idle.

1. **Continuous Evolving Central Metaphor:**
   - Anchor Acts 1–2 around one evolving centerpiece (e.g., translucent SVG glass cylinder with dynamic fill level, rising/sinking grain surface ellipse, ghosted past-state silhouette, expanding measurement brackets, depleting strength meter, and changing moon phases in the night window).
   - Transition seamlessly into Act 3 (human equivalent inside an invisible glass cylinder: sofa, desk, glowing phone, progressive SVG cobwebs) and Act 4 (`+1%` rapid action montage → physical climb-out climax with rotating golden sunburst → interactive cursor-click `+ Follow` → `Following` end card).
2. **GSAP Seek-Safe & `svgOrigin` Discipline:**
   - Exactly `1` paused GSAP timeline per sub-composition registered on `window.__timelines`.
   - Zero CSS `transform` on any GSAP-animated element; initialize positions with `tl.set(..., 0)` or `tl.fromTo(...)`.
   - Draw all rotating limbs, tails, starburst rays, and pointers around native SVG `(cx, cy)` coordinates and pass explicit `svgOrigin: "cx cy"` on every rotation tween (`rotation_pivot_drift = 0`).
   - Tag overlapping/ghosted layers with `data-layout-allow-overlap data-layout-allow-occlusion` (and `data-layout-allow-overflow` on camera-pan/sunburst containers).
3. **TikTok / Shorts `9:16` Safe Zone (`1080×1920`):**
   - Keep main action, plaques, counters, and captions inside `y: 160..1440px`, `x >= 120px`, leaving `y: 1440..1920px` clear of key text and avoiding the bottom-right `320px` engagement column (`x > 760px` below `y = 840px`) for critical HUD labels.
