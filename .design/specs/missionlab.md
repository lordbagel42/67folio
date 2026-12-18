# Mission Lab — Public Works

**Concept:** Public Works.

**Pitch:** Mission Lab as a civic notice wall — a three-ink screen-printed campaign where the Application, Project Plan, and Final Story become three public postings, not three cards, and every missing fact stays visibly open instead of getting invented.

**Why:** Mission Lab is the only experience whose audience is outside One Stone, and its deliverables are paperwork. The world treats that paperwork as a public genre — notice, form, permit, broadside, record. YLab is a working wall of notes; this is the public notice you walk past.

## Palette

| Token | Hex | Role |
| --- | --- | --- |
| `--ml-paper` | `#EFE6D3` | Canvas |
| `--ml-sheet` | `#FAF4E6` | Poster stock |
| `--ml-ink` | `#17140F` | Type |
| `--ml-red` | `#D93A2B` | Shapes, stamps |
| `--ml-red-deep` | `#A8231B` | Small text |
| `--ml-blue` | `#1E4E9C` | Grid, links |
| `--ml-graphite` | `#6B6357` | Captions |

Plan `#E9EDF2`; rules `#C9BFAE`; overprint `#3B1F2B`. Red is ink: `#D93A2B` only at 24px+/700 or on shapes, rules, stamps; `#A8231B` for small text (5.8:1). Body ink; no dark mode.

## Typography

```css
@import '@fontsource-variable/big-shoulders-display';
@import '@fontsource-variable/public-sans';
@import '@fontsource-variable/caveat';
@import '@fontsource/ibm-plex-mono/latin-400.css';
@import '@fontsource/ibm-plex-mono/latin-500.css';
```

- **Display — Big Shoulders Display Variable 800/900.** Masthead, titles, headline. Tracking `-0.02em`, leading `0.82`.
- **Text — Public Sans Variable 400/500/600.** Body `18px/1.65`, max `62ch`; decks 20–24px; form values 16px.
- **Record — IBM Plex Mono 400/500.** 11–13px uppercase labels, tracking `0.08–0.14em`: docket, stamps, captions.
- **Hand — Caveat Variable 500/600.** 22–28px, correction notice and two margin notes.

## Hero — The Notice

A 12-column wall (`--ml-paper`, 3.5% grain). The poster spans 8 columns, max 860px, rotated `-0.75deg`. Header: `ONE STONE · MISSION LAB` / `NOTICE NO. 01`. `PUBLIC` / `WORKS` stacked in Big Shoulders 900, `clamp(72px, 12.5vw, 200px)`, leading `0.78`. A red rectangle behind `PUBLIC` and a blue disc behind `WORKS`, 1–2px out of register, plum where they overlap, halftone in the disc. Deck: “Work done for other people.” Footer: `01 APPLICATION · 02 PROJECT PLAN · 03 STORY` and a 96px seal.

Right 4 columns: the **docket**, a pinned `#FFFDF6` card rotated `0.6deg`, overlapping the poster 32px. Three 48px rows: number, phase, status (`IN PREPARATION`, `ON FILE`, `POSTED`), red check only when the record exists. `FILE OPEN — 2026–27`. A 4:5 photo tucks behind it; without one, a crop-marked well says `PHOTO TO BE POSTED`.

Below, a standfirst: `THE CAMPAIGN` and “Three papers: what I proposed, how I planned it, what happened.” (Design copy; confirm tone.)

## Structure

The arc is a **campaign line**: a 1px rule in the left gutter, three numbered nodes, each phase a different document genre. No equal cards. Sheets straighten: `-0.75 → -0.5 → +0.4 → 0deg`.

1. **The Ask — Application.** An 8-column form, `FORM A-01`. Left: the first-person why (22px, 46ch, red drop cap). Right: a `<dl>` — `APPLICANT` (Raygen Rupe), `PROJECT`, `FOR`, `THE NEED`, `THE IDEA`, `WHAT I CAN GIVE` — mono labels, ruled blanks. A scan replaces it; gray `IN PREPARATION` or red `ON FILE`. Optional `EMPATHY`/`ALTRUISM` margin slip.

2. **The Plan — Project Plan.** A wider permit sheet on `#E9EDF2`, 8% blue grid, `FORM B-02`. An `<ol>` of steps, each `WHAT / WHO / WHEN / DONE` — grid desktop, stacked mobile. Materials sidebar. Blank `REVIEWED BY / DATE`; never `APPROVED`. `LEADERSHIP`/`COMMUNICATION` slips.

3. **The Story — Final Story or Deliverable.** 10 columns, straight, `FORM C-03`. `POSTED` stamp and real date. Headline Big Shoulders 800, `clamp(40–88px)`, 18ch; 3:2 photo; 58ch body; 2–3 taped evidence slips. Object deliverable: specimen photo plus a spec block. Empty: `TO BE POSTED` outline type, paste-up area.

   **What Changed:** 2–4 evidence slips and a qualitative record, `WHAT / FOR / WHEN`, one true line per row. No totals or count-ups; blank rows stay ruled.

   **Correction Notice** — the “what I'd do differently” moment — is a pasted slip over the broadside's lower-right corner, `2deg`, `CORRECTION`, Raygen's words in Caveat 26px. It lifts 2px; renders only when the words exist.

4. **Service Record.** An 8-column folder sheet, “Growth, on file.” Five rows (pending confirmation): a red check, the competency in Big Shoulders 700 24px, a 1–2 sentence note, an arrow to the growth map. No scores or ratings; a stamp means “on file.”

5. **Shared footer**, preceded by `POSTED — [date]` and the seal only when the story exists.

## Signature — Proof Pull

Layers: paper, black key, red, blue, halftone. A switch at the poster's lower right reads `PROOF / PRINT` (44px, 20px knob). Proof fades red, blue, and halftone over 180ms, resets the misregistration, and leaves a black-only proof; the caption becomes “One ink. The notice before color.” Print returns the inks with an 80ms stagger and a 320ms `1.015 → 1` settle. Hovering in print briefly aligns the registration, then drifts back.

It is a real `<button role="switch" aria-checked>`; no drag. Reduced motion: instant crossfade.

## Motion

Tokens: 120/220/420/640ms; ease-out `cubic-bezier(0.22,1,0.36,1)`; stamp `cubic-bezier(0.34,1.56,0.64,1)`.

- **Load:** paper, red 120ms, blue 180ms, headline clip 220/300ms, docket 380ms, seal 480ms.
- **Scroll:** sheets rise 20px, fade 480ms, once; stamps press at 260ms; body text never hidden; the campaign line fills via IntersectionObserver.
- **Hover:** 2px lift over 220ms; links draw a 2px underline over 180ms.
- **No** scroll-jacking or count-ups. **Reduced:** transforms off, opacity ≤120ms, stamps and line static.

## Mobile

Below 1000px the docket drops under the poster. Below 700px: one column; masthead `16vw`; no rotations; docket full width; photo 3:2; switch full-width 48px; phase headers stack with stamps below; the campaign line becomes a 2px rule per phase; plan steps stack; the record stacks; the correction is full width; record notes sit under names. 17px/1.65, 44px targets, no overflow.

## Competencies

Proposed, **confirm — do not assume**: Altruism, Empathy, Leadership, Communication, Ownership. Proposed mapping, also confirm: Altruism → why/the ask; Empathy → listening/the need; Leadership → the plan and people; Communication → explaining, recruiting, presenting; Ownership → follow-through and the story. Only confirmed ones render. Two inline slips max, tap-to-expand.

## Impact without invented numbers or quotes

- Numbers only if Raygen supplies them **and** their source; stamped numerals, mono source, never animated.
- Otherwise impact is evidence: 2–4 real photos with captions and dates, plus the written record.
- Quotes only if real and permissioned, as a pinned note with name and role; no carousel.
- No before/after unless both photos and the claim are true. No zeros or donation meters. Empty is designed, not faked.

## Three alternatives

1. **The Bulletin** — a library noticeboard with pinned cards and tear-off tabs; warmer, weaker arc.
2. **Service Area** — a map-first Boise grid with pins and routes; strongest place, but needs real geography.
3. **The Carbon Copy** — triplicate white/yellow/pink forms; clever, colder, harder to photograph.

## Content gaps

**Required:** project name and one line; who it served and the partner, with permission; dates; application (need, idea, ask); plan (steps, people, timeline, materials); story (what happened, outcome, in Raygen's words); 4–8 photos with captions and consent; competency notes; “what I'd do differently.”

**Hero:** one candid photo (work, place, or Raygen in action — no posed volunteers) and internal vs community-facing.

**Optional:** scans (application, plan, flyers, sign-ups, receipts); real numbers with sources; real quotes with permission; a real neighborhood.

**Never invent:** partner, place, outcome, quote, number, date, photo, or approval status.

## Why this is unmistakably Mission Lab

The only room facing outward; every other world is interior. Public infrastructure: notice, docket, seal, permit, broadside, service record. The three deliverables are the page's three postings; the structure is the work. Municipal, not charitable: no hands, hearts, donation meters, or stock volunteers. The empty state is a form waiting to be filed. Handwriting in the margins keeps it from going cold.
