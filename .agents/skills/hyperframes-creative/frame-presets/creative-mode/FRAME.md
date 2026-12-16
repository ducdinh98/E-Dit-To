---
version: alpha
name: Creative Mode — Frame (video / frame layer)
description: >
  Video-first companion to Creative Mode's design.md. The unit is the frame (1920×1080),
  not the slide-in-a-deck. Atoms are identical and sacred — warm cream canvas, 4px ink
  borders, hard offset shadows (no blur), Archivo Black uppercase at 0.92 line-height,
  JetBrains Mono taxonomy, Space Grotesk body, the four-accent palette. Composition,
  frame scale, and aspect-ratio behavior are rewritten for the frame. Motion is out of scope.
unit: the frame — 1920×1080 primary; 9:16 and 1:1 documented
principle: atoms are sacred · composition is free · numbers come from the script

colors:
  cream: "#EFE9D9"
  cream-2: "#E4DCC4"
  ink: "#0F0F0F"
  ink-2: "#2A2A2A"
  green: "#1F8A4C"
  green-dark: "#136636"
  pink: "#F06CA8"
  pink-dark: "#D14E8B"
  orange: "#E85A1F"
  yellow: "#F5C518"

typography:
  # — reading ramp (px @ 1920, with cqw) —
  body-lg:    { fontFamily: "Space Grotesk", px: 28, cqw: 1.46, weight: 400, lineHeight: 1.4 }
  body-md:    { fontFamily: "Space Grotesk", px: 24, cqw: 1.25, weight: 400, lineHeight: 1.3 }
  mono-label: { fontFamily: "JetBrains Mono", px: 24, cqw: 1.25, weight: 400, tracking: "0.06em", upper: true }
  mono-kicker:{ fontFamily: "JetBrains Mono", px: 24, cqw: 1.25, weight: 400, tracking: "0.14em", upper: true }
  table-head: { fontFamily: "Archivo Black", px: 28, cqw: 1.46, weight: 400, upper: true }
  # — display / hero ramp (frame-native, cqw-first) —
  step-title: { fontFamily: "Archivo Black", px: 34,  cqw: 1.77, weight: 400, lineHeight: 1.0, upper: true }
  badge-label:{ fontFamily: "Archivo Black", px: 28,  cqw: 1.46, weight: 400, upper: true }
  marker:     { fontFamily: "Archivo Black", cqw: 2.4, weight: 400, lineHeight: 1.0, upper: true }
  stamp-num:  { fontFamily: "Archivo Black", cqw: 2.2, weight: 400, lineHeight: 0.9 }
  stat-num:   { fontFamily: "Archivo Black", cqw: 6.4, weight: 400, lineHeight: 0.88 }
  step-num:   { fontFamily: "Archivo Black", cqw: 7.0, weight: 400, lineHeight: 0.85 }
  display-head: { fontFamily: "Archivo Black", cqw: 4.2, weight: 400, lineHeight: 0.92, tracking: "-0.01em", upper: true }
  display-lg: { fontFamily: "Archivo Black", cqw: 8.0,  weight: 400, lineHeight: 0.9,  tracking: "-0.01em", upper: true }
  display-xl: { fontFamily: "Archivo Black", cqw: 11.0, weight: 400, lineHeight: 0.9,  tracking: "-0.01em", upper: true }
  display-hero:{ fontFamily: "Archivo Black", cqw: 15.5,weight: 400, lineHeight: 0.84, tracking: "-0.02em", upper: true }

spacing:
  frame-pad: "3.3cqw"        # 64px chrome gutter @1920
  content-gutter: "5cqw"     # 96px content gutter @1920
  grid-gap: "1.5cqw"         # 28px
  cell-pad: "1.7cqw"         # 32px

components:
  frame-chrome:
    typography: "{typography.mono-label}"
    placement: "OMITTED on motion videos (especially 9:16 vertical and narrated videos); reserved only for static 16:9 slide-deck adaptations"
    rounded: "0"
    shadow: "none"
    description: "Slide-deck mono topbar (01 // SECTION + pill) and meta footer (descriptor + 01 • 10 counter). DO NOT render on video canvases — keep top and bottom breathing zones clean."
  stat-cell:
    backgroundColor: "{colors.green} · {colors.pink} · {colors.orange} · {colors.cream}"
    textColor: "{colors.cream} on accent · {colors.ink} on cream"
    border: "0.4cqw solid {colors.ink}"
    rounded: "16px"
    padding: "{spacing.cell-pad}"
    typography: "{typography.stat-num} + {typography.mono-label}"
    shadow: "none"
    description: "Flat accent/cream stat tile, softly rounded 4 corners (16px), no shadow."
  step-card:
    backgroundColor: "{colors.cream} · {colors.pink} · {colors.yellow} · {colors.green}"
    border: "0.4cqw solid {colors.ink}"
    rounded: "18px"
    padding: "{spacing.cell-pad}"
    typography: "{typography.step-num} + {typography.step-title} + {typography.body-md}"
    shadow: "none"
    description: "Ink-bordered card with softly rounded 4 corners (18px); giant step-num top. Sequence alternates cream with accents and ENDS on green."
  marker-block:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.ink}"
    border: "0.4cqw solid {colors.ink}"
    rounded: "20px"
    typography: "{typography.marker}"
    shadow: "1.25cqw 1.25cqw 0 {colors.orange}, 1.25cqw 1.25cqw 0 0.2cqw {colors.ink}"
    description: "The one hard-offset featured callout per frame, softly rounded 4 corners (20px)."
  kicker-block:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.mono-kicker}"
    padding: "0.5cqw 1cqw"
    rounded: "12px"
    description: "Inverted eyebrow chip with softly rounded corners (12px)."
  badge-rotated:
    backgroundColor: "{colors.yellow}"
    border: "0.4cqw solid {colors.ink}"
    typography: "{typography.badge-label}"
    rounded: "12px"
    transform: "rotate(-4deg)"
    description: "Deliberate-imperfection annotation with softly rounded corners (12px)."
  pill-badge:
    backgroundColor: "{colors.cream}"
    border: "0.2cqw solid {colors.ink}"
    rounded: "999px"
    typography: "{typography.mono-label}"
    description: "Full pill chip (999px)."
  stamp:
    backgroundColor: "{colors.pink}"
    border: "0.4cqw solid {colors.cream}"
    size: "~18cqw square"
    rounded: "18px"
    transform: "rotate(-6deg)"
    typography: "{typography.stamp-num}"
    description: "Closing seal with softly rounded corners (18px) and a cream circular inner ring."
  comparison-table:
    backgroundColor: "{colors.cream-2}"
    border: "0.4cqw solid {colors.ink}"
    rule: "0.3cqw solid {colors.ink}"
    rounded: "18px"
    typography: "{typography.table-head} + {typography.body-md}"
    shadow: "none"
    description: "Ink head row with cream Archivo labels; softly rounded outer frame (18px); pink/green column-fill variants."
  decorative-circle:
    backgroundColor: "{colors.yellow}"
    border: "0.4cqw solid {colors.ink}"
    rounded: "50%"
    description: "Decorative figure; pairs with a green panel for shape contrast."
  svg-pipeline-machine:
    backgroundColor: "{colors.cream-2} · {colors.ink} · {colors.green} · {colors.pink} · {colors.yellow}"
    border: "4px solid {colors.ink} (SVG stroke-width: 4)"
    shadow: "8px 8px 0 {colors.ink}"
    description: "Code-authored inline SVG mechanical/system metaphor: conveyor belt with moving dashed track, scanner arches that light up green/orange on check, processing machine with animated eyes/gears, and traveling item cards that receive tick marks and stamp slams (XONG ✓ / KHÔNG ✕)."
  card-sorter-meter:
    backgroundColor: "{colors.cream} · {colors.green} · {colors.pink} · {colors.orange}"
    border: "0.4cqw solid {colors.ink}"
    shadow: "10px 10px 0 {colors.ink}"
    description: "Interactive sorting diagram + live impact meter: a category card with an animated progress/impact bar (counting 1/N → K/N) while a stack of item cards travels through filter gates and sorts into two columns (e.g. green passed column vs cream-2/pink rejected column)."
  svg-cross-section:
    backgroundColor: "{colors.cream} · {colors.cream-2} · {colors.green} · {colors.yellow}"
    border: "4px solid {colors.ink} (SVG stroke-width: 4)"
    shadow: "12px 12px 0 {colors.ink}"
    description: "Multi-layer SVG architectural or hardware cross-section: e.g. a 3-floor office cut-away with desks, monitors, spotlight cones turning on sequentially, and task cards sliding out into a processor; OR a device X-ray showing internal battery cells, cooling pipes, and shield layers."
  svg-dataviz-chart:
    backgroundColor: "{colors.cream} · {colors.green} · {colors.pink} · {colors.orange}"
    border: "4px solid {colors.ink}"
    shadow: "10px 10px 0 {colors.ink}"
    description: "Code-driven SVG chart (diverging line chart, area gap fill, or animated bar/radar chart): crisp ink axes, dashed vertical milestone line, self-drawing SVG curves (stroke-dashoffset), shaded divergence zone between curves, and hard-bordered callout bracket (-19%, +240%)."
---

# Creative Mode — Frame (video / frame layer)

## Overview

Creative Mode at frame scale is a **neo-brutalist editorial poster in motion's clothing** — warm
cream paper, near-black ink, and four accents that collide at full saturation. Every frame is one
flat color-blocked composition: no gradients, no blurred shadows, and **softly rounded 4 corners**
on all motion frames, video windows, and text cards (`border-radius: 16px–24px` on large frames/video
windows, `12px–16px` on cards/badges/meters, `999px` on pill chips — never sharp `0px` corners).
Depth is **hard offset shadow** (a solid same-direction duplicate) or **color-block contrast**, never light.

The display voice is **Archivo Black in strict uppercase at 0.92 line-height** — letters overlap
their own cap height; that tightness is the brand. **JetBrains Mono** carries every label, kicker,
counter, and axis as a "technical artifact" register. **Space Grotesk** carries the few body lines.
The frame is loud by construction and calm by restraint: two or three accents per frame, the green
ground reserved for a single closing plate, the hard shadow spent on one featured element only.

**Key characteristics at frame scale:**

- **Cream ground** (`{colors.cream}`) on nearly every frame; `{colors.green}` reserved for the closing plate.
- **0.4cqw (4px @1920) ink borders** on every structural element; 0.3cqw internal rules.
- **Softly rounded 4 corners** (`16px–24px` on large frames/video windows, `12px–16px` on cards/badges/meters, `999px` on pill chips — never sharp `0px` square corners).
- **Hard offset shadow** (≈1.25cqw, orange+ink) on one featured block per frame — never blurred.
- **Archivo Black uppercase**, 0.92 line-height, always; sentence-case Archivo Black does not exist.
- **Two or three accents per frame**, never all four; collisions are the design.

### Frame Craft Bar

Three eyeball tests gate every frame before any structural check:

- **Squint** — exactly one element dominates, at **3–6× its nearest neighbor** (a chasm, not a ramp): the `display-hero`/`display-xl` claim or the `stat-num` figure, never two rival headlines.
- **Silence** — sparse frames (cover, claim, closer) read **45–60% empty**; the **stat grid and comparison ledger are the one dense exception**. Never fill a sparse frame to look complete.
- **Restraint** — the scarce gestures fire **once per frame**: at most one hard-offset shadow, two-to-three accents (never all four), the green ground reserved for the single closing plate.
- **Reference** — aim at a **Risograph editorial poster / punk-zine spread** (flat ink-bordered blocks, one big claim, vast cream); failure looks like a **rounded, soft-shadowed SaaS feature grid**.

## The Frame

- **Primary:** 1920×1080 (16:9). All display sizes authored in **`cqw`** (`px ÷ 1920 × 100 = cqw`).
- **Vertical:** 1080×1920 (9:16). **Square:** 1080×1080 (1:1).
- **Safe area:** chrome at `3.3cqw` (64px) inset; content at `5cqw` (96px) gutter. No load-bearing element crosses the `3.3cqw` line.

**The container law (load-bearing).** Every frame ground sets `container-type: size`. ALL
frame-relative units are `cqw`/`cqh` (1cqw = 1% of the frame's width), resolved against that
ground — **never `vw`.** `vw` measures the page viewport, so a frame inflates whenever it isn't
rendered full-screen; `cqw` resolves against the frame at any render size. This is why every size
in the display ramp is `cqw`.

## Colors

Tokens identical to the source. At frame scale: `{colors.cream}` is the **ground**, `{colors.ink}`
is borders + type, and the four accents (`green` / `pink` / `orange` / `yellow`) are **flat fills
rationed two-to-three per frame.** `{colors.orange}` is also the hard-shadow color. `{colors.green}`
doubles as the single closing-plate ground — its rarity is the impact. Never introduce a fifth
accent; never use pure white; never gradient.

## Typography

Two ramps. The **reading ramp** (body, mono labels, table heads) holds px+cqw for chrome and copy.
The **display/hero ramp** is frame-native and authored in `cqw` — from `display-head` (4.2cqw) up
to `display-hero` (15.5cqw) for a wordmark cover.

- **Legibility floor:** any load-bearing line ≥ **1.4cqw (≈27px@1920)**. Mono chrome at 1.15cqw is colophon only.
- **Fit-to-measure:** a headline's size tracks its line length. Cap the headline block at **≤ 78cqw** and never touch the safe margin. ≤3 words → `display-hero`/`display-xl`; 4–6 words → `display-lg`; 7+ words → `display-head`. Short lines go big; long lines step down.
- **Uppercase + 0.92 line-height on all Archivo Black**, always. Mono carries 0.06–0.14em tracking. Never letter-space Archivo Black beyond the encoded −0.01em; never set body centered.

## Depth & Surface

Zero blur. Two depth devices only:

- **Hard offset shadow** — a solid duplicate offset ≈1.25cqw in X and Y (`box-shadow: 1.25cqw 1.25cqw 0 {colors.orange}, 1.25cqw 1.25cqw 0 0.2cqw {colors.ink}`). **One featured block per frame** (marker, stamp). Diagram stacks may use a 0.95cqw ink-only offset.
- **Color-block contrast** — cream on cream-2, ink on cream, accent on cream. No shadow needed when contrast carries.

**Ceiling:** no blurred shadow, no gradient, no glow, anywhere.

## Shapes

- **Softly rounded 4 corners (NEVER sharp `0px` corners)** on all structural containers:
  - `16px–24px` (`0.85cqw–1.25cqw` @1920) on large motion frames, featured blocks, and B-roll video windows.
  - `12px–16px` (`0.65cqw–0.85cqw` @1920) on text cards, stat cells, badges, comparison tables, and meters.
- **50%** on decorative circles, stamp inner ring, the meta dot.
- **999px** on CSS pill chips *(for SVG `<rect>` pills, always set explicit `rx = ry = height / 2` — never `rx="999"`, which stretches into an oval ellipse)*.
- **Rotation** only at the fixed brand angles: badge −4deg, stamp −6deg.

## Components

- **frame-chrome** — slide-deck topbar (`01 // SECTION` + pill) and meta footer (`DESCRIPTOR` + `01 • 10` counter). **OMIT on motion videos** (especially `9:16` vertical and narrated videos) so the top and bottom canvas edges stay completely clean and never clash with social UI overlays.
- **stat-cell / step-card** — ink-bordered flat-fill blocks; step sequences end on green.
- **marker-block** — the one hard-shadow featured callout per frame.
- **kicker-block** — inverted ink eyebrow chip; **badge-rotated** — −4deg yellow annotation; **pill-badge** — the lone rounded chip.
- **stamp** — the −6deg closing seal. **comparison-table** — cream-2 ledger with ink head row.
- **decorative-circle** — yellow disc for shape contrast against a green panel.
- **svg-pipeline-machine** — inline `<svg>` mechanical/system pipeline (conveyor belt, scanner gates, processing unit, moving item cards, animated checkmarks, stamp slams) styled with `4px` `#0F0F0F` strokes, flat `{colors.green}`/`{colors.pink}`/`{colors.yellow}`/`{colors.orange}` fills, and hard offset shadows.
- **card-sorter-meter** — interactive card-sorting rig + live animated progress/impact meter (`1/N → K/N` bar fill) where item cards fly through checkpoints into two categorized columns.
- **svg-cross-section** — multi-layer `<svg>` architectural or hardware cut-away diagram (e.g. 3-floor office cross-section with desk lamps lighting up and task cards sliding out, or smartphone/device X-ray anatomy showing battery cells, cooling pipes, and armor layers).
- **svg-dataviz-chart** — code-driven `<svg>` line chart, diverging curves with shaded gap area, or animated bar/radar chart with `stroke-dashoffset` line drawing and hard-shadowed metric brackets (`-19%`, `+240%`).

## Frame Treatments

> Recipe per plate: ground · container · composes · focal · chrome · accent · silence · Fixed/Free · density.
> Authored at 1920×1080 or 1080×1920. Lean centered; vary the anchor; one idea per frame.
> **MANDATORY VISUAL METAPHOR LAW (`60+` ARCHETYPES & CONTINUOUS TOPIC EVOLUTION):** In motion videos, **at least 75%–85% of frames MUST use Code-Driven Illustrated & 2.5D Hybrid Archetypes (`#1–#60+` below)** built with **2.5D Cel-Shaded Editorial Illustrations + 5-Layer 2.5D Stage + Interactive Inline SVG + GSAP**. Never chain pure-text frames or raw MS-Paint geometric boxes; every concept, mechanism, comparison, pain point, data breakdown, or documentary narrative beat in the script must map to the best-fitting archetype across **7 Thematic Families (`#1–#60+`)**, occupying **70%–80%** of visual weight on Full Motion frames with **`35%–45%` breathing room**, **max `6–12` words total per frame**, and no two consecutive scenes repeating the same archetype.

### Universal `60+` Visual Metaphor Taxonomy (7 Thematic Families · `#1–#60`)

> **Rule of `60+ → ∞` (Continuous Topic-Driven Evolution):** For every new video topic *(e.g. Social Media, Crypto/Stocks, E-commerce, Healthcare, Gaming, Psychology...)*, during Step 1 (`BRIEF.md` / `B_ROLL_SHEET.md`), the AI **MUST proactively invent and propose `2–4` brand-new domain-specific Visual Metaphors and/or Interactive SVG Overlay Modules** not yet in this catalog, blend **new + existing** metaphors so visuals never feel repetitive, and **append proven new archetypes (`#61, #62...`) / overlay modules (`#25, #26...`) right into this catalog and `e-dit-to-motion/SKILL.md`**.

#### Họ 1 — Cơ Học, Máy Móc & Biến Đổi Vật Lý (`28 nhóm`)

| # | Archetype ID | Trigger in Script / Voiceover | Code-Driven Visual Mechanism (`2.5D Cel-Shaded + Inline SVG + GSAP`) |
|---|---|---|---|
| **1** | `svg-pipeline-machine` | Quy trình, điều kiện lọc, các bước kiểm duyệt, phễu chuyển đổi | Băng tải + cổng quét (`scanner arches`), đường ống van đóng/mở, máy xử lý đóng dấu `ĐẠT ✓` / `LOẠI ✕`. |
| **5** | `balance-scale-vs` | So sánh 2 đối thủ, Lợi ích vs Chi phí, rớt giá / giảm giá sâu | Cân đĩa cơ học nghiêng theo quả cân, sàn đấu `VS Split`, hoặc quả tạ kéo giá rơi + kéo cắt voucher. |
| **10** | `physics-stress-test` | Kháng nước IP68/69, sạc nhanh, pin, góc rộng camera, 120Hz | Tia nước bật khỏi khiên, pin nạp đầy năng lượng + tia sét, chùm tia mở rộng góc (`75° → 100°`). |
| **29** | `interlocking-gear-train` | Vận hành ăn khớp, tắc nghẽn dây chuyền, hiệu ứng đòn bẩy | 3–4 bánh răng SVG xoay ngược chiều chuẩn tỷ số truyền (`θ2 = -θ1 × R1/R2`, `svgOrigin`), kẹt chốt thép làm khựng cả hệ thống. |
| **30** | `hydraulic-press-forge` | Áp lực cạnh tranh, ép biên lợi nhuận, rèn giũa sản phẩm | Trục khuỷu kéo piston ép bẹp khối mục tiêu (`Anchored Squash`), bắn tia lửa parabol + xì khói van + kim áp suất rung vùng đỏ. |
| **31** | `newtons-cradle-momentum` | Phản ứng dây chuyền qua trung gian ("A đập vào B làm C văng") | Con lắc Newton 5 quả treo từ thanh ngang, truyền chớp sáng xung lực xuyên qua 3 quả giữa. |
| **32** | `pendulum-metronome-swing` | Đảo chiều chu kỳ kinh tế, tâm lý dao động 2 thái cực | Quả lắc đồng hồ khổng lồ vung qua lại quanh tâm treo trên giữa 2 cực đối lập (`HƯNG PHẤN ↔ HOẢNG LOẠN`). |
| **33** | `centrifuge-core-separator` | Lọc nhiễu, tách giá trị cốt lõi khỏi tạp chất / tin rác | Lồng quay ly tâm tốc độ cao văng các hạt rác/rủi ro ra vòng ngoài, giữ lại lõi tinh chất phát sáng ở tâm. |
| **67** | `dual-tier-steam-separator` | Thiết bị nấu/hấp 2 tầng, tách mùi/tách luồng khí-hơi, mẹo sử dụng gia dụng | Tháp 2 tầng 2.5D tách 2 trạng thái trước/sau: nấu dưới + hấp trên gây ám mùi (`✕`) đối chiếu nước trắng dưới + hấp trên sạch vị (`✓`). |
| **68** | `pneumatic-gas-lift-cutaway` | Cơ chế piston khí nén / trợ lực thuỷ lực không điện, thử tải tĩnh vs quá tải | Mặt cắt 2.5D Cel-Shaded trụ piston + Blueprint X-Ray (`#071426`) soi dòng hạt áp suất nén, kim đồng hồ tải trọng `svgOrigin` nảy theo mức tải. |
| **70** | `cantilever-physics-lever` | Đánh đổi kết cấu 1 trụ chữ C (Cantilever) vs 2 chân chữ H, luồn gầm hẹp vs độ nhún mép | Bản vẽ 2.5D chân chữ C luồn khe gầm `3cm` + vector mũi tên lực đòn bẩy SVG `stroke-dashoffset` tạo dao động nhún đàn hồi đúng tâm `svgOrigin`. |
| **75** | `featherweight-gravity-scale` | Đánh giá trọng lượng siêu nhẹ (`4,3g`), đeo lâu không cấn tai, tập luyện thể thao | Đòn cân thăng bằng 2.5D Cel-Shaded xoay chuẩn `svgOrigin` đối trọng sản phẩm với lông vũ, kèm vòng xung vận động `M#31`. |
| **77** | `endurance-battery-relay` | Thời lượng pin tổng kèm hộp sạc (`80h`) đối chiếu thời lượng mỗi bên khi bật/tắt ANC | Hộp sạc 2.5D Cel-Shaded tiếp năng lượng cho trạm pin nhiều nấc kèm đồng hồ số cuộn & 2 thanh so sánh bật/tắt ANC `M#33`. |
| **78** | `dual-broth-flavor-alchemy` | So sánh 2 phương pháp chế biến / tách vị (phở tái lăn chảo rực lửa vs phở bò hồ nước trong) | Sân khấu 2 buồng phản ứng 2.5D song song: chảo gang rực lửa áp chảo (`scale`/tia nhiệt SVG `M#34`) đối chiếu nồi ninh xương gợn sóng trong, dẫn về bát phở hợp nhất. |
| **93** | `pneumatic-unboxing-chamber` | Trải nghiệm đập hộp trượt êm (*float-down effect*), bao bì khí động học, căn phòng thử vỏ hộp | Hộp sản phẩm `2.5D Cel-Shaded` nâng nắp rời thân: luồng mũi tên áp suất không khí thoát chậm dọc khe giấy (`M#45`) làm phần thân hộp dưới trượt êm xuống kèm đồng hồ tốc độ rơi. |
| **95** | `cnc-unibody-anodize-forge` | Phay nguyên khối, xử lý bề mặt kim loại (phun hạt siêu mịn `Bead Blasting` & khóa màu `Anodization`) | Dây chuyền `2.5D Cel-Shaded`: vỏ kim loại đi qua vòi phun vi hạt SVG tạo kết cấu satin mịn rồi soi mặt cắt vi mô (`M#47`) đối chiếu sơn phủ bong tróc với khóa màu thấm sâu. |
| **96** | `sandwich-pcb-layer-stack` | Bo mạch chủ smartphone xếp 2 tầng kiểu sandwich hàn chết linh kiện, không thể nâng cấp | Hai tầng bo mạch `2.5D Cel-Shaded` trượt khớp chồng lên nhau chừa chỗ cho pin lớn & cụm camera to; xung mạch `M#48` chạy dọc đường nối rồi khoá chốt cứng. |
| **99** | `storage-highway-lane-race` | So sánh tốc độ chuẩn chip nhớ (`eMMC` vs `UFS 2.2` vs `UFS 4.0 / NVMe`) và ngưỡng đầy dung lượng | Đường đua 3 làn tốc độ đọc/ghi (`eMMC` cổ đại ì ạch như HDD cơ ↔ `UFS 4.0/NVMe` phóng vút) kết hợp thanh báo đầy dung lượng `M#51`. |
| **100** | `articulated-hinge-balance-rig` | Cơ khí bản lề mở 1 tay (MacBook `0°→-108°`), đối trọng giữ đế `0.0mm` vs đối thủ bật đế | Rig `2.5D SVG` có khớp quay nắp thật quanh chốt bản lề (`svgOrigin`) đồng bộ bánh răng trong kính lúp, thanh cân đối trọng & inset đối thủ bật đế. |
| **104** | `foldable-hinge-form-morph` | Điện thoại màn hình gập, mở rộng không gian hiển thị nhưng vẫn bỏ vừa túi quần (`5,4" ↔ 7,6"`) | Cơ cấu bản lề cơ khí đa trục `2.5D Cel-Shaded` xoay chuẩn `svgOrigin` mở từ cỡ hộ chiếu bỏ túi sang màn hình rộng Split View kèm khung biến đổi tỷ lệ `M#56`. |
| **108** | `backscreen-swap-battery-bay` | Đánh đổi lược bỏ màn hình phụ mặt lưng để giải phóng thể tích nhồi pin Silicon-Carbon dung lượng vượt bản Pro | Cụm mô-đun màn hình phụ `2,7"` trượt rời khỏi thân máy `6,4"`, lập tức mở rộng khoang nội thất để viên pin Silicon-Carbon `7.250 mAh` phình đầy (`+250 mAh` vượt `18 Pro`) kèm thanh hoán đổi thể tích `M#60`. |
| **113** | `power-siphon-reactor-spire` | Cỗ máy khuếch đại/hấp thụ năng lượng quá tải gây đột biến lỗi, lõi năng lượng mất kiểm soát trên đỉnh tháp | Ngọn đuốc/buồng phản ứng `2.5D Cel-Shaded` bơm dòng hạt năng lượng qua thanh đo `M#65` khiến kim áp kế vọt đỏ rung cảnh báo quá tải lỗi (`svgOrigin`). |
| **119** | `sliding-glass-book-spine` | Kính cường lực màn hình gập trượt lệch nhịp như trang sách, lớp phủ Nano-Texture & Polymer cứng +40% triệt tiêu nếp gấp | Mặt cắt `2.5D` nhiều lớp (`Nano-Texture + Polymer cứng +40% + Kính trượt gáy sách`) tự trượt bù sai số nén dọc khớp xoay khi gập `180° → 0°`, kèm thước đo lực căng bề mặt giảm về vùng xanh (`M#71`). |
| **120** | `dual-cell-hinge-bridge` | Bỏ khe SIM vật lý, hệ thống pin đôi chia 2 nửa nối qua gáy bản lề, sạc nhanh 50%/20 phút & pin 24 giờ | Hai buồng pin không cân xứng nối qua cầu cáp ruy-băng đồng xuyên gáy bản lề, nạp chia dòng song song tới `4.883 mAh` (`50% / 20 phút`) kèm thanh năng lượng hỗn hợp `24 giờ` (`M#72`). |
| **121** | `hinge-pivot-crack-vs-robot` | Đối chiếu nghi phạm thanh đỡ bản lề kẹt gây nứt lô đầu với bài kiểm tra tra tấn robot 1.000.000 lần gập | Đối chiếu cận trục cơ học `2` trạng thái: thanh đỡ trung tâm trễ nhịp gây cấn nứt ở lô đầu đặt cạnh cánh tay thử nghiệm robot ép chạy bộ đếm Odometer chạm ngưỡng `1.000.000` chu kỳ ≈ `25 năm` (`M#73`). |
| **125** | `silicon-carbon-anode-vault` | Cách mạng pin Silicon-Carbon (`6.000–7.500 mAh`), nhồi pin dung lượng lớn vào thân máy mỏng nhẹ | Đối chiếu viên pin `Lithium-ion` cũ dày nặng như cục gạch bên cạnh khối tinh thể cực âm `Silicon-Carbon (Si/C)` `2.5D Cel-Shaded` nén `6.000–7.500 mAh` gọn vào khung thân máy siêu mỏng kèm thanh đo mật độ năng lượng `M#83`. |
| **126** | `vapor-chamber-phase-loop` | Tản nhiệt buồng hơi `Vapor Chamber (VC)`, vòng tuần hoàn bay hơi–ngưng tụ & bóp xung quá nhiệt | Mặt cắt `2.5D Cel-Shaded` vòng tuần hoàn khép kín trong buồng hơi VC (nhiệt chip → chất lỏng bay hơi đỏ → tỏa mát xanh → ngưng tụ quay về) đối lập tấm than chì mỏng giá rẻ, ghép đồng hồ `M#84` tự tụt từ `60 FPS → 30 FPS` khi vượt ngưỡng nóng. |
| **135** | `drip-faucet-vs-arena-forge` | Cạnh tranh đa hãng thúc đẩy thương mại hoá phần cứng nhanh vs độc quyền nhỏ giọt `3–7` năm | Vòi nước nhỏ giọt đơn hãng (`3–7 NĂM` / thế hệ) đối chiếu đấu trường bánh đà đa hãng (`Samsung · Google · Xiaomi · OPPO · vivo · OnePlus · Nothing`) thúc cỗ máy thương mại hoá `120Hz · 200MP · TriFold · Si/C` (`M#93`). |

#### Họ 2 — Khoá, Bảo Mật, Bẫy Rủi Ro & Độ Bền Cấu Trúc (`9 nhóm`)

| # | Archetype ID | Trigger in Script / Voiceover | Code-Driven Visual Mechanism (`2.5D Cel-Shaded + Inline SVG + GSAP`) |
|---|---|---|---|
| **34** | `vault-combination-lock` | Mở khoá bí mật, tính năng ẩn, bảo mật cấp cao | Két sắt 2.5D Cel-Shaded: đĩa mã xoay trái/phải chuẩn `svgOrigin`, từng chốt thép rút lùi mở cánh lộ lõi bảo vật. |
| **35** | `shield-dome-deflector` | Tường lửa, chống lừa đảo, vượt giới hạn / vỡ giáp | Vòm khiên năng lượng 2 lớp chịu đựng hoặc nảy bật loạt mũi công kích, hoặc nứt gãy từng mảnh khi quá ngưỡng. |
| **36** | `house-of-cards-jenga` | Mô hình bong bóng, nền móng mong manh, 1 mắt xích sụp cả đế chế | Tháp Jenga / lâu đài bài: rút đúng 1 khối nền làm tầng trên nghiêng rồi sụp đổ dây chuyền có micro-shake. |
| **37** | `trojan-gift-unmask` | Chiêu trò khuyến mãi mồi, bẫy phí ẩn, "miễn phí" độc hại | Hộp quà ruy-băng nảy bật nắp tung ra dây xích móc câu hoặc hợp đồng chữ nhỏ còng tay. |
| **38** | `time-bomb-fuse-countdown` | Rủi ro đếm ngược, deadline gấp, giải cứu phút chót | Sợi ngòi nổ rút ngắn kèm chớp tia lửa chạy dọc `path`, hoặc kéo cắt đúng sợi dây ngăn nổ phút chót. |
| **79** | `trademark-border-passport` | Tranh chấp nhãn hiệu xuyên biên giới, được bảo hộ ở nước ngoài nhưng vướng ở nội địa | Khiên bảo hộ 2.5D đặt giữa hai cột mốc biên giới/công văn hộ chiếu: bên được đóng dấu `ĐÃ BẢO HỘ` xanh `#136636`, bên kia nứt vạch đứt đoạn kèm tia quét xác thực `clipPath` (`M#35`). |
| **83** | `shadow-ledger-bypass-pipes` | Né thuế, thu tiền qua nhiều tài khoản cá nhân bỏ ngoài sổ sách doanh nghiệp | Hệ thống ống chia dòng tiền 2.5D: cổng hóa đơn doanh nghiệp bị khoá van bẻ nhánh sang `4` thẻ ngân hàng cá nhân chảy thẳng vào két ẩn ngoài sổ sách đẩy Odometer vượt ngưỡng thuế (`M#38`). |
| **85** | `red-flag-radar-checklist` | Nhận diện `3` dấu hiệu cảnh báo đỏ, kiểm tra tính hợp pháp / chống lừa đảo | Bảng điều khiển gạt đèn cảnh báo cơ học (`M#39`): cần gạt semaphore xoay chuẩn `svgOrigin` lần lượt kiểm tra từng chốt rủi ro, bật đèn đỏ `✕` hoặc chuẩn xanh `✓`. |
| **133** | `walled-garden-airdrop-breach` | Phá vỡ rào cản hệ sinh thái độc quyền, mở giao tiếp chéo giữa Android và Apple (`Quick Share ⇄ AirDrop`, `QR 10GB/ngày`) | Bức tường thành hệ sinh thái `2.5D Cel-Shaded` nứt vỡ dưới luồng sóng truyền tệp `2` chiều `Quick Share ⇄ AirDrop` (`>70 MẪU ANDROID`) cùng cầu mã `QR 10GB/NGÀY` cho máy đời cũ (`M#91`). |

#### Họ 3 — Tài Chính, Kinh Tế, Thị Trường & Dòng Giá Trị (`15 nhóm`)

| # | Archetype ID | Trigger in Script / Voiceover | Code-Driven Visual Mechanism (`2.5D Cel-Shaded + Inline SVG + GSAP`) |
|---|---|---|---|
| **16** | `funnel-sankey-flow` | Cơ cấu giá thành, doanh thu → lợi nhuận, phễu lọc | Dòng hạt qua các tầng phễu thu hẹp hoặc sơ đồ Sankey tách nhánh dòng tiền to/nhỏ khác nhau. |
| **18** | `odometer-slot-ticker` | Tài sản tăng vọt, kỷ lục, đếm ngược năm lịch sử, chốt giá | Bánh xe chữ số cuộn dọc tốc độ cao rồi hãm dừng khựng kèm rung nhẹ. |
| **39** | `leaky-bucket-reservoir` | Thất thoát chi phí, khách rời bỏ (churn), vá lỗ hổng | Thùng chứa 2.5D + mực nước sóng sin: vòi rò xì tiền thành giọt rơi; lần lượt đóng miếng vá xanh đẩy mực nước lên `100%`. |
| **40** | `tug-of-war-rope` | Giằng co thị phần, cuộc chiến định giá, kéo co quyền lực | Sợi dây thừng có nút cờ đỏ giữa hai phe kéo giật qua lại theo từng luận điểm tăng/giảm tỷ số. |
| **41** | `magnet-polar-attraction` | Sức hút thương hiệu / hệ sinh thái hoặc đảo cực đuổi khách | Nam châm chữ U phóng sóng từ trường kéo đồng xu/người dùng bay cong vào cực hút, hoặc lật cực đẩy văng ra. |
| **42** | `candlestick-shockwave-tape` | Biến động cổ phiếu, cú sập sàn, bốc hơi vốn hoá | Dãy nến xanh/đỏ tự dựng tuần tự kèm cú sét giáng nến đỏ khổng lồ làm rung bảng điện tử. |
| **43** | `auction-gavel-pricetag` | Định giá sản phẩm, xé giá niêm yết, chốt deal bất ngờ | Búa đấu giá gõ xuống tạo vòng sóng xung kích (`ripple`), xé phăng mác giá cũ lộ giá mới bật lò xo. |
| **66** | `voucher-stack-price-crush` | Săn sale TMĐT (Shopee/YouTube Shopping), chồng nhiều lớp voucher ép giá | Bảng giá gốc 2.5D bị các thẻ voucher chồng tầng kẹp ép + kéo cắt `clipPath` làm Odometer tụt nhanh về giá cuối. |
| **80** | `price-expectation-gap-elevator` | Định giá cao cấp trong không gian bình dân gây lệch kỳ vọng khách hàng | Thang đo Odometer giá nhảy vọt từ bậc bình dân lên `120K–200K` trong khi khung cảnh 2.5D giữ nguyên bàn nhựa/ghế thấp → thanh trượt kỳ vọng vọt đỏ trước khi thu hẹp về cân bằng. |
| **82** | `price-anchor-drop-illusion` | Thủ thuật Neo giá (`Price Anchoring`), niêm yết giá ảo siêu cao rồi giảm sốc `-80%` kèm FOMO | Cột giá thực ban đầu đứng đơn lẻ gây dè chừng; sau đó mỏ neo khổng lồ `2.5D Cel-Shaded` rơi từ trên xuống (`Anchored Squash`) gạch đỏ giá niêm yết & đóng tem `-80%` kèm đồng hồ FOMO `M#37` tạo ảo giác *"món hời"*. |
| **86** | `purchasing-power-currency-lens` | Chênh lệch sức mua / định giá xuyên biên giới (`Tokyo ~200K khen rẻ` vs `Hà Nội 120K gây bão`) | Thấu kính quy đổi sức mua đặt trước thanh định chuẩn thị trường (`M#40`): quy đổi mức giá sang mặt bằng địa phương (`vùng xanh bình dân` vs `vùng cam vượt ngưỡng 2.5×`). |
| **103** | `motherglass-yield-cutter` | Kinh tế dây chuyền màn hình OLED, cắt tấm kính mẹ tối ưu kích cỡ chuẩn vs đội chi phí khuôn lẻ | Tấm kính mẹ `2.5D Cel-Shaded` chia lưới cắt tối ưu cho kích cỡ phổ biến (`6,3"–6,9"`, hao hụt thấp) đối chiếu khuôn lẻ (`5,4"`) làm bật mảng phế liệu đỏ & mũi tên đội giá (`M#55`). |
| **109** | `staggered-launch-cannibal-gate` | Lùi lịch ra mắt bản tiêu chuẩn sau bản Pro (`3 tháng`) để tránh tự giết doanh số (*cannibalization*) | Sơ đồ `2` cánh cổng doanh thu ngăn cách bởi vách tường lịch trình (`Tháng 9: Pro 5.999 tệ` | vách chắn | `Tháng 12: Bản thường 5.499 tệ`), khoá dòng khách thực dụng bằng thanh cổng thời gian `M#61`. |
| **111** | `border-customs-battery-slicer` | Máy xách tay nội địa vs chính hãng quốc tế bị cắt dung lượng pin do quy định hàng không & đội giá thuế phí `1,5–1,7×` | Trạm thông quan quốc tế (`Nội địa → Chính hãng`): dao cắt quy định hàng không gọt khối pin (`7.250 → 6.120 mAh`) đồng thời Odometer nhân tỷ lệ thuế phí `1,5–1,7×` (`M#63`). |
| **136** | `volume-vs-revenue-seesaw-paradox` | Nghịch lý thị phần công nghệ giữa độ phủ áp đảo và doanh thu/lòng trung thành tập trung | Đòn cân nghịch lý `2` trục xoay chuẩn `svgOrigin` giữa độ phủ áp đảo của Android (`72%` thiết bị / `73,5%` lượt tải) và doanh thu tập trung của iOS (`70,5%` chi tiêu App Store / `87%` trung thành / chống chịu khủng hoảng `-1,3%` vs `-24,3%`) (`M#94`). |

#### Họ 4 — Quang Học, Tín Hiệu, Phòng Lab & Giải Phẫu Kỹ Thuật (`22 nhóm`)

| # | Archetype ID | Trigger in Script / Voiceover | Code-Driven Visual Mechanism (`2.5D Cel-Shaded + Inline SVG + GSAP`) |
|---|---|---|---|
| **3** | `svg-cross-section` | Cấu tạo bên trong máy, toà nhà nhiều tầng, tháp nhu cầu | Mặt cắt toà nhà 3 tầng có đèn rọi tam giác tuần tự, hoặc mặt cắt phần cứng X-Ray pin/ống đồng tản nhiệt. |
| **20** | `split-wipe-loupe` | So sánh 2 thế hệ, Quảng cáo vs. Thực tế, soi chi tiết | Thanh gạt dọc trước–sau quét qua lại trên khung hình hoặc thấu kính lúp tròn di chuyển. |
| **21** | `exploded-layer-stack` | Giải phẫu linh kiện bán dẫn, kiến trúc phần mềm đa tầng | Thân máy tách rời 3–4 lớp xếp chéo (`Glass → OLED → SoC → Battery`) kèm `leader lines` ghim thông số. |
| **22** | `panel-edit-live-sync` | Nhân quả trực tiếp ("Tăng A → B đổi ngay") | Thanh trượt thông số kéo thay đổi giá trị làm vật thể/biểu đồ bên cạnh biến đổi trạng thái tức thì. |
| **44** | `oscilloscope-pulse-monitor` | Đo xung nhịp CPU, FPS chơi game, "nhịp tim" công ty | Màn hình Lab HUD (`#071426`) vẽ sóng xung liên tục + điểm sáng chạy đầu bút + báo động vượt ngưỡng. |
| **45** | `prism-spectrum-split` | 1 nguyên nhân gốc tách thành 4–5 hệ quả / phân khúc | Tia sáng trắng đánh vào lăng kính tam giác khúc xạ tách thành 4–5 luồng màu phóng tới các thẻ kết quả. |
| **46** | `microscope-petri-zoom` | Soi tiểu tiết vi mạch 3nm, điều khoản ẩn, bóc tách sâu | Kính lúp/khẩu độ từ tính dùng `clipPath` di chuyển số 8 qua lớp vỏ ngoài để soi lớp **Blueprint X-Ray** bên trong. |
| **47** | `thermal-heatmap-scan` | Quá nhiệt CPU/pin, điểm nóng khủng hoảng, giải nhiệt | Quét thanh scan nhiệt biến vùng quá tải thành đốm đỏ nhấp nháy rồi luồng khí xanh thổi hạ về nhiệt chuẩn. |
| **48** | `syringe-antidote-inject` | Gói cứu trợ tài chính, bản vá phần mềm, bơm năng lượng | Ống tiêm nhấn pít-tông bơm luồng chất lỏng xanh/vàng chảy dọc ống dẫn vào hệ thống đang cạn kiệt. |
| **65** | `convection-vortex-chamber` | Nồi chiên không dầu, đối lưu khí nóng 360°, tách dầu mỡ, máy lọc khí/sấy | Mặt cắt 2.5D Cel-Shaded buồng nhiệt: vòng xoáy khí nóng `360°` quay quanh tâm `svgOrigin` kết hợp giọt dầu rơi xuyên đáy sóng tách riêng thực phẩm. |
| **71** | `studio-finish-swatch-wheel` | Giới thiệu đa phiên bản màu sắc / chất liệu hoàn thiện & bản mặt nghiêng | Băng chuyền thẻ mẫu hoàn thiện kết hợp ảnh studio chính hãng + chip màu bật sáng tuần tự & góc nghiêng `0°→30°`. |
| **72** | `anc-phase-canceller` | Chống ồn chủ động ANC, triệt tiêu tiếng ồn môi trường, sóng âm ngược pha | Bản vẽ 2.5D Cel-Shaded củ tai nghe phát sóng ngược pha SVG triệt tiêu sóng ồn cam thành đường thẳng xanh + thanh đo độ ồn `M#28` & 4 chế độ. |
| **73** | `acoustic-driver-xray` | Giải phẫu màng loa dynamic, codec Hi-Res/LDAC, bass & vocal | Mặt cắt 2.5D Cel-Shaded kết hợp Blueprint X-Ray (`#071426`) soi màng loa dao động vật lý + luồng gói Hi-Res & cột phổ tần `M#29`. |
| **76** | `tri-mode-soundstage-turntable` | Chất âm cân bằng đa mục đích (Nghe nhạc · Chơi game · Xem phim), bật Tăng Bass & codec LDAC | Bàn xoay âm trường 2.5D Cel-Shaded 3 vùng giải trí kết hợp thanh gạt đẩy sóng trầm `M#32` & huy hiệu `LDAC` bật sáng theo voice. |
| **92** | `curvature-continuity-loupe` | Toán học góc bo `Squircle`, đường cong liên tục `G2` đối chiếu `G1` quá gắt & `G3` quá tròn | Kính lúp `2.5D Cel-Shaded` quét qua `3` đường cong góc bo kèm lược đo độ cong SVG tự vẽ (`stroke-dashoffset`, `M#44`) chỉ rõ cú khựng ở `G1` và điểm ngọt êm dịu ở `G2`. |
| **94** | `linear-haptic-coil-reactor` | Phản hồi rung xúc giác, đối chiếu `Taptic Engine` tuyến tính với mô-tơ rung xoay lệch tâm truyền thống | Hai buồng X-Ray Lab HUD (`#071426`) đặt song song: bên mô-tơ rung cũ phát sóng sin nhiễu loạn (`10+` dao động) vs buồng nam châm trượt ngang `Taptic Engine` bắn `1` xung vuông sắc nét (`M#46`). |
| **97** | `silicon-die-command-hub` | Kiến trúc SoC gói trọn CPU, GPU, NPU, ISP, Modem vào 1 miếng silicon & tiến trình `4nm → 2nm` | Miếng silicon cỡ đầu ngón tay mở nắp lộ bản đồ vi mạch SoC phân khu chức năng + thước thu nhỏ bóng bán dẫn `M#49`. |
| **102** | `periscope-optics-chamber` | Định luật quang học camera tiềm vọng zoom xa 5x, cảm biến lớn chèn ép khoang pin/bo mạch | Mặt cắt `2.5D Cel-Shaded` buồng lăng kính tiềm vọng bẻ tia sáng `90°` đi ngang thân máy, trực tiếp nén hẹp thanh ngân sách khoang pin & bo mạch chủ (`M#54`). |
| **110** | `privacy-louver-viewing-cone` | Đánh đổi công nghệ màn chống nhìn trộm (`Privacy Display`) làm hẹp góc nhìn & xỉn màu so với tấm nền phẳng trong trẻo | Mặt cắt quang học `2.5D` so chùm tia sáng giữa tấm nền có lá chắn `Privacy Display` bị thu hẹp góc với tấm nền phẳng `Super Pixel RGB 4.000 nit` toả sáng rộng kèm thước đo góc nhìn `M#62`. |
| **112** | `mutant-helix-ideology-prism` | Tiến hóa đột biến gen (`X-Gene`), hai lý tưởng đối lập tách nhánh từ cùng nguồn gốc (`Hòa bình` vs `Thống trị`) | Chuỗi xoắn kép DNA `2.5D Cel-Shaded` phát sáng cụm gen đột biến kết hợp lăng kính phân cực tách đôi `2` quỹ đạo phe phái kèm thanh chỉ số phân cực `M#64`. |
| **123** | `peak-vs-hbm-brightness-trap` | Cú lừa thông số độ sáng đỉnh (`Peak Brightness 4.000–6.000 nits`) vs độ sáng toàn màn hình ngoài nắng (`HBM 1.200–2.000 nits`) & PWM ban đêm | Màn hình smartphone `2.5D Cel-Shaded` bị phủ tối `95%` chỉ lóe `1` ô HDR nhỏ xíu `5%` đẩy kim `6.000 NIT (PEAK)`, đối chiếu màn hình sáng đều `100%` dưới tia nắng SVG rõ ràng ở mức `1.200–2.000 NIT (HBM)` + thanh đo `M#81`. |
| **124** | `sensor-window-photon-funnel` | Kích thước cảm biến (`1/1.3"–1"`) như cửa sổ đón ánh sáng vs bẫy cảm biến tí hon nhồi `200MP` nhiễu hạt | Đặt `2` khung cửa sổ cảm biến `2.5D Cel-Shaded` song song: cửa sổ lớn `1/1.3"–1"` đón dòng hạt photon vàng SVG sạch nét (`M#82`) & tách nền sâu; cửa sổ bé tí nhồi `200MP` bị tắc cổ chai văng nhiễu hạt khi chụp đêm. |

#### Họ 5 — Dữ Liệu, AI, Phần Mềm & Kiến Trúc Số (`13 nhóm`)

| # | Archetype ID | Trigger in Script / Voiceover | Code-Driven Visual Mechanism (`2.5D Cel-Shaded + Inline SVG + GSAP`) |
|---|---|---|---|
| **2** | `card-sorter-meter` | Phân loại 2 cột (AI/Người, Nên/Không), chấm điểm rủi ro | Xấp thẻ bay qua cổng phân loại vào 2 cột, kết hợp `Progress Bar` hoặc đồng hồ kim quay tăng/giảm động. |
| **4** | `svg-dataviz-chart` | Số liệu tăng trưởng/sụt giảm, thị phần, chấm điểm đa tiêu chí | Đồ thị đường `stroke-dashoffset`, vùng chênh lệch, bar race, hoặc radar chart kèm callout số liệu. |
| **6** | `constellation-flowchart` | Hệ sinh thái, kết nối đa công cụ, sơ đồ cây quyết định | Hub phát xung truyền cáp tới các vệ tinh (`Constellation`) hoặc cây quyết định tự vẽ nhánh. |
| **7** | `ui-cursor-simulator` | Thao tác app, gõ prompt AI, chỉnh sửa code / cấu hình | Khung giao diện có con trỏ click ripple, typewriter gõ lệnh và bung kết quả / `Code Diff`. |
| **17** | `waffle-grid-proportion` | Thị phần, tỷ lệ người dùng, xác suất thống kê | Mạng lưới `10×10` (`100` ô bo góc nhẹ) quét sóng đổi màu đúng tỷ lệ %. |
| **49** | `neural-synapse-network` | Cách AI suy luận, lan truyền thông tin, ma trận phức tạp | Mạng nơ-ron 3 lớp nhiều nút: hạt sáng chạy theo dây liên kết, hội tụ làm bùng sáng đầu ra cuối. |
| **50** | `git-branch-timeline-fork` | Quyết định rẽ nhánh bước ngoặt, 2 kịch bản tương lai | Đường ray chính tách đôi thành Nhánh A (xanh) & Nhánh B (cam), chạy song song so sánh rồi nhập lại. |
| **51** | `cloud-client-packet-loop` | Xử lý Cloud vs On-Device, độ trễ mạng `ms`, tường lửa | Gói tin rời điện thoại bay vòng cung lên đám mây, bật qua tường lửa hoặc rớt gói vì nghẽn. |
| **52** | `tetris-block-packing` | Tối ưu ngân sách, sắp xếp cấu hình / dung lượng / bộ nhớ | Các khối đa giác bo góc rơi xuống, xoay `90°` khớp khít nhau lấp đầy `100%` khung chứa rồi sáng viền. |
| **74** | `dual-device-bluetooth-bridge` | Kết nối đa điểm Bluetooth 6.0, chuyển đổi liền mạch 2 thiết bị (Laptop ↔ Điện thoại) | Bản vẽ 2.5D Cel-Shaded Laptop + Smartphone + Hub tai nghe nối nhau qua cung Bezier đối xứng `M#30` bắn gói sóng nhảy hai chiều không gián đoạn. |
| **98** | `workbench-vs-backroom-swap` | Đối chiếu RAM vật lý (bàn làm việc nhanh) với cú lừa RAM ảo mượn bộ nhớ trong chậm gây khựng | Mặt bàn làm việc RAM thật thao tác tức thì đối chiếu hành lang hẹp chạy xuống nhà kho bộ nhớ khiến đồng hồ băng thông `M#50` tụt đỏ cảnh báo khựng & mòn chip. |
| **122** | `aspect-ratio-keyboard-squeeze` | Nghịch lý tỷ lệ khung hình gập: màn ngoài `5,4"` lùn chật bị bàn phím chiếm `70%` vs mở rộng `7,6"` thoải mái | Khung máy ngoài `5,4"` đóng chặt với mảng bàn phím phồng cao đẩy chật vùng đọc còn `30%`, kèm thanh trượt mở rộng tỷ lệ chuyển sang không gian vuông `7,6"` (`M#74`). |
| **134** | `pocket-pc-dock-morph` | Điện thoại biến thành máy tính để bàn (`Desktop Mode`), chia đôi `90:10`, bong bóng nổi `App Bubbles` vs thanh đơn cửa sổ | Smartphone Android 17 `2.5D` cắm cáp nối màn hình rời kích hoạt không gian làm việc Desktop Mode tự do + thanh chia tỷ lệ động `90:10` & bong bóng `App Bubbles`, đối lập iPhone dạng thanh bị khoá đơn cửa sổ (`M#92`). |

#### Họ 6 — Không Gian, Chiến Lược, Điều Hướng & Bàn Cờ (`12 nhóm`)

| # | Archetype ID | Trigger in Script / Voiceover | Code-Driven Visual Mechanism (`2.5D Cel-Shaded + Inline SVG + GSAP`) |
|---|---|---|---|
| **8** | `spatial-timeline-domino` | Lộ trình nâng cấp (OS 15→16→17), sự nghiệp, hiệu ứng dây chuyền | Bậc thang đi lên, trục cột mốc nảy lần lượt hoặc chuỗi quân Domino đổ liên hoàn. |
| **9** | `geo-map-radar` | Thị trường địa lý, độ phủ sóng, chuỗi cung ứng, định vị | Bản đồ SVG thả ghim nảy số, đường bay cong (`dashed arc`) và vòng quét `Radar Sweep`. |
| **13** | `spatial-pan-stations` | Chuỗi cung ứng nhiều chặng, hành trình lịch sử dài | Đại cảnh rộng `3–4×` màn hình nối nhiều trạm; camera trượt mượt từ trạm A → B → C theo voice. |
| **14** | `zoom-out-workspace-reveal` | Mở đầu cận nhỏ rồi lật mở quy mô đế chế khổng lồ | Bắt đầu macro `2.4×` ở 1 chi tiết nhỏ rồi camera pullback lộ toàn cảnh hệ sinh thái lớn. |
| **27** | `fixed-anchor-cycle` | 1 giá trị cốt lõi đứng vững giữa vạn biến | 1 thẻ/chủ thể bất động ở tâm màn hình trong khi bối cảnh/đối thủ xoay vòng xung quanh. |
| **53** | `chessboard-tactical-move` | Nước đi chiến lược, thế cờ kinh doanh, chiếu tướng đối thủ | Bàn cờ nghiêng `2.5D`: quân Mã nhảy chữ `L` qua hàng rào, hất văng quân địch và bật nhãn kết quả. |
| **54** | `compass-gyro-wayfinder` | Định hướng giữa khủng hoảng, tìm kim chỉ nam đúng | Mặt la bàn nhiều vòng đồng tâm quay nhiễu loạn rồi hãm phanh khoá chặt hướng Bắc mục tiêu. |
| **55** | `crossroads-signpost-choice` | Tư vấn chọn mua ("Nên chọn máy nào?"), ngã rẽ chiến lược | Trụ biển chỉ đường nhiều mũi tên bật theo nhóm nhu cầu, luồng hạt rẽ đúng hướng chọn. |
| **56** | `lighthouse-fog-beam` | Soi sáng tin đồn mập mờ, định hướng thị trường bão tố | Ngọn hải đăng xoay chùm tia sáng hình nón rẽ tan lớp mây mù lộ rõ từng vật thể / sự thật phía sau. |
| **87** | `twin-signboard-heritage-split` | Hai thương hiệu trùng tên dễ nhầm lẫn (`1955 Bờ Hồ` vs `1979 13 Lò Đúc`), hàng gốc vs tách nhánh | Tách đôi `2` tấm biển hiệu di sản đối lập trượt ngược pha từ tâm, ghép cùng `2` đạo cụ `2.5D Cel-Shaded` đặc trưng và con dấu mốc năm `M#36`. |
| **106** | `rumor-to-receipt-timeline-rail` | Chuỗi thời gian lộ hint hẹn hò → công khai qua nhiều năm (`2024 → 2026`), soi manh mối MXH | Trục ray cột mốc `2024 → 2025 → 2026` kết hợp điện thoại + kính lúp `2.5D Cel-Shaded` & thanh tiến trình `M#58` đẩy mức công khai từ `0% → 100%` kèm con chạy 2 trục. |
| **114** | `multiverse-incursion-collision` | Va chạm đa vũ trụ (*Incursion*), hai thế giới / hai đế chế lao vào điểm xung đột đỉnh điểm (`Closing Plate`) | Hai địa cầu `2.5D Cel-Shaded` lao vào tâm vùng va chạm trên lưới radar sóng chấn động `M#66` kèm tia sét giao thoa & con dấu `-6°`. |

#### Họ 7 — Tâm Lý, Truyền Thông, Điều Tra & Con Người (`27 nhóm`)

| # | Archetype ID | Trigger in Script / Voiceover | Code-Driven Visual Mechanism (`2.5D Cel-Shaded + Inline SVG + GSAP`) |
|---|---|---|---|
| **11** | `overwhelm-to-clarity` | Quá tải thông tin/công việc → dọn sạch tối giản | Hàng chục thẻ vây kín bị đẩy văng ra ngoài, hoặc cuộn dây rối kéo căng thành 1 đường thẳng. |
| **12** | `evidence-clipping-receipt` | Trích dẫn báo chí, nghiên cứu, bình luận MXH, hoá đơn | Mảnh báo ghim nghiêng + tô vàng dạ quang (`Yellow Highlighter Sweep`), hoặc cuộn hoá đơn cộng tổng. |
| **15** | `transcript-scroll-artifact-reveal` | Bằng chứng pháp lý, điều khoản chữ nhỏ, danh sách dài | Cuộn dọc văn bản dài rồi phanh gấp phóng to kèm vệt dạ quang đúng dòng chữ quyết định. |
| **19** | `iceberg-surface-vs-depth` | Bề nổi hào nhoáng vs sự thật ngầm bên dưới | Mặt cắt nước trượt xuống lộ khối băng khổng lồ bên dưới chứa sự thật ẩn. |
| **23** | `ticker-takeover-collision` | Cú Twist lật ngược vấn đề, "kẻ huỷ diệt phân khúc" | Khối nhân vật chính lao mạnh từ cạnh màn hình húc văng các thẻ suy đoán và chiếm trung tâm. |
| **24** | `detective-evidence-board` | Phóng sự điều tra, thương vụ ngầm, gia tộc, kiện tụng | Thẻ ảnh ghim bảng + sợi chỉ đỏ SVG tự vẽ nối A → B → C kèm nhãn quan hệ ngắn. |
| **25** | `character-dossier-card` | Giới thiệu nhân vật lịch sử, CEO, hồ sơ năng lực dòng máy | Tập hồ sơ mở ra với mốc năm, thanh chỉ số và con dấu mực đóng mạnh nghiêng `-6°`. |
| **26** | `acquisition-tree-merge` | Lịch sử mở rộng đế chế, M&A, phân nhánh dòng máy | Sơ đồ phân nhánh từ công ty gốc hoặc kéo hút nhiều thẻ nhỏ hợp nhất vào tập đoàn mẹ. |
| **28** | `chat-debate-thread` | Giải đáp thắc mắc người xem, tranh luận 2 luồng quan điểm | Bong bóng tin nhắn nảy luân phiên trái ↔ phải theo giọng đọc. |
| **57** | `megaphone-ripple-echo` | Tin đồn lan truyền, chiến dịch viral, sức ép dư luận | Loa phóng thanh giật nảy (`scale + rotation`) bắn sóng âm đồng tâm lan toả biểu tượng tin tức. |
| **58** | `puppet-strings-control` | Thao túng tâm lý, AI điều khiển, thế lực giật dây | Thanh chữ thập gỗ phía trên nghiêng lắc kéo căng 4 dây nối điều khiển con rối/khối bên dưới. |
| **59** | `comfort-jar-breakout` | Thoát vùng an toàn, vượt ngưỡng giới hạn, bứt phá định kiến | Hũ thuỷ tinh **2 lớp trước–sau**: nhân vật lấy đà co người (`Anticipation`), nhảy vòng parabol qua miệng hũ kèm pháo giấy. |
| **60** | `trophy-podium-ceremony` | Bảng xếp hạng Top 3, người chiến thắng, trao giải chung cuộc | 3 bục podium trồi lò xo từ đáy theo thứ tự `3 → 2 → 1`, vương miện hạ xuống kèm pháo giấy hình học. |
| **61** | `editorial-sources-desk` | Tuyên bố tổng hợp đa nguồn, kiểm chứng tài liệu, miễn trừ tư liệu | Bàn biên tập 2.5D Cel-Shaded với hồ sơ báo chí, băng hình, kính lúp & vòng xung radar hội tụ + bong bóng lời mời bình luận. |
| **62** | `fading-applause-meter` | Suy giảm hào quang, sụt giảm danh tiếng, phản ứng khán giả đảo chiều | Đồng hồ VU 2.5D kim rụng từ vùng xanh xuống vùng cam kết hợp mặt nạ rạn nứt & sóng cảnh báo đồng tâm. |
| **63** | `director-chair-stretched-reel` | Kéo dài dự án quá sức, áp lực kỳ vọng kéo căng qua nhiều năm | Ghế đạo diễn 2.5D & cuộn phim kéo căng trĩu nặng dưới chồng biểu tượng kỳ vọng + vạch mốc năm mở rộng. |
| **64** | `three-stage-doors-ballot` | Khảo sát ý kiến cuối video, nhiều cột mốc lựa chọn, bình chọn cộng đồng | Ba cánh cửa vòm sân khấu 2.5D tương ứng các cột mốc lịch sử + hòm phiếu bình luận bật sáng tuần tự theo câu hỏi. |
| **69** | `ergonomics-posture-morph` | Công thái học ngồi ↔ đứng, chu kỳ đổi tư thế mỗi 60 phút phòng bệnh văn phòng | Đồng hồ chu kỳ `60 PHÚT` xoay chuẩn `svgOrigin` chuyển trạng thái nhân vật 2.5D từ ngồi bó cứng sang đứng làm việc + luồng tuần hoàn xanh. |
| **81** | `legacy-halo-weight-scale` | Sức nặng hào quang & kỳ vọng thương hiệu lâu đời đè lên người kế nhiệm / nhượng quyền | Cúp/biểu tượng di sản nửa thế kỷ có hào quang vàng tỏa tâm cân đối trọng trên đòn bẩy; khi thiếu chuẩn hoá vận hành, kim chỉ lệch vùng áp lực đỏ. |
| **84** | `stage-spotlight-illusion-mask` | Nghịch lý danh xưng hào nhoáng trên MXH (`Master / Chuyên gia`), mặt nạ hào quang che giấu thực tế | Sân khấu `2` lớp `<clipPath>`: lớp trước nhân vật cùng micro & bộ vest đứng dưới tia spotlight SVG (`0` CSS blur) rực rỡ; màn gạt ngang phơi bày con số vi phạm thực tế phía sau. |
| **88** | `value-pillar-experience-bridge` | Đánh đổi giá cao với kỳ vọng không gian & trải nghiệm F&B / dịch vụ (`120K` vượt giá trị cốt lõi) | Cây cầu giá trị `3` trụ (*Sản phẩm · Không gian · Phục vụ*) đỡ khối mức giá; khi `2` trụ trải nghiệm lún xuống, mặt cầu nghiêng chuẩn `svgOrigin` cảnh báo lệch kỳ vọng. |
| **89** | `four-wall-stage-cage` | Khủng hoảng bế tắc cấu trúc nhiều chiều, chương trình truyền hình/tổ chức kẹt cứng không lối thoát (`4 bức tường`) | Biểu tượng sân khấu `2.5D Cel-Shaded` lơ lửng giữa tâm bị `4` bức tường SVG bo cong siết chặt tuần tự từ 4 hướng theo lời dẫn, kèm con dấu cảnh báo `HẠ MÀN`. |
| **90** | `ad-break-shatter-screen` | Thương mại hoá chèn quảng cáo phá vỡ cảm xúc khán giả (`645,5 triệu/30s`, con gà đẻ trứng vàng) | Màn hình TV phát sóng `2.5D Cel-Shaded` bị dải băng `QUẢNG CÁO CHEN NGANG` lao cắt chéo làm đứt gãy đồ thị nhịp tim cảm xúc khán giả ngay trên sân khấu. |
| **91** | `satire-tightrope-clamp` | Gọng kìm giằng xé giữa sáng tạo châm biếm gai góc và giới hạn an toàn phát sóng / kiểm duyệt | Hai ngàm kìm công nghiệp xoay chuẩn `svgOrigin` kẹp chặt thanh cân bằng đối trọng (đặt cặp thẻ xếp tầng ngang đối lập trên `9:16` tránh đè cột phải). |
| **101** | `pinky-shelf-ergo-strain` | Nỗi đau công thái học "dấu ấn ngón út", trọng lượng máy `220–250g`, giới hạn bàn tay cầm 1 tay | Bàn tay `2.5D Cel-Shaded` kê đốt ngón út đỡ khối kính/kim loại kèm xung áp lực đỏ & cung quạt bản đồ nhiệt tầm với ngón cái `M#53`. |
| **105** | `status-stamp-flip-card` | Phủ nhận / lật kèo trạng thái quan hệ (`"Chỉ là đồng nghiệp"` → `"Có danh phận"`), chênh lệch tuổi tác | Thẻ hồ sơ `2.5D Cel-Shaded` gắn huy hiệu chênh lệch tuổi, con dấu mực `-6°` đóng phập `Anchored Squash` (`M#57`) kèm tia nứt báo hiệu cú lật sang giai đoạn công khai. |
| **107** | `ring-box-summit-reveal` | Khoảnh khắc cầu hôn đỉnh cao, mở hộp nhẫn giữa bối cảnh núi tuyết, chốt câu hỏi bình chọn cộng đồng | Hộp nhẫn `2.5D Cel-Shaded` dựng khớp bản lề thật `svgOrigin` mở nắp lộ nhẫn phát tia sunburst vector (`0` CSS blur) + con dấu `-6°`, ghép thanh bình chọn 2 đầu `M#59` (`0` emoji). |

### 1 · Wordmark Cover (identity · move: full-frame lockup · centered)

**Ground** `{colors.cream}`, `frame-pad`. **Container** grid, focal centered with an accompanying hero `<svg>` emblem/device/machine illustration.
**Composes** kicker-block, the wordmark, hero SVG illustration. **Focal** the two-line wordmark at `display-hero`
(15.5cqw), centered, second line in an accent (`{colors.pink}`/`orange`), paired with a bold ink-stroked SVG visual icon/rig. **Accent** the second-line color + SVG accent fill. **Fixed** Archivo Black / Be Vietnam Pro uppercase, one accent on the wordmark, softly rounded 4 corners (`16px–24px`), `4px` ink borders.

### 2 · Big Claim (oversized statement · move: scale · left)

**Ground** one full-bleed accent (`{colors.pink}`/`green`/`orange`), `content-gutter`. **Container**
flex, claim left-anchored and vertically centered. **Composes** kicker-block, the claim. **Focal**
a 2–3 line claim at `display-xl`/`display-lg`, ink on the accent (ink-on-fire — never white).
**Chrome** small ink kicker-block above the claim. **Accent** the ground IS the
accent; no second accent competes. **Fixed** ink type on accent, fit-to-measure sizing, no shadow on type.

### 3 · Stat Grid (catalog · move: density — the one dense frame · centered)

**Ground** `{colors.cream}`, `content-gutter`. **Container** grid: a centered `display-head` over a
3-up row of stat-cells with animated SVG mini-gauges / icons inside each cell. **Composes** 3× stat-cell. **Focal** the row of three
ink-bordered cells (green / pink / orange), each a `stat-num` + mono label + animated SVG vector graphic.

### 4 · Closing Plate (closer · move: ground-swap · centered)

**Ground** `{colors.green-dark}` (`#136636`, the single green frame of the run), `frame-pad`. **Focal** a 2-line
sign-off at `display-lg` in `{colors.cream}`, centered. **Composes** stamp, summary SVG badge. **Accent** one `{colors.pink}` or `{colors.yellow}` stamp rotated −6deg in a corner.

### 5 · Featured Marker (callout · move: hard-shadow focal · left/asymmetric)

**Ground** `{colors.cream}`. **Composes** marker-block, illustrated SVG visual proof beside/above it.
**Focal** the pink marker-block with the signature orange+ink hard offset shadow, paired with a concrete SVG visual metaphor.

### 6 · Comparison Ledger (data · move: matrix · left)

**Ground** `{colors.cream}`, `content-gutter`. **Composes** comparison-table.
**Focal** the cream-2 table with ink head row; one column fill (pink or green) marks the winner with animated SVG check/cross stamps.

### 7 · Interactive Pipeline & Scanner Rig (`svg-pipeline-machine` · move: mechanical pose-ladder · center)

**Ground** `{colors.cream}`. **Composes** kicker-block, headline, `svg-pipeline-machine`, bottom callout banner.
**Focal** a full-width inline `<svg>` conveyor belt or processing pipeline (occupying 55%–65% of canvas) with 2–3 checkpoint arches/stations (each topped with a circular icon badge: monitor, loop arrows, checkbox, shield, chip) leading into a dark `#0F0F0F` processing machine with glowing `#1F8A4C` or `#F5C518` eyes and a rotating gear.
**Choreography** Item cards (e.g., an invoice card, a task ticket, a phone unit) travel along the conveyor track via GSAP `x`/`y` keyframes, pausing briefly at each station as the arch lights up (`#1F8A4C` green for pass, `#E85A1F` orange/red for fail), checkboxes tick (`scale: 0 → 1, ease: "back.out(2)"`), and a final stamp (`XONG ✓` or `KHÔNG ✕`) slams down (`scale: 2.2 → 1, rotation: -6`).

### 8 · Live Card Sorter & Impact Meter (`card-sorter-meter` · move: card-morph + stat-bar fill · split)

**Ground** `{colors.cream}`. **Composes** category meter card (left/top), checkpoint gates (center), 2 sorted columns (right/bottom: e.g. `{colors.green}` `AI LÀM ĐƯỢC` / `ĐẠT CHUẨN` vs `{colors.cream-2}` `VẪN CẦN NGƯỜI` / `ĐỐI THỦ`).
**Focal** A stack of 4–7 item cards deals out one by one through the central filter gates and sorts into the two columns via GSAP `x`/`y`/`rotation` tweens, while the category card's impact progress bar (`MỨC DỄ BỊ ẢNH HƯỞNG` / `ĐIỂM VƯỢT TRỘI`) dynamically fills (`scaleX` / `width` in `#E85A1F` or `#1F8A4C`) and increments its counter (`1/7 → 4/7`).

### 9 · Multi-Layer SVG Cross-Section / X-Ray (`svg-cross-section` · move: sequential spotlight + layer reveal · center)

**Ground** `{colors.cream}`. **Composes** kicker-block, headline, `svg-cross-section` (occupying 60% of canvas).
**Focal** A detailed inline `<svg>` cut-away cross-section with `4px` `#0F0F0F` structural walls:
- *Scenario A (Organization / Workflow)*: A 3-floor building cross-section (`Senior`, `Có kinh nghiệm`, `Người mới vào nghề`) with desks, chairs, computer monitors with progress bars, and overhead desk lamps that cast warm yellow (`#F5C518` at `0.35` opacity) triangular spotlight cones turning on sequentially; task cards slide out of the bottom floor into an AI processor.
- *Scenario B (Hardware / Product Tech)*: An X-ray cross-section of a device showing internal battery cells filling with `#1F8A4C` energy, cooling pipes with moving particles, and protective armor shields deflecting impact arrows.

### 10 · Animated SVG Data-Viz & Diverging Chart (`svg-dataviz-chart` · move: stroke-draw + area reveal + bracket slam · center)

**Ground** `{colors.cream}`. **Composes** kicker-block, headline, optional pinned source card (`badge-rotated`), `svg-dataviz-chart`.
**Focal** A large `<svg>` chart (`viewBox="0 0 1200 600"`) with `4px` `#0F0F0F` axes, `JetBrains Mono` axis labels (`2021..2026`), a dashed vertical milestone line, and 1–2 data curves drawn progressively from left to right via GSAP `stroke-dashoffset`. When two curves diverge (e.g. baseline in `#2A2A2A` vs impacted curve in `#1F8A4C` or `#E85A1F`), a shaded polygon fill (`#F06CA8` or `#E85A1F` at `0.25` opacity) fades in between them, followed by a vertical bracket on the right and an oversized `stat-num` callout (`-19%`, `+240%`) slamming in with a hard offset shadow.

## Composition Rules

### Do

- Compose around **one visual metaphor per frame**, where the **2.5D Cel-Shaded illustration + interactive `<svg>` stage occupies 70%–80% of visual weight** (`35%–45%` clean breathing space).
- Enforce the **Minimal-Text Ceiling (`Show, Don't Write`)**: cap Full Motion frames at **max `6–12` words total** (`1` focal title/number of `2–5` words + `0–2` micro-tags of `1–3` words).
- Use **75%–85% Illustrated & 2.5D Archetypes (`#1–#60+`)** across every video — mixing both **proven archetypes (`#1–#60`) and `2–4` newly proposed domain-specific metaphors/overlays** tailored to the video topic — so viewers watch living mechanisms, 2.5D illustrations, moving vectors, and self-drawing charts, never a wall of text boxes.
- **Ban MS-Paint Primitives:** Never fake machines, vaults, tanks, characters, buildings, or complex props using bare SVG `<rect>/<circle>/<ellipse>` primitives. Generate clean **Neo-Brutalist 2.5D Cel-Shaded** editorial assets (`#FFFFFF` background, `6–8px` closed `#0F0F0F` ink strokes, 2-tone cel-shaded depth, **0 text inside images**), extract clean RGBA via `scripts/extract-cm-illustrations.py` (`illos_qa.png` verified on `#EFE9D9` & `#136636` via `read_file`) or `remove-background --device cuda`.
- Style every SVG illustration and container in authentic `creative-mode` Neo-Brutalism with **softly rounded 4 corners (`16px–24px` large frames / video windows, `12px–16px` cards / badges, CSS pills `999px` / SVG `<rect>` pills explicit `rx = ry = height / 2` — never sharp `0px`)**, crisp `4px` (`#0F0F0F`) strokes, flat fills from the approved palette (`cream`, `cream-2`, `green`, `pink`, `orange`, `yellow`), and hard offset drop shadows.
- Use **two or three accents per frame**; reserve `{colors.green-dark}` full-bleed ground for the closing plate.
- Spend the featured orange+ink hard offset shadow on **one hero callout or card per frame** (structural SVG elements may use ink-only hard offset shadows).
- Size headlines **fit-to-measure**; keep text concise (`6–12` words max) so the 2.5D illustration & SVG motion are the star.

### Don't

- **Never build a "text-only slide deck" video or cram bullet lists / multi-line explanations onto machine parts.**
- **Never draw complex machinery, animals, vaults, barrels, or props out of crude MS-Paint `<rect>/<circle>` primitives.**
- Don't use generic floating bokeh or soft SaaS gradients; keep all SVG graphics & 2.5D cel-shaded cutouts crisp and Neo-Brutalist (`#0F0F0F` ink strokes + flat 2-tone shading).
- Don't set Archivo Black in sentence case or letter-space it beyond −0.01em.
- Don't use all four accents on one frame, a fifth accent, or pure white.
- Don't center long body paragraphs; prefer short labels attached directly to diagram nodes.

## Aspect-Ratio Behavior

| Treatment         | 16:9                            | 9:16                         | 1:1                      |
| ----------------- | ------------------------------- | ---------------------------- | ------------------------ |
| Wordmark Cover    | two lines + SVG hero centered   | stacked taller, SVG center   | centered, tighter        |
| Big Claim         | claim left, SVG icon right      | claim top, SVG below         | claim centered           |
| Stat Grid         | head over 3-up row w/ SVG icons | head top, 3 stacked w/ icons | head top, 2×2 (4th cell) |
| Closing Plate     | sign-off centered, stamp corner | stacked, stamp below         | centered, stamp corner   |
| Featured Marker   | marker + SVG visual asymmetric  | marker bottom, SVG top       | marker + SVG stacked     |
| Comparison Ledger | full-width table w/ SVG stamps  | 2-col table w/ SVG stamps    | 2-col table              |
| Pipeline & Rig    | horizontal conveyor + 3 arches  | vertical/2-tier conveyor     | compact 3-arch conveyor  |
| Card Sorter       | meter left, gates mid, 2 cols R | meter top, 2 cols side-by-side below | meter top, 2 cols below |
| SVG Cross-Section | wide 3-floor / device cut-away  | tall 3-floor / vertical X-ray| square 3-floor cut-away  |
| SVG Data-Viz Chart| wide 16:9 chart + right bracket | tall chart + bottom callout  | square chart + R bracket |

Safe area holds the `3.3cqw` chrome inset on the short edge for every ratio; re-step display per
ratio so no load-bearing line drops below the 1.4cqw floor.

## Approved Entities

No real customers, logos, or vendors are defined in the source — render any such mark as a
placeholder. Products/sections are content-agnostic; the system supplies geometry, not brands.

## Numerals & Claims (hard rule)

Never invent figures, percentages, counts, or dates at frame scale. Render data slots as
`— figure —`, `{metric}`, `N×`. Real numerals appear only when the script supplies them — the stat
grid and ledger especially carry placeholders, not fabricated values.

## Pre-Render Self-Audit

- **Visual Metaphor & Craft Ratio** — at least 75%–85% of frames feature a 2.5D Cel-Shaded illustration (`#FFFFFF` → clean RGBA `illos_qa.png`) or multi-layer interactive `<svg>` mechanism (`#1–#60+` + newly invented topic metaphors), with **max `6–12` words/frame**, `35%–45%` breathing room, and `0` MS-Paint primitives or bullet lists.
- **Squint** — the hero 2.5D illustration / SVG mechanism or primary figure dominates at 3–5× its neighbor.
- **Accents** — two or three per frame, never all four; green ground only on the closer.
- **Depth** — 5-Layer 2.5D Stage separation + hard offset shadows (`#0F0F0F` or `#E85A1F` + `#0F0F0F`); color-block contrast otherwise (`0%` CSS blur).
- **Geometry** — bold `4px–8px` `#0F0F0F` strokes and **softly rounded 4 corners (`16px–24px` / `12px–16px` / CSS `999px` / SVG `<rect>` pill `rx=ry=height/2`)** on all cards, video frames, and SVG containers (never `0px`); rotation at −4/−6deg for stamps/badges.
- **Type** — Be Vietnam Pro / Archivo Black uppercase (`1.14` lh for Vietnamese), fit-to-measure, ≥1.4cqw on load-bearing lines.
- **Fabrication** — every numeral traces to the script, else placeholder.

## Known Gaps

- **Archivo Black requires Google Fonts**; pair with `Be Vietnam Pro` (`weight: 900`) for Vietnamese diacritics.
- **9:16 / 1:1 are guidance**, not pixel-locked; verify the legibility floor per ratio.
- Complex editorial objects, machines, and characters are **generated cleanly via `image-generator` (2.5D Cel-Shaded on `#FFFFFF`, 0 stray text) + `extract-cm-illustrations.py` / `remove-background --device cuda`**, paired with crisp inline `<svg>` overlays (`24+` modules), multi-part rigs, and charts — never crude `<rect>/<circle>` drawings.

## Production Guardrails (Vietnamese, Contrast & Video Canvas)

- **No Slide-Deck Topbar / Footer Chrome on Videos:** Never render `.cm-topbar` (`01 // SECTION` + brand pill) or `.cm-footer` (`DESCRIPTOR` + `01 • 10` page counter) on motion videos. Those artifacts belong only to static slide decks and clutter the top and bottom of video frames.
- **Vietnamese Uppercase Display Line-Height:** When rendering uppercase Vietnamese text with stacked diacritics (`Ể`, `Ẳ`, `Ấ`, `Ữ`, `Ộ`, `Ệ`), use `Be Vietnam Pro` (`weight: 900`) or `Space Grotesk` (`weight: 700`) with `line-height: 1.12 – 1.18` (never `0.90–0.96`, which causes stacked accents to collide with adjacent lines).
- **No Regional-Indicator Flag Emojis on Windows Headless Chromium:** Never use `🇻🇳` or other flag emojis in HTML text (Chromium on Windows renders them as monochrome two-letter codes `VN`). Always use an inline `<svg>` vector flag/badge.
- **WCAG AA Contrast on `#1F8A4C` Green:** `#EFE9D9` cream text on `#1F8A4C` green has a `3.61:1` contrast ratio — valid for large display text (`>= 24px` bold), but **fails WCAG AA (`4.5:1`) for small mono labels (`< 24px`)**. Wrap small mono labels on green cards inside an `#0F0F0F` ink pill (`color: #EFE9D9`, `16.4:1`), and use `{colors.green-dark}` (`#136636`, `5.86:1`) for full-bleed green closing plates.
- **Two-Tier Scene Architecture (`Tier 1 Clean` vs `Tier 2 5-Layer 2.5D Hybrid + 24+ Interactive SVG Overlays`):**
  - *Tier 1 — B-Roll, Press & Articles:* B-roll / press frames occupy `65%–82%` of canvas (never crop main subject) with max `1–2` concise corner pills; horizontal press / webpage / tweet screenshots MUST use `object-fit: contain` (never cut side text, never overlay stickers/video on headlines; place any summary strip separately below the image) and **MUST include an animated yellow highlighter sweep** (`#F5C518`, `#20 Yellow Highlighter Sweep`, left-to-right `clipPath` synced to narration `t >= start_of_phrase + 0.05s`) over the exact spoken headline or paragraph/metric, measured accurately from `read_file` and verified on settled snapshots.
  - *Tier 2 — `Full 100% Motion` (`5-Layer Stage + 2.5D Cel-Shaded Craft + Minimal Text`):*
    - **5-Layer 2.5D Stage Stack:** (L1) Paper ground + dot/Bezier grid → (L2) Grounded anti-phase shadow + back trajectory layer → (L3) Primary Hero Subject (**2.5D Cel-Shaded RGBA cutouts** with Multi-Pose Sprites / Multi-Part Illustrated Rigs + Rigged SVG) → (L4) **`24+` Interactive SVG Overlays** + front trajectory layer + `clipPath` X-Ray / front glass shell → (L5) Parallax foreground + Virtual Camera 2.5D.
    - **2.5D Cel-Shaded Cutout Puppet Rigging (`Ban Static Whole-Sprite Wobble AND Ban Flat MS-Paint SVG Boxes`):**
      - NEVER hold one monolithic gộp PNG merely bobbing/scaling across `> 6–10s`, and NEVER replace rich 2.5D Cel-Shaded illustrations with crude flat `<rect>/<circle>` SVG boxes.
      - Instead, build **Separated Moving 2.5D Cutout Parts**: generate/split each mechanical prop, UI card, orb, hand, body, shackle, lid, crane arm, or character limb as crisp `#FFFFFF`-bg zero-text **Neo-Brutalist 2.5D Cel-Shaded** cutouts (`6–8px` `#0F0F0F` ink contours, 2-tone cel shading) or split islands from `cm_*.png`, extract clean RGBA via `scripts/extract-cm-illustrations.py` (pass `--hollow <names>` ONLY for cages/gates/frames so enclosed white gaps punch open while solid specular highlights on orbs/cards stay 100% opaque; verify `illos_qa.png` on `#EFE9D9` & `#136636`), layer with painter's order + dynamic ground shadows + `clip-path` sockets, and animate REAL story-driven mechanics in GSAP `60fps` using pure sub-pixel `x/y/scale/rotation` transforms (`immediateRender: false` + `tl.set(..., {autoAlpha:0}, 0)` on mid-timeline sparks/flashes, `font-size >= 31px` if stage zooms `< 1`). Keep **`max 6–12` words total per frame** (`1` focal title/metric + `0–2` micro-tags, `0` bullet lists).
    - **`8` Physical `Living Idles` (Never Static):** (1) Float & Shadow Breathe, (2) Organic Breathing Squash (`50% 90%`), (3) Engine Idle Hum (`±1.2px`), (4) Pendulum Pivot Sway, (5) Gyroscopic 2.5D Tilt + Sheen, (6) Liquid Surface Slosh, (7) Magnetic Anticipation Tremor, (8) Secondary Follow-Through (`0.08–0.15s` lag).
    - **`24+` Interactive SVG Overlay Modules (`4 Groups × 6+`):**
      - *Light & Signal (`1–10`):* Phase-staggered Server/Circuit LED Matrix · Electric Arc / Spark Zigzag · Concentric Radar / Sound Ripples · Flow Packets along Bezier Pipes · Warning Beacon Spin · Volumetric Cone Beam / Lighthouse Sweep · **M#30** Signal Hop Bridge (`Device A ↔ Device B` dual Bezier packet hop + ripple) · **M#39** Red-Flag Pivot Semaphore (cần gạt semaphore cơ học xoay `svgOrigin` chuyển pha giữa cảnh báo đỏ và chuẩn xanh) · **M#48** Nerve-Bus Signal Pulse (xung tín hiệu chạy dọc các đường mạch nối Camera/Loa/Màn hình trên bo mạch 2 tầng) · **M#75** Six-Hero Assembly Ring (vòng tròn 6 nút đặc trưng vẽ nét `stroke-dashoffset` hội tụ đội hình trên mép khung phim không che mặt) · **M#78** Six-Stone Gauntlet Meter (thanh 6 nút màu Viên đá Vô cực `SPACE · POWER · REALITY · SOUL · TIME · MIND` sáng dần `stroke-dashoffset` tới `6/6 GAUNTLET`) · **M#86** Portal Ring Assembly Burst (vòng tia lửa Sling-Ring vẽ nét `stroke-dashoffset` màu cam–vàng chạy viền thanh chia khung phim khi cánh cổng mở hợp lực, 0% CSS blur) · **M#90** Yggdrasil Multiverse Loom Tree (mạch nhánh Bezier Cây Thế Giới đối xứng chuyển pha `stroke-dashoffset` từ tím lụi tàn sang xanh ngọc `#1F8A4C` hội tụ nút neo ngai vàng, 0% CSS blur) · **M#91** Cross-OS Handshake Bridge (cầu sóng truyền tệp `2` chiều `Quick Share ⇄ AirDrop` xuyên thủng rào cản hệ sinh thái + luồng hạt mã `QR 10GB/NGÀY`).
      - *Physics & Particles (`7–17`):* Parabolic Coins / Data Particles · Valve Steam / Puff Clouds · Impact Collision Sparks · Gravity Drip + Floor Splash · Geometric Confetti Burst · Magnetic Vortex / Polar Pull · Thermal Steam Plume & Convection Ring (`M#25`, sinusoidal multi-strand steam/heat airflow paths + particles changing color by state, 0% CSS blur) · **M#31** Kinetic Pulse Gauge (vòng nhịp vận động & dao động đàn hồi siêu nhẹ) · **M#32** Bass Boost Slider Wave (thanh gạt đẩy biên độ sóng trầm SVG + Anchored Squash) · **M#34** Sizzling Wok Flame & Aroma Ember (`svg` flame flicker `scaleY` + parabol aroma beads, 0% CSS blur) · **M#45** Air-Gap Pressure Vent Stream (luồng mũi tên áp suất không khí thoát dọc khe giấy hộp sản phẩm tạo hiệu ứng trượt êm *float-down*, 0% CSS blur).
      - *Tech & Layering (`13–29`):* Laser / X-Ray `clipPath` Sweep · Magnetic Loupe (`#46`) · Red-String Auto-Draw (`stroke-dashoffset`) · Precision Caliper Measure · Gauge Needle Tremor in Red Zone · 2-Layer Transparent Glass Shell (`back + front`) · **M#26** Calibrated Height Ruler (`67.5↔103cm`) · **M#27** `360°` Orbital Caster Arc · **M#28** Decibel Attenuation Bar (`85dB → -52dB` noise drop meter) · **M#29** Live EQ Spectrum (multi-band `scaleY` audio frequency bars anchored at bottom) · **M#33** ANC Drain Dual Bar (cặp thanh pin đối chiếu Bật ANC vs Tắt ANC song parallel) · **M#35** Trademark Seal & Border Pass Scanner (`clipPath` scanline + dual-country registration stamp) · **M#38** Bank-Tax Interlink Trace Scanner (tia quét mạng liên thông `Định danh ↔ Ngân hàng ↔ Thuế` làm sáng từng nút giao dịch chuyển khoản ẩn) · **M#40** Cross-Market Price Benchmark Bar (thanh định chuẩn sức mua địa phương có con trỏ trượt `svgOrigin` chuyển pha vùng xanh ↔ cam) · **M#42** Viral-vs-Broadcast Lag Gauge (bộ đồng hồ kép đo độ trễ truyền thông — kim MXH xoay hết vòng `< 12H` đối lập kim truyền hình truyền thống `365 NGÀY`) · **M#44** Curvature Comb Plotter (lược vector độ cong SVG `stroke-dashoffset` đối chiếu điểm gãy `G1` vs mượt đều `G2`) · **M#46** Impulse Waveform Comparator (màn hình sóng kép đối chiếu chuỗi dao động suy giảm `10+` nhịp với `1` xung vuông sắc nét) · **M#47** Surface Micro-Layer Bond Cross-Section (mặt cắt vi mô 2 tầng đối chiếu lớp sơn phủ dễ bong với lớp oxit khóa màu thẩm thấu sâu) · **M#49** Nanometer Gate Shrink Meter (thước đo thu hẹp kích thước cổng bóng bán dẫn `4nm → 3nm → 2nm` làm tăng mật độ mạch & hạ nhiệt) · **M#50** Bandwidth Bottleneck Throttle Gauge (đồng hồ kim đo băng thông tụt xuống vùng đỏ khi dùng RAM ảo chạy qua bộ nhớ trong chậm) · **M#52** Parametric Geometry & Curvature Lab (bộ thẻ so sánh đường cong toán học thực *superellipse / clothoid / 90° step-cliff* + phép cộng hình khối trực quan đặt song song) · **M#53** Thumb-Reach Arc Heatmap (cung quạt vùng với ngón cái chuyển xanh an toàn → đỏ gượng với trên tỷ lệ màn hình lớn) · **M#54** Optical Path & Thermal Budget Split (tia sáng quang học tiềm vọng bẻ góc 90° ghép thanh chia ngân sách thể tích pin/nhiệt) · **M#55** Motherglass Yield Grid (lưới cắt tấm kính mẹ OLED đổi giữa mật độ tối ưu và phế liệu đỏ khuôn lẻ) · **M#58** Hint-to-Official Progress Meter (trục cột mốc dọc/ngang đẩy thanh tiến trình lộ hint từ `0% → 100%` kèm con chạy 2 trục khớp từng năm) · **M#60** Internal Volume Swap Meter (thanh đo hoán đổi thể tích khi nhấc mô-đun màn phụ nhường chỗ bơm đầy pin `7.250 mAh`) · **M#62** Optical Clarity Louver Meter (cung tia sáng quang học đo góc nhìn rộng/trong trẻo vs vùng hẹp tối lá chắn Privacy) · **M#64** X-Gene Polarization Split Gauge (lăng kính phân cực DNA tách `2` quỹ đạo phe đối lập) · **M#65** Mutation Fault Overload Meter (đồng hồ áp kế lò phản ứng vọt đỏ rung cảnh báo đột biến lỗi) · **M#66** Dual-Earth Incursion Impact Radar (lưới radar song cầu đo điểm va chạm đa vũ trụ) · **M#70** Sacred Timeline Branch Ribbon (dải lộ trình rẽ nhánh đa vũ trụ hai mốc `1945 ──▶ 2026` vẽ điểm rẽ SVG `stroke-dashoffset` minh hoạ Nexus Event) · **M#71** Crease-Stress Sliding Laminate Meter (thước đo lực căng bề mặt giảm về vùng xanh khi 3 lớp kính trượt đồng bộ qua gáy bản lề) · **M#72** Split-Cell Charge & Power Balance Bar (thanh chia dòng nạp song song 2 buồng pin qua cầu bản lề kèm mốc `50%/20P` & `24H`) · **M#73** Fold-Cycle Tolerance Odometer (bộ đếm Odometer cơ học chạy đồng bộ cánh tay robot kiểm tra độ bền chạm ngưỡng `1.000.000` lần gập) · **M#76** Nuclear Intercept Countdown Arc (thanh cung quét `180°` với vạch đếm ngược `T-00:05 → PORTAL LOCKED` đổi pha đỏ sang xanh theo nhịp chuyển hướng tên lửa) · **M#79** Multiverse Probability Counter (bộ đếm xác suất `14.000.605 → 1` kịch bản thắng kèm tia quét xanh lục Time Stone, `0` CSS blur) · **M#81** Sunlight Glare & Nit Window Meter (thước đo độ sáng nắng gắt đối chiếu `5%` Peak HDR `6.000 nit` vs `100%` toàn màn `HBM 1.200–2.000 nits` + sóng làm mờ PWM) · **M#82** Pixel-Pitch Photon Counter (bộ đếm & dòng hạt photon đi qua cửa sổ cảm biến `1"` sạch nét so với cổ chai nhiễu hạt trên cảm biến nhỏ nhồi `200MP`) · **M#83** Energy-Density Pack Meter (thanh đo mật độ nén năng lượng `Silicon-Carbon` nhồi `6.000–7.500 mAh` trong cùng độ dày thân máy) · **M#84** Thermal Throttle FPS Drop Gauge (đồng hồ kim đo bóp xung nhiệt tự tụt `60 FPS → 30 FPS` và hạ sáng màn hình khi buồng nhiệt vượt ngưỡng) · **M#85** Quantum Time-Dilation Dial (đồng hồ lượng tử 2 vòng đồng tâm xoay theo `svgOrigin` cố định hiển thị tỷ lệ nén `5 NĂM ⇄ 5 GIỜ` & khóa tọa độ Time Heist, 0% CSS blur) · **M#87** Anvil Echo & Incursion Fracture Meter (thanh xung chấn tiếng búa & vết nứt va chạm Incursion TVA đối chiếu `2008 IRON MAN ⇄ 2026 DOCTOR DOOM` với các cột sóng `scaleY` đập theo nhịp đe) · **M#88** TVA Branch Redline Monitor (màn hình CRT cổ điển viền `#0F0F0F` hiển thị trục Dòng thời gian Thiêng liêng `#F5C518` & nhánh biến thể vẽ nét `stroke-dashoffset` xuyên thủng vạch đỏ `RED LINE / PRUNE REQUIRED`) · **M#89** Time-Slip Loop Calibrator (hai vòng chia độ đồng tâm xoay theo `svgOrigin` cố định kèm bộ đếm vòng lặp `LOOP #001 → #312 · LOOM OVERLOAD` theo nhịp trượt thời gian) · **M#93** Multi-Brand Innovation Velocity Race (bánh đà đơn hãng chậm đối chiếu đấu trường `7` bánh răng đa hãng Android quay tốc độ cao theo chuẩn `svgOrigin`) · **M#94** Dual-Axis Share vs Profit Meter (đòn cân `2` trục xoay `svgOrigin` đối chiếu độ phủ thiết bị `72%` vs tỷ trọng chi tiêu `70,5%`).
      - *UI & Annotation (`19–33`):* Cursor Click Ripple · **Yellow Highlighter Sweep** · Target-Locked Leader Lines · `-6°` Ink Stamp Slam · Voucher Scissor Cut (`clipPath` split) · `back.out(2)` Tick / Cross Pop · **M#36** Heritage Year Stamp & Dual-Location Pin (`1955 ↔ 1979` / route pin Bezier hop + odometer stamp) · **M#37** FOMO Countdown & Discount Slash Stamp (vòng đếm ngược FOMO rung ép `Anchored Squash` kết hợp gạch chéo giảm giá `stroke-dashoffset` & dấu `-6°`) · **M#41** Verdict Poll Split-Meter (thanh bình chọn đối lập 2 đầu `XỨNG ĐÁNG ↔ QUÁ ĐẮT` nảy nhịp thu hút bình luận, `0` emoji) · **M#43** Golden-Peak vs Patchwork Curtain Track (thanh hành trình rèm sân khấu so đỉnh di sản rực rỡ `2019 · 2023` với giai đoạn giảm nhịp `2024 · 2026`) · **M#51** Storage Fill-Overflow Alarm Bar (thanh đo đầy bể dung lượng báo vạch đỏ chạm trần ở `64GB` vs dư dả ở `256GB`) · **M#56** Form-Factor Ratio Morph Frame (khung biến đổi tỷ lệ viền mỏng `16:10 → 20:9` hoặc gập/mở `5,4" ↔ 7,6"` giữ gọn bề ngang) · **M#57** Relationship Status Stamp Flip (con dấu trạng thái `-6°` đóng phập với viền nứt đảo chiều chuẩn bị lật nhãn quan hệ) · **M#59** Dual-Choice Poll Tally Bar (thanh bình chọn 2 lựa chọn thời điểm/dự đoán `TRƯỚC TẾT ↔ SAU TẾT` nảy nhịp kêu gọi bình luận ở cảnh kết, `0` emoji) · **M#61** Launch-Window Revenue Gate (cổng chắn thời gian `T9 vs T12` đóng/mở dòng khách bảo toàn doanh số bản Pro) · **M#63** Cross-Border Spec & Tax Morph (bộ biến đổi thông số pin & hệ số thuế phí `1,5–1,7×` khi sản phẩm vượt biên giới chính hãng) · **M#67** 2003→2026 Legacy Link Ribbon (dải nhãn năm bo tròn đôi kết nối mốc phim di sản và sự kiện hiện tại trên mép cửa sổ điện ảnh/báo chí) · **M#68** Alkali Mutant Dossier Header (thanh pill hồ sơ quân sự bo góc `16px` viền `#0F0F0F` + dấu mực `-4°` đặt trên khung phim nhân vật/căn cứ không che mặt) · **M#69** War-Dossier 4F Stamp (thẻ hồ sơ quân ngũ bo góc `16px` kèm con dấu mực đỏ nghiêng `-6°` đặt góc khung phim tài liệu/tiểu sử không che mặt) · **M#74** Viewport Keyboard-Occupancy Slider (thanh trượt đối chiếu tỷ lệ chiếm dụng bàn phím `70%/30%` trên màn ngoài `5,4"` với không gian mở rộng `7,6"`) · **M#77** Variant Escape Multiverse Tree (cây nhánh thời gian `2012 NEW YORK → 2026 DOOMSDAY` vẽ nhánh lục `stroke-dashoffset` kèm đầu mũi tên vector chuẩn mực) · **M#80** Snap Half-Life Disintegration Bar (thanh tỷ lệ `100% → 50%` cắt đôi `clipPath` kèm hạt phân rã hình học khi búng tay) · **M#92** Multi-Window 90:10 & Bubble Dock (thanh chia tỷ lệ đa nhiệm `90:10` kết hợp cụm bong bóng nổi `App Bubbles` `popIn` & thanh tác vụ Desktop Mode).
    - **`7` Virtual Camera 2.5D Moves:** Parallax Dolly Pan (`0.2×/0.5×/1.0×/1.4×`) · Whip-Pan / Snap-Zoom (`0.22s`) · Macro-to-Empire Pullback (`2.4× → 1.0×`) · 2.5D Tabletop Tilt (`rotateX(18deg)`) · Rack-Focus Contrast Dimming *(0% CSS Blur)* · Impact Micro-Shake (`±5px → 0`) · Split-Screen Simultaneous Action.
    - **`4` Mandatory Pivot & Coupled Kinematics Rules:** Single rotation `svgOrigin: "cx cy"` (`translate` on outer `<g>`, `rotation_pivot_drift = 0`); FK Multi-Bone chain (`pelvis → torso → arm/leg`) using explicit `svgOrigin: "0 0"` at `t = 0` (`uarm-l` `+135°..+146°`, `uarm-r` `-135°..-146°` for raised V arms); Coupled Kinematics (`θ2 = -θ1 × R1/R2` gears, `sin(θ)` crank pistons); Anchored Squash & Stretch (`sx × sy ≈ 1`).
    - **`6` Style Mix-Ins:** Blueprint X-Ray Inset (`#071426`) · Red-String Detective Collage · Thermal / Oscilloscope Lab HUD · 2.5D Isometric Diorama · Multi-Bone Puppet & Lottie Theatre · 3D Stylized Matte (`Three.js` offline, `preserveDrawingBuffer: true`, `HemisphereLight + DirectionalLight`, GSAP `onUpdate`, no `requestAnimationFrame`).
- **Sub-Composition `@font-face` & Zero Unicode Emoji:** Embed local `@font-face` `Be Vietnam Pro` (`600–900`) and `JetBrains Mono` (`700–800`) directly inside each sub-composition's `<template><style>` (and `index.html`), never relying solely on root styles; **never use any Unicode emoji** (`🎄`, `⚡`, `✓`, `🇻🇳`...) — draw icons via inline `<svg>`.
- **Multi-Beat Pacing, Articulated Rigs & Craft Floor (`>= 28px`):** Any shot `> 16s` covering multiple narration points MUST split into `2–3` `.sub-beat` segments (`6–15s` each, `switchShot` synced to voice phrases) rather than holding one static visual. Abstract math/physics comparisons MUST render real computed side-by-side parametric SVG geometry (`M#52` / `M#44`), and mechanical hinge/sliding interactions MUST use painter-ordered Rigged 2.5D SVG (`#100`, `#93`) with `autoAlpha: 0` initialized on dashed `stroke-dasharray` paths before `drawPath`. Enforce readable type floor `>= 28px` (`data-layout-ignore` only on decorative micro-annotations), continuous subtle motion (`cardBreath`/`floatIdle`/scanner) to avoid `dead_stretch > 3s`, `top >= 205–270px` on `9:16` cards for multi-platform Safe Zone (`Layout: 0 issues`), and Playwright multi-keyframe QA (`closed / mid / open / settled`) via `read_file` prior to rendering.
- **SVG `rx`/`ry`, Overflow & Hardware Render:** Set explicit `rx = ry = height / 2` on SVG `<rect>` pills (never `rx="999"`). Avoid `filter: blur(...)`, CSS `drop-shadow(...)`, and `mix-blend-mode` on main fast-capture layers; attach `data-layout-allow-overflow` for intentional camera zoom/pan and `data-hf-media-start-basis="local"` when child `<video>` has `data-start > 0`. Default render uses `--workers 8` (fallback `6`/`auto` on smaller machines) and shared `--frames-cache-dir "D:\cache\hf-render-cache"` across `16:9` & `9:16`.
