# Mentorship — “The Long Reply”

**Pitch:** A year of 1-1s kept like correspondence: dated letters in two columns, a ledger of promises, margin notes added months later. Mentorship is the one experience with a second voice in the room, so this is the only page built for two people.

**Why this form:** Mentorship isn't a class or a deliverable; it's a relationship with a cadence, a witness, and a paper trail. Correspondence is dated, asynchronous, addressed to someone; a ledger records what was said, done, and dropped. Poetry owns the book; this world owns mail, margin, and desk.

## Palette

| Token | Hex | Role |
| --- | --- | --- |
| `--desk` | `#E4E7E0` | Cool grey-green blotter; deliberately not Poetry's cream |
| `--sheet` | `#F5F1E7` | Letter sheets, ledger rows, opening spread |
| `--manila` | `#D2BD93` | Envelope, tabs |
| `--ink` | `#1D2320` | Raygen's column and body |
| `--ink-mentor` | `#2A3F52` | Michael's column, blue-black |
| `--ink-faint` | `#6C736C` | Dates, folios, margin notes |
| `--rule` | `#BFC6BC` | Hairlines, ruled lines |
| `--stamp` | `#2B4A6B` | Postmark, links, focus, folios, blue-pencil strike |

Three inks carry three times: **warm black = the record, blue-black = the other voice, stamp blue = what I know now.** No fourth color.

## Typography (Fontsource)

- **Newsreader Variable** (`@fontsource-variable/newsreader` + `wght-italic.css`) — display and all reading. Hero 300 at `clamp(64px, 12.5vw, 184px)`, tracking `-0.03em`, line-height `0.9`. Letters 400 at 19–21px/1.62. Michael 300 at 20px/1.66. Margin notes 400 italic 15px/1.5. Contemporary, low-contrast: not Poetry's EB Garamond.
- **IBM Plex Mono** (400/500) — dates, folios, letterhead, address block, ledger labels. 10–12px uppercase, `0.12em` tracking.
- **Geist Variable** — shared frame only.
- No script or handwriting font: annotation is signaled by position, rule, and ink.

## Layout, top to bottom

Grid: 12 columns, max 1280px. Content 3–9, margin notes 10–12, dates 1–2. The wide margin is the idea; never fill it.

**1. Letterhead hero (100svh, min 720px).** Top hairline: mono `ONE STONE / BOISE, IDAHO` left, `MENTORSHIP / 2026–27` right. Giant Newsreader “Mentorship” left, baseline at 46% height. A manila envelope overlaps the title's right end at columns 9–12, rotated `1.5deg`, 400×258, with an SVG flap, a 96px circular postmark (`BOISE · ID`, `2026–27`, wavy cancellation lines), a Plex Mono address block, and a second sheet peeking out behind. Two faint fold lines cross at 33% and 66% (1px rule + white highlight) — a letter folded in thirds. A vertical date spine at far left runs AUG–JUN in 9px mono with ticks. Below the title, one italic Newsreader line, 30ch, 22px: Raygen's opening statement `[content needed]`.

**2. Opening spread.** Two columns on `--sheet`: left, a 3–4 sentence first-person statement of what mentorship was; right, a “particulars” block in mono with dotted leaders — `MENTOR · Michael Reagan`, `YEAR · 2026–27`, `MET · [cadence]`, `FOCUS ·` the eight competencies as a comma list. Competencies enter as a roster, not badges.

**3. The year, in dates.** A ledger. Left rail: month + day in mono, 44px rows, one 1px rule down the page with a 5px tick per entry. Each entry: a Newsreader line for what was discussed, then `I SAID I'D` and `WHAT HAPPENED`, with a 10px drawn status mark (open, half, filled circle) in `--stamp` — never a checkmark badge. 6–10 entries.

**4. Correspondence.** Three to five exchanges, each a spread. Raygen left (`--ink`, 400), Michael right (`--ink-mentor`, 300), a 1px rule between with the date rotated 90° in the gutter. `Re:` above, `fol. 03` top right. Sheets carry the same creases. **No invented mentor quotes:** with permission, Michael's words sit in quotation marks with a mono `AS WRITTEN`; otherwise the right column is Raygen's paraphrase labeled `WHAT I HEARD`. If neither exists, the exchange collapses to one column with a wide empty margin — honest, still beautiful.

**5. Questions I kept.** 3–6 numbered questions in the margin, Newsreader italic, no answers. `[content needed]`

**6. Growth index.** The eight competencies as ledger folios, sorted by first evidence, not BLOB area. Each row: competency in mono caps, `fol. 02 · 07` in stamp blue linking to anchors, and 1–2 Newsreader sentences on what changed. Where both ends exist, a paired `THEN / NOW` line. No meters, icons, progress bars, or badges. Growth is proven by dated specifics and cross-references, the way a ledger proves it.

**7. Revision.** The “what I'd do differently” beat as an editorial correction: the old line struck through by a slightly wobbly 2px SVG path in `--stamp` (drawn on scroll via `stroke-dashoffset`), the revised line below in 28–36px Newsreader, `rev.` and the date in the margin. Never a card or callout.

**8. Shared footer / next experience.**

## Signature interaction: the margin

Marked phrases carry a 1px stamp underline at 40% opacity. Each is a `<button>` with `aria-expanded` and `aria-controls`; activating it opens a dated margin note in columns 10–12, aligned to the paragraph, joined by a 28px hairline and a 4px dot. One note open per exchange; notes are in the later voice — the page lets Raygen annotate their own past. The same component renders competency evidence, so growth notes and margin notes are one system.

The envelope is the entry beat: a seal button (“Open the first letter”) rotates the flap `rotateX(-172deg)` over 520ms and draws the sheet up 72px over 620ms (`cubic-bezier(.22,1,.36,1)`), revealing the opening line and fol. 01. Without an opening line, it stays closed.

## Motion

- Load: hairlines draw `scaleX(0→1)` 700ms, 80ms stagger; envelope settles `y 16→0`, `rotate 2.4→1.5deg`, 900ms; title fades and rises 8px, 600ms.
- Scroll: 480ms, 10px rise, once, threshold 0.2. No parallax on text.
- Hover: row fill 160ms; folio underline 200ms; no scale, no lift.
- Margin note: connector draws 260ms; note fades/rises 6px, 240ms.
- Page transition: shared `mentorship-title` via View Transitions, 520ms (frame-owned).
- `prefers-reduced-motion`: transforms off, 120ms opacity swaps, no reveals, no drawn strike or connector.

## Mobile (<700px)

Hero vertical: title 48–64px, envelope 88% width, no rotation, date spine a horizontal tick row under the title. Opening spread and correspondence stack; correspondence labels go inline (`R · 14 OCT`, `M · 16 OCT`) with a 2px mentor-ink left rule on Michael's block. Margin notes become inline disclosures under the paragraph (2px stamp-blue left border, no connector). Ledger fields stack under mono labels; growth index becomes a definition list with folio links. 44px targets, visible focus.

## Three alternatives

1. **Field Journal** — bound notebook: ruled spreads, weather/place metadata, pencil sketches in the margin; warmer, more rustic, less two-voice.
2. **Double-Entry** — pure accounting: every conversation a debit, every competency a credit, a running balance; colder, wittier, more graphic.
3. **Postmarked** — a bundle of mail: postcards, airmail edges, rubber stamps, a manila folder; more playful, less reflective.

## Content gaps (from Raygen)

1. Dates and rough cadence of 1-1s.
2. 3–5 real moments: what was discussed, what Raygen said they'd do, what happened.
3. Any actual notes, emails, or letters from Michael, with permission. Otherwise the labeled paraphrase column.
4. Michael's title and consent to appear.
5. One real photo (desk, notebook page, two chairs, a window) — no stock.
6. Per-competency notes for only the competencies that showed real growth.
7. The opening statement and the “what I'd do differently” line, in Raygen's voice.
8. Questions that stayed with them, if any.

## Why this is unmistakably Mentorship

Every other experience is Raygen alone; this is the only page with a second column, a reply, a witness. Its structure is time plus another person: dated folios, a ledger of kept and broken promises, notes added in the margin after the fact. Swap this layout onto TOSS or Calculus and it breaks — a product build has no one to write back.
