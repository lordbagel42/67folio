# Poetry — The Reading Copy

**World.** A single-copy, two-color chapbook — linocut cover, letterpress title page, one contents sequence, pencil marginalia, a tipped-in errata slip, a colophon — that opens into a full-screen reading room. "Reading copy" is the book-arts term for the copy made to be read, not sealed. That is this collection, and Poetry is the only experience whose artifact is reading: interiority in "Song(s) of Myself" and "Cold is wet," then poems kept from Whyte, Oliver, two peers. Print vocabulary (plates, registration, folios, errata) gives that interiority a physical counterweight and extends the linocut cover instead of replacing it.

## Architecture: the book opens

**Recommend landing + open-the-book transition: `/poetry` is the experience page, and the existing `/poetry/[slug]` reader is the reading room it opens into.** No embedded second reader, no microsite.

- "Open the book" → `/poetry/gratitude-poem`. With View Transitions, the hero cover (`view-transition-name: cover-sheet`) shrinks into a 72px plate (32px mobile) in the reader header as the title page gives way to paper; "Collection" reverses it. Deep links, back, and reload work; the existing global rule makes navigation instant under reduced motion.
- Contents rows go to their poems with a paper turn (slide 18px + fade).
- Keep the reader's rail + paper, day/night, ← →, Esc, drawer. Restyle only: Courier labels, unified sequence, origin marks, cover plate, page turn; the slim site bar stays above it.
- The landing reads `poetry-night` and offers a Day/Night toggle in the imprint, writing the same key.

## Seven poems, one sequence

Drop the separate "My poems" / "Poems I've kept" groups on the landing. All seven run `01–07` in reading order, because the sequence is the story: three written, a turn into four kept, landing on "Upstream" — which rhymes with the cover's winding river (an interpretive rhyme, not a claim about the art).

- **Legend**, once above the list in Courier: `● written here` (filled vermilion dot), `○ kept close` (hollow soft-ink ring). Same marks in the reader rail.
- **Row:** mark · folio · title (EB Garamond) · first line (Garamond italic, soft ink, one-line clip) · author in Courier, right-aligned (`Raygen Rupe`; `Joshua Tree`, `David Whyte`, `Lucas Jones`, `Mary Oliver`). Real first lines sell the poems: "Is the thing that soak"; "One tree is like another tree, but not too much."
- Reader kicker becomes `● Raygen Rupe` or `○ Joshua Tree · kept`. One system everywhere.

## Palette

| Role | Day | Night | Use |
|---|---|---|---|
| Paper | `#F7F1E3` | `#1B1717` | fields; ink 14.5:1 / 15:1 |
| Paper deep | `#EFE5D0` | `#242020` | Contents/Marginalia band |
| Ink | `#231F20` | `#F4EAD7` | type, rules |
| Soft ink | `#6C625A` | `#B7AB97` | pencil, legends, first lines; 5.3:1 / 7.9:1 |
| Ember | `#C0391F` | `#FF8A64` | links, labels; 4.85:1 / 7.7:1 |
| Vermilion | `#ED492B` | `#FF7A55` | plates, footnote signs, large display only |
| Sun buff | `#F2DDB8` | `#332C26` | errata slip; ink text only |

One inline SVG `feTurbulence` grain at 5–7% multiply over paper, faint warm vignette. Reader night: rail flips to cream `#EFE6D2` with ink type; cover dims to `brightness(.88)`.

## Typography (Fontsource)

**Keep EB Garamond as the literary voice; retire Fira Sans Condensed inside this room** (it belongs to BLOB wayfinding and still loads globally). Replace it with **Courier Prime**, the typed proof-slip voice: folios, legends, edition lines, competency labels, errata stamp, colophon.

- **EB Garamond** (already loaded 400/400i/500/500i/600): display 500, `-0.04em`, line-height 0.84–0.95; poems 1.22–1.4rem/1.7. No extra display face — 6–9rem Garamond with a vermilion misregistration plate is the cover's voice.
- **Courier Prime** (`@fontsource/courier-prime` 400, 400 italic, 700; add latin imports): 0.72–0.8rem, uppercase, `0.12–0.16em`, line-height 1.7.

## Hero

Desktop ≥960px: the book lies open, `grid-template-columns: minmax(0,1.55fr) minmax(340px,1fr)`, `min-height: clamp(560px, calc(100svh - 4.6rem), 880px)`.

- **Left: cover sheet.** `<enhanced:img>` of `poetry-cover.jpg`, `object-fit: cover; object-position: 55% 66%` (pine, sun, birds, river survive the crop); grain. Top-left lockup: `Raygen Rupe` (Courier 700, ink) over `Poetry` / *`Portfolio`* (Garamond 500/400 italic, clamp 3–7rem, ink, `text-shadow: 3px 2px 0 rgb(247 241 227 / .42)` — an off-register paper ghost).
- **Hinge:** 28px spine shadow across the title page's left edge, 1px seam, 1.5% inner shadow on the cover's right edge.
- **Right: title page.** Paper and grain. Imprint in Courier: `One Stone · Community Read` / `2026`, over a 1px rule. Centered: custom SVG pine-sprig ornament (reused as section divider); `Poetry` / *`Portfolio`* with `text-shadow: 4px 3px 0 rgb(237 73 43 / .82)`; short vermilion rule; italic deck: "Seven poems — {minePoems.length} written, {readPoems.length} kept — from the One Stone Community Read." Bottom: **"Open the book →"** (ink fill, cream type, hover ember, 48px), quiet **"Read the note ↓"**, `First edition · 2026 · A reading copy`.
- **Load, "The Pull."** A paper curtain wipes down the cover like a press pull (`clip-path: inset(0 0 100% 0)`, 760ms, `cubic-bezier(.65,0,.35,1)`, 100ms delay) as the image settles from `saturate(.55) contrast(1.1) scale(1.02)` to full color (1.1s). Title-page items rise 10px and fade (420ms, 70ms stagger); the vermilion ghost slides from 10px to 4px offset (620ms ease-out).

## Sections, top to bottom

1. **Hero.**
2. **The Note.** Raygen's short first-person reflection (2–3 paragraphs; content gap). 12-column grid; prose cols 4–10, max 36rem, Garamond 1.25rem/1.65, 4-line vermilion drop cap. Left margin (cols 1–3, desktop): one Courier caption, `Community Read · 2026`, and an italic pull line if the copy offers one. Closes with a centered sprig rule.
3. **Contents.** Paper-deep band, hairline edges. `Contents` in Garamond italic ~3rem; legend in Courier; seven rows as above, 1px soft-ink rules, ~5.5rem tall. Hover/focus: the row rule redraws vermilion left→right (240ms), folio and title turn ember, first line brightens 70%→100%. Rows are links, 44px+, 2px ember focus ring at 3px offset.
4. **Marginalia** (below).
5. **Notes for a second printing** (what I'd do differently). A tipped-in errata slip, not a retro slide: buff `#F2DDB8`, `min(46rem, 92%)`, padding `2.2rem 2.5rem`, `rotate(-0.7deg)` desktop, shadow `0 18px 36px -22px rgb(35 31 32 / .45)`, jagged top edge via `clip-path`. Garamond italic heading; ink `ERRATA` stamp in Courier 700 with a 1.5px border, rotated 2deg; Raygen's 1–2 sentence line, italic `— R.R.`; caption in soft-ink Courier: "Pasted in after the first printing." No small vermilion text on buff.
6. **Colophon.** Centered, 36rem max: sprig, `Colophon` in Garamond italic, Courier lines — computed collection line, `First edition · 2026 · A reading copy`, `Cover linocut: [confirm credit]`, `Set in EB Garamond & Courier Prime`, `One Stone · Boise, Idaho`. Shared footer follows.

No photography required; only real photos if Raygen supplies drafts or proofs.

## Competency presentation

Four notes as **soft-pencil marginalia**, each opened by a footnote sign — `✳` Writing, `†` Critical Reading, `‡` Reflection, `§` Vulnerability — Garamond 2.25rem in vermilion (large enough for 3:1), `aria-hidden` with visually hidden "Note 1." Desktop 2×2 grid on the paper-deep band; each is a proof slip with no card chrome: 4rem hairline top rule, hanging sign in a 2.75rem column, label in Courier 700 uppercase, 2–3 sentences in Garamond 1.08rem/1.55, quiet "On the growth map ↗" link to that competency in the shared map. Hover/focus: sign rotates −6° and fills ember, rule thickens to 1.5px. All four competencies and notes are **unconfirmed**; ship structure, wait for Raygen's words.

## Motion spec

- **Signature: the book opens** — cover → reader plate, 480ms `cubic-bezier(.2,.8,.2,1)`; paper slides 18px from right, 360ms, 60ms delay.
- **Reader page turn** on ←/→: outgoing sheet `rotateY(0 → -20deg)` around `transform-origin: left center` under `perspective: 1600px`, sweeping spine shadow; incoming fades in 14px forward. 360ms `cubic-bezier(.5,0,.2,1)`, via View Transition pseudo-elements. Unsupported browsers crossfade; touch gets 180ms fade.
- Scroll: `IntersectionObserver`, once, 480ms, 12px rise, 40ms stagger; never re-animate the cover.
- Night toggle: 260ms color/background, a lamp dimming.
- Reduced motion: no Pull, transforms, page turn, or VT; opacity-only reveals or static.

## Mobile (≤700px)

Hero stacks: cover at `min(56svh, 86vw)`, `object-position: 55% 64%`, overlay title hidden; title page below with 1.25rem gutters, full-width 48px "Open the book," edition beneath; spine shadow becomes a horizontal seam. Note: single column, 3-line drop cap, caption inline. Contents keep number, title (1.4rem), one-line first line, small author line; rows ≥60px. Marginalia one column, signs inline; errata upright, full width, straight edge; colophon centered. Reader keeps its drawer; place the 32px cover plate beside "Contents" as the shared-morph target; tap targets ≥44px.

## Three alternative directions

1. **The Broadside** — seven single-sheet letterpress poems pinned across a studio wall, each with an eccentric measure; growth notes as pencil on proofs.
2. **The Workshop Table** — the collection as drafts and clippings, revisions in the margins; richer process, but risks inventing drafts we don't have.
3. **The Reading Room** — a lamplit ex libris interior, cover as framed plate, poems as seven spines; atmospheric, but loses the print precision and vermilion punch.

## Content gaps

- **The Note:** 2–3 first-person paragraphs about the Community Read. Nothing exists yet.
- **Growth notes:** confirm Writing, Critical Reading, Reflection, Vulnerability; a 2–3 sentence first-person note each. No "honestly."
- **Second printing:** one or two sentences on what they'd do differently.
- **Count mismatch:** data has 3 written / 4 kept; brief says 5 mine / 2 read, HANDOFF mentions missing "winter-themed poems." Use computed counts; confirm if more are coming.
- **Cover credit:** confirm the linocut is Raygen's; a layered original would enable a true two-plate reveal.
- **Wording and permissions:** "Community Read"; "2026" vs "Fall 2026"; credit style for "Joshua Tree" and "Lucas Jones"; confirm full-text use of Whyte and Oliver.
- **Optional:** coach credit, photos of real drafts/proofs, spot-check first-line clipping for "The Sun" and "Upstream."

## Why this is unmistakably Poetry

The only room built from paper, two inks, and reading time: cover, title page, folios, footnote signs, errata, colophon — and the only experience handing you a full-screen reading room with day/night. Neighbors are products (TOSS), fieldwork (YLab), tools (Flex Lab), equations (Applied Math); Poetry is interiority, the quietest, most tactile room, and the only one you *read* rather than scan.
