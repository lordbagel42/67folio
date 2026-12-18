# Handoff: rebuilding 67folio around experiences

This file is for the next AI (or person) building out https://portfolio.raygen.dev. It explains One Stone, how Raygen's school year is structured, what already exists in this repo, and what Raygen wants changed. Read it with `AGENTS.md` and `.agents/skills/adding-portfolio-content/SKILL.md`.

Written Dec 18, 2026.

## The ask

The site is organized **per competency** today: click a BLOB word, see the cards filed under it. Raygen doesn't like that. They want it organized **per experience**: each experience (a class, a project, an event) is the main unit, with its own page or card, its own story and photos, and the competencies it shows growth in attached to it as tags. The BLOB should stay as a way in (click a competency, see every experience tagged with it), but the experience is the thing you read.

Practical shape this implies:

- One content file (or folder) per experience, with frontmatter listing its competencies, for example `competencies: [iteration, synthesis, risk-taking]`, and optionally a short per-competency note on how it shows growth there.
- An experience page: title, date, class or context, photos, the full write-up, and its competency tags.
- Competency pages become generated views: every experience tagged with that competency, newest first, each with its per-competency note if there is one.
- No duplicated Markdown. Today the skill says to copy a file into each competency folder; that goes away.
- Keep the existing BLOB home page and its look. Update the `adding-portfolio-content` skill and `src/content/README.md` to match whatever structure you build.

## What One Stone is

One Stone is a student-driven nonprofit private high school in Boise, Idaho (https://onestone.org). It has no grades. Learning is project-based and real-world, teachers are called **coaches**, every student has a **mentor**, and students hold two-thirds of the board seats. The diploma-granting program is the **lab school** (about 100 students).

- **The BLOB** (Bold Learning Objectives, sometimes "Disruption BLOB") is the growth framework. 24 competencies in four areas, each with a guiding question:
  - **Mindset**, "How might we practice with intention?": Empathy, Grit, Desire to Grow, Altruism, Vulnerability, Reflection
  - **Knowledge**, "How might we understand the world?": Research, Writing, Critical Reading, Applied Mathematics, Scientific Inquiry, Information Literacy
  - **Creativity**, "How might we approach challenges?": Curiosity, Synthesis, Ideation, Iteration, Risk Taking, Collaboration
  - **Skills**, "How might we develop tools for life?": Passion, Leadership, Ownership, Communication, Management, Critical Thinking
  - The official artwork also shows a **Voice** area ("How might we express ourselves with confidence?"); it is drawn in the SVG but has no clickable competencies in `src/lib/competencies.ts`.
- **Growth Transcript**: instead of grades, students are assessed on growth in each BLOB competency over time, with coaches. Evidence of that growth is what this portfolio exists to show.
- **Headrush** (headrushapp.com) is the school's learning platform. Each class is a Headrush "module" with tasks; students submit evidence there.
- **Design Lab / YLab**: every student runs a year-long design-thinking project (Stanford d.school process: empathize, define, ideate, prototype, test). YLab is the senior version.
- **Experiences**: term-long classes, often hands-on and interdisciplinary, co-designed by students and coaches (shown on the calendar as Experience 1 and Experience 2).
- **Deep Dives**: short intensive project weeks at the start of a term, ending in presentations.
- **Flex Lab**: student-designed independent learning, closed out with a presentation.
- **Mission Lab**: projects that give back to One Stone or the community.
- **Community Reads**: reading/writing classes (this year's was poetry).
- **The Foundry**: One Stone's makerspace and shop (3D printers, laser cutter, lathe, tools).
- **Peeps on the Street** and **Design Lab Showcase**: public presentation events for Design Lab work.

## Raygen and the scope

Raygen Rupe (they/them) is a senior at One Stone, Class of 2027 (graduating June 2, 2027), at One Stone since sophomore year (Aug 2024). They're an engineer and maker: they design and build 3D printers from scratch, do PCB and firmware work, and are heavily involved in Hack Club.

**Scope rule from Raygen: the portfolio covers only what was done during the 2026-27 school year (August 2026 on).** Summer 2026 and earlier is out.

## Fall 2026 classes and modules

From Raygen's Headrush modules:

| Module                                                     | What it is                                                                                                                                                                                                                                                      | Fall 2026 tasks / content                                                                                                                                                                                                                                                                             |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Experience II: Industrial Design** (coach Pierre Harper) | Pick a product and take it from first sketch to finished product: materials research, designing around cost and size, Blender and Rhino CAD, 3D printing, the Foundry, and a rudimentary business plan (BOM, shipping, landed cost, customer acquisition cost). | Two units: Sept 21 to Nov 3 and Nov 4 to Dec 10, 2026. Final product and deck due Dec 10.                                                                                                                                                                                                             |
| **YLAB** (coach Emily Watkins)                             | Senior Design Lab. Raygen's How Might We: "How might I get more teenagers, especially in Boise, making technical projects?"                                                                                                                                     | Fall phases: Notice + Activate; Empathize (Interview Notes, Group Feedback); Understand (Research Paper); Define (HMW Statement, Design Showcase + Reflection, Reminder to January Self). Spring: Ideate, Prototype + Test, Disrupt + Reflect. Peeps on the Street Nov 17, Design Lab Showcase Dec 4. |
| **Flex Lab**                                               | Independent learning, closed with a presentation (Dec 2026).                                                                                                                                                                                                    | Raygen's content: teaching Foundry safety, repairing the lathe and teaching it with a classmate, building their personal website, and early versions of their personal AI agent.                                                                                                                      |
| **Comm Read: Poetry**                                      | Community Read on poetry.                                                                                                                                                                                                                                       | Gratitude Poem, Poetry Portfolio, winter-themed poems, Reflection. Already built into this site at `/poetry`.                                                                                                                                                                                         |
| **Mission Lab**                                            | Give back to One Stone or the community.                                                                                                                                                                                                                        | Application, Project Plan, Final Story or Deliverable. Details not gathered yet.                                                                                                                                                                                                                      |
| **Applied Math: Calculus & Physics**                       | Math/physics module.                                                                                                                                                                                                                                            | Details not gathered yet.                                                                                                                                                                                                                                                                             |
| **Mentorship** (mentor Michael Reagan)                     | Mentor moments and 1-1s, focused on Desire to Grow, Reflection, Vulnerability, Management, Ownership, Leadership, Communication, Critical Thinking.                                                                                                             |                                                                                                                                                                                                                                                                                                       |
| Also on Headrush                                           | Pathways / Growth Framework, Fall 2026 Transformation Popper (a visual catalog of passions and interests), Future U College Process.                                                                                                                            |                                                                                                                                                                                                                                                                                                       |

Key calendar dates: Deep Dive pitches Sept 9, Deep Dive Sept 15-18 (presentations Sept 18), Experiences and Design Lab start Sept 21, 2026.

## Experiences so far

### TOSS (Industrial Design, Deep Dive, September 2026)

Live today at `/iteration` (`src/content/iteration/01-toss.md`, with three photos). A white 3D-printed fidget-cube slideshow remote with red buttons, a small screen, a speaker, and a matching red-and-white box with a dice "T" logo. Built mainly for Raygen, who loves to fidget, and for anyone who gives slideshows. In Raygen's words it's one of the hardest things they've made: unusual CAD techniques, four 3D printers running at once to finish in time, three materials, modified firmware, a lot of testing, heat-setting and melting parts in. Some parts went through seven or eight iterations in two days. The first project Raygen carried end to end; it feels like a real product and still sits on their desk.

Competencies Raygen named: **Iteration** (most), **Synthesis**, **Risk Taking**. Its origin (wanting a fidget toy that's also a real tool) fits **Passion**. A fourth photo (top button and speaker) is unused.

### Not written yet (school-year candidates)

- Flex Lab pieces: Foundry safety teaching, the lathe repair, raygen.dev, the personal agent.
- YLab: the Zach Latta interview, the research paper, Peeps on the Street, the Design Lab Showcase. (Raygen organized a teen hackathon as their YLab prototype; they'll bring it up themselves when they want it on here, so don't lead with it.)
- Poetry: the existing `/poetry` section, which should become an experience like the others.
- Mission Lab, Calculus & Physics, mentorship: need Raygen's input.
- Outside-school builds from this school year may count if Raygen wants them (printers like Serv0, keyboards, Hack Club engineering work). Ask before adding.

## Content rules

- Write only from what Raygen gives you: their words, photos, documents. Never invent an experience, a date, a quote, or an outcome. Ask when something is missing.
- First person, Raygen's voice, plain and casual. Never use the word "honestly".
- Each write-up shows what happened and how it shows growth in its competencies.
- Photos are real photos Raygen provides. Never use AI-generated images.
- Raygen uses they/them.

## The current code

- SvelteKit + Svelte 5 + Tailwind 4 + shadcn-svelte + ui-sdk, deployed on Vercel from `main` (see `AGENTS.md` for conventions and shipping rules).
- `src/lib/blob/`: the BLOB redrawn as SVG from the official v6 artwork. Keep it matching the original.
- `src/lib/competencies.ts`: sections and competency slugs.
- `src/routes/(blob)/[competency]`: the competency dialog over the blurred BLOB, one portrait card per Markdown file (`src/lib/ExperienceCard.svelte`, `src/lib/content.ts`).
- `src/routes/poetry` and `src/lib/poetry.ts`, `src/content/poetry/`: the poetry portfolio.
- `src/lib/PortfolioIndex.svelte`: the index drawer.
- Visual language stays in the BLOB's world: Montserrat, Lato, Fira Sans Condensed, its ink and colors; no eyebrow labels, stickers, glass, or decorative effects.
