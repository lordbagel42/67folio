# Shared shell spec — **The Annual, Vol. 2026–27**

**Pitch.** Raygen's senior-year design annual: a cover-and-contents home indexing eight numbered rooms, held by a quiet corridor — room-tinted masthead bar, Index sheet, next-room "door" footer — that opens each room with one signature transition, then gets out of the way.

**Why it fits.** One Stone has no grades and no template students; a design annual gives eight different plates one strict, legible apparatus.

## Palette and type

Shell tokens: **Paper** `#F4EFE4`, **Ink** `#231F20` (13:1 on paper), **Muted Ink** `#5C5552`, **Hairline** `#CFC7B8` (decorative), **Signal Blue** `#36AFC5` (progress rule, map selection), **BLOB Yellow** `#FFDD00` (text selection, "you are here" dot; neither as small text on paper). BLOB section colours (Mindset `#36AFC5`, Knowledge `#D7DF23`, Creativity `#FFDD00`, Skills `#D93334`) appear only as 8px competency squares. The growth map keeps its own world: `#F7F1E3` sheet, `#231F20` ink, original BLOB type.

Rooms set `data-world="<slug>"` with `--room-bg`, `--room-ink`, `--room-muted`, `--room-accent`, `--room-rule`, `--room-focus`, `--room-display`; the shell maps them to `--frame-bg/--frame-ink`. Worlds ship AA bg/ink pairs; accents carry text only at 4.5:1.

**Type (Fontsource).** Add `@fontsource/instrument-serif` (400, italic) for masthead, thesis, captions; Geist Variable for UI and decks; add `@fontsource-variable/geist-mono` for folios, meta, ticks, indicator — 11–12px uppercase, tracking .08em, ≤~40 characters. Home loads one display weight per room, so contents is an eight-face specimen; Instrument Serif falls back for faceless rooms. BLOB faces load only on `/growth`; EB Garamond stays Poetry's.

## Home: cover fused with contents

Paper, edge to edge; no cards, glass, or rounded corners.

**1440×900.** Top bar 56px. Below: 12 columns, 56px gutters, filling the viewport (entries compress to 76px under 820px height; below 680px, scroll).

- **Cover, cols 1–5.** Mono kicker `ONE STONE · SENIOR YEAR · BOISE, IDAHO`; Instrument Serif masthead, italic "Raygen" + roman "Rupe" at 76px over `2026–27` at ~164px. Geist deck, 18px, three lines: "Eight experiences from my senior year at One Stone — what I made, what I learned, and where I grew." Above a hairline the thesis, Instrument Serif italic 28px: **"Experiences, not competencies."** At the foot, the **cover plate**: a 16:10 window showing the hovered room's hero fragment, caption `PLATE 01 — TOSS, PRINTED UNTIL IT FELT RIGHT`; at rest, room 01. No photo yet → a flat typographic plate in the room's palette.
- **Contents, cols 6–12.** Header `CONTENTS` / `EIGHT EXPERIENCES · AUG 2026 –`; eight hairline-separated entries at 86px, all visible at once — a living table of contents, never a grid.
- **Below the fold,** an Ink back-cover band: two plain sentences on One Stone and the growth transcript; links "Open the growth map" and "24 competencies".

**390×844.** Bar 52px. Cover collapses to kicker, "Raygen Rupe" 48px, `2026–27` ~92px, deck, thesis; plate dropped. Contents header and three entries sit above the fold; thumbnails inline; nothing hover-only.

## Index entry anatomy

One `<a>` per row, no nested links; grid `[folio 44px] [title/meta 1fr] [fragment auto]`.

1. **Folio** `01`, Mono 12px, over a 10px palette chip (three 3px bars: bg, accent, ink).
2. **Title** in the room's own display face, 32–44px.
3. **Meta** `INDUSTRIAL DESIGN · DEEP DIVE · SEP 2026`, Mono 11px muted.
4. **One line**, Geist 15px, 60ch max; one line desktop, two mobile.
5. **Hero fragment** 72×48px desktop (photo crop or room plate), 64×64px mobile; track animates to 92px on hover/focus.
6. **Ticks**: up to three `▪ Iteration`, Mono 10.5px, square in the BLOB section colour, `+2` overflow; text, not links.

The room owns title face, palette chip, fragment, and hover/focus: the row flattens to `--room-bg`/`--room-ink` in 160ms while the cover plate swaps; keyboard focus previews identically.

## The persistent frame

**Top bar** (`position: fixed`, 56px/52px, no blur): solid `--frame-bg`, `--frame-ink`, hairline in `--room-rule` after scroll. Left: "Raygen Rupe" (Geist 600, links home) + muted "One Stone" (<480px hidden). Centre, a button: `03 / 08 · FLEX LAB` in Mono over an eight-tick rule filled to current in `--room-accent` (home: `CONTENTS · 2026–27`; map: `GROWTH MAP · BLOB`). Right: `Growth map` link (≥900px) and `Index` button (hidden on home).

**Receding.** Past 96px down, the bar slides up 100% in 240ms `cubic-bezier(0.22,1,0.36,1)`; scrolling up returns it. It never hides at the top, under `:focus-within`, or with the Index sheet open. Reduced motion: instant.

**Index sheet.** `Index` opens a 560px right-side ui-sdk Dialog (full width mobile) on Annual Paper: eight entries, a yellow "You are here" dot on the current row, cover line above, pinned "Growth map" and "Back to cover" links below. Modal; Esc closes, focus returns to trigger; choosing a room fires the signature transition.

**Next-room door.** In flow at each experience's end: a strip, `END OF ROOM 02 · YLAB` + `Back to contents`; then a full-bleed door in the *next* room's `--room-bg` — `NEXT · 03 / 08`, next title huge in its display face, its one line, an arrow. 08 wraps to the growth map, then the cover. It previews the next world before entry.

## Page transitions

One hook in root `onNavigate`, as in the existing `(blob)` layout: if `document.startViewTransition`, `flushSync` shared names, then `startViewTransition(async () => { resolve(); await navigation.complete })`. Skip query-only changes, reduced motion, same-route. Easing `cubic-bezier(0.22, 1, 0.36, 1)`; open 560ms, title 520ms, fade 240ms, micro 160ms.

**Signature: "Open the door."** The clicked element is the origin of the incoming room; the title lifts to the masthead.

- **Index → experience.** The active entry claims `room-title` and its fragment `room-plate`; click coordinates become `--vt-x/--vt-y`. The destination h1 owns `room-title`, its hero visual `room-plate`. `::view-transition-new(root)` above old runs `clip-path: circle(0 at var(--vt-x) var(--vt-y))` → `circle(150vmax at …)` over 560ms; old root holds; title and plate glide 520ms while the bar recolours inside the wipe. Destination layout matches the snapshot, so nothing jumps.
- **Experience → experience.** Same wipe from the next-door block; the next-title carries `room-title`, the destination h1 takes it. `room-plate` unused.
- **Experience → growth map.** Tick and map word share `competency-<slug>` (420ms flight); the rest fades 240ms. From the bar link, the BLOB sheet fades and scales .98→1 in 320ms. Map → room wipes from the panel entry using its title/swatch as `room-title`/`room-plate`.
- **Fallback and motion.** Without View Transitions, navigation uses a 180ms opacity fade on `<main>`; reduced motion never calls `startViewTransition`. Afterwards focus moves to `<main tabindex="-1">`/h1 and a polite live region announces "Flex Lab, room 3 of 8."

## Growth map — `/growth`

Split view, no page per competency. **Left ~58%:** the BLOB SVG as drawn (same geometry, faces, white sheet) on paper. **Right ~42%, min 400px:** ledger on `#F7F1E3` behind a 1px rule. At rest: `GROWTH MAP`, two lines on the BLOB, four sections with colour and guiding question, tag totals, an "All 24 competencies" `<details>` list of 44px rows.

Selecting a word (real `<a href="/growth?c=iteration">` or a list row) updates the URL with `history.replaceState` — shareable, Back-able, no reload. The panel shows section square, name and question; competency in Lato 900; "3 experiences"; newest-first entries with room colour bar, number, title in room face, mono context/date, growth note (16px, 1.5), "Open room →". Empty: "Nothing tagged here yet." Content rises 12px and fades 220ms; Escape or Back clears `?c`. The active BLOB word keeps its underline; others dim to 55%. Legacy `/<competency>` 307s to `/growth?c=<slug>`; `/blob` → `/growth`.

BLOB hotspots fall under 44px at small renders: add transparent padding to 44px where non-overlapping; the 24-row list is the required accessible path. Below 900px the BLOB is the existing height-fit, sideways-pannable poster in the top ~48svh with a "Browse all 24" button; a word opens the ledger as a bottom sheet (max 62svh, own scroll, close button) via the ui-sdk Drawer pattern, clearing `?c`.

## Sitemap and content model

```
/                     Cover, contents, colophon band
/toss /ylab /flex-lab /poetry /mission-lab /applied-math /mentorship /builds
/poetry/[poem]        Existing reader, nested under Poetry
/growth  ?c=<slug>    BLOB + ledger
/[competency]         → 307 /growth?c=
```

Top-level room slugs don't collide with competency words. Registry `src/content/experiences.ts` holds `slug, order, title, context, dateLabel, oneLine, cover, theme, competencies: [{ slug, note }], status`; one folder per room holds Markdown and photos (`/poetry` reuses `src/content/poetry/`, dropping its private back-link). Home, Index sheet, next chain, counts and map derive from registry and tags; adding an experience is a folder plus a registry line. Unpublished rooms leave the chain; thin rooms get a typographic plate and an honest "still being written" block, never placeholder facts. `/[experience]` validates against the registry (else 404).

## Accessibility baseline

Skip link first; landmarks; one h1; next-door footer is `<nav aria-label="Next experience">`. Focus ring 2px `--room-focus` (Ink; Paper on dark rooms), 3px offset, never removed. Targets ≥44px; body ≥16px; rooms cap prose at 62ch. Bar text ≥13px except the 12px indicator; at 200% zoom the bar collapses to name + Index. Contrast audited per room; competency squares always sit beside text. Reduced motion removes VT, bar slide, cover-plate crossfade and hover translate; touch loses no information.

## Content needs (from Raygen)

Approval of deck and thesis; per room: a one-line summary (≤90 characters), real hero photo/crop, context/date label, confirmed tags with a one-sentence growth note, and display face. All of 05–08 are outstanding, plus YLab, Flex Lab and Poetry tags. Until then: typographic plates, `status: draft`, no invented copy.

## Three alternative home directions

1. **Poster wall** — eight poster panels scroll sideways, each a full world, masthead across the first.
2. **Eight covers** — one full-bleed magazine cover per room, flipped like a stack, contents as a left spine.
3. **Long table** — title page, then eight colour-field chapter openers, contents pinned as a running margin index.
