# TOSS — Rev 08

**Concept:** a **drawing sheet for a real object** — a product launch printed on the same paper as the shop notes. Title block, plate numbers, dimension lines, a revision cloud. The launch half sells the cube; the journal half admits it took eight tries.

**Pitch:** one sheet, three plates, an object you can almost pick up.

## Why this fits TOSS

TOSS is a **thing** — screen, packaging, buttons, a place on a desk — so the page is organized like the document an industrial designer keeps, not an essay. The emotional move is that the measurements are human: a dimension line across the cube reads **ONE HAND**, the title block reads **STATUS: ON MY DESK**, the revision table ends at **FELT RIGHT**. Technical grammar, personal content.

## Palette

| Token | Hex | Role |
|---|---|---|
| `--sheet` | `#EDE7DB` | page; warm bone |
| `--sheet-deep` | `#E2DACA` | build plates, recessed bands, table heads |
| `--plate` | `#F7F3EA` | photo mounts, print sheets (lighter: they sit *on* the page) |
| `--ink` | `#1A1714` | text, drawing strokes |
| `--graphite` | `#55504A` | captions, secondary copy |
| `--oxide` | `#7C2029` | the buttons: ticks, stamps, links, focus |
| `--oxide-lit` | `#A02E36` | hover/press, the box red |
| `--oled` | `#0C0F0D` | screen glass |
| `--oled-yellow` | `#F0C64E` | screen header only |
| `--oled-cyan` | `#6FD0E6` | screen values, counters |

Hairlines: `color-mix(in oklab, var(--ink) 18%, transparent)`, never gray. **OLED colors appear only inside screen-shaped rectangles** — a 3px status line, a counter, a progress bar — so the screen reads as a window into the device. One soft contact shadow; no gradients, glass, or glow.

## Typography (Fontsource)

- **Archivo Variable** (`@fontsource-variable/archivo`, `wght 100–900`, `wdth 62–125`) — display and body. Wordmark and numerals: `wght 900, wdth 118`, tracking −0.035em, line-height .82. Body 400/500, 18px/1.55, max 46ch. The width axis does the work: condensed labels, expanded headlines, one family.
- **IBM Plex Mono** (400/500) — annotations, captions, spec cells, plate numbers, button labels. 12px minimum, uppercase, tracking .08em.
- No serif, no handwriting font: a fake pencil would undercut the precision; CAD annotations are typed.

## Layout: five sheets

A 1px frame inset 24px with 10px corner registration marks. Sticky left rail (64px, ≥1100px): `01 TITLE / 02 OBJECT / 03 REPRINT / 04 NOTES / 05 REVISION`, current in oxide. Content max 1320px.

**01 Title.** Hero, below. Title block bottom-right, 4×2 mono cells: `PROJECT TOSS` · `DEEP DIVE / INDUSTRIAL DESIGN` · `SEP 2026` · `MATERIALS 3` · `PRINTERS 4` · `REVISIONS 7–8 / 2 DAYS` · `SHEET 01 OF 05` · `STATUS ON MY DESK`. Unknown fields are omitted, never blanked.

**02 Object.** 5/7 split. Left, photo 2 (open) on a `--plate` mount, captioned `PL. 02 — OPEN. BOARD, BATTERY, WIRING.` Four callout dots connect by hairline leaders to a right column of BOM rows — the build as a parts list, not a process paragraph:

```
4 × PRINTERS, RUNNING AT ONCE
3 × MATERIALS
1 × FIRMWARE, MODIFIED
HEAT-SET INSERTS + MELTED JOINTS
```

Hover a row and its dot fills oxide; hover a dot and the row highlights. Below, the exploded SVG (screen / board / battery / speaker / shell) beside photo 3 at 1:1, captioned `PL. 03 — PACKED`. The box is the launch.

**03 Reprint.** Build plate left, print log and press right. Above, the two-days ruler: a hairline with eight ticks, `SEVEN OR EIGHT VERSIONS / TWO DAYS`, four 2px-stroke printer glyphs blinking in sequence. Below, the pull quote at 40px: *"I kept reprinting them until they actually felt nice in my hand, not just until they worked."*

**04 Notes.** A tall sheet: three small drawing fragments pinned down the left edge (button section, die logo, screen bezel), four annotations hanging in the right margin.

**05 Revision.** A revision table, `A` through `H`, most rows blank, `H` reading `CURRENT`. Below, the "what I'd do differently" text inside a **revision cloud** — one SVG path, 1.5px oxide stroke, dash-animated in — stamped `NEXT REV` at −6°. If the line is missing, the sheet says `REV I — NOT YET MARKED`. Never invent it.

Footer: the shared next-experience transition, styled as the title block running off the sheet edge.

## Hero composition

Desktop 12-col, 92vh max.

- **Cols 1–6:** mono `DEEP DIVE · INDUSTRIAL DESIGN · SEP 2026`; **TOSS** at `clamp(88px, 15vw, 216px)`; `A fidget cube that runs slideshows.` at 24px; the first two sentences of the reflection at 18px.
- **Cols 7–12:** a 560px drawing stage. An **isometric SVG cube drawn, not rendered**: hairline edges, no shading, one face hatched at 6%, **layer lines every 5px at 8% opacity** — the physical tell. Screen recess, two button wells, speaker grid, two corner screws. Two ghost outlines, dashed at 10%, offset 14px and 28px: onion-skin CAD.
- **The finished photo overlaps the drawing**, 380px wide, 4:5, rotated −1.5°, `--plate` border 8px, shadow `0 18px 40px -24px rgb(26 23 20 / .45)`. The crop keeps the hand entering from the bottom edge; the hand is the scale reference.
- **Dimension line** cube to photo edge, arrows both ends, labeled `ONE HAND`. Vertical at right: `STILL ON MY DESK`. A leader curves to the top margin: `NOTE 04 — PASSION`.

## Motion

`--ease-draw: cubic-bezier(.65,0,.35,1)` (mechanical), `--ease-settle: cubic-bezier(.16,1,.3,1)` (paper landing). 120ms hover, 240ms state, 700ms draw. Nothing bounces; print doesn't bounce.

- **Load (≤1.1s):** cube edges draw via `pathLength="1"` dash offset, 40ms stagger; dimension lines extend from center; the photo plate drops 6px and settles; title-block rules wipe left→right. No text fade-ins.
- **Scroll:** hairlines and leaders draw once on `IntersectionObserver`. Plates never parallax. Rail ticks.
- **Hover a plate:** lifts 2px, shadow deepens, 1px oxide keyline.
- **Signature — the reprint pile.** A real `<button>` labeled `REPRINT` (paper key, 1px ink border, 3px bottom edge). Each press lays a new print sheet on the pile: `translateY(-6px) rotate(.4deg)`, 1px drop over 240ms; the OLED counter ticks `PRINTS 03`; the log fills row `v3`; the key depresses 2px while held and auto-repeats every 420ms. At the eighth print the stack stops, the log's blank `CHANGE` cell fills with `felt nice in my hand`, and an oxide stamp rotates in at −8° over 260ms: `KEPT — v8`. `aria-live="polite"` announces "Print 3 of 8."
- **Reduced motion:** no draw-in, auto-repeat, lift, or drop; the stamp fades. Content identical.

## Mobile (<700px)

Single column. Rail becomes a 28px sticky strip: `TOSS · 03/05` plus a progress hairline. Hero: drawing at 55vw, then wordmark, copy, 2×2 title block; mounts lose rotation. Sheet 02 callouts become a numbered list under the photo, no leaders. Reprint: plate above, log below, `REPRINT` full-width 56px at thumb height; pile offset shrinks to 40px. Notes stack as numbered blocks. The revision cloud wraps at 30ch. Targets ≥44px, readable at 200% zoom.

## Competency presentation

Annotations, not tags: a circled number, a 1px leader, a mono label, two sentences in Archivo, hanging in the right margin.

- **Iteration (most):** not a point note — a **dimension bracket spanning the whole reprint section**, arrows both ends, labeled `WHERE I GREW MOST`. Growth as a measured span, which is what "seven or eight versions in two days" literally is.
- **Synthesis:** callout to the exploded drawing.
- **Risk Taking:** callout to the four-printer row.
- **Passion:** callout at the top, pointing at the word TOSS.
- Section color appears only as a 4px dot at each leader's origin, borrowed from the BLOB; text stays ink. These four notes are TOSS's contribution to the growth map.

## Three alternatives

1. **Bench Copy** — photocopied shop drawing: toner noise, red pencil, taped photos, coffee ring. Warmer, more zine, less launch.
2. **Layer Lines** — the page is 0.2mm stripes; scrolling prints it bottom-up, type revealed through the bands. Striking, riskier to read.
3. **One Hand** — macro tactility: one giant photo per screen, 4× crops of print texture, tiny captions in corners. Editorial, least process.

## Content gaps

1. **"What I'd do differently"** — no line exists; the cloud ships empty.
2. Growth notes for **Synthesis, Risk Taking, Passion**.
3. What changed v1→v8 (optional; log cells stay blank).
4. The **fourth photo** (top button + speaker), which the brief says exists.
5. Real specs: dimensions, mass, material names, printer models, board, firmware, button count, battery.
6. Does **TOSS** stand for anything? Don't expand it until confirmed.
7. Who designed and printed the box and die sticker.
8. Any photo of **failed prints or the pile** — Sheet 03 would sing.
9. Confirm September 2026 / Deep Dive framing.
10. One plain sentence on what it controls and how it connects; the screen says `Linked`, so the photo can carry that without inventing the protocol.

## Build notes

No 3D library. `CubeDrawing.svelte`: inline SVG, per-face `<g>` transforms. `ReprintBench.svelte`: `$state version`, 8-item array, `pointerdown` interval cleared in `$effect`. `Callout.svelte`: CSS grid plus one sized SVG. Reduced motion via one `matchMedia` store. An `@media print` block turns the page into an actual sheet — cheap, on-theme.

## Unmistakably TOSS

No other experience has a finished object, packaging, a screen, and eight versions of one part — so only TOSS can be a drawing sheet. The oxblood is the actual button color; the OLED is the only cool light on the page; the last stamp says **KEPT**. Visitors should leave able to describe the object with their eyes closed: bone cube, red buttons, one hand, eight tries.
