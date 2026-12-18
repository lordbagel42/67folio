<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import eb400 from '@fontsource/eb-garamond/files/eb-garamond-latin-400-normal.woff2?url';
	import eb400Italic from '@fontsource/eb-garamond/files/eb-garamond-latin-400-italic.woff2?url';
	import eb500 from '@fontsource/eb-garamond/files/eb-garamond-latin-500-normal.woff2?url';
	import fira500 from '@fontsource/fira-sans-condensed/files/fira-sans-condensed-latin-500-normal.woff2?url';
	import fira700 from '@fontsource/fira-sans-condensed/files/fira-sans-condensed-latin-700-normal.woff2?url';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import cover from '#lib/assets/poetry-cover.jpg?enhanced';
	import { minePoems, poems, readPoems } from '#lib/poetry.ts';

	function onkeydown(event: KeyboardEvent) {
		if (
			event.defaultPrevented ||
			event.metaKey ||
			event.ctrlKey ||
			event.altKey ||
			event.shiftKey
		) {
			return;
		}
		if (event.key === 'Escape') {
			event.preventDefault();
			void goto(resolve('/(blob)'));
		}
	}
</script>

<svelte:window {onkeydown} />

<svelte:head>
	<title>Poetry Portfolio · Raygen Rupe</title>
	<meta name="description" content="Raygen Rupe's poetry portfolio: poems written and read." />
	<link rel="preload" href={eb400} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={eb400Italic} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={eb500} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={fira500} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={fira700} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<div class="cover">
	<figure class="art">
		<enhanced:img
			src={cover}
			alt="Linocut illustration of a windswept pine on a rocky cliff above a valley of mountains and a winding river, with a pale sun low in a vermilion sky."
			sizes="(min-width: 900px) 58vw, 100vw"
		/>
		<figcaption class="cover-title">
			<span class="cover-name">Raygen Rupe</span>
			<h1><span>Poetry</span><em>Portfolio</em></h1>
		</figcaption>
	</figure>

	<section class="title-page">
		<div class="top-row">
			<a class="back-link" href={resolve('/(blob)')}>
				<ArrowLeftIcon class="size-3.5" strokeWidth={2.2} aria-hidden="true" />
				Disruption BLOB
			</a>
			<span class="edition">One Stone · {poems.length} poems</span>
		</div>

		<h1 class="mobile-title"><span>Poetry</span><em>Portfolio</em></h1>

		<nav class="contents" aria-label="Poetry collection">
			<div class="group">
				<h2 class="group-heading">
					My poems <span class="count">{minePoems.length}</span>
				</h2>
				<ol class="poem-list">
					{#each minePoems as poem (poem.slug)}
						<li>
							<a class="poem-link" href={resolve('/poetry/[slug]', { slug: poem.slug })}>
								<span class="number">{String(poem.number).padStart(2, '0')}</span>
								<span class="entry">
									<span class="name">{poem.title}</span>
								</span>
							</a>
						</li>
					{/each}
				</ol>
			</div>

			<div class="group">
				<h2 class="group-heading">
					Poems I’ve kept <span class="count">{readPoems.length}</span>
				</h2>
				<ol class="poem-list">
					{#each readPoems as poem (poem.slug)}
						<li>
							<a class="poem-link" href={resolve('/poetry/[slug]', { slug: poem.slug })}>
								<span class="number">{String(poem.number).padStart(2, '0')}</span>
								<span class="entry">
									<span class="name">{poem.title}</span>
									<span class="author">{poem.author}</span>
								</span>
							</a>
						</li>
					{/each}
				</ol>
			</div>
		</nav>

		<a class="start" href={resolve('/poetry/[slug]', { slug: poems[0].slug })}>
			<span>Read</span>
			<ArrowRightIcon class="size-4" strokeWidth={2.2} aria-hidden="true" />
		</a>
	</section>
</div>

<style>
	.cover {
		height: 100cqh;
		display: grid;
		grid-template-columns: minmax(0, 1.55fr) minmax(320px, 1fr);
		overflow: hidden;
		background: #f7f1e3;
		color: var(--color-ink);
	}

	.art {
		position: relative;
		min-height: 0;
		margin: 0;
		overflow: hidden;
		background: #ed492b;
	}

	.art :global(img) {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 58% 64%;
	}

	.cover-title {
		position: absolute;
		top: clamp(22px, 5.5cqh, 54px);
		left: clamp(22px, 4.2vw, 64px);
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		color: #191516;
		pointer-events: none;
	}

	.cover-name {
		font-family: var(--font-condensed);
		font-size: clamp(0.78rem, 1.15vw, 1rem);
		font-weight: 700;
		letter-spacing: 0.18em;
		text-transform: uppercase;
	}

	.cover-title h1 {
		display: flex;
		flex-direction: column;
		margin: 0;
		font-family: var(--font-poetry);
		font-size: clamp(3rem, 6.8vw, 7rem);
		font-weight: 500;
		letter-spacing: -0.04em;
		line-height: 0.84;
	}

	.cover-title h1 em {
		font-weight: 400;
	}

	.mobile-title {
		display: none;
		flex-direction: column;
		margin: 0;
		font-family: var(--font-poetry);
		font-size: clamp(2.7rem, 13vw, 4.6rem);
		font-weight: 500;
		letter-spacing: -0.04em;
		line-height: 0.84;
	}

	.mobile-title em {
		font-weight: 400;
	}

	.title-page {
		display: flex;
		min-height: 0;
		flex-direction: column;
		justify-content: space-between;
		gap: clamp(1.2rem, 3.2cqh, 2.2rem);
		overflow-y: auto;
		padding: clamp(24px, 4.2vw, 58px) clamp(24px, 4.4vw, 64px) clamp(24px, 4cqh, 42px);
		background: #f7f1e3;
	}

	.top-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-family: var(--font-condensed);
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: rgb(35 31 32 / 0.72);
		text-decoration: none;
		transition: color 150ms ease;
	}

	.back-link:hover,
	.back-link:focus-visible {
		color: #c0391f;
	}

	.back-link:focus-visible,
	.poem-link:focus-visible,
	.start:focus-visible {
		outline: 2px solid #c0391f;
		outline-offset: 3px;
	}

	.edition {
		font-family: var(--font-condensed);
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: rgb(35 31 32 / 0.68);
	}

	.contents {
		display: grid;
		gap: 1.45rem;
	}

	.group {
		display: grid;
		gap: 0.35rem;
	}

	.group-heading {
		display: flex;
		align-items: baseline;
		gap: 0.5rem;
		font-family: var(--font-condensed);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: rgb(35 31 32 / 0.7);
	}

	.count {
		font-weight: 500;
		color: rgb(35 31 32 / 0.68);
	}

	.poem-list {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.poem-list li {
		border-top: 1px solid rgb(35 31 32 / 0.12);
	}

	.poem-list li:last-child {
		border-bottom: 1px solid rgb(35 31 32 / 0.12);
	}

	.poem-link {
		display: grid;
		grid-template-columns: 2rem minmax(0, 1fr);
		align-items: baseline;
		gap: 0.6rem;
		padding: 0.5rem 0.15rem;
		color: inherit;
		text-decoration: none;
	}

	.number {
		font-family: var(--font-condensed);
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		color: rgb(35 31 32 / 0.68);
		transition: color 150ms ease;
	}

	.entry {
		display: flex;
		min-width: 0;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.1rem 0.55rem;
	}

	.name {
		font-family: var(--font-poetry);
		font-size: clamp(1.12rem, 1.5vw, 1.32rem);
		line-height: 1.15;
		transition: color 150ms ease;
	}

	.author {
		font-family: var(--font-condensed);
		font-size: 0.78rem;
		letter-spacing: 0.04em;
		color: rgb(35 31 32 / 0.68);
	}

	.poem-link:hover .name,
	.poem-link:focus-visible .name,
	.poem-link:hover .number,
	.poem-link:focus-visible .number {
		color: #c0391f;
	}

	.start {
		display: inline-flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.85rem 1rem;
		border-radius: 3px;
		background: var(--color-ink);
		color: #fff7e8;
		font-family: var(--font-condensed);
		font-size: 0.8rem;
		font-weight: 700;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		text-decoration: none;
		transition: background-color 160ms ease;
	}

	.start:hover {
		background: #c0391f;
	}

	@keyframes cover-in {
		from {
			opacity: 0;
			translate: 0 10px;
		}
		to {
			opacity: 1;
			translate: 0 0;
		}
	}

	.cover-title,
	.title-page > * {
		animation: cover-in 560ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
	}

	.title-page > :nth-child(2) {
		animation-delay: 70ms;
	}

	.title-page > :nth-child(3) {
		animation-delay: 140ms;
	}

	.title-page > :nth-child(4) {
		animation-delay: 210ms;
	}

	@media (max-width: 820px) {
		.cover {
			display: flex;
			height: 100cqh;
			flex-direction: column;
			overflow-x: hidden;
			overflow-y: auto;
		}

		.art {
			flex: none;
			height: min(60cqh, 78vw);
		}

		.cover-title {
			display: none;
		}

		.mobile-title {
			display: flex;
		}

		.title-page {
			flex: none;
			gap: 1.4rem;
			overflow: visible;
			padding: 1.4rem 1.35rem 2rem;
		}

		.start {
			margin-top: 0.4rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.cover-title,
		.title-page > * {
			animation: none;
		}

		.back-link,
		.number,
		.name,
		.start {
			transition: none;
		}
	}
</style>
