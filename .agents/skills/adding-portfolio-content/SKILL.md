---
name: adding-portfolio-content
description: Adds, edits, or removes experiences and poems on Raygen's One Stone portfolio (portfolio.raygen.dev), the cards that open when a Disruption BLOB competency is clicked and the poetry portfolio at /poetry. Use when asked to add an experience, story, photos, or write-up to a competency such as Grit or Ideation, to add or edit a poem, or to change existing portfolio content.
---

# Adding portfolio content

Each experience is one Markdown file, and it shows as one portrait card when its competency is clicked. Content lives only in the repository: there is no CMS or database. Adding content means adding files and pushing to `main`, which deploys to production in about a minute.

## Where files go

`src/content/<slug>/<NN>-<short-name>.md`, with its images in the same folder.

- `<slug>` is the competency name in lowercase with hyphens: `empathy`, `grit`, `desire-to-grow`, `altruism`, `vulnerability`, `reflection`, `research`, `writing`, `critical-reading`, `applied-mathematics`, `scientific-inquiry`, `information-literacy`, `curiosity`, `synthesis`, `ideation`, `iteration`, `risk-taking`, `collaboration`, `passion`, `leadership`, `ownership`, `communication`, `management`, `critical-thinking`. The list comes from `src/lib/competencies.ts`; the build fails on any other folder name.
- Cards show in file-name order, so prefix files `01-`, `02-`, and so on. One to three cards fill the screen side by side; more scroll sideways.
- The same experience can support several competencies. Copy the file into each folder and shift the write-up toward that competency.

## File format

```md
---
title: Rebuilding the robotics drivetrain
date: 2026-04
---

![The stripped gearbox on the bench](./gearbox.jpg) ![The new motor mount](./mount.jpg)

Three weeks before competition the gearbox stripped for the fourth time. I logged every failure, found the pattern in how we loaded the shaft, and redesigned the mount.

What I'd do differently, and how this shows growth in grit.
```

- `title` is required. `date` is optional, as `YYYY-MM`, and shows as "April 2026".
- Images on one line form a row; up to three fit across. Put a single photo on its own line to show it wide. Always write alt text that describes the photo.
- The body is ordinary Markdown: paragraphs, lists, `### subheadings`, links, and `> quotes`. A card is portrait-sized, so keep it to roughly 80 to 200 words; longer text scrolls inside the card.

## Images

- Put images next to the Markdown and reference them as `./name.jpg`. The build makes AVIF and WebP versions, so commit the original JPG, PNG, or WebP. Convert iPhone HEIC photos first: `magick photo.heic -quality 85 photo.jpg`.
- Shrink anything over 3000 px on the long side before committing: `magick photo.jpg -resize '3000x3000>' photo.jpg`.
- To save an image someone attached in an Amp thread, use `amp files get <attachment-url> -o src/content/<slug>/<name>.jpg`.

## Poetry portfolio

Poems are separate from competency experiences. Each poem is `src/content/poetry/<NN>-<short-name>.md`:

```md
---
title: Cold is wet
author: Raygen Rupe
collection: mine
---

Is the thing that soak
It envelopes
```

- `title` and `author` are required. `collection` is `mine` for Raygen's own poems or `read` for poems by other poets.
- Files show in name order, so keep the `NN-` prefixes.
- The body is plain text, not Markdown. Blank lines separate stanzas; line breaks and leading spaces are preserved, so keep the poem's indentation.
- Adding a file updates the cover at `/poetry`, the contents, and the reader at `/poetry/<slug>` automatically. No image is needed.

## Writing the content

This is Raygen's personal portfolio of his own growth. Write only from what he gave you: his notes, messages, photos, or documents. Never invent an experience, a date, a quote, or an outcome. When something a card needs is missing, such as a title, the date, or what he learned, ask him instead of filling the gap. Write in first person, in his voice, in plain words. Each card should show what happened and how it shows growth in that competency.

## Checking and shipping

1. Run `pnpm build`. It fails with a clear message on a misspelled folder, a missing `title`, or an image path that doesn't exist.
2. Look at the card: run `pnpm dev`, open `/<slug>`, and check the text fits and the photos crop well. Images are shown square in rows of two or three and 16:10 when alone, so check that faces and subjects stay in frame.
3. Follow the repository's shipping rules in AGENTS.md: run `pnpm format`, `pnpm lint`, and `pnpm check`, commit, push to `main`, and confirm the Cloudflare deployment is live and https://portfolio.raygen.dev/<slug> shows the new card.
