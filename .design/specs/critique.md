# One building, eight rooms

The brief has atmosphere but not architecture: chrome, not a page type, evidence model, status model, or route model. Eight worlds will fill those gaps eight ways, becoming eight microsites with eight definitions of "back." The contract: **a world owns the stage, never the exits.**

## 1. What will break

**Eight exits.** Each world invents its own back link, scroll model, focus behavior. A reader who lands on TOSS never learns there are seven more; a coach cannot compare Iteration across experiences.

**The empty-room problem.** Six of eight experiences have little or no write-up. TOSS and Poetry are ready; YLab and Flex Lab are partial; the other four are plans. Design a world when its content exists, or designers invent metaphors for work that hasn't happened.

**Uniqueness is the wrong KPI.** A new accent color on a generic grid is a skin. Specificity comes from the artifact: TOSS's six faces, Poetry's stanza, the lathe's rotation. Every world must name the structural idea it borrows.

**The BLOB is a poster, not a transcript.** Small targets, no dates, no prose. A great cover for the growth map, a poor assessment surface. Growth needs a transcript with dates and notes; the BLOB is the cover.

**The fixed poster frame fights eight scrolling worlds.** The root layout is a fixed sheet with inner scroll containers. Nested scrolling breaks sticky bars, anchors, mobile URL-bar collapse, and print. Let the document scroll; keep the frame for `/growth`.

| Shared — never per-world | Divergent — the world's canvas | Forbidden |
| --- | --- | --- |
| Bar, drawer, footer, URL scheme | Palette, display type, hero composition | New navigation or exits |
| Prose, body size, contrast, focus | Section rhythm, image crops, treatment | Scroll-jacking, pinned sections |
| Growth notes, status labels, metadata | One signature interaction | Custom cursors, body in display faces |

## 2. Readers and the first ten seconds

| Reader | Wants in 10 seconds | Path to evidence |
| --- | --- | --- |
| Coach / mentor | Who, what year, evidence by competency | Cover → Growth → transcript → competency → note → anchor |
| College / employer | Range, quality, depth, contact | Cover → selected portals → one experience → About |
| Parent | A human story, care, real photos | Cover → selected → TOSS or Poetry → next |
| Raygen | Accuracy, easy updates | One file per experience; statuses; preview |

The home answers all four: name, one factual line ("Engineering and making at One Stone, Class of 2027"), three selected portals, "All experiences," a Growth link, and contact. Select TOSS, Poetry, and YLab — YLab labeled in progress.

## 3. Sitemap and navigation

```
/                       Index / cover
/work/toss              Experience (one route per world, shared shell)
/work/poetry            Short record → /poetry collection
/growth                 BLOB + transcript
/growth/[competency]    Generated view (routable, not modal-only)
/poetry, /poetry/[slug] Collection and reader
/about                  Bio + contact
```

Redirect the 24 old `/<competency>` URLs to `/growth/<competency>`; keep poem URLs. `/iteration` → `/growth/iteration`.

**Top bar.** Constant paper and ink, 52px, condensing on scroll — never hidden. Name goes home; current section beside it; `Index` opens the drawer; `Growth` is direct on desktop, inside on mobile. Constant palette makes eight rooms one building.

**Index drawer.** A switcher: selected work, all experiences with status, Growth, Poetry, About, contact; current item `aria-current="page"`. Primary nav on mobile.

**Experience page score.** Worlds may reorder 2 and 3, but not omit 4, 5, or 6.

| # | Section | World control |
| --- | --- | --- |
| 1 | Threshold: title, context, date, summary, cover | Layout, type, image |
| 2 | Story: 150–400 words, photos woven | Composition; prose shared |
| 3 | Evidence: photos, documents, links, captions | Crops, captions |
| 4 | Growth: 2–4 notes with anchors | Tokens only; shared component |
| 5 | Differently: one line | Placement, type |
| 6 | Exit: previous / all / next | Shared only |

Next points only to published work, in curated order; the last goes to the index, never a loop.

**Growth map.** BLOB as hero; `Map / Transcript` toggle, transcript default on small screens. It groups all 24 by section with count, latest date, strongest note, and "Not yet" for empty. It prints — the coach's artifact. A BLOB word goes to `/growth/<slug>` with a morph; the page works cold, with a real `h1` and back link. Generated, not authored. Modal-only views break sharing, SEO, and direct links.

## 4. Content model

One folder per experience, one Markdown file, competencies with notes in frontmatter.

```yaml
---
title: TOSS
context: Industrial Design · Deep Dive
date: 2026-09
status: published
order: 1
summary: A fidget-cube slideshow remote, taken from a Deep Dive to a product I still use.
cover: ./toss-finished.webp
theme: toss
competencies:
  - id: iteration
    note: Some parts went through seven or eight versions in two days...
differently: …
updated: 2026-12
---
```

Body: narrative and images. Derived: index, experience, growth map, competency page, transcript, next/previous. Validation: unknown competency fails; `published` needs summary, cover, one note, `differently`; `in-progress` needs summary, `updated`, a next step; `planned` gets no route. Previous/next derive only from published.

**Statuses.** Published: the full page. In progress: a real page with a slim `In progress · updated December 2026` line, two or three sentences on what this is and what comes next, whatever evidence exists, no invented narrative or unconfirmed competencies. It keeps the world's palette, not a fake story. Planned: one line, no link — "Mission Lab · to come." No empty portal, no "Coming soon" over a hero.

**Poetry.** `/work/poetry` is a short record — the class, the collection, three or four growth notes — linking to `/poetry`. Collection and reader stay; poem files remain separate.

## 5. Motion, accessibility, performance

- **View transitions are enhancement only.** Never resolve navigation through a transition; the current `onNavigate`/`flushSync` promise is fragile. Scope names by slug (`hero-toss`); skip under reduced motion; test with the API absent. Bar and footer stay; only the stage changes.
- **No scroll-jacking, pinned sections, or global arrow keys** outside the poem reader. Scroll-linked decoration only inside `@supports (animation-timeline: view())`, with a visible static fallback. Never start content at `opacity: 0`.
- **No custom cursors.** Canvas at most once sitewide: `aria-hidden`, paused offscreen and under reduced motion, DPR ≤ 1.5, static SVG fallback.
- **Reading is shared.** Body: one prose system, at least 16px, 60–70ch, 4.5:1. Worlds go wild in display type and composition — not in the column you read. Each world declares `--bg`, `--ink`, `--muted`, `--accent`, `--focus`; a build check computes contrast (4.5:1 body, 3:1 focus). Focus moves to the `h1` after navigation; 44px targets; the transcript is the BLOB's accessible equivalent.
- **Budget.** Five families, twelve files, 220KB fonts; one shared body face; at most three new families sitewide. ≤120KB JS gzip; home ≤700KB; experience ≤1.5MB; LCP under 2.5s; CLS under 0.1. Gate the Amp script on content pages.

## 6. Five rules

1. **Worlds own the stage, never the exits.** Bar, drawer, footer, URL scheme, and focus are fixed. A world may change everything between them and nothing about how you leave.
2. **Art direction stops at the reading column.** Body text uses the shared prose system at 16px+ and 4.5:1+. Worlds express themselves in display type, image treatment, space, and composition — never in the text someone has to read.
3. **Nothing is hidden behind JavaScript, motion, or scroll.** Every page renders complete with JS off, view transitions unsupported, and reduced motion on. Animation is additive, never a reveal requirement.
4. **One file, one experience, every view derived.** Title, date, status, summary, competencies, and notes live once in frontmatter. Index, experience, map, transcript, and next/previous read from it.
5. **Publish what exists; label what doesn't.** Three statuses, no route for a planned experience, no finished-looking empty portal, next/previous only among published work.

## 7. Roadmap

**Now — vertical slice.** Model and validation; shell; home index; `/work/toss`; `/growth` + transcript + `/growth/[competency]`; redirects; a11y/perf baseline. Ship before a second world; it proves the system and exposes seams.

**Next — content-led.** `/work/poetry` and `/poetry` integration; `/about` with contact; YLab and Flex Lab as honest in-progress pages; status groups; print stylesheet.

**Then — worlds.** Design YLab, Flex Lab, and Poetry as content lands. The other four get pages only with a page's worth of material; until then, index lines. One signature interaction per world, after it reads well without it.

**Defer.** Per-world fonts beyond the cap; canvas beyond one; custom cursors; scroll reveals; intros over 600ms; audio; 3D; Amp on content pages.

**Cut.** Eight bespoke architectures; per-competency Markdown copies; modal-only competency views; empty portals; nav that hides on scroll; the fixed inner-scroll frame; transitions that can block navigation.

Test every decision: does it help a reader find or judge evidence, or only the demo?
