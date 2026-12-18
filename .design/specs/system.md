# Shared design system — Eight rooms, one building

**Concept.** The site is a design annual with eight rooms. The frame is the constant: warm catalogue paper, a serif masthead, numbered folios, one index, one next-room card. Everything inside a room — ground, display face, composition, material, signature gesture — belongs to that experience. Three layers, strictly: **frame tokens** (never changed by a world), the **world contract** (`[data-world]` sets required `--w-*` tokens), and **world style** (free below the frame). The BLOB/growth map is its own room and keeps the official poster-on-ink-wall look.

## 1. Typographic system

**Frame faces (masthead, index, chrome, next card):**

- **Gloock 400** (`@fontsource/gloock/latin-400.css`) — masthead “Raygen Rupe”, index headline, next-experience titles, shared pull quotes. Tight editorial Didone-adjacent serif, track −0.02em, line-height 0.92. Only the frame (and worlds that opt in) uses it.
- **DM Mono 400 / 500** (`latin-400.css`, `latin-500.css`) — top bar, folios, numbers, captions, chips, buttons, growth-map labels. 11–13px, uppercase, track 0.08–0.12em. Not a code font: dry catalogue annotation.
- **Geist Variable 400/500** (`@fontsource-variable/geist`, already installed) — shared running text only (index descriptions, growth-note fallback, colophon). Never a world display face.

**World ledger.** Each world gets one display face and at most one additional body face; DM Mono is the default technical face everywhere. IBM Plex Mono appears in five world drafts as a deliberate material choice and is charged against that world’s budget.

| World | Display (Fontsource package, weights) | Body | Technical |
|---|---|---|---|
| Frame | Gloock 400 (`@fontsource/gloock`) | Geist Variable 400/500 | DM Mono 400/500 |
| TOSS | Archivo Variable 900, wdth 118 (`@fontsource-variable/archivo`) | Archivo Variable 400/500 | IBM Plex Mono 400/500 |
| Flex Lab | Archivo Variable 600–900 | Source Serif 4 400/600 + italic (`@fontsource/source-serif-4`) | IBM Plex Mono 400/500/600 |
| Mentorship | Newsreader Variable 300 (`@fontsource-variable/newsreader` + `wght-italic.css`) | Newsreader Variable 400 | IBM Plex Mono 400/500 |
| Applied Math | Instrument Serif 400 + italic (`@fontsource/instrument-serif`) | Newsreader Variable 400/500 + italic | IBM Plex Mono 400/500; STIX Two Text italic 400 for inline symbols only (≤15 KB) |
| Outside builds | Barlow Condensed 700/800 (`@fontsource/barlow-condensed`) | Barlow 400/500 (`@fontsource/barlow`) | IBM Plex Mono 400/500/600 |
| Poetry | EB Garamond 400/500 + 400 italic (`@fontsource/eb-garamond`) | EB Garamond 400 | DM Mono (drop Fira from global; optional on cover only) |
| YLab *(reserved)* | Fraunces Variable 400–900 + italic (`@fontsource-variable/fraunces`) | Geist Variable 400/500 | DM Mono |
| Mission Lab *(reserved)* | Bricolage Grotesque Variable 600–800 (`@fontsource-variable/bricolage-grotesque`) | Public Sans 400/600 (`@fontsource/public-sans`) | DM Mono |

Rules: display faces set type at ≥24px (or `--step-3`); body at `--step-0`/`--step--body` in a face with a real 400. No synthesized italics. Frame faces never appear inside a world’s reading column — only in `FrameBar` and `NextExperience`. The index renders every title in Gloock, never in world faces, so the contents page stays one object and loads no world fonts.

**Loading plan (SvelteKit/Vite).** Root `+layout.svelte` imports one `src/lib/fonts/frame.css`: Gloock 400, DM Mono 400/500, Geist Variable — Latin subset only, via `latin-*.css` files (never bare `@fontsource/<family>` index imports, which pull every weight/subset). Remove Montserrat, Lato, Fira Sans Condensed and EB Garamond from global `layout.css`: BLOB fonts move to `src/routes/(blob)/fonts.css`; EB Garamond to the Poetry route (or its world folder). Each world route folder owns `fonts.css` imported at route level, so Vite code-splits CSS/fonts per route. Put `data-sveltekit-preload-data="tap"` on index cards so hovering eight cards doesn’t fetch eight worlds’ fonts. Preload with `<link rel="preload" as="font" type="font/woff2" crossorigin>` only Gloock 400 and DM Mono 400 (plus at most one world display file if static). Preload count ≤3; `font-display: swap` everywhere; fallback stacks name Georgia / `ui-monospace`.

## 2. Color architecture

**Frame:** achromatic warm paper + ink; worlds supply all colour, so the frame never fights a room. **Worlds:** declare the `--w-*` contract below; any extra token must be named `--<world>-*` and never leak. Derive muted/rule/surface with `color-mix` from ink + bg so a world can’t accidentally ship a gray that fails; worlds override with an audited hex when `color-mix` misses (e.g. coloured grounds). **BLOB/map:** exact v6 hexes from `src/lib/blob/geometry.ts`, never tinted, blended, or opacity-reduced for fills. Selection dims the *other* shapes under a white sheet veil (`#ffffff` at 70%) and redraws matched shapes above at 100% official colour.

**Contrast rules (enforced per world spec, not per component):** every text pair is listed and checked ≥4.5:1 (≥3:1 for ≥24px or ≥18.66px bold, and UI boundaries/icons). Audit *tokens*, not usages: if `--w-muted` passes on `--w-bg` and `#fff` on `--w-accent`, pairs pass by construction. On BLOB fills, ink `#231f20` passes on blue/lime/yellow/green/teal/olive/mustard (6–12:1) but fails on reds and rusts (`#d93334` ≈3.5:1): white text on those. Section colours in the map UI are **swatches only** (12px dot + ink label); `#ffdd00`, `#d7df23` and `#d93334` never carry small text on paper. Muted text is never made by dropping body opacity below 0.72. Text never sits on photography without a solid or worst-case ≥7:1 scrim. Screen/OLED/neon colours stay inside device-shaped rectangles and carry no body copy. Glows are `aria-hidden` decoration.

## 3. Spacing, grid, breakpoints, and the reading rule

- **Grid:** mobile-first breakpoints at **560, 768, 1024, 1280px**. Columns: 4 (<560), 8 (560–1023), 12 (≥1024); gutter `clamp(1rem, 4vw, 4rem)`; gap `clamp(.75rem, 1.5vw, 1.5rem)`; shell `1400px`. Worlds lay out on a named grid — `grid-template-columns: [full-start] minmax(var(--gutter), 1fr) [content-start] minmax(0, var(--shell)) [content-end] minmax(var(--gutter), 1fr) [full-end]` — children default to `content`, art opts into `full`. No `100vw` bleed hacks, no horizontal overflow.
- **Type scale:** eight fluid steps, 360→1440px (table below); body `--step-0` 16–18px, display walls may reach `--step-6` (64–176px) but a world hero is capped at `92svh` so the story is never a full screen away.
- **Spacing:** 4px base; section padding `--space-3xl` (64–112px), chapter breaks `--space-4xl` (96–192px). Worlds may breathe more, never less than `--space-xl` between narrative blocks.
- **Coexistence:** alternate **full-bleed visual bands** (hero, photo spreads, plates, canvas) with **settled reading bands** on `--w-bg`. Reading column = `min(100%, var(--w-measure))` with `--measure: 65ch` default (worlds tighten to 46–62ch). Text overlaps art only inside a solid colour block or measured scrim zone, never across a gradient. Body copy is never multi-column and never full-bleed. Hero is either headline-over-verified-scrim or headline on a solid block beside/below the art; one headline per screen.

## 4. Component language

**Shared (frame-owned, worlds cannot restyle structure):**

| Component | Anatomy / contract |
|---|---|
| `FrameBar` | 56→64px bar: “Raygen Rupe / One Stone” (Gloock, links home), current experience name (DM Mono), `Index` button. Solid paper; hides on scroll-down past 64px, returns on scroll-up or focus-within. `tone="ink"` variant only on the growth-map wall. |
| `ExperienceIndex` | Table of contents: 8 rows, folio `01–08`, Gloock title, DM Mono context line, one 1:1 world threshold SVG (≤4 KB) on the world accent field. Whole row ≥64px tall, hover animates only the SVG. |
| `NextExperience` | Shared footer: world-colour field, “Next room”, Gloock next title, DM Mono context, back-to-index + growth-map links. |
| `GrowthNote` | Competency name (`h3`), section-colour swatch, 2–4 sentence first-person note, optional evidence link. Worlds place and skin it; readable text, never colour-only. Sibling `WhatIWouldDoDifferently` block is mandatory. |
| `WorldShell` / `WorldEnter` / `ExitLink` | `[data-world]` root, bleed/content grid, entrance class, view-transition exit handler. |
| `GrowthMap` | BLOB SVG + sheet + keyboard-operable pills + text-list fallback (all 24 competencies) + notes panel listing experiences/growth notes. |
| `Prose` | Markdown wrapper: measure, heading mapping, link/footnote/image styles. |
| `Reveal` action, `SkipLink`, `FocusRing`, `Colophon`. | Behaviour and a11y owned by the frame. |

**Shared primitives, world-skinned via tokens:** `Button` (solid `--w-accent`/`--w-on-accent` or outlined; DM Mono 12–13px uppercase or `--w-label`; ≥44px), `TextLink` (always underlined, thickness from `--w-rule`), `Tag`/`CompetencyChip` (swatch + text, 1px rule border, 28–32px visual, 44px when interactive), `Caption` (DM Mono 12px, ≤42ch, credit optional), `Photo` (`<enhanced:img>` wrapper: aspect-ratio box, required `sizes`, optional `--w-photo-mount`), `SectionHeader` (`h2`, world styling; kickers allowed here), `PullQuote` (world display or Gloock, ≥`--step-3`, only real quotes from Raygen’s copy), `Footnote` (superscript link + endnote with back-link), `SpecList` (definition rows for worlds that need manifest/BOM labels). **World-owned:** palette, display face, hero composition, section order and numbering, decoration, photo treatment, growth-note layout, one signature interaction. **Never world-owned:** top bar, index, next card, focus, skip link, heading order, motion safety.

## 5. Motion language

Durations: `--dur-1` 120ms (hover/press), `--dur-2` 200ms (state), `--dur-3` 320ms (reveal), `--dur-4` 560ms (entrance), `--dur-5` 720ms (exit ceiling). Easings: `--ease-out` `cubic-bezier(.22,1,.36,1)` entrances, `--ease-in-out` `cubic-bezier(.65,0,.35,1)` A→B moves, `--ease-in` exits. Animate only `transform`, `opacity`, `clip-path`, and colour. No layout-property, blur, or shadow animation.

- **Scroll reveal:** one shared IntersectionObserver `Reveal` action (`threshold .15`, rootMargin `0px 0px -8% 0px`), 16px rise + fade, 320ms, once; stagger ≤60ms across max 4 siblings. Elements are visible by default; JS adds the pre-state class, so nothing is hidden without JS. Hero content never waits for scroll.
- **Hover:** pointer-only (`@media (hover:hover)`), colour/underline 120ms; lift ≤2px on cards/buttons only. `:focus-visible` shows the same cue instantly.
- **Reading protection:** no parallax or scroll-linked movement on text, no marquee or auto-advance near copy, no looping animation while a paragraph is in view; looping world art pauses off-screen via IntersectionObserver and freezes to a static frame under reduced motion.
- **World entrance (reusable):** after the View Transition finishes, `WorldShell` plays `world-in`: ground rises 12px + fades (or wipes via `clip-path` from `--w-enter-origin`) 560ms `--ease-out`; hero title settles 20px→0 with 60ms delay; optional art reveal sweep 640ms. Total ≤700ms, runs once per navigation, never replays on hash scroll.
- **World exit (reusable):** exits are links only. With View Transitions, the clicked `NextExperience` title takes `view-transition-name: experience-title` (matching the destination `h1`), the world colour field expands over the viewport in 520ms `--ease-in-out`, root content exits 220ms `--ease-in`; Index/back links fade old root 180ms and rise new root 12px over 360ms. Without the API, a 240ms in-page fade; double navigation locked via `data-leaving` with a 600ms watchdog.
- **Reduced motion:** `prefers-reduced-motion: reduce` sets durations to 0.01ms (not `animation: none`, so `animationend` still fires), disables view-transition pseudo-element animations by name, and a shared `motionOK()` store gates JS-driven motion. Content is identical.

## 6. Texture and material

Budget per world: **one primary material + at most one supporting texture + one motion signature.** Grain = tiled 128–256px noise (≤10 KB) as a `::after` overlay at ≤0.06, never over photos or under small text, never animated or `mix-blend-mode` on scrolling layers. Chalk = noisy mask on rules + matte ground, no blur over text. Metal = 1–2px `linear-gradient` hairlines, no glassmorphism, no `backdrop-filter` (solid colours are faster and safer for contrast). Screen = dark rounded rectangle with a 3px bezel and world tokens inside, only on device-shaped elements. Paper = stock colour + hairline + grain at ≤0.03. Depth stops at `--elev-2` (one soft shadow) and one elevation level per world; rules do the rest. Too much is: a second full-bleed texture in the same viewport, grain on evidence photos, glow around body copy, a shadow and a rule doing the same job, or texture that moves.

## 7. Accessibility baseline

- **Skip link** first focusable: “Skip to story” (`#main`); “Skip to experiences” on the index.
- **Focus:** `:focus-visible` gets a 2px outer ring in `--w-focus` (defaults `--w-ink`), 3px offset, plus a 2px page-bg halo — visible on any surface, never removed, never colour-change-only.
- **Targets:** ≥44×44px for all controls and interactive chips (inline prose links exempt); ≥8px spacing between adjacent targets.
- **Headings:** one `h1` per page (world title), `h2` per section, `h3` per growth note; no skipped levels; frame brand is not a heading; visual size comes from classes, not levels. Kickers are inside the heading or `aria-hidden`.
- **Landmarks & keyboard:** `header` (banner), labelled `nav`, `main#main`, `footer`; drawers/dialogs trap focus, close on Escape, return focus; `FrameBar` reappears on focus within when hidden; DOM order equals reading order (no CSS reordering that breaks story sequence).
- **Art:** decorative SVG/canvas `aria-hidden="true" focusable="false"`; meaningful SVG `role="img"` + `<title>`; BLOB pills are real focusable elements with names like “Iteration — Creativity, 3 experiences”, arrow-key roving tabindex; the map always offers the text-list fallback; looping motion offers pause under WCAG 2.2.2.
- **Contrast:** audited pairs per world; disabled states exempt but never the only cue; page ground is `--w-bg` (never transparent over frame art).

## 8. Performance budget

- **Fonts:** frame ≤4 files (~100 KB woff2); world page ≤7 files / ≤220 KB total; Latin subset only; preload ≤3; no icon fonts; no italic files unless used.
- **Images:** via `<enhanced:img>` with explicit `sizes`; one eager `fetchpriority="high"` hero image ≤200 KB (AVIF/WebP); all others lazy; no source over 2400px or 400 KB; no CSS `background-image` for content photos; fixed aspect ratios to prevent CLS.
- **SVG/canvas:** inline art ≤16 KB gzipped each; world threshold marks ≤4 KB; animate `<g>` transforms, not hundreds of nodes; no canvas hidden behind content; BLOB geometry stays as-is (~8 KB source). Rasterize patterns over 8 KB of path data.
- **JS:** native View Transitions, CSS scroll-driven animation with the single IO action fallback; no GSAP/Lottie/Three on first load; any heavy world extra is dynamically imported after idle with a static poster. Target ≤120 KB gzipped JS per world page including framework; route chunks ≤60 KB.
- **Never:** global imports of all world fonts, hover-prefetch of all eight worlds, `backdrop-filter` on a scrolling bar, full-screen blend-mode grain, autoplay sound, OCR-unfriendly text baked into images.

## 9. Token tables

**Core tokens (`src/lib/fonts/frame.css` + `src/routes/layout.css`):**

```css
:root {
  --frame-paper: #f5f2eb; --frame-paper-2: #eae5da; --frame-ink: #231f20;
  --frame-muted: #68615b; /* 5.4:1 on paper; ink 14.6:1 */
  --frame-rule: #d5cec2; --frame-ink-on-dark: #f5f2eb;
  --map-wall: #231f20; --map-sheet: #ffffff; --map-muted: #6a6462; /* 5.8:1 on sheet */

  --font-frame-display: 'Gloock', Georgia, serif;
  --font-frame-sans: 'Geist Variable', system-ui, sans-serif;
  --font-frame-mono: 'DM Mono', ui-monospace, monospace;

  --step--2: clamp(.6875rem, .67rem + .08vw, .75rem);
  --step--1: clamp(.8125rem, .78rem + .15vw, .875rem);
  --step-0:  clamp(1rem, .96rem + .2vw, 1.125rem);
  --step-1:  clamp(1.1875rem, 1.12rem + .4vw, 1.4375rem);
  --step-2:  clamp(1.5rem, 1.35rem + .75vw, 2rem);
  --step-3:  clamp(1.875rem, 1.6rem + 1.4vw, 2.75rem);
  --step-4:  clamp(2.5rem, 1.9rem + 3vw, 4.25rem);
  --step-5:  clamp(3.25rem, 2rem + 6vw, 7rem);
  --step-6:  clamp(4rem, 2rem + 10vw, 11rem);
  --leading-tight: .92; --leading-body: 1.6; --measure: 65ch; --measure-tight: 46ch;

  --space-3xs: .25rem; --space-2xs: .5rem; --space-xs: .75rem; --space-s: 1rem;
  --space-m: 1.5rem; --space-l: 2rem; --space-xl: 3rem; --space-2xl: 4rem;
  --space-3xl: clamp(4rem, 3rem + 4vw, 7rem);
  --space-4xl: clamp(6rem, 4rem + 8vw, 12rem);
  --shell: 1400px; --gutter: clamp(1rem, 4vw, 4rem);
  --grid-gap: clamp(.75rem, 1.5vw, 1.5rem); --frame-bar-h: 3.5rem;

  --dur-1: 120ms; --dur-2: 200ms; --dur-3: 320ms; --dur-4: 560ms; --dur-5: 720ms;
  --ease-out: cubic-bezier(.22, 1, .36, 1);
  --ease-in-out: cubic-bezier(.65, 0, .35, 1);
  --ease-in: cubic-bezier(.55, 0, 1, .45);
  --elev-2: 0 1px 2px rgb(0 0 0 / .08), 0 12px 32px rgb(0 0 0 / .10);
  --radius-frame: 2px;
}
```

**World contract (required on `[data-world="<slug>"]`; defaults shown):**

```css
[data-world] {
  --w-bg: var(--frame-paper); --w-ink: var(--frame-ink);
  --w-muted: color-mix(in oklab, var(--w-ink) 68%, var(--w-bg));
  --w-rule: color-mix(in oklab, var(--w-ink) 16%, transparent);
  --w-surface: color-mix(in oklab, var(--w-ink) 4%, var(--w-bg));
  --w-accent: var(--w-ink); --w-on-accent: var(--w-bg);
  --w-focus: var(--w-ink);
  --w-display: var(--font-frame-display);
  --w-body: var(--font-frame-sans);
  --w-label: var(--font-frame-mono);
  --w-radius: 0px; --w-grain: 0; --w-measure: var(--measure);
  --w-enter-shift: 16px; --w-enter-origin: 50% 60%;
  --w-selection-bg: #ffdd00; --w-selection-ink: #231f20;
  /* optional: --w-on-dark, --w-enter-mode: rise | wipe | scale, --w-photo-mount */
  background: var(--w-bg); color: var(--w-ink);
  font-family: var(--w-body); font-size: var(--step-0); line-height: var(--leading-body);
}
:where([data-world]) ::selection { background: var(--w-selection-bg); color: var(--w-selection-ink); }
```

**Growth-map palette (locked to `geometry.ts` / `competencies.ts`):** ink `#231f20`; areas — Mindset `#36afc5`, Knowledge `#d7df23`, Creativity `#ffdd00`, Skills `#d93334`; artwork fills — blue `#36afc5`, lime `#d7df23`, green `#9cc720`, teal `#1e9bae`, olive `#8fa03e`, mustard `#c6bd16`, yellow `#ffdd00`, yellow-green `#b9c500`, brown `#a57d2d`, rust `#ad5226`, orange-red `#d75731`, deep orange-red `#d75528`, red `#d93334`, deep red `#d93127`, orange `#d48b29`. On the map: `--map-wall` behind the inset `--map-sheet` poster; BLOB fonts (Montserrat 900, Lato 400/400i/700/900, Fira Sans Condensed 500/700) load only on this route. Experience chips in the notes panel are neutral ink-on-paper with a small world-accent swatch.

## 10. Three alternative overall art directions

1. **The Design Annual (recommended):** warm catalogue paper, Gloock masthead and DM Mono folios; each world is an article inside one issue, introduced by a full-bleed colour threshold and its bespoke mark.
2. **White Cube Checklist:** frame is stark gallery white with Geist-only chrome and Gloock reserved for the wordmark; worlds hang inside generous shared margins like hung works, with the index as a wall checklist.
3. **Archivist’s Specimen Board:** dry card-stock frame, mono-dominant editorial system, catalogue numbers everywhere; the index is a pinboard of eight world stamps/tickets and rooms sit on a visibly ruled ledger grid.
