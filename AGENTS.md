# 67folio

SvelteKit 3 + Svelte 5 (runes) + Tailwind CSS 4 + shadcn-svelte (Nova style, Geist font) + ui-sdk, deployed to Cloudflare Workers (Worker `67folio`) at https://portfolio.raygen.dev.

- TypeScript only. Do not add `.js` files; config files are `.ts`.
- Use pnpm. Before committing, run `pnpm format`, `pnpm lint`, and `pnpm check`, and fix what they report.
- Import from `src/lib` with the `#lib` alias.
- Add shadcn-svelte components with `pnpm dlx shadcn-svelte@latest add <name>`; they land in `src/lib/components/ui`.
- Use `<enhanced:img>` (`?enhanced` imports) for raster images so builds emit AVIF/WebP at several sizes.

## Layout

- The home page is One Stone's Disruption BLOB, redrawn as SVG in `src/lib/blob` from measurements of the official v6 artwork (`geometry.ts`). Keep it matching the original.
- Keep the look in the BLOB's own world: its typefaces (Montserrat, Lato, Fira Sans Condensed), ink and colors. No eyebrow labels, stickers, glass, or decorative effects.
- Each of the 24 competency words links to `/<slug>` (`src/routes/(blob)/[competency]`), which opens a ui-sdk Dialog over the blurred BLOB with one portrait card per experience. Up to three cards share the width; more scroll sideways.
- Portfolio content is Markdown in `src/content/<slug>/*.md`. To add or change it, follow the `adding-portfolio-content` skill in `.agents/skills`.
- Poetry lives at `/poetry` (cover, contents, reader) and in `src/content/poetry/*.md`. A discreet Index button on the BLOB opens the portfolio drawer, which links to it.

## Shipping

- Push working changes straight to `main`. No feature branches or PRs; you are authorized to push.
- Every push to `main` deploys to the Cloudflare Worker `67folio` (custom domain portfolio.raygen.dev) through Workers Builds in about three minutes (`pnpm run build`, then `cf deploy --prebuilt`). After pushing, confirm the deployment is ready and https://portfolio.raygen.dev serves the change.
- Code is either in progress (local, not on GitHub) or shipped (on `main`, deploying or deployed). Push only once it works.
- Tests are mostly not worth it. Write as few as possible, ideally none; verify by running the app instead.

## ui-sdk

Before using ui-sdk, follow the ui-sdk skill in `.agents/skills/ui-sdk`, and read `node_modules/@ui-sdk/svelte/docs/llms.txt`. To build a new component, also search `node_modules/@ui-sdk/svelte/docs/core.md` by heading, and read `rendering.md` next to it.
