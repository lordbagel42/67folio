# Authorized Operator

**Flex Lab · design specification · December 2026**

**Concept.** Flex Lab as a shop manual: a printed document about machines, kept by the person who fixed one and taught someone else to run it.

**Pitch.** The safety sign that keeps people out becomes the record of letting them in.

**Why this is Flex Lab.** Teaching Foundry safety makes someone authorized. Repairing the lathe is procedure. The website publishes the manual. The agent is the one handoff to a machine, not a person — the one needing supervision. The lathe is the spine; three stations surround it. The page is the document: figures, callouts, work orders, sign-offs, revisions, the reader operating it. *(Confirm training gated shop access — likely, not stated.)*

## Palette

- **Paper** `#F1ECDE` ground, `#E6DFCC` panels. **Ink** `#1B1E1C`, **graphite** `#4B504B` secondary text.
- **Safety** `#F4B400` placards, stamps, focus (fill only); **ochre** `#8A5A00` when yellow must be text.
- **Blueprint** `#274E63` lines. **Oxide** `#A63A28` revisions only. **Steel** `#8E918A` hatching.
- **Screen** `#141815`, text `#DCE3D6`.

**Yellow = authorization, blue = drawing, oxide = correction, graphite = machine.**

## Typography (Fontsource)

- **Archivo Variable** 600–900 — display, stations, numerals. Uppercase, −0.02em / +0.04em labels.
- **Source Serif 4** 400/600 italic — narrative, growth notes. 19px/1.62, 62ch.
- **IBM Plex Mono** 400–600 — labels, work orders, terminal. 12–13px, 0.08em.

## Page structure

**Cover.** Manual cover under the shared top bar (ink-on-paper, `REV 12.2026` tag). Title block: Flex Lab, independent study, The Foundry, fall 2026, closes December 2026.

**Figure 2 — The floor.** The index, not a grid: a blueprint plan of the Foundry (walls, door swing, pegboard, bench, lathe island, desk). Four HTML buttons over the SVG — 36px ink circles with paper numerals and label plates. Hover/focus fills the zone 12% safety and draws its leader; click scrolls to the station; scrolling adds a 4px safety ring and `aria-current`. Mobile: a vertical shop walk, one rule, four numbered plates.

**Station 01 — Foundry safety.** Sticky plate: `STATION 01 / FOUNDRY SAFETY / TAUGHT`. Two columns: left, a stack of safety-yellow placards with ink headers, each rule from the real curriculum; right, short narrative and a sign-in sheet (`NAME / DATE / MACHINE / INITIALS`, consent only). Drafted Archivo line: a safety sign exists to make more people allowed to make things. *[Confirm.]*

**Station 02 — The lathe.** Work order header: machine, symptom, `REPAIRED / IN SERVICE`, parts (TBD). Four steps on a scroll-linked rail — a 64px lead screw whose carriage travels with the scroll. **01 Diagnose:** troubleshooting tree, "what I checked" list. **02 Fix:** parts and tools table, one photo slot, torque/spec note. **03 Teach:** lesson checklist (safety, chuck, feeds, cuts) linking to Station 01; classmate named with permission only. **04 Hand off:** sign-off block, two signature rules, dates, a safety-yellow `IN SERVICE` stamp landing at 70% visibility. Give it 40vh of empty paper. It is the close.

**Station 03 — The website.** Quiet by contrast. A blueprint wireframe in a browser frame, three callouts (structure, type, writing), one early-version photo slot, one wry dimension: `± 1 opinion`. Mono note: `SHEET 5 IS THE THING YOU ARE READING.`

**Station 04 — The agent.** One dark object on paper: a 720×420 panel, 1px steel border, header `PERSONAL AGENT / EARLY BUILD`, three static LEDs. Transcript in Plex Mono 15px: `>` prompts in safety, replies behind a 2px rule. Types once at 18ms/char at 60% visibility, 320ms between lines. Controls: Replay, Show full transcript (`details`), 44px. Side column: What it does / What it doesn't / What broke. No input — a transcript, not a toy.

**Maintenance record.** Growth notes as a four-row table: `DATE / SYSTEM / ENTRY / INITIALS`. Competency in Archivo 22px, note in serif, initials in mono; a 4px safety bar grows down the row on hover/focus; each row ends `EVIDENCE ↗ 02`. Double-ruled stamp: `GROWTH RECORD — NO GRADE`.

**Revision block.** `REV / DESCRIPTION / DATE / BY` bottom-right. Last row is oxide italic serif in a scalloped revision cloud (1.5px). Above: `WHAT I'D DO DIFFERENTLY`, then 2–3 sentences.

**End sheet.** `END OF MANUAL`, a `FILED` stamp, colophon (typefaces, date), shared footer as `CONTINUED ON NEXT SHEET →`.

## Hero composition

One inline SVG, two artboards. Desktop 1440×900. **0:** paper, 12px grid at 4% blueprint, 60px at 7%. **1:** the lathe in elevation, 1.5px blueprint, 8% hatch on bed and legs — bed, headstock, three-jaw chuck, hollow spindle with dashed centerline, carriage, cross slide, compound rest at 30°, square tool post, tailstock with quill and handwheel, lead screw with thread ticks, chip tray, pedestal legs. Six 10px callouts, 1px leaders, right-margin Plex Mono legend. **2:** a 220×150 `CAUTION` placard rotated −2.5°, overlapping the bed lower left: safety field, 28px ink header band, `READ THE MANUAL BEFORE OPERATING`, `ONE STONE FOUNDRY`, offset shadow `0 6px 0 rgba(27,30,28,.08)`. **3:** `FLEX` solid over `LAB` outlined, Archivo 800 up to 168px, with a 10px paper halo so lines never touch glyphs. **4:** title block, 380×120, bottom right, 1px blueprint rules, six real metadata fields.

Narrow 390×560: title stacked 64px, drawing cropped to headstock, chuck, carriage; three callouts as a list; placard full width; title block as 2×3 strip.

## Motion

- Plot once: grid 200ms fade; bed, headstock, carriage, tailstock 300–400ms each, 90ms stagger, `cubic-bezier(.22,1,.36,1)`.
- Title stamps 480ms, 18ms/letter, 8px rise; placard drops 320ms, 4px settle. Callout hover 120ms; station marker 150ms.
- Rail travel is scroll-linked, lerp 0.1, capped at its section bounds.
- **Signature, the handoff:** at 70% visibility the second signature draws over 700ms, then the `IN SERVICE` stamp lands 1.08→1 over 160ms with one 4px paper shudder.
- Terminal 18ms/char, 320ms line pause, replay on request. View transition: safety band wipes by `clip-path` 420ms; title shared element 320ms; fallback 200ms opacity.
- `prefers-reduced-motion`: final states immediately; no plot, typing, or shudder; static rail; transitions ≤120ms opacity.

## Mobile (<700px)

Plan becomes the vertical walk; sticky plates 36px. Lathe rail is a 2px rule with 28px numbered nodes; sign-off full width. Terminal edge-to-edge, 13px, hanging indent; controls 44px. Growth table stacks with hairline rules, not cards. Labels never below 12px.

## Competency presentation

Proposed, **to confirm**: Leadership (teaching safety), Communication (teaching the lathe, the handoff), Ownership (repairing shared equipment, shipping own tools), Critical Thinking (diagnosis). All four sit in the BLOB's Skills area; note it if confirmed. Applied Mathematics only if the repair used thread or gear math. Each note: 2–3 first-person sentences, dated, initialed, linked to evidence. On the growth map they read as log entries, not badges.

## Three alternatives

1. **Shadow Board** — pieces as tools on a pegboard; pull one off to read. Playful, less procedural.
2. **Shift Log** — one dated logbook with margin notes; no schematic hero. Quieter, literary.
3. **Lockout/Tagout** — a red tag on each machine. Dramatic, risks reading as danger, not teaching.

## Content gaps

- Lathe make/model, symptom, parts, tools, dates; photos of before, failed part, fix, Raygen teaching.
- Classmate name/initials and consent; number taught safety, curriculum.
- Real placards or checklist as used.
- Website: what was built, what was hard, an early screenshot, whether it is raygen.dev.
- Agent: what early versions did, what broke, one real transcript.
- Presentation date, format, audience, what was shown.
- Raygen's real "what I'd do differently"; competency confirmation; coach or mentor if any.

## Why it is unmistakably Flex Lab

It is the only world made of **documents about machines**, not machines or feelings. TOSS is tactile product; YLab is research and community; Applied Math is abstraction and motion; Poetry is paper and interiority. Flex Lab is procedure: manila stock, safety yellow, blueprint line, stamped authorization, a revision cloud. The reader holds the manual the shop keeps, signed by two people. No other experience can borrow the handoff without becoming this one.
