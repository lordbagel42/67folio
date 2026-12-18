# YLab — **The Working Wall**

*A design researcher's wall mid-project: newsprint, riso inks, pencil, a schematic Boise map, and a How Might We assembled from the fragments that made it.*

## Concept and pitch

YLab is Raygen's nine-month senior Design Lab: an autonomous d.school project across fall's Notice, Activate, Empathize, Understand, and Define and spring's Ideate, Prototype + Test, and Disrupt + Reflect. **The Working Wall** makes the page that wall: pinned artifacts, taped prints, penciled notes, overprinted ink, and a HMW statement assembling from fieldwork. Every slot holds real content or an intentional slip — a pencil-outlined, taped card reading *"Awaiting entry"* — so gaps read as a wall being built, never a broken page.

## Palette — riso on newsprint

Token | Hex | Role
--- | --- | ---
`--paper` | `#F2EADB` | Newsprint ground
`--card` | `#FAF4E6` | Cards, print borders
`--ink` | `#1E1B18` | Headlines, body (14.3:1)
`--ink-soft` | `#57504A` | Captions (6.6:1)
`--riso-blue` | `#2F4B7C` | Map, links, rail, paper (7.3:1)
`--riso-red` | `#CC4125` | HMW accents, pins, stamps (4.1:1; large text/UI)
`--pencil` | `#6F665B` | Placeholders (4.7:1); hairlines `#8A8074`
`--highlight` | `#F4C430` | Marker swashes, active tab; never text
`--riso-pink` | `#F27C8D` | Pin dots, overprint layer; graphic only

Inline SVG `feTurbulence` grain (opacity 0.05, multiply) covers the section; halftones are CSS radial-gradient dots.

## Typography (Fontsource)

- **Fraunces Variable** (`@fontsource-variable/fraunces`, 400–600, WONK italics) — HMW, phase titles, numerals.- **Newsreader Variable** (`@fontsource-variable/newsreader`, 400/500 + italic) — reflection, card body, excerpts.
- **IBM Plex Mono** (`@fontsource/ibm-plex-mono`, 400–600) — dates, plate labels, stamps, captions, `01 — NOTICE` indices.
- **Caveat Variable** (`@fontsource-variable/caveat`, 500/600) — short margin scribbles, map labels (≤8 words); meaning-bearing annotations repeat in mono.

## Hero composition

Full-bleed paper, 12 columns. Left (cols 1–7): mono plate header — `ONE STONE · YLAB · SENIOR DESIGN LAB · COACH EMILY WATKINS · FALL 2026 → SPRING 2027` — then the HMW as **five torn strips** (`clip-path`, tape corners): *How might I / get more teenagers, / especially in Boise, / making / technical projects?* in Fraunces 600, clamp(2.25rem, 6vw, 5.5rem), tilted −1.2° to +0.9°. "teenagers" is riso red; "Boise" sits on a yellow SVG marker swash; "technical projects?" takes a blue double underline.

Right (cols 8–12): **Fig. 1 — Where Boise teens make things**, an inline SVG schematic captioned *"not to scale — corrected with real notes."* Blue graph paper, Boise River ribbon, faded street grid, foothill contours, line icons for ordinary sites (bedroom desk, garage bench, library table, laptop, kitchen table), a red pin for The Foundry. Pink and blue dots cluster and overprint at multiply blend: community as many small marks. A taped 4:5 print slot overlaps the map corner for the first real photo (Peeps on the Street, Nov 17). "See how the question was assembled ↓" jumps to Define.

## Layout, top to bottom

1. **Shared top bar** → hero.
2. **Phase rail** — sticky under the bar; eight tabs: `Notice`, `Activate`, `Empathize`, `Understand`, `Define`, `Ideate`, `Prototype + Test`, `Disrupt + Reflect`. ARIA tabs, arrow keys, 44px targets. Fall phases wear solid blue pins; Define carries a red `Latest · Fall 2026` pin and opens by default; spring wears dashed pencils and a `Spring 2027` stamp. A red thread runs beneath the rail, its pinhead tracking the active tab.
3. **The Wall (tab panel)** — 2–3 columns of taped artifacts at ±0.6–1.4°, ending "Next: … →":
   - **Notice / Activate:** starting pin on the HMW's origin (notes pending).
   - **Empathize:** *Interview Notes* cards (date, role, Newsreader excerpt, blue margin note), *Group Feedback*, *Peeps on the Street · Nov 17* (print + "what we heard").
   - **Understand:** *Research Paper* cover sheet (title pending), findings strip, PDF link.
   - **Define:** signature interaction, *Design Showcase · Dec 4* (taped prints + notes), bookmark to the Reminder.
   - **Spring:** pencil outlines, "Pinned in spring" slips; no prototype details until Raygen writes them. Never lead with the hackathon.
4. **Field Reflection** — newsprint column, ruled baseline: Raygen's 150–250 word narrative in Newsreader, one print taped into the text; slip until supplied.
5. **Growth Notes** — margin-notes strip.
6. **Reminder to January Self** — a taped envelope unfolded by button (height + opacity, 320ms); doubles as "what I'd do differently." Plain pinned card if preferred.
7. **Shared footer / next experience.**

## Signature interaction — "Assemble the question"

In Define, five verbatim HMW fragments — *How might I* · *get more teenagers* · *especially in Boise* · *making* · *technical projects?* — sit scattered at ±4–8° around a pencil baseline as torn chips. **Pin the question** runs a FLIP animation (WAAPI, transform only): chips arc into one sentence, 90ms stagger, 480ms, `cubic-bezier(.2,.8,.2,1)`, straightening to 0°; a yellow swash sweeps under *especially in Boise*; a red `HMW · DEFINED · FALL 2026` stamp presses in (scale 1.15→1, 220ms). The button becomes **Scatter the fragments** (replayable). Without JS, on first paint, and with reduced motion, the sentence is already one semantic `<h2>`.

## Motion and interaction

Tokens: `--ease-pin: cubic-bezier(.2,.8,.2,1)`; 160ms quick, 420ms pin, 520ms turn. **Load:** strips pin in, 70ms stagger (translateY −10px, rotate −2°, 380ms); the map's 2px ink misregistration settles; dots pop 20ms apart, ≤600ms total. **Hover/focus:** cards lift 2px and straighten (180ms); links draw a blue underline. **Tabs:** panel rises 6px and fades (180ms), pinhead slides (220ms), active tab scrolls into view. **Scroll:** the thread draws via CSS `animation-timeline: view()`, JS fallback; no parallax. **Reduced motion:** static tilt kept, no stagger, instant tabs, thread fully drawn, assembler instant.

## Mobile (<700px)

Single column. Header → HMW strips (tilt ≤0.6°, clamp 2.1–3.2rem) → 4:5 map, five labels, print over its lower corner. Rail becomes a horizontal snap strip under the bar (44px tall, active tab centered, next tab peeking). Panels stack; cards sit at 0° with tape and pins intact. Assembler settles chips into five stacked lines. Prints keep their 8px border; 20px gutters.

## Competency presentation — "Margin notes"

Growth notes are **annotated slips pinned beside the reflection**: a torn, faintly blue-ruled notebook strip; Newsreader note text with a blue hand-drawn underline; and a rectangular riso **stamp** at top — competency name in Plex Mono uppercase, linked to the growth map with that competency selected. Stamp ink follows the BLOB section (Mindset blue, Knowledge ochre, Creativity red, Skills vermilion) with ink text; its title carries the section's guiding question. **Candidates to confirm: Empathy, Research, Synthesis, Communication, Collaboration (possibly Ideation, Leadership).** Only confirmed entries render from data; unconfirmed slots show a neutral pencil stamp, `GROWTH NOTE — TO CONFIRM`, never a guessed competency. 2–4 notes, ending "See where this shows up in the BLOB →".

## Why this is unmistakably YLab

It is the only room made of **evidence paper**: ink versus pencil, a dated wall where spring isn't inked yet, a question as protagonist. TOSS is bench and product; Flex Lab is tools; Poetry is book arts; Mission Lab is civic action; Applied Math is motion; Mentorship is correspondence; Builds are machines. YLab alone shows thinking being made — tape, overprint, handwriting, not stock "innovation lab."

## Three alternative directions

1. **Field Notebook** — one stitched spread paged sideways in graphite and blue ink; intimate, hides the community.
2. **Boise Making Atlas** — the page as a riso map, phases as pinned sites; cartographic, weaker HMW payoff.
3. **Marginalia** — the HMW as a red-pen annotated printout with taped research; essayistic, less interactive.

## Content gaps

- Confirm competencies; 2–4 growth notes tied to real moments.
- Reflection, "what I'd do differently," Reminder text (public or not).
- Notice + Activate: what Raygen saw and heard that started the HMW.
- Empathize: interview notes (including Zach Latta), Group Feedback, Peeps on the Street (Nov 17) takeaways, 2–4 photos with consent for teens shown.
- Understand: paper title, excerpt or PDF, one image.
- Define: Design Showcase (Dec 4) notes and photos; HMW drafts, if wanted.
- Spring phases material when it exists, in Raygen's words.
- Confirm coach name, program label (YLab vs Senior Design Lab), real sites vs schematic map icons.
