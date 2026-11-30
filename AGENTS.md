# 67folio

SvelteKit 3 + Svelte 5 (runes) + Tailwind CSS 4 + shadcn-svelte (Nova style, Geist font) + ui-sdk, deployed to Vercel at https://portfolio.raygen.dev.

- TypeScript only. Do not add `.js` files; config files are `.ts`.
- Use pnpm. Before committing, run `pnpm format`, `pnpm lint`, and `pnpm check`, and fix what they report.
- Import from `src/lib` with the `#lib` alias.
- Add shadcn-svelte components with `pnpm dlx shadcn-svelte@latest add <name>`; they land in `src/lib/components/ui`.
- Use `<enhanced:img>` (`?enhanced` imports) for raster images so builds emit AVIF/WebP at several sizes.
- Pushes to `main` deploy to production on Vercel; other branches get preview deployments.

## ui-sdk

Before using ui-sdk, follow the ui-sdk skill in `.agents/skills/ui-sdk`, and read `node_modules/@ui-sdk/svelte/docs/llms.txt`. To build a new component, also search `node_modules/@ui-sdk/svelte/docs/core.md` by heading, and read `rendering.md` next to it.
