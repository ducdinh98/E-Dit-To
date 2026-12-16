---
version: alpha
name: Creative Mode Noel — Frame (video / frame layer)
description: >
  Dedicated Christmas / Holiday editorial frame theme built on Creative Mode's Neo-Brutalist DNA:
  warm snow-cream paper (#F7F2E8), deep pine-ink borders (#14231B), crimson berry (#C62828),
  evergreen pine (#145A32), holiday gold (#F2B705), and frost ice blue (#D6EAF8), with softly
  rounded 4 corners, crisp geometric SVG holiday motifs, and deterministic gentle snowfall.
unit: the frame — 1920×1080 primary; 1080×1920 (9:16) and 1:1 documented
principle: festive clarity · soft rounded geometry · WCAG AA contrast · numbers come from the script

colors:
  snow: "#F7F2E8"
  snow-2: "#EAE0CF"
  ink: "#14231B"
  ink-2: "#243B2E"
  crimson: "#C62828"
  crimson-dark: "#9B1C1C"
  pine: "#145A32"
  pine-bright: "#1E7A46"
  gold: "#F2B705"
  gold-text: "#8A5E00"
  frost: "#D6EAF8"

typography:
  # — reading ramp (px @ 1920, with cqw) —
  body-lg:     { fontFamily: "Be Vietnam Pro", px: 28, cqw: 1.46, weight: 600, lineHeight: 1.35 }
  body-md:     { fontFamily: "Be Vietnam Pro", px: 24, cqw: 1.25, weight: 600, lineHeight: 1.3 }
  mono-label:  { fontFamily: "JetBrains Mono", px: 24, cqw: 1.25, weight: 700, tracking: "0.06em", upper: true }
  mono-kicker: { fontFamily: "JetBrains Mono", px: 22, cqw: 1.15, weight: 800, tracking: "0.14em", upper: true }
  table-head:  { fontFamily: "Be Vietnam Pro", px: 28, cqw: 1.46, weight: 900, upper: true }
  # — display / hero ramp (Vietnamese diacritic-safe, cqw-first) —
  step-title:  { fontFamily: "Be Vietnam Pro", px: 34, cqw: 1.77, weight: 900, lineHeight: 1.15, upper: true }
  badge-label: { fontFamily: "Be Vietnam Pro", px: 28, cqw: 1.46, weight: 900, upper: true }
  marker:      { fontFamily: "Be Vietnam Pro", cqw: 2.4, weight: 900, lineHeight: 1.16, upper: true }
  stamp-num:   { fontFamily: "Archivo Black",  cqw: 2.2, weight: 400, lineHeight: 1.0 }
  stat-num:    { fontFamily: "Archivo Black",  cqw: 6.4, weight: 400, lineHeight: 0.92 }
  step-num:    { fontFamily: "Archivo Black",  cqw: 7.0, weight: 400, lineHeight: 0.90 }
  display-head:{ fontFamily: "Be Vietnam Pro", cqw: 4.2, weight: 900, lineHeight: 1.15, tracking: "-0.02em", upper: true }
  display-lg:  { fontFamily: "Be Vietnam Pro", cqw: 6.8, weight: 900, lineHeight: 1.15, tracking: "-0.02em", upper: true }
  display-xl:  { fontFamily: "Be Vietnam Pro", cqw: 9.2, weight: 900, lineHeight: 1.14, tracking: "-0.02em", upper: true }
  display-hero:{ fontFamily: "Be Vietnam Pro", cqw: 11.5,weight: 900, lineHeight: 1.12, tracking: "-0.02em", upper: true }

spacing:
  frame-pad: "3.3cqw"        # 64px chrome gutter @1920
  content-gutter: "5cqw"     # 96px content gutter @1920
  grid-gap: "1.5cqw"         # 28px
  cell-pad: "1.7cqw"         # 32px

components:
  frame-chrome:
    typography: "{typography.mono-label}"
    placement: "OMITTED on motion videos (especially 9:16 vertical and narrated videos); keep top and bottom canvas zones clean."
    rounded: "0"
    shadow: "none"
    description: "Do NOT render .cm-topbar or .cm-footer on motion videos."
  stat-cell:
    backgroundColor: "{colors.crimson} · {colors.pine} · {colors.gold} · {colors.frost} · {colors.snow}"
    textColor: "{colors.snow} on crimson/pine · {colors.ink} on gold/frost/snow"
    border: "4px solid {colors.ink}"
    rounded: "16px"
    padding: "{spacing.cell-pad}"
    typography: "{typography.stat-num} + {typography.mono-label}"
    shadow: "none"
    description: "Flat festive stat tile with softly rounded 4 corners (16px)."
  step-card:
    backgroundColor: "{colors.snow} · {colors.frost} · {colors.gold} · {colors.pine}"
    border: "4px solid {colors.ink}"
    rounded: "18px"
    padding: "{spacing.cell-pad}"
    typography: "{typography.step-num} + {typography.step-title} + {typography.body-md}"
    shadow: "6px 6px 0 {colors.ink}"
    description: "Pine-ink bordered card with softly rounded 4 corners (18px); step sequences alternate snow/frost/gold and END on evergreen pine."
  marker-block:
    backgroundColor: "{colors.gold} or {colors.crimson}"
    textColor: "{colors.ink} on gold · {colors.snow} on crimson"
    border: "5px solid {colors.ink}"
    rounded: "20px"
    typography: "{typography.marker}"
    shadow: "10px 10px 0 {colors.crimson}, 10px 10px 0 3px {colors.ink}"
    description: "The one hard-offset featured callout per frame (softly rounded 20px)."
  broll-window:
    backgroundColor: "{colors.ink}"
    border: "5px solid {colors.ink}"
    rounded: "20px"
    shadow: "10px 10px 0 {colors.crimson}, 10px 10px 0 3px {colors.ink}"
    description: "Framed B-Roll / Press window (65%–82% on 16:9; non-crop subject framing, max 1–2 concise corner pills; horizontal press/tweets use object-fit: contain with animated holiday-gold yellow highlighter sweep across spoken headlines/passages, separate footer strip below and zero stickers overlapping text), optional subtle 10px candy-cane top accent bar inside frame."
  kicker-block:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.snow}"
    typography: "{typography.mono-kicker}"
    padding: "8px 16px"
    rounded: "12px"
    description: "Inverted pine-ink eyebrow chip (12px rounded corners)."
  badge-rotated:
    backgroundColor: "{colors.gold}"
    border: "4px solid {colors.ink}"
    typography: "{typography.badge-label}"
    rounded: "12px"
    transform: "rotate(-4deg)"
    description: "Rotated price-slash / gift-tag badge (-4deg) with optional inline SVG star."
  pill-badge:
    backgroundColor: "{colors.snow}"
    border: "3px solid {colors.ink}"
    rounded: "999px"
    typography: "{typography.mono-label}"
    description: "Full pill chip (999px) — ideal for NOEL 2026 / GIÁNG SINH RỘN RÀNG / QUÀ TẶNG tags."
  holiday-ribbon:
    backgroundColor: "repeating-linear-gradient(-45deg, #C62828 0 14px, #F7F2E8 14px 28px)"
    height: "10px"
    border: "bottom 3px solid {colors.ink}"
    description: "Crisp flat candy-cane strip (zero blur/glow) used sparingly at the top edge of featured promo/gift cards."
  stamp:
    backgroundColor: "{colors.crimson}"
    border: "4px solid {colors.snow}"
    size: "~18cqw"
    rounded: "18px"
    transform: "rotate(-6deg)"
    typography: "{typography.stamp-num}"
    description: "Closing holiday wax-seal stamp rotated -6deg on the Evergreen Pine plate."
  comparison-table:
    backgroundColor: "{colors.snow-2}"
    border: "4px solid {colors.ink}"
    rule: "3px solid {colors.ink}"
    rounded: "18px"
    typography: "{typography.table-head} + {typography.body-md}"
    shadow: "none"
    description: "Pine-ink head row with snow labels; frost/crimson/pine column-fill variants."
  noel-snow-layer:
    opacity: "0.28–0.45"
    elements: "12–18 geometric 6-point <svg> snowflakes & crisp winter dots"
    description: "Deterministic GSAP-driven snowfall drift behind foreground cards; pointer-events none; never covers faces or dense text."
---

# Creative Mode Noel — Frame (Christmas / Holiday Edition)

## Overview

**Creative Mode Noel** preserves 100% of Creative Mode's bold Neo-Brutalist editorial clarity — flat ink-bordered geometry, zero blur, zero soft gradients, one hard offset shadow per scene, strict Squint Test hierarchy — and dresses it in a refined, modern **Scandinavian Christmas Editorial** palette designed specifically for December videos, gift guides, year-end reviews, documentaries, and Noel promotions.

Instead of clichéd dark gradients or cluttered clipart, every frame pairs **warm snow-cream paper (`#F7F2E8`)** with **deep pine-ink lines (`#14231B`)**, accented selectively by **Crimson Berry (`#C62828`)**, **Evergreen Pine (`#145A32`)**, **Holiday Gold (`#F2B705`)**, and **Frost Ice Blue (`#D6EAF8`)**.

---

## Palette & WCAG AA Contrast Matrix (100% Verified)

| Role | Name | Hex | Contrast & Usage Rule |
|---|---|---|---|
| Ground (Main) | `snow` | `#F7F2E8` | Warm snow-cream background for 80%+ scenes |
| Ground (Alt / Card) | `snow-2` | `#EAE0CF` | Winter parchment secondary cards & tables |
| Ink / Borders | `ink` | `#14231B` | Deep pine-black borders (`4px–5px`), main headlines (`14.5:1` on `snow`) |
| Accent 1 | `crimson` | `#C62828` | Featured hard shadow, sale prices, holly berries (`5.06:1` with `#F7F2E8` — passes AA small text!) |
| Accent 2 (Closing) | `pine` | `#145A32` | Full-bleed ground for final verdict/outro plate (`7.42:1` AAA with `#F7F2E8`); bright leaves use `#1E7A46` (`4.83:1`) |
| Accent 3 | `gold` | `#F2B705` | Gift tags, stars, active karaoke word, highlight badges — **ALWAYS pair with `#14231B` ink (`8.89:1` AAA)** |
| Accent 3 (Text on Snow) | `gold-text` | `#8A5E00` | Use ONLY if dark gold numbers/labels sit directly on `#F7F2E8` (`5.1:1`) |
| Accent 4 | `frost` | `#D6EAF8` | Winter cold/calm neutral column, secondary cards — **ALWAYS pair with `#14231B` ink (`12.9:1` AAA)** |

**Rationing Rule:** Use **2–3 accents per frame** (never all four accents at once). Reserve full-bleed `pine` (`#145A32`) for the Closing Plate.

---

## Shapes, Borders & Hard Depth

- **Softly rounded 4 corners everywhere (NEVER sharp `0px` corners):**
  - Large motion frames, featured cards & `.cm-broll-window`: **`16px–24px`** (standard `20px`).
  - Text cards, stat cells, badges, comparison tables & meter tracks: **`12px–16px`**.
  - Pills (`.cm-pill`): **`999px`**.
- **Borders:** Crisp `4px–5px solid #14231B`.
- **Hard offset shadows (zero blur):**
  - Featured focal block (MAX `1` per scene): `box-shadow: 10px 10px 0 #C62828, 10px 10px 0 3px #14231B`.
  - Secondary cards / SVG groups: `6px 6px 0 #14231B` or flat contrast.

---

## Holiday SVG Motifs & Motion Rules (Code-Only, Zero Emoji)

1. **No Emoji Ever:** Never use Unicode emojis (`🎄`, `🎅`, `🎁`, `❄️`, `🇻🇳`, `✓`, `⚡`) — Windows Chromium renders many poorly or inconsistently. Build crisp inline `<svg>` motifs with `#14231B` `3px–4px` strokes instead.
2. **Signature Noel Vector Motifs (Light & Geometric):**
   - **Gentle Deterministic Snowfall (`.noel-snow-layer`)**: 12–18 `<svg>` 6-point geometric snowflakes & frost dots animated slowly along `y`/`x` on the GSAP timeline (`opacity: 0.25–0.45`, always behind text/B-roll).
   - **Holly Sprig Corner Accent**: Minimal 2-leaf `#1E7A46` pine cluster + 3 `#C62828` berries tucked neatly on a badge or card corner.
   - **Candy-Cane Header Strip**: Crisp `10px` crisp-edged diagonal stripe (`#C62828` / `#F7F2E8`) only on 1 featured promo/gift container per scene.
   - **4-Point Gold Star (`#F2B705`) & Ribbon Bow**: Used sparingly to punctuate a deal slam or gift reveal.
3. **`60+` Universal Visual Metaphor Archetypes — Holiday Adaptations (`Continuously Expanding`):**
   Every scene still selects from the **`60+` Visual Metaphor Archetypes (`#1–#60+` in `creative-mode/FRAME.md`, grouped into `7` Thematic Families)** — occupying `70%–80%` visual weight (`35%–45%` breathing space, max `6–12` words total per frame, never repeating the same archetype twice in a row), styled cleanly with Noel flavor where relevant — AND proactively invents `2–4` domain-specific new archetypes/overlays per new video topic (persisting reusable ones into `creative-mode/FRAME.md`):
   - `svg-pipeline-machine` (`#1`) → Santa Workshop Conveyor / Gift QC Archway (`ĐẠT ✓` / `LOẠI ✕`)
   - `card-sorter-meter` (`#2`) → Naughty-vs-Nice / Worth-Buying Gift Sorter + Festive Thermometer Gauge
   - `svg-cross-section` (`#3`) → 3-Floor Holiday Workshop Cut-Away or Device Hardware X-Ray wrapped in crisp pine-ink framing
   - `balance-scale-vs` (`#5`) → Gift-Tag Price Slash / Voucher Scissors + Winter Balance Scale
   - `waffle-grid-proportion` (`#17`) → 100-Tile Advent Calendar Grid sweeping across in Crimson/Pine
   - `odometer-slot-ticker` (`#18`) → Year-End Counter / Holiday Sale Price Odometer
   - `detective-evidence-board` (`#24`) → Red Ribbon String Evidence Board (`#C62828` dashed/solid SVG connectors)
   - New V2 highlight adaptations (`#29–#60`): `hydraulic-press-forge` (`#30`) Holiday Sale Pressure Forge, `vault-combination-lock` (`#34`) Gift Vault Unlock, `trojan-gift-unmask` (`#37`) Booby-Trapped Holiday Promo Box, `comfort-jar-breakout` (`#59`) 2-Layer Snowglobe/Jar Breakout, `trophy-podium-ceremony` (`#60`) Year-End Top 3 Podium
   - Plus all remaining `#4–#58` archetypes (`svg-dataviz-chart`, `constellation-flowchart`, `ui-cursor-simulator`, `spatial-timeline-domino`, `geo-map-radar`, `physics-stress-test`, `overwhelm-to-clarity`, `evidence-clipping-receipt`, `spatial-pan-stations`, `zoom-out-workspace-reveal`, `transcript-scroll-artifact-reveal`, `funnel-sankey-flow`, `iceberg-surface-vs-depth`, `split-wipe-loupe`, `exploded-layer-stack`, `panel-edit-live-sync`, `ticker-takeover-collision`, `character-dossier-card`, `acquisition-tree-merge`, `fixed-anchor-cycle`, `chat-debate-thread`, `interlocking-gear-train`, `newtons-cradle-momentum`, `pendulum-metronome-swing`, `centrifuge-core-separator`, `shield-dome-deflector`, `house-of-cards-jenga`, `time-bomb-fuse-countdown`, `leaky-bucket-reservoir`, `tug-of-war-rope`, `magnet-polar-attraction`, `candlestick-shockwave-tape`, `auction-gavel-pricetag`, `oscilloscope-pulse-monitor`, `prism-spectrum-split`, `microscope-petri-zoom`, `thermal-heatmap-scan`, `syringe-antidote-inject`, `neural-synapse-network`, `git-branch-timeline-fork`, `cloud-client-packet-loop`, `tetris-block-packing`, `chessboard-tactical-move`, `compass-gyro-wayfinder`, `crossroads-signpost-choice`, `lighthouse-fog-beam`, `megaphone-ripple-echo`, `puppet-strings-control`).

---

## Two-Tier Scene Architecture (Same as Standard Creative Mode V2)

1. **Tier 1 — B-Roll, Press & Articles *(Clean, Large, Zero Clutter + Animated Yellow Highlighter)*:**
   - Media/B-roll frame occupies **`65%–82%`** of canvas (never crop main subject); allow at most **`1–2`** concise corner pills outside faces/products.
   - **Horizontal press / webpage / tweet screenshots MUST use `object-fit: contain`** on a clean paper/white card inside the rounded frame — **never `object-fit: cover` cropping text sides**, and **never overlay stickers, videos, or rotated badges on top of headlines**; place any Vietnamese summary text in a dedicated footer strip below the image.
   - **Mandatory Press Yellow Highlighter Sweep:** Highlight the exact headline or sentence/figure referenced in narration with an animated holiday-gold band (`#F2B705`, `border-radius: 4px–6px`, `data-layout-allow-overlap data-layout-allow-occlusion`) sweeping left-to-right via GSAP `clipPath` (`t >= start_of_phrase + 0.05s`); inspect the image via `read_file` to measure exact line coordinates and verify alignment on `hyperframes snapshot` settled frames.
2. **Tier 2 — `Full 100% Motion` *(5-Layer 2.5D Stage + `2.5D Cel-Shaded Cutout Puppet Rigging (60fps)` + `24+` Interactive SVG Overlays — Minimal Text)*:**
   - **2.5D Cel-Shaded Cutout Puppet Rigging (`60fps` — Ban BOTH MS-Paint Primitives AND Static Monolithic Bobbing PNGs):** Never draw machines/props/animals out of raw `<rect>/<circle>` boxes, and **NEVER leave a single merged PNG merely bobbing across `> 6–10s`**. Always generate/separate **isolated moving cutout parts** via `image-generator` on pure `#FFFFFF` white background (pine-ink `#14231B`, `6–8px` closed outlines, 2-tone cel-shaded isometric depth, **0 text inside images**) → extract clean RGBA via `scripts/extract-cm-illustrations.py` (passing `--hollow` **ONLY** for true hollow frames/cages/gates so solid glossy highlights & interior cards stay intact, plus `--split-islands` when separating multi-part sheets; inspect `illos_qa.png` on BOTH `#F7F2E8` & `#145A32` via `read_file`) → drive real internal physics at `60fps` GSAP (`x/y/scale/rotation` sub-pixel transforms, `immediateRender: false` + `tl.set(..., {autoAlpha:0}, 0)` for mid-scene sparks/flashes, `>= 31px` badges when stage scales down). Keep **`max 6–12` words total per frame** (`1` focal number/title + `0–2` micro-tags, `0` bullet lists, `35%–45%` breathing room).
   - **5-Layer Stage Stack + `8` Living Idles + `24+` Interactive SVG Overlays + `7` Camera 2.5D Moves + `4` Pivot/Coupled Kinematic Rules (`svgOrigin: "cx cy"` / `FK "0 0"`):** Combine Multi-Pose Sprites & Multi-Part Illustrated Rigs with `8` physical Living Idles, `24+` overlaid SVG modules (blinking LEDs, parabolic coins/sparks, laser beams, puffing valve steam, gauges, concentric ripples), and `7` 2.5D camera moves (`0%` CSS blur). Use explicit `rx = ry = height / 2` on SVG `<rect>` pills (never `rx="999"`).
   - **Optional Blends (`6` Style Mix-Ins):** *Blueprint X-Ray Inset* (`#071426` CAD panel inside `16px–20px` rounded frame), *Red Ribbon Editorial Collage*, *Thermal/Oscilloscope HUD*, *2.5D Isometric Diorama*, *Multi-Bone Puppet & Lottie Theatre*, or *3D Stylized Matte (Three.js offline `vendor/three.min.js`, `preserveDrawingBuffer: true`, `HemisphereLight + DirectionalLight`, synced via GSAP `onUpdate` — never `requestAnimationFrame`)*.

---

## Video Guardrails (Vietnamese, Fonts, SVG Pivots, B-Roll & Hardware Render)

- **Vietnamese Typography & Sub-Composition `@font-face`:** Embed `@font-face` (`font-display: block`) for local `Be Vietnam Pro` (`600–900`, uppercase `line-height: 1.14–1.20` + adequate `padding-top`) and `JetBrains Mono` (`700–800`) directly **inside each sub-composition's `<template><style>`** (as well as `index.html`) for BOTH HTML and inline `<svg>` `<text>`/`<div>` so stacked diacritics (`Ể, Ằ, Ấ, Ữ, Ộ, Ệ`) never clip or fall back.
- **Zero Unicode Emoji:** Never render any Unicode emoji (`🎄`, `🎅`, `🎁`, `❄️`, `⚡`, `✓`, `🇻🇳`) — always author crisp inline `<svg>` icons.
- **SVG Pivot Accuracy (`svgOrigin: "cx cy"`):** Draw every rotating SVG part (*gauge needles, gears, snow stars, scale arms*) directly centered on SVG `(cx, cy)` (put `translate` offsets on an outer wrapper `<g>`) and pass explicit `svgOrigin: "cx cy"` on GSAP rotation tweens (`rotation_pivot_drift = 0`).
- **HyperFrames Engine Rules:** No CSS `filter: blur(...)` on main layers; no CSS `transform` on GSAP-animated elements; attach `data-layout-allow-overflow` on intentional camera zoom/pan containers and `data-hf-media-start-basis="local"` when child `<video>` clips have `data-start > 0`.
- **No Slide Chrome & No Technical Labels:** Never render `.cm-topbar`, `.cm-footer`, or editor notes (`SHOT #`, `NOEL SCENE`, `ARCHIVE`, `EVIDENCE`, `FULL MOTION`, `CÁCH A/B`).
- **A-Roll & Talking Head Restraint:** Keep snowfall subtle (`opacity <= 0.35`) and cards in side rails (`16:9`: `x: 56..460` or `x: 1420..1864`) — **never cover the speaker's face, eyes, hands, or center subject**.
- **9:16 TikTok / Shorts Safe Zone (`1080×1920`):** Keep all key text/diagrams inside `Top y >= 160px`, `Bottom y <= 1440px` (above `~425px` subtitle zone when subtitles are present), `Left x >= 120px`, `Right top <= 960px`, `Right bottom <= 760px` (`~164px+` clear of right icons).
- **Render Hardware Default:** Render with `--gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"` (fall back to `--workers 6`/`auto` on smaller machines), and share the exact same `--frames-cache-dir` across `16:9` and `9:16` builds.
