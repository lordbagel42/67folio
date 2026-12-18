<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import eb400 from '@fontsource/eb-garamond/files/eb-garamond-latin-400-normal.woff2?url';
	import eb500 from '@fontsource/eb-garamond/files/eb-garamond-latin-500-normal.woff2?url';
	import fira500 from '@fontsource/fira-sans-condensed/files/fira-sans-condensed-latin-500-normal.woff2?url';
	import fira700 from '@fontsource/fira-sans-condensed/files/fira-sans-condensed-latin-700-normal.woff2?url';
	import { onMount } from 'svelte';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import ListIcon from '@lucide/svelte/icons/list';
	import MoonIcon from '@lucide/svelte/icons/moon';
	import SunIcon from '@lucide/svelte/icons/sun';
	import XIcon from '@lucide/svelte/icons/x';
	import {
		Drawer,
		DrawerBackdrop,
		DrawerClose,
		DrawerContent,
		DrawerDescription,
		DrawerTitle
	} from '@ui-sdk/svelte/drawer';
	import { minePoems, readPoems } from '#lib/poetry.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const poem = $derived(data.poem);
	const previous = $derived(data.previous);
	const next = $derived(data.next);
	const total = $derived(data.total);

	let contentsOpen = $state(false);
	let night = $state(false);

	onMount(() => {
		try {
			night = localStorage.getItem('poetry-night') === '1';
		} catch {
			night = false;
		}
	});

	function toggleNight() {
		night = !night;
		try {
			localStorage.setItem('poetry-night', night ? '1' : '0');
		} catch {
			// Reading still works when storage is unavailable.
		}
	}

	function turn(direction: -1 | 1) {
		const target = direction < 0 ? previous : next;
		if (target) void goto(resolve('/poetry/[slug]', { slug: target.slug }));
	}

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
		if (contentsOpen) return;
		const target = event.target as HTMLElement | null;
		if (
			target &&
			(target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
		) {
			return;
		}
		if (event.key === 'Escape') {
			event.preventDefault();
			void goto(resolve('/(blob)'));
		} else if (event.key === 'ArrowLeft' && previous) {
			event.preventDefault();
			turn(-1);
		} else if (event.key === 'ArrowRight' && next) {
			event.preventDefault();
			turn(1);
		}
	}
</script>

{#snippet contents()}
	<div class="contents-group">
		<p class="contents-label">My poems</p>
		<ol class="contents-list">
			{#each minePoems as item (item.slug)}
				<li>
					<a
						class="poem-link"
						class:active={item.slug === poem.slug}
						href={resolve('/poetry/[slug]', { slug: item.slug })}
						aria-current={item.slug === poem.slug ? 'page' : undefined}
						onclick={() => (contentsOpen = false)}
					>
						<span class="poem-number">{String(item.number).padStart(2, '0')}</span>
						<span class="poem-copy">
							<span class="poem-name">{item.title}</span>
						</span>
					</a>
				</li>
			{/each}
		</ol>
	</div>

	<div class="contents-group">
		<p class="contents-label">Poems I’ve kept</p>
		<ol class="contents-list">
			{#each readPoems as item (item.slug)}
				<li>
					<a
						class="poem-link"
						class:active={item.slug === poem.slug}
						href={resolve('/poetry/[slug]', { slug: item.slug })}
						aria-current={item.slug === poem.slug ? 'page' : undefined}
						onclick={() => (contentsOpen = false)}
					>
						<span class="poem-number">{String(item.number).padStart(2, '0')}</span>
						<span class="poem-copy">
							<span class="poem-name">{item.title}</span>
							<span class="poem-author">{item.author}</span>
						</span>
					</a>
				</li>
			{/each}
		</ol>
	</div>
{/snippet}

<svelte:head>
	<title>{poem.title} · Poetry Portfolio · Raygen Rupe</title>
	<meta
		name="description"
		content="{poem.title} by {poem.author}, from Raygen Rupe's poetry portfolio."
	/>
	<link rel="preload" href={eb400} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={eb500} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={fira500} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={fira700} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<svelte:window {onkeydown} />

<div class="reader" class:night>
	<aside class="rail">
		<div class="rail-head">
			<a class="rail-back" href={resolve('/poetry')}>
				<ArrowLeftIcon class="size-3.5" strokeWidth={2.2} aria-hidden="true" />
				Collection
			</a>
			<p class="rail-owner">Raygen Rupe</p>
			<p class="rail-title">Poetry Portfolio</p>
		</div>

		<nav class="rail-nav" aria-label="Poems">
			{@render contents()}
		</nav>

		<div class="rail-foot">
			<a class="rail-blob" href={resolve('/(blob)')}>The Disruption BLOB</a>
		</div>
	</aside>

	<div class="main">
		<header class="bar">
			<button
				type="button"
				class="contents-button"
				aria-label="Open contents"
				onclick={() => (contentsOpen = true)}
			>
				<ListIcon class="size-4" strokeWidth={2.1} aria-hidden="true" />
				<span>Contents</span>
			</button>

			<span class="folio">
				Poem {String(poem.number).padStart(2, '0')} / {String(total).padStart(2, '0')}
			</span>

			<div class="bar-actions">
				<button
					type="button"
					class="icon-button"
					aria-label={night ? 'Switch to day reading' : 'Switch to night reading'}
					aria-pressed={night}
					onclick={toggleNight}
				>
					{#if night}
						<SunIcon class="size-4" strokeWidth={2.1} aria-hidden="true" />
					{:else}
						<MoonIcon class="size-4" strokeWidth={2.1} aria-hidden="true" />
					{/if}
				</button>

				{#if previous}
					<a
						class="icon-button"
						href={resolve('/poetry/[slug]', { slug: previous.slug })}
						aria-label="Previous poem: {previous.title}"
						title="Previous poem"
					>
						<ArrowLeftIcon class="size-4" strokeWidth={2.1} aria-hidden="true" />
					</a>
				{:else}
					<span class="icon-button disabled" aria-hidden="true">
						<ArrowLeftIcon class="size-4" strokeWidth={2.1} />
					</span>
				{/if}

				{#if next}
					<a
						class="icon-button"
						href={resolve('/poetry/[slug]', { slug: next.slug })}
						aria-label="Next poem: {next.title}"
						title="Next poem"
					>
						<ArrowRightIcon class="size-4" strokeWidth={2.1} aria-hidden="true" />
					</a>
				{:else}
					<span class="icon-button disabled" aria-hidden="true">
						<ArrowRightIcon class="size-4" strokeWidth={2.1} />
					</span>
				{/if}
			</div>
		</header>

		<div class="scroll">
			<article class="poem" aria-labelledby="poem-title">
				<header class="poem-head">
					<p class="poem-kicker">{poem.collection === 'mine' ? 'My poem' : 'Kept close'}</p>
					<h1 id="poem-title">{poem.title}</h1>
					<p class="byline">
						{poem.collection === 'mine' ? `Written by ${poem.author}` : `By ${poem.author}`}
					</p>
				</header>

				<div class="ornament" aria-hidden="true"><span></span></div>

				<div class="stanzas">
					{#each poem.stanzas as stanza, index (index)}
						<p class="stanza">{stanza}</p>
					{/each}
				</div>

				<footer class="poem-foot">
					<div class="turns">
						{#if previous}
							<a class="turn turn-prev" href={resolve('/poetry/[slug]', { slug: previous.slug })}>
								<span class="turn-label">
									<ArrowLeftIcon class="size-3.5" strokeWidth={2.1} aria-hidden="true" />
									Previous
								</span>
								<span class="turn-title">{previous.title}</span>
							</a>
						{:else}
							<span></span>
						{/if}

						{#if next}
							<a class="turn turn-next" href={resolve('/poetry/[slug]', { slug: next.slug })}>
								<span class="turn-label">
									Next
									<ArrowRightIcon class="size-3.5" strokeWidth={2.1} aria-hidden="true" />
								</span>
								<span class="turn-title">{next.title}</span>
							</a>
						{:else}
							<span></span>
						{/if}
					</div>

					<div class="foot-meta">
						<a class="collection-link" href={resolve('/poetry')}>Back to the collection</a>
						<span class="key-hint">← → turn the page</span>
					</div>
				</footer>
			</article>
		</div>
	</div>
</div>

<Drawer bind:open={contentsOpen} side="left">
	<DrawerBackdrop class="contents-backdrop" />
	<DrawerContent class="contents-sheet" initialFocus="content">
		<div class="drawer-head">
			<div>
				<DrawerTitle class="drawer-title">Contents</DrawerTitle>
				<DrawerDescription class="drawer-desc">Poetry Portfolio · Raygen Rupe</DrawerDescription>
			</div>
			<DrawerClose aria-label="Close contents" class="drawer-close">
				<XIcon class="size-4" strokeWidth={2.2} aria-hidden="true" />
			</DrawerClose>
		</div>

		<div class="drawer-scroll">
			<nav class="drawer-nav" aria-label="Poems">
				{@render contents()}
			</nav>
		</div>

		<div class="drawer-foot">
			<a class="drawer-back" href={resolve('/poetry')} onclick={() => (contentsOpen = false)}>
				Back to the collection
			</a>
		</div>
	</DrawerContent>
</Drawer>

<style>
	.reader {
		--rail-bg: #231f20;
		--rail-fg: #f4ead7;
		--rail-muted: rgb(244 234 215 / 0.62);
		--rail-line: rgb(244 234 215 / 0.15);
		--rail-hover: rgb(244 234 215 / 0.08);
		--rail-accent: #ff9470;
		--paper: #f7f1e3;
		--ink: #231f20;
		--muted: rgb(35 31 32 / 0.64);
		--line: rgb(35 31 32 / 0.14);
		--soft: rgb(35 31 32 / 0.05);
		--ember: #c0391f;
		display: grid;
		height: 100cqh;
		grid-template-columns: clamp(220px, 23cqw, 300px) minmax(0, 1fr);
		overflow: hidden;
		background: var(--paper);
		color: var(--ink);
		transition:
			background-color 220ms ease,
			color 220ms ease;
	}

	.reader.night {
		--rail-bg: #efe6d2;
		--rail-fg: #231f20;
		--rail-muted: rgb(35 31 32 / 0.68);
		--rail-line: rgb(35 31 32 / 0.15);
		--rail-hover: rgb(35 31 32 / 0.06);
		--rail-accent: #b0321b;
		--paper: #1c191a;
		--ink: #f4ead7;
		--muted: rgb(244 234 215 / 0.64);
		--line: rgb(244 234 215 / 0.16);
		--soft: rgb(244 234 215 / 0.06);
		--ember: #ff8a64;
	}

	.rail {
		display: flex;
		min-height: 0;
		flex-direction: column;
		gap: 1.8rem;
		overflow-y: auto;
		padding: clamp(18px, 3.5cqh, 34px) clamp(16px, 2vw, 24px);
		background: var(--rail-bg);
		color: var(--rail-fg);
		transition:
			background-color 220ms ease,
			color 220ms ease;
	}

	.rail-head {
		display: grid;
		gap: 0.3rem;
	}

	.rail-back {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		margin-bottom: 1.2rem;
		font-family: var(--font-condensed);
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--rail-muted);
		text-decoration: none;
		transition: color 150ms ease;
	}

	.rail-back:hover,
	.rail-back:focus-visible {
		color: var(--rail-fg);
	}

	.rail-owner {
		font-family: var(--font-condensed);
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--rail-muted);
	}

	.rail-title {
		font-family: var(--font-poetry);
		font-size: clamp(1.7rem, 2.4vw, 2.25rem);
		font-weight: 500;
		letter-spacing: -0.02em;
		line-height: 1;
	}

	.rail-nav,
	.drawer-nav {
		display: flex;
		flex-direction: column;
		gap: 1.3rem;
	}

	.contents-group {
		display: grid;
		gap: 0.35rem;
	}

	.contents-label {
		font-family: var(--font-condensed);
		font-size: 0.66rem;
		font-weight: 700;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--rail-muted);
	}

	.contents-list {
		display: grid;
		gap: 0.1rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.poem-link {
		display: grid;
		grid-template-columns: 1.8rem minmax(0, 1fr);
		align-items: baseline;
		gap: 0.45rem;
		padding: 0.4rem 0.5rem;
		border-radius: 3px;
		color: var(--rail-fg);
		text-decoration: none;
		transition:
			background-color 150ms ease,
			color 150ms ease;
	}

	.poem-link:hover,
	.poem-link:focus-visible {
		background: var(--rail-hover);
	}

	.poem-link:focus-visible {
		outline: 2px solid var(--rail-accent);
		outline-offset: 2px;
	}

	.poem-number {
		font-family: var(--font-condensed);
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		color: var(--rail-muted);
	}

	.poem-copy {
		display: flex;
		min-width: 0;
		flex-direction: column;
		gap: 0.05rem;
	}

	.poem-name {
		font-family: var(--font-poetry);
		font-size: 1.12rem;
		line-height: 1.2;
	}

	.poem-author {
		font-family: var(--font-condensed);
		font-size: 0.68rem;
		letter-spacing: 0.04em;
		color: var(--rail-muted);
	}

	.poem-link.active {
		background: var(--rail-hover);
	}

	.poem-link.active .poem-name,
	.poem-link.active .poem-number {
		color: var(--rail-accent);
	}

	.rail-foot {
		padding-top: 1rem;
		border-top: 1px solid var(--rail-line);
	}

	.rail-blob {
		font-family: var(--font-condensed);
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--rail-muted);
		text-decoration: none;
		transition: color 150ms ease;
	}

	.rail-blob:hover,
	.rail-blob:focus-visible {
		color: var(--rail-fg);
	}

	.main {
		display: flex;
		min-width: 0;
		min-height: 0;
		flex-direction: column;
		background: var(--paper);
		color: var(--ink);
		transition:
			background-color 220ms ease,
			color 220ms ease;
	}

	.bar {
		display: grid;
		flex: none;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		gap: 0.75rem;
		min-height: 3.4rem;
		padding: 0 clamp(14px, 2.6vw, 30px);
		border-bottom: 1px solid var(--line);
		font-family: var(--font-condensed);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--muted);
	}

	.contents-button {
		display: none;
		align-items: center;
		justify-self: start;
		gap: 0.4rem;
		padding: 0.45rem 0.1rem;
		border: none;
		background: transparent;
		color: inherit;
		font: inherit;
		letter-spacing: inherit;
		text-transform: inherit;
		cursor: pointer;
	}

	.contents-button:hover {
		color: var(--ember);
	}

	.folio {
		white-space: nowrap;
	}

	.bar-actions {
		display: flex;
		align-items: center;
		justify-self: end;
		gap: 0.4rem;
	}

	.icon-button {
		display: inline-flex;
		width: 2.2rem;
		height: 2.2rem;
		align-items: center;
		justify-content: center;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: transparent;
		color: inherit;
		cursor: pointer;
		text-decoration: none;
		transition:
			background-color 150ms ease,
			border-color 150ms ease,
			color 150ms ease;
	}

	.icon-button:hover {
		border-color: var(--muted);
		background: var(--soft);
	}

	.icon-button[aria-pressed='true'] {
		border-color: var(--ember);
		background: var(--ember);
		color: var(--paper);
	}

	.icon-button.disabled {
		opacity: 0.28;
		pointer-events: none;
	}

	.icon-button:focus-visible,
	.contents-button:focus-visible,
	.turn:focus-visible,
	.collection-link:focus-visible,
	.drawer-back:focus-visible {
		outline: 2px solid var(--ember);
		outline-offset: 3px;
	}

	.scroll {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		overscroll-behavior: contain;
	}

	.poem {
		max-width: 47rem;
		margin: 0 auto;
		padding: clamp(28px, 6cqh, 72px) clamp(22px, 6vw, 84px) 64px;
		animation: poem-in 480ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
	}

	.poem-head {
		display: grid;
		gap: 0.4rem;
	}

	.poem-kicker {
		font-family: var(--font-condensed);
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--ember);
	}

	.poem h1 {
		margin: 0;
		font-family: var(--font-poetry);
		font-size: clamp(2.5rem, 5.5vw, 4.8rem);
		font-weight: 500;
		letter-spacing: -0.03em;
		line-height: 0.98;
		text-wrap: balance;
	}

	.byline {
		font-family: var(--font-condensed);
		font-size: 0.76rem;
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--muted);
	}

	.ornament {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		margin: clamp(1.4rem, 3.5cqh, 2.2rem) 0 clamp(1.5rem, 4cqh, 2.4rem);
	}

	.ornament span {
		width: 3.2rem;
		height: 1px;
		background: var(--ember);
	}

	.ornament::after {
		content: '';
		width: 0.4rem;
		height: 0.4rem;
		border-radius: 999px;
		background: var(--ember);
	}

	.stanzas {
		max-width: 38rem;
	}

	.stanza {
		margin: 0 0 1.45em;
		font-family: var(--font-poetry);
		font-size: clamp(1.18rem, 1.55vw, 1.42rem);
		font-weight: 400;
		letter-spacing: 0.002em;
		line-height: 1.72;
		white-space: pre-wrap;
		overflow-wrap: break-word;
	}

	.poem-foot {
		display: grid;
		gap: 1.2rem;
		margin-top: clamp(2.5rem, 6cqh, 4rem);
		padding-top: 1.2rem;
		border-top: 1px solid var(--line);
	}

	.turns {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
	}

	.turn {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		padding: 0.8rem 0.9rem;
		border: 1px solid var(--line);
		border-radius: 4px;
		color: inherit;
		text-decoration: none;
		transition:
			background-color 150ms ease,
			border-color 150ms ease;
	}

	.turn:hover {
		border-color: var(--muted);
		background: var(--soft);
	}

	.turn-next {
		align-items: flex-end;
		text-align: right;
	}

	.turn-label {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-family: var(--font-condensed);
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--muted);
	}

	.turn-title {
		font-family: var(--font-poetry);
		font-size: 1.25rem;
		line-height: 1.1;
	}

	.foot-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1rem;
		font-family: var(--font-condensed);
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--muted);
	}

	.collection-link {
		color: inherit;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
	}

	.collection-link:hover {
		color: var(--ember);
	}

	@keyframes poem-in {
		from {
			opacity: 0;
			translate: 0 14px;
		}
		to {
			opacity: 1;
			translate: 0 0;
		}
	}

	:global(.contents-backdrop) {
		background: rgb(35 31 32 / 0.58);
	}

	:global(.contents-sheet) {
		--rail-fg: #f4ead7;
		--rail-muted: rgb(244 234 215 / 0.62);
		--rail-line: rgb(244 234 215 / 0.15);
		--rail-hover: rgb(244 234 215 / 0.08);
		--rail-accent: #ff9470;
		display: flex;
		width: min(320px, 86vw);
		height: calc(100dvh - var(--frame-inset) * 2);
		margin-block: var(--frame-inset);
		margin-left: var(--frame-inset);
		flex-direction: column;
		overflow: hidden;
		border-radius: var(--frame-radius);
		background: #231f20;
		color: #f4ead7;
		box-shadow: 18px 0 50px rgb(0 0 0 / 0.22);
	}

	.drawer-head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
		padding: 1.3rem 1.2rem 1rem;
		border-bottom: 1px solid rgb(244 234 215 / 0.15);
	}

	:global(.drawer-title) {
		font-family: var(--font-poetry);
		font-size: 2.2rem;
		font-weight: 500;
		letter-spacing: -0.02em;
		line-height: 1;
	}

	:global(.drawer-desc) {
		margin-top: 0.35rem;
		font-family: var(--font-condensed);
		font-size: 0.68rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: rgb(244 234 215 / 0.6);
	}

	:global(.drawer-close) {
		display: inline-flex;
		width: 2.15rem;
		height: 2.15rem;
		flex: none;
		align-items: center;
		justify-content: center;
		border: 1px solid rgb(244 234 215 / 0.25);
		border-radius: 999px;
		background: transparent;
		color: inherit;
		cursor: pointer;
		transition: background-color 150ms ease;
	}

	:global(.drawer-close:hover) {
		background: rgb(244 234 215 / 0.1);
	}

	:global(.drawer-close:focus-visible) {
		outline: 2px solid #ff9470;
		outline-offset: 3px;
	}

	.drawer-scroll {
		min-height: 0;
		flex: 1;
		overflow-y: auto;
		padding: 1.2rem 1rem;
	}

	.drawer-foot {
		padding: 1rem 1.2rem 1.2rem;
		border-top: 1px solid rgb(244 234 215 / 0.15);
	}

	.drawer-back {
		font-family: var(--font-condensed);
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: #f4ead7;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
	}

	@media (max-width: 900px) {
		.reader {
			grid-template-columns: minmax(0, 1fr);
		}

		.rail {
			display: none;
		}

		.contents-button {
			display: inline-flex;
		}

		.key-hint {
			display: none;
		}
	}

	@media (max-width: 560px) {
		.poem {
			padding: 1.6rem 1.25rem 3rem;
		}

		.turns {
			grid-template-columns: minmax(0, 1fr);
		}

		.turn-next {
			align-items: flex-start;
			text-align: left;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.poem {
			animation: none;
		}

		.reader,
		.rail,
		.main,
		.poem-link,
		.icon-button,
		.turn,
		.rail-back,
		.rail-blob,
		:global(.drawer-close) {
			transition: none;
		}
	}
</style>
