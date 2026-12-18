# Progress handoff — experience-first rebuild

Written Dec 18, 2026. This is the status of work in progress on the redesign described in `HANDOFF.md`. **Nothing is built or deployed yet.** The work on this branch is design research, decisions, and the first content migration; the app code has not been switched over and the current `main` app is still the old competency-first site.

## Decisions locked with Raygen

- **Experience-first.** The site is organized around 8 experiences: TOSS / Industrial Design, YLab, Flex Lab, Poetry, Mission Lab, Applied Math: Calculus & Physics, Mentorship, and Outside-school builds.
- **BLOB is demoted** from the home page to a secondary **growth map** view. New home is an experience index / cover.
- **Feel:** editorial + interactive — a design annual / museum catalogue that moves.
- **Per-experience design:** shared frame, unique worlds. One navigation and transition system; each experience owns its palette, type, layout, artwork, and motion.
- **Reflection shape:** short first-person narrative + 2–4 growth notes tied to competencies + a "what I'd do differently" line.
- **Build now, fill later:** build all 8 worlds and the shared system now. TOSS and Poetry get full content immediately; the other 6 get their real theme and an honest "being written" state until Raygen sends notes.
- **Content rules:** only facts Raygen supplied; no invented experiences, dates, quotes, outcomes, or photos; first person, casual, never the word "honestly"; they/them; real photos only; scope 2026–27 school year (Aug 2026 on). Do not lead with or invent details about the teen hackathon YLab prototype — Raygen will bring it up themselves.
- **Shipping rule from `AGENTS.md`:** final working changes ship straight to `main`. This WIP branch is only for handoff because the user asked for a branch. Do not merge to `main` until the site builds and works.

## What is completed on this branch

### 1. Swarm design specs (`.design/specs/`)

Eleven design/research agents were run. All specs landed in `.design/specs/`; some agents reported a free-usage limit after writing their file. `.design/` is scratch and must not be shipped in a production commit.

| File | What it covers | Strongest ideas |
| --- | --- | --- |
| `shell.md` | Shared shell, home cover+contents, persistent bar, Index sheet, next-room door, growth map split view, transition system | "The Annual, Vol. 2026–27"; eight numbered rooms; cover fused with contents; "Open the door" view transition |
| `system.md` | Shared design system: fonts, color architecture, grid, component contracts, motion, a11y, perf budget, token tables | Three layers: frame tokens / world contract (`--w-*`) / world style; Gloock + DM Mono + Geist frame; per-route font loading |
| `critique.md` | Architecture critique and risk list before building | Worlds own the stage, never the exits; shared page score; BLOB is a poster, transcript is the assessment; publish what exists, label what doesn't; 3 statuses (`published`, `in-progress`, `planned`) |
| `toss.md` | TOSS world — **Rev 08** | Drawing sheet for a real object; five sheets; human dimension lines ("ONE HAND", "STILL ON MY DESK"); **Reprint pile** interaction that reaches v8 / "KEPT"; Iteration as a dimension bracket |
| `ylab.md` | YLab — **The Working Wall** | Riso-on-newsprint research wall; eight-phase rail; schematic Boise map; **Assemble the question** FLIP interaction; missing entries shown as taped "Awaiting entry" slips |
| `flexlab.md` | Flex Lab — **Authorized Operator** | Shop manual; lathe elevation drawing; four stations (safety, lathe, website, agent); lead-screw rail; handoff signature sign-off + `IN SERVICE` stamp; agent as dark HMI transcript panel |
| `poetry.md` | Poetry — **The Reading Copy** | Two-ink chapbook; cover + title page hero; "Open the book" into existing `/poetry/[slug]` reader; all 7 poems in one sequence with written/kept marks; marginalia growth notes; errata slip |
| `missionlab.md` | Mission Lab — **Public Works** | Civic notice wall; three-ink screen-printed campaign; Application / Project Plan / Final Story as form, permit, broadside; **Proof Pull** switch; designed empty state (`IN PREPARATION`, ruled blanks) |
| `appliedmath.md` | Applied Math — **Chalk & Gravity** | Night observatory chalkboard; scrolling orbit driven by real area law; **The Bench** pendulum slider showing small-angle approximation drift; errata slip; amber = accumulation, vermilion = rate |
| `mentorship.md` | Mentorship — **The Long Reply** | Correspondence/ledger; two columns (Raygen + mentor ink); margin notes; envelope opening; growth index as folios; editorial strike-through revision |
| `builds.md` | Outside-school builds — **Bench Supply** | Dark after-hours workbench; exploded CoreXY printer assembling on scroll; shelf rail of builds; build-log changelog; macropad PCB growth matrix; `NEXT REV` panel |

### 2. Content migration started (`src/content/experiences/`)

Moved the existing TOSS content to the new one-folder-per-experience shape:

- `src/content/experiences/toss/index.md`
- `src/content/experiences/toss/toss-finished.webp`
- `src/content/experiences/toss/toss-inside.webp`
- `src/content/experiences/toss/toss-box.webp`
- Deleted `src/content/iteration/01-toss.md` (moved via `git mv` for the images).

Created placeholder/frontmatter files for all 8 experiences:

- `experiences/toss/index.md` — published, TOSS narrative, hero, 4 growth notes, `carrying` line.
- `experiences/poetry/index.md` — published short record pointing at the existing collection.
- `experiences/ylab/index.md` — in progress, HMW and real fall events.
- `experiences/flex-lab/index.md` — in progress, real Flex Lab pieces.
- `experiences/mission-lab/index.md` — in progress, deliverables only.
- `experiences/applied-math/index.md` — in progress, focus only.
- `experiences/mentorship/index.md` — in progress, mentor name + focus areas.
- `experiences/builds/index.md` — in progress, known kinds only.

Unchanged: `src/content/poetry/*.md` (7 poems) and `src/lib/poetry.ts`.

**Important accuracy flags for the next agent:**

- The new TOSS frontmatter contains drafted growth notes and a `carrying:` line that paraphrase Raygen's facts from the brief. Treat them as drafts to confirm with Raygen, not verified quotes.
- `poetry/index.md` currently says "five I wrote and two I kept" (from the earlier brief), but the actual files and loader have **3 `mine` and 4 `read`**. Resolve with Raygen; use computed counts in UI. `poetry.md` flags the same mismatch.
- The `focus` lists on the six in-progress experiences are proposed from the Handoff categories, not confirmed Raygen competency tags. Only confirmed competencies should render as growth notes.
- TOSS's "what I'd do differently" line does not exist yet. Do not invent it.
- No hero/photos exist for any experience except TOSS (3 photos) and Poetry's existing cover.

### 3. Code state — NOT migrated yet

The SvelteKit app still reads the old structure:

- `src/lib/content.ts` still globs `/src/content/*/*.md` per competency slug. It does **not** read `src/content/experiences/**`, so TOSS no longer appears anywhere in the app and the old competency view has no content.
- `src/routes/(blob)/*` still contains the old BLOB home and competency dialog.
- `src/routes/poetry/*` and `src/lib/poetry.ts` are unchanged and still work in isolation.
- No routes, components, fonts, themes, or transitions from the specs have been implemented.
- No new fonts installed yet.
- Existing global `layout.css` loads Montserrat/Lato/Fira/EB Garamond globally; specs call for splitting these per route.

## What remains

1. **Reconcile the specs into one architecture.** They disagree in places:
   - Route shape: `shell.md` proposes top-level `/<slug>` plus `/growth` split view and legacy redirects; `critique.md` proposes `/work/<slug>` and routable `/growth/[competency]`. Pick one (favour shareable/accessible routes and legacy redirects for all 24 old competency URLs).
   - Status policy: `critique.md` says planned experiences get no route; Raygen explicitly chose build-now-fill-later for all 8, so all 8 should have real pages with honest in-progress states.
   - Component/visual direction: `shell.md` has a specific Annual cover+contents home; `system.md` adds Gloock/DM Mono and a token architecture; `poetry.md` keeps EB Garamond + adds Courier Prime.
2. **Install Fontsource fonts** chosen in `system.md` (latin subset imports; check bundle weight).
3. **Rebuild content loader** in `src/lib/content.ts`: frontmatter parsing for `experiences/*/index.md`, relative enhanced images, validation against competency slugs/status, derived data for index, growth map, competency views, next/previous, transcript.
4. **Build shared shell/system**: root layout, persistent frame bar, Index sheet, skip link, focus handling, shared prose, next-room footer, page transitions with reduced-motion/fallback, `/growth` BLOB map + transcript.
5. **Build all 8 worlds** and route structure, starting with TOSS and Poetry (real content), then the 6 in-progress worlds with designed honest states (no fabricated facts).
6. **Keep official BLOB SVG/geometry intact** on the growth map; migrate legacy `/<competency>` URLs with redirects.
7. **Update docs**: `.agents/skills/adding-portfolio-content/SKILL.md` and `src/content/README.md` for one-folder-per-experience frontmatter and the new routes.
8. **Verify** with `pnpm dev`, then `pnpm format`, `pnpm lint`, `pnpm check`, `pnpm build`; fix errors.
9. **Ship** by merging/pushing to `main` per `AGENTS.md`, confirm Vercel production at https://portfolio.raygen.dev, then ask Raygen for the missing notes/photos for the 6 pending experiences and the Poetry/TOSS confirmations.

## Key files to read first

- `HANDOFF.md` — original brief, One Stone context, facts and content rules.
- `.design/swarm-brief.md` — constraints given to design agents.
- `.design/specs/system.md`, `shell.md`, `critique.md` — shared architecture and risks.
- `.design/specs/toss.md`, `poetry.md`, `ylab.md`, `flexlab.md`, `missionlab.md`, `appliedmath.md`, `mentorship.md`, `builds.md` — per-world designs.
- `src/content/experiences/*/index.md` — new content files.
- `src/lib/content.ts`, `src/lib/competencies.ts`, `src/lib/blob/*`, `src/routes/*` — current code to replace/extend.
