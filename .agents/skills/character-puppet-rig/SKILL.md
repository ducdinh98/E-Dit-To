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
  1. **Hybrid Clean Plates + Chroma-Despilled Pose Sprites (`image-generator` + `cv2` spill suppression):**
     - Generate clean architectural backgrounds (`bg_*.png`, zero characters, zero text) and cohesive character pose sprites on flat chroma green (`#00FF00`) via `image-generator`.
     - Extract clean anti-aliased RGBA PNGs with **100% green-spill suppression** (`G <= max(R, B)` on edges) so sprites blend cleanly over dark `#12100E` rooms with zero green or white halo.
     - Drive poses on a `60fps` GSAP timeline with Disney **Squash & Stretch** (anchored at feet `transformOrigin: "50% 100%"`), **Anticipation** (crouch before leap), **Parabolic Arcs**, **Secondary Particle Bursts**, and smooth **Pose Cross-Morphs** (`0.12s` overlap).
  2. **Multi-Bone Kinematic Humanoid SVG Puppet (`pelvis → torso → neck → head` + 2-segment limbs):**
     - Build minimalist stick/editorial characters using **hierarchical nested `<g>` bones**, tapered capsule paths, and **Dual-Pass Seamless Rim+Body Architecture** so joints NEVER show internal outline rings:
       - **Pass 1 (`#${p}-rim-pelvis`, offset `dx=+5, dy=-2`)**: Draw the full bone hierarchy in `#E5A93C` (a soft outer golden halo `opacity="0.22"` + crisp directional rim `opacity="0.95"`).
       - **Pass 2 (`#${p}-body-pelvis`, on top of Pass 1)**: Draw the identical bone hierarchy in **100% borderless solid `#F5F0E6`** (`#ECE5D8` on back limbs) plus separate face layers (`#eyes-open`, `#eyes-focus`, `#eyes-blink`, `#mouth-smile`, `#mouth-flat`) and props. Drive both hierarchies together via `bSel(p, bone)` (`[rimBone, bodyBone]`) at exact `(0,0)` bone origins (`rotation_pivot_drift = 0`).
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
4. **2-Layer Translucent Container Depth:**
   - Always split transparent containers (glass jar, comfort cage) into **Layer A (back rim + back glass behind character)** and **Layer B (front curved rim + specular highlights + plaques in front of character)** so the character visibly sits *inside* the container and physically vaults *over* the front rim.
