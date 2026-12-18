# Portfolio content

Each folder is one competency from the BLOB, named by its slug (`grit`, `desire-to-grow`, `critical-thinking`, ...). Each Markdown file in a folder is one experience and shows as one portrait card when that competency is clicked. Up to three cards sit side by side; more scroll sideways. Files show in name order, so prefix them `01-`, `02-`, ...

```md
---
title: Rebuilding the robotics drivetrain
date: 2026-04
---

![The stripped gearbox](./gearbox.jpg) ![The new mount](./mount.jpg)

What happened, what I learned, and how I grew.
```

Put images next to the Markdown and reference them as `./name.jpg`. Images on the same line form a row of up to three. Competencies with no files say nothing has been written yet.

## Poetry

The poetry portfolio lives at `/poetry`, with one Markdown file per poem in `src/content/poetry/`. Files are numbered in reading order. Frontmatter has `title`, `author`, and `collection` (`mine` for Raygen's poems, `read` for poems by other poets). The body is shown exactly as written: blank lines separate stanzas, and line breaks and indentation are preserved. Add a file to add a poem; the cover, contents, and reader pick it up automatically.

Pushing to `main` publishes the change. The full workflow, including image prep and checks, is in the `adding-portfolio-content` skill at `.agents/skills/adding-portfolio-content/SKILL.md`; ask an agent to "add an experience to Grit" or "add a poem to the poetry portfolio" and it will follow it.
