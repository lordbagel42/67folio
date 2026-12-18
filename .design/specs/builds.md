# Outside-School Builds — "Bench Supply"

## Concept

**Bench Supply.** Raygen's home lab at night, powered on. Solder-mask black, 2020 extrusion, silkscreen type, copper traces, one LED that never quite turns off. A workbench, a shelf of machines, an open build log. Some running, some shelved, none started for a class.

**Pitch:** an exploded 3D printer assembles on scroll above a shelf of builds documented like Raygen's own log.

Copy is proposed chrome pending Raygen's words.

## Why it fits

Printers like Serv0, keyboards, Hack Club engineering: a self-directed machine shop. The growth is self-started obsession, so the page reads like documentation Raygen makes for themselves. TOSS owns the shipped product; this is the bench where the next thing stays half apart.

## Palette

- `#0B0E0C` **Bench Black** — ground, green-leaning solder mask
- `#121A16` **Solder Mask** — panels, keycaps, cards, mats
- `#2A322D` **Extrusion** — rules, T-slots, guides
- `#F3F0E6` **Silkscreen** — headlines, body
- `#9DA69F` **Machined Aluminum** — captions, metadata, inactive labels
- `#E3A244` **Copper Trace** — traces, links, active key, focus ring
- `#FF5F1F` **Filament Orange** — filament path, NEXT REV, active key edge
- `#7FE08E` **Power Green** — power LED, confirmed markers

Contrast: Silkscreen 16:1, Aluminum 7:1, Copper 8:1, Orange 6:1; copper for small text only.

## Typography (Fontsource)

- **Display — Barlow Condensed 700/800** (`@fontsource/barlow-condensed`), uppercase, −0.01em: hero, build names, NEXT REV. No italics.
- **Body — Barlow 400/500** (`@fontsource/barlow`), 18–20px/1.6, 62ch: narrative, specs, notes.
- **Technical — IBM Plex Mono 400/500/600** (`@fontsource/ibm-plex-mono`), 11–13px uppercase, 0.08em: revisions, captions, specs, buttons, gutter.

No fourth family; distinct from Montserrat/Lato/Fira, Geist, Garamond.

## Layout, top to bottom

**1. Hero — "Power On."** `100svh` (`165vh` desktop for the assembly scroll). Left: Barlow Condensed 800 headline, clamp(64px, 9vw, 150px), three placeholder lines, intro, and a BOM manifest of four kinds (3D printers, keyboards, boards & firmware, Hack Club), no counts. Right: the exploded printer SVG.

**2. The Shelf.** A 2020-extrusion rail (`repeating-linear-gradient` T-slots). Builds ride it as generic `kind` archetype line icons (printer, keyboard, PCB, other — not portraits) with hanging parts-bin tags: name, kind, rev, status. Clicking clamps a tag and jumps to its entry; unconfirmed slots show dashed `ADD BUILD` tags.

**3. The Build Log.** A vertical changelog. Desktop: a 220px sticky Plex Mono gutter (`LOG 01`, `KIND`, `REV`, date or span, `STATUS`, tools) beside the main column, with hairline rules and ruler ticks. Main: title in Barlow Condensed 800, 56–88px; a real photo as a **build plate** (registration ticks, Solder Mask mat, Plex Mono caption), missing photos shown as a dashed PEI-texture plate reading `AWAITING REAL PHOTO — [BUILD]`; first-person narrative in Barlow, 62ch; optional **spec sheet** (why, parts, tools, status, credits) from real fields only, empty rows dropped; optional V1/V2/V3 thumbnail strip; optional `REV NEXT →` line; growth chips jumping to the matrix.

One `builds/` entry per build (frontmatter `title, kind, rev, dateLabel, status, specs[], growthKeys[]`); Raygen's order, dates as labels.

**4. NEXT REV.** **5. Continuity.** **6. Optional links + shared next-experience transition.**

## Hero composition

Inline SVG, `viewBox="0 0 820 940"`: isometric generic CoreXY printer, 1.5px Silkscreen strokes, Solder Mask / Extrusion fills; copper only on PCB traces and hotend heater. Eight groups bottom to top: feet and base, electronics bay, Z bed, lower frame, XY gantry, toolhead, upper frame, corner brackets. Dashed copper guides link each part to its socket; balloons 01–08. A line-art spool top right feeds a 3px Filament Orange path (`pathLength="1"`) through a reverse-Bowden curve to the toolhead. Silkscreen corners: `REV: —` (real rev label if Raygen has one, else dropped) and `POWER GOOD` beside a pulsing green LED.

Each outer `<g>` pins a part's assembled position; an inner `.part` translates by `calc(var(--dx) * (1 - var(--p)))`. A Svelte action sets `--p` 0→1 over the first 70% of the hero with one passive rAF listener while intersecting. At 0 fully exploded; at 1 assembled, guides faded, filament drawn, nozzle lit. CSS defaults `--p: 1`: no-JS and reduced motion get the static assembled machine.

## Motion spec

Easing: `cubic-bezier(0.2, 0, 0, 1)` for mechanics; `cubic-bezier(0.34, 1.3, 0.64, 1)` only for tag swing and key travel. No parallax, float, or bounce.

- **Load, 520ms:** LED blinks twice (120ms) then holds; headline lines clip-wipe up, 60ms stagger; shelf rail draws in 400ms.
- **Scroll:** assembly, filament draw, guide fade tied 1:1; `will-change: transform` on parts only while intersecting.
- **Hover/focus, 120–180ms:** shelf tag swings 2°, machine lifts 4px; underlines wipe copper; keycaps depress 1px and light their row/column traces.
- **Expand, 260ms:** notes open via `grid-template-rows: 0fr → 1fr`.
- **NEXT REV, 700ms on enter:** outline and one copper trace draw (stroke-dashoffset) to a bare pad that pulses once.
- **Reduced motion:** `--p: 1`, filament pre-drawn, headline printed, LED steady, state changes instant, smooth scroll and View Transitions off; nothing gated on animation.

## Competency presentation — "Continuity"

Growth is a **6-key macropad PCB**: dark board, copper row/column traces from six MX-style keyswitches (line art) to a small MCU. Any 2–8 confirmed competencies render from frontmatter, auto-fitting; fewer stack vertically.

**Proposed candidates, to confirm with Raygen:** Curiosity, Iteration, Passion, Ownership, Critical Thinking, Applied Mathematics. Applied Math is a question, not an assumption; unconfirmed keys are absent in production. No note exists until Raygen writes it.

Hover/focus closes a switch: its row and column traces light Copper, the key edge Orange, the note swaps in. Click/tap pins it (`aria-expanded`); roving-tabindex buttons, 44px+ targets, notes in a live region. Each note: competency in Barlow Condensed 28px; BLOB section and guiding question beside a 6px section-color chip; note text in Barlow; optional `seen in →` links to log entries.

## NEXT REV — what I'd do differently

After the last entry, a full-bleed Solder Mask panel: the next unpopulated board revision, rounded outline, mounting holes, one copper trace entering left to a bare pad. Mono tag `NEXT REV`, then Raygen's real first-person reflection in Barlow 500, clamp(24px, 3.4vw, 40px), max 34ch, Silkscreen — the largest text after the hero, the only filled orange tag, drawn on scroll into view. Per-build lines instead put `REV NEXT →` in each entry.

## Mobile (below 700px)

Hero drops the extended scroll: text, then the static assembled printer (`--p: 1`, filament drawn once unless reduced motion), 2×2 manifest. Shelf becomes a native scroll-snap row of ~72vw cards. Log entries stack: metadata as a compact key/value block above the title, photos full-bleed, spec rows label-over-value at 13px. Continuity becomes a 2×3 keycap grid; tapping a key expands its note inline, traces reduced to a vertical bus bar. NEXT REV runs edge to edge at 24px. Targets ≥44px; hover states have focus equivalents.

## Three alternative directions

1. **Wall of Plates** — a pegboard of used build plates holds each build's photos; captions on painter's tape.
2. **Spool Rack** — builds hang as filament spools, each unspooling into one year-long timeline.
3. **One Schematic** — a KiCad-style sheet: builds are subcircuits, growth notes are net labels; selecting a competency lights that net everywhere.

## Content gaps

- **Builds:** in-scope list for Aug 2026 onward (is Serv0 this year? names of printers, keyboards, Hack Club work); exclusions.
- **Per build:** title, kind, what/why, date or span (or "ongoing"), status, rev, parts/firmware/tools, credits.
- **Photos:** 2–4 real photos per build (overall, detail/PCB, in use), alt text, captions; revision photos; permission.
- **Growth:** confirm competencies (drop/add; Applied Mathematics explicitly); 2–3 first-person sentences tied to real builds or moments.
- **What I'd do differently:** one or two real lines, global and per build.
- **Copy:** intro, headline, manifest labels, shelf order, links to Hack Club/GitHub/READMEs. No counts, hours, or stats unless Raygen supplies them.

## Unmistakably Outside-School Builds

Flex Lab is a lit shop manual about teaching and repair; TOSS is a white-and-red product launch about one finished object. Bench Supply is the only **dark, after-hours, plural** world: solder mask and copper, an exploded machine assembling itself, a shelf of unfinished things, a changelog instead of a case study, "NEXT REV" instead of a conclusion.
