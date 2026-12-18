# Design swarm brief — 67folio rebuild

Read this before proposing anything. Do not edit production files (`src/`, config, content). Write your design specification to `.design/specs/<your-assignment>.md` and return a short summary plus the strongest three ideas. Scratch files under `.design/` are fine.

## The ask

Raygen Rupe's One Stone portfolio (https://portfolio.raygen.dev) is being rebuilt **experience-first**. Today it is organized by the 24 Disruption BLOB competencies: click a word, get cards. Raygen does not like that. The experience is the main unit now. Each experience gets its own page, its own story, its own photos, its own visual world, and its competencies attached as growth notes.

Raygen wants the fanciest, most beautiful portfolio possible. Editorial + interactive. Every experience should feel completely unique and themed to that experience, while still feeling like one site. It must stay usable: clear navigation, readable text, keyboard accessible, responsive, reduced-motion friendly.

## Decisions already made

- **BLOB:** keep it, demoted to a secondary **growth map** view. The new home is an experience index.
- **Overall feel:** editorial + interactive. A design annual / museum catalogue that moves. Huge type, real photography, surprising transitions, still readable.
- **Per-experience design:** shared frame, unique worlds. One navigation and transition system holds the site together. Each experience owns the canvas below the frame: its own palette, typography, layout, custom artwork, motion.
- **Reflection shape:** a short first-person narrative, then 2–4 specific growth notes tied to competencies, plus a "what I'd do differently" line. Evidence/photos woven in.
- **Scope:** TOSS / Industrial Design, YLab, Flex Lab, Poetry, Mission Lab, Applied Math: Calculus & Physics, Mentorship, Outside-school builds.

## Hard content rules

- Write only from what Raygen gave us. Never invent an experience, date, quote, outcome, or photo. Design can propose structure and visual language; it must not fabricate facts.
- First person, Raygen's voice, plain and casual. Never use the word "honestly". Raygen uses they/them.
- Photos are real photos Raygen provides. Never propose AI-generated imagery as content. Custom SVG/CSS/canvas artwork is allowed.
- Scope: 2026–27 school year (August 2026 on). Summer 2026 and earlier is out.
- Missing content is fine at the design stage. Mark where real content is needed.

## What One Stone is

One Stone is a student-driven nonprofit private high school in Boise, Idaho. No grades. Project-based, real-world learning. Teachers are **coaches**, every student has a **mentor**, students hold two-thirds of the board seats. The diploma program is the **lab school** (~100 students).

- **The BLOB** (Bold Learning Objectives, "Disruption BLOB") is the growth framework: 24 competencies in four areas, each with a guiding question.
  - **Mindset** — "How might we practice with intention?": Empathy, Grit, Desire to Grow, Altruism, Vulnerability, Reflection
  - **Knowledge** — "How might we understand the world?": Research, Writing, Critical Reading, Applied Mathematics, Scientific Inquiry, Information Literacy
  - **Creativity** — "How might we approach challenges?": Curiosity, Synthesis, Ideation, Iteration, Risk Taking, Collaboration
  - **Skills** — "How might we develop tools for life?": Passion, Leadership, Ownership, Communication, Management, Critical Thinking
  - A **Voice** area exists in the artwork but has no clickable competencies.
- **Growth Transcript:** instead of grades, students are assessed on growth in each competency over time with coaches.
- **Headrush** is the learning platform. Each class is a module with tasks and evidence.
- **Design Lab / YLab:** every student runs a year-long design-thinking project (Stanford d.school: empathize, define, ideate, prototype, test). YLab is the senior version.
- **Experiences:** term-long classes, often hands-on and interdisciplinary, co-designed by students and coaches.
- **Deep Dives:** short intensive project weeks at the start of a term, ending in presentations.
- **Flex Lab:** student-designed independent learning, closed with a presentation.
- **Mission Lab:** projects that give back to One Stone or the community.
- **Community Reads:** reading/writing classes (this year: poetry).
- **The Foundry:** One Stone's makerspace and shop (3D printers, laser cutter, lathe, tools).
- **Peeps on the Street** and **Design Lab Showcase:** public presentation events for Design Lab work.

## Raygen

Raygen Rupe (they/them) is a senior at One Stone, Class of 2027 (graduating June 2, 2027), there since sophomore year (Aug 2024). Engineer and maker: designs and builds 3D printers from scratch, does PCB and firmware work, heavily involved in Hack Club.

## The experiences and what we actually know

### 1. TOSS — Industrial Design (Deep Dive, September 2026)

Live today at `/iteration` with three photos and a written reflection. A white 3D-printed fidget-cube slideshow remote with red buttons, a small screen, a speaker, and a matching red-and-white box with a dice "T" logo. Built mainly for Raygen, who loves to fidget, and for anyone who gives slideshows. One of the hardest things they've made: unusual CAD techniques, four 3D printers running at once, three materials, modified firmware, lots of testing, heat-setting and melting parts in. Some parts went through seven or eight iterations in two days. The first project carried end to end; it feels like a real product and still sits on their desk.

Competencies: **Iteration** (most), **Synthesis**, **Risk Taking**. Origin (wanting a fidget toy that's also a real tool) fits **Passion**. A fourth photo (top button and speaker) exists but is unused.

Existing reflection, for voice:

> TOSS is a fidget-cube slideshow remote I built in Industrial Design, and it's one of the hardest things I've ever made. It took some strange, new CAD techniques, three different materials, and four 3D printers running at once to finish on time. I modified my own firmware for the boards, did a ton of testing, and heated and melted parts together to assemble it.
>
> Where I grew the most was iteration. Some parts went through seven or eight versions in two days. I kept reprinting them until they actually felt nice in my hand, not just until they worked.
>
> It's the first project I've carried end to end, and it feels like a real product. It still sits on my desk. What made the difference was a project that mattered to me and a deadline tight enough to push me without being impossible.

### 2. YLab — Senior Design Lab (coach Emily Watkins)

Raygen's How Might We: "How might I get more teenagers, especially in Boise, making technical projects?" Fall phases: Notice + Activate; Empathize (Interview Notes, Group Feedback); Understand (Research Paper); Define (HMW Statement, Design Showcase + Reflection, Reminder to January Self). Spring: Ideate, Prototype + Test, Disrupt + Reflect. Peeps on the Street Nov 17, Design Lab Showcase Dec 4. Raygen organized a teen hackathon as their YLab prototype; they will bring it up themselves when they want it on the site, so do not lead with it. Details of the Zach Latta interview, research paper, and showcase are not gathered yet.

Likely competencies: Empathy, Research, Synthesis, Ideation, Collaboration, Communication, Leadership. Confirm with Raygen; do not assume.

### 3. Flex Lab — independent learning (closed Dec 2026)

Raygen's content: teaching Foundry safety, repairing the lathe and teaching it with a classmate, building their personal website, and early versions of their personal AI agent.

Likely competencies: Leadership, Communication, Ownership, Critical Thinking, Applied Mathematics? Confirm; do not assume.

### 4. Poetry — Community Read (fall 2026)

Existing `/poetry` portfolio: a linocut cover, contents, reader with day/night mode, seven poems (five mine, two read). Poem files in `src/content/poetry/`. This should become an experience like the others.

Likely competencies: Writing, Critical Reading, Reflection, Vulnerability. Confirm.

### 5. Mission Lab

Application, Project Plan, Final Story or Deliverable. Details not gathered yet. Design the world; mark content gaps.

### 6. Applied Math: Calculus & Physics

Math/physics module. Details not gathered yet. Design the world; mark content gaps.

### 7. Mentorship (mentor Michael Reagan)

Mentor moments and 1-1s, focused on Desire to Grow, Reflection, Vulnerability, Management, Ownership, Leadership, Communication, Critical Thinking. Details not gathered yet. Design the world; mark content gaps.

### 8. Outside-school builds

Printers like Serv0, keyboards, Hack Club engineering work. Raygen approved including these, but details and photos are not gathered yet. Design the world; mark content gaps.

## Current code

- SvelteKit 3 + Svelte 5 (runes) + Tailwind CSS 4 + shadcn-svelte + ui-sdk, deployed to Vercel from `main`.
- TypeScript only. pnpm. Import from `src/lib` with `#lib`.
- `src/lib/blob/` is the BLOB redrawn as SVG from the official v6 artwork. Keep it matching the original.
- `src/lib/competencies.ts` has sections and competency slugs.
- `src/routes/(blob)/[competency]` is the old competency dialog with portrait Markdown cards.
- `src/routes/poetry` is the existing poetry portfolio.
- Fonts currently loaded: Geist, Montserrat, Lato, Fira Sans Condensed, EB Garamond.
- `AGENTS.md` says keep the BLOB's own world, no eyebrow labels/stickers/glass/decorative effects. **That rule is being intentionally relaxed for the new experience worlds**, but the BLOB view itself should still look like the BLOB.

## Shared frame (non-negotiable)

- A slim, consistent top bar: Raygen Rupe / One Stone, an Index link, and the current experience name. It should disappear or recede on scroll.
- An index/home that lists all experiences. Each experience card is a portal into its world.
- A footer / next-experience transition at the end of every experience. Shared.
- Page transitions via the View Transitions API, with a graceful fallback. Shared element for the experience title or hero where it makes sense.
- A growth map view with the BLOB. Clicking a competency shows which experiences fed it, with their growth notes. No separate page per competency.
- One shared accessibility baseline: skip link, visible focus, 44px targets, semantic headings, reduced motion, contrast.

## What to return

A concrete, implementable art direction for your assigned experience (or for the shared shell, if assigned). Include:

1. **Concept name and one-sentence pitch.** What is the experience's world?
2. **Why it fits this experience specifically.** Tie it to the actual work and Raygen's growth.
3. **Palette** with hex values and roles (background, ink, accent, support).
4. **Typography**: specific Fontsource families and weights, with roles. Prefer fonts available on Fontsource.
5. **Layout and sections**: the page's structure top to bottom. What is the hero? How does the story flow? Where do photos, artifacts, growth notes, and the "what I'd do differently" line live?
6. **Hero visual**: describe an implementable CSS/SVG/canvas composition. No AI images.
7. **Motion and interaction**: page-load, scroll, hover, and one signature interaction. Be specific about easing/duration and reduced-motion behavior.
8. **Mobile behavior**: what changes below 700px.
9. **Competency presentation**: how the growth notes look and feel in this world.
10. **Three alternative directions** in one line each, so we can pick.
11. **Content gaps**: what real content/photos are needed from Raygen.
12. **What makes this world unmistakably different from the other seven.**

Aim for 900–1400 words. Be opinionated. Avoid generic "modern, clean, minimal" language. No moodboard fluff. Every idea should be buildable in Svelte/CSS/SVG without heavy dependencies unless you can justify one.

## Experiences and their assigned worlds (for contrast)

1. TOSS — industrial product design, iteration, tactility.
2. YLab — design research, community, social impact.
3. Flex Lab — teaching, repair, tools, independence.
4. Poetry — book arts, reading, interiority.
5. Mission Lab — service, community, civic action.
6. Applied Math — calculus and physics, abstraction, motion.
7. Mentorship — correspondence, reflection, relationship.
8. Outside-school builds — engineering, machines, personal obsession.

Make your world visually distinct from these neighbors. The site should feel like eight rooms in one building, not eight templates.
