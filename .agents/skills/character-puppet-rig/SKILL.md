---
name: character-puppet-rig
description: >-
  High-craft 2D character animation, multi-bone SVG puppet rigging, Lottie runtime integration,
  and hybrid AI-illustrated clean-plate + chroma-despilled sprite puppeteering for HyperFrames (60fps).
  Combines OpenMontage character-rigging & svg-character-animation, LottieFiles Disney 12 Principles,
  and zero-MS-Paint-primitive rules.
---

# Character Puppet Rig & Hybrid Storybook Animation (`60fps`)

> Read together with `../motion-design/SKILL.md` (Disney 12 principles, timing & easing archetypes) and `../hyperframes-animation/adapters/lottie.md`.

## 1. Ban MS-Paint Organic Primitives

- **NEVER** draw animals (rats, cats, birds), detailed room interiors (sofas, shelves, lamps, windows, rugs, coffee tables), or complex organic props out of raw `<circle>`, `<ellipse>`, and `<rect>` primitives.
- Use one of **three production-grade visual engines** instead:
  1. **Hybrid Clean Plates & Multi-Pose Sprites (`dark-gold-story` OR Neo-Brutalist `creative-mode`):**
     - **Option A — `dark-gold-story` (Dark `#12100E` Chroma Green):** Generate clean architectural plates (`bg_*.png`, zero characters, zero text) and character pose sprites on `#00FF00` via `image-generator`, then remove green spill (`scripts/extract-chroma-sprites.py`) for warm rim blending.
     - **Option B — Neo-Brutalist `creative-mode` Cutout Puppet & Multi-Part Prop/UI Rigging (`#EFE9D9` / `#136636`):** Never leave a monolithic prop/UI PNG merely bobbing across `> 6–10s`, and never substitute crude MS-Paint `<rect>/<circle>` boxes. Instead, generate isolated **moving cutout parts** (`iron_cage`, `folder_usb`, `padlock_body`, `padlock_shackle`, `clean_phone`, `floating_card`, `orb_bubble`, `lock_shield`, `radar_dish`, etc.) on **pure `#FFFFFF` white background** with **thick closed `#0F0F0F` black ink outlines (`6–8px`)**, flat Risograph/creative-mode palette fills (`#6E747C`, `#F06CA8`, `#F5C518`, `#E85A1F`, `#1F8A4C`, `#E4DCC4`), **0 gradients, 0 shadows, 0 text** inside generated images. Run `scripts/extract-cm-illustrations.py` passing `--hollow <hollow-names>` **ONLY for true hollow frames/cages/gates** (enabling enclosed neutral pure-white hole extraction `area > 55` so interior gaps punch clean transparent, while protecting glossy white highlights and cream interiors on solid orbs/cards from transparent holes!) and `--split-islands` where needed, plus anti-fringe edge blending toward `#0F0F0F`, and **visually inspect `illos_qa.png` over BOTH `#EFE9D9` cream and `#136636` green via `read_file` BEFORE coding scenes**. Drive the layered cutouts at `60fps` GSAP using pure sub-pixel `x/y/scale/rotation` transforms (`immediateRender: false` + `tl.set(..., {autoAlpha:0}, 0)` on mid-timeline flashes/sparks, separate `-pos`/`-flip` wrappers for directional flips, `clip-path` socket masking, isometric on-glass drop shadows, Disney **Squash & Stretch**, **Anticipation**, and **Parabolic Arcs**).
  2. **Multi-Bone Kinematic Humanoid SVG Puppet (`pelvis → torso → neck → head` + 2-segment limbs):**
     - Build minimalist editorial characters using **hierarchical nested `<g>` bones**, `±3px` shoulder/hip sockets + `pelvisR` hub + `(0, -120)` neck pivot, and **3-Pass Seamless Architecture** so joints NEVER show internal outline rings:
       - **`dark-gold-story` Variant:** Pass 1 `halo` (`#E5A93C`, `opacity="0.22"`), Pass 2 `rim` (`#E5A93C`, `dx=+5, dy=-2`, `opacity="0.95"`), Pass 3 `body` (borderless `#F5F0E6` / `#EAE3D5` + face/props).
       - **Neo-Brutalist `creative-mode` Variant:** Pass 1 `shadow` (`#C8BFA8`, `dx=+7, dy=+7`, `opacity="0.72"`), Pass 2 `ink` (solid `#0F0F0F`, `wAdd=+10`, continuous outer ink outline), Pass 3 `body` (borderless `#FFFFFF` / `#E4DCC4` back limbs + `#0F0F0F` face + `#F5C518` props). Drive all 3 hierarchies together via `bSel(p, bone)` at exact `(0, 0)` bone origins (`svgOrigin: "0 0"`, `rotation_pivot_drift = 0`).
  3. **Lottie / dotLottie (`window.__hfLottie` via `assets/vendor/lottie.min.js`):**
     - Load offline `lottie.min.js` + local JSON (`autoplay: false`), push players to `window.__hfLottie`, and let GSAP choreograph stage props/camera around Lottie markers.

---

## 2. Kinematic Rig Hierarchy & Pivot Rules

```text
pelvis (x, y, squat scaleY)
 └── torso (rotation at hip pivot, lean forward/back)
      ├── head (rotation at neck pivot, nod/tilt, separate eyes/mouth)
      ├── shoulderL -> upperArmL (svgOrigin shoulder) -> forearmL (svgOrigin elbow) -> handL
      └── shoulderR -> upperArmR (svgOrigin shoulder) -> forearmR (svgOrigin elbow) -> handR
 └── hipL -> thighL (svgOrigin hip) -> shinL (svgOrigin knee) -> footL
 └── hipR -> thighR (svgOrigin hip) -> shinR (svgOrigin knee) -> footR
```

- **Zero CSS `transform`** on any GSAP-animated bone.
- **CRITICAL SVG Pivot Rule — NEVER use `transformOrigin: "0px 0px"` on SVG `<g>` bones:** In GSAP (`_applySVGOrigin`), `transformOrigin: "0px 0px"` resolves relative to the top-left corner of `getBBox()`, which detaches joints (swings the spine sideways off the pelvis whenever the torso/head extends into negative `y` coordinates or round caps). Always draw each bone starting at `(0, 0)` inside `<g transform="translate(jx, jy)"><g id="bone">...</g></g>` AND initialize every bone at `t = 0` (while identity transform) with **`svgOrigin: "0 0"`** (or pass world `svgOrigin: "cx cy"` when drawn directly in stage coords).
- **SVG Clockwise Limb Sign Rule:** For `+y` downward limbs, `rotation < 0` swings toward `+x` (right/forward) and `rotation > 0` swings toward `-x` (left/back); for `-y` upward torso spine, `rotation > 0` leans forward (`+x`). Therefore, wide overhead arms or a victory `V` pose require **positive** angle on `uarm-l` (`+135°..+146°`) and **negative** angle on `uarm-r` (`-135°..-146°`). Verify every pose via `hyperframes snapshot`.

---

## 3. Disney 12-Principle GSAP Recipes (`60fps`)

1. **Parabolic Jump with Anticipation & Squash (`jumpArcWithSquash`):**
   - `t+0.00`: Crouch anticipation (`scaleX: 1.18, scaleY: 0.80`, `duration: 0.14`, `ease: "power2.in"`)
   - `t+0.14`: Launch stretch (`scaleX: 0.86, scaleY: 1.18`, `y` up with `ease: "power2.out"`, `x` linear across arc)
   - `t+peak`: Gravity drop (`y` down with `ease: "power2.in"`)
   - `t+land`: Impact squash (`scaleX: 1.24, scaleY: 0.76`, `duration: 0.08`) + particle splash burst → `elastic.out(1, 0.5)` settle to `(1, 1)`.
2. **Living Breathing Idle (`breathingIdle`):**
   - Subtle chest/body breath (`scaleY: 1.0 -> 1.032, scaleX: 1.0 -> 0.985`, `duration: 1.4`, `yoyo: true`, `ease: "sine.inOut"`, finite `repeat` matching shot duration).
3. **Sinusoidal Multi-Joint Run Cycle (`sinusoidalRunCycle`):**
   - Alternate opposite `thighL/R` (`-38°` ↔ `+42°`), bend trailing `shin` at knee (`+15°` ↔ `+72°`), counter-swing `upperArmL/R` & bent `forearm`, tilt `torso` forward (`+10°`), and bounce `pelvis` at `2×` stride frequency (`y: -14px`).
4. **2-Layer Translucent Container Depth, `<clipPath>` & SVG Capsule Pills:**
   - Always split transparent containers (glass jar, comfort cage) into **Layer A (back rim + back glass behind character)** and **Layer B (front curved rim + specular highlights + plaques in front of character)** so the character visibly sits *inside* the container and physically vaults *over* the front rim.
   - Always wrap horizontally/vertically scrolling interior geometry (road dashes, rice column, waveforms) inside an SVG `<clipPath>` matching the container bounds, and set explicit **`rx = ry = height / 2`** on SVG `<rect>` pill badges (never bare `rx="999"` in SVG, which squishes into an oval).
   - Keep **0 CSS `filter: blur`, 0 CSS `drop-shadow`, and 0 CSS `mix-blend-mode`** so HyperFrames `drawelement capture · hardware gpu` stays at peak speed.
