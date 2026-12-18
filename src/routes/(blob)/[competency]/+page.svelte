<script lang="ts">
	import { afterNavigate, goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import lato400 from '@fontsource/lato/files/lato-latin-400-normal.woff2?url';
	import lato700 from '@fontsource/lato/files/lato-latin-700-normal.woff2?url';
	import XIcon from '@lucide/svelte/icons/x';
	import {
		Dialog,
		DialogClose,
		DialogContent,
		DialogDescription,
		DialogTitle
	} from '@ui-sdk/svelte/dialog';
	import ExperienceCard from '#lib/ExperienceCard.svelte';
	import Lightbox from '#lib/Lightbox.svelte';
	import type { ContentImage } from '#lib/content.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const competency = $derived(data.competency);
	const cards = $derived(data.experiences);

	let zoomed = $state<{ images: ContentImage[]; index: number } | null>(null);

	// Closing goes back to the BLOB: through history when we came from it, so Back works as expected.
	let cameFromBlob = false;
	afterNavigate(({ from }) => {
		cameFromBlob = from?.route.id === '/(blob)';
	});

	function close() {
		zoomed = null;
		if (cameFromBlob) history.back();
		else void goto(resolve('/(blob)'), { reset: false });
	}

	function onSheetClick(event: MouseEvent) {
		if (zoomed) return;
		const target = event.target as HTMLElement | null;
		if (!target) return;
		if (target.closest('.card, .title, .dek, .close, button, a')) return;
		close();
	}
</script>

<svelte:head>
	<title>{competency.name} · Raygen Rupe</title>
	<meta
		name="description"
		content="{competency.name}: how Raygen Rupe has grown in {competency.section
			.name} at One Stone."
	/>
	<link rel="preload" href={lato400} as="font" type="font/woff2" crossorigin="anonymous" />
	{#if cards.length}
		<link rel="preload" href={lato700} as="font" type="font/woff2" crossorigin="anonymous" />
	{/if}
</svelte:head>

<Dialog
	open
	onOpenChange={(open) => {
		if (!open) close();
	}}
>
	<DialogContent
		class="sheet"
		initialFocus="content"
		style="--section: {competency.section.color}"
		onclick={onSheetClick}
	>
		<header>
			<DialogTitle class="title">
				<span>{competency.name}</span>
			</DialogTitle>
			<DialogDescription class="dek">
				{competency.section.name}: {competency.section.question}
			</DialogDescription>
			<DialogClose
				aria-label="Back to the BLOB"
				class="close inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
			>
				<XIcon class="size-5" strokeWidth={2.25} />
			</DialogClose>
		</header>

		{#if cards.length}
			<div class="cards" style:--count={cards.length}>
				{#each cards as experience (experience.id)}
					<ExperienceCard
						{experience}
						onzoom={(images: ContentImage[], index: number) => (zoomed = { images, index })}
					/>
				{/each}
			</div>
		{:else}
			<p class="empty">Nothing written for {competency.name.toLowerCase()} yet.</p>
		{/if}

		{#if zoomed}
			<Lightbox
				images={zoomed.images}
				index={zoomed.index}
				onindex={(index: number) => (zoomed = { ...zoomed!, index })}
				onclose={() => (zoomed = null)}
			/>
		{/if}
	</DialogContent>
</Dialog>

<style>
	/* The dialog dims the blurred BLOB behind it, inside the same sheet as the poster. */
	:global(.sheet) {
		position: fixed;
		inset: var(--frame-inset);
		width: auto;
		height: auto;
		max-width: none;
		max-height: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-rows: auto minmax(0, 1fr);
		border: none;
		border-radius: var(--frame-radius);
		background: rgb(35 31 32 / 0.82);
		color: white;
		outline: none;
	}

	:global(.sheet::backdrop) {
		/* The BLOB blurs itself (see the (blob) layout), so view transitions can capture it. */
		background: transparent;
	}

	header {
		position: relative;
		display: grid;
		justify-items: center;
		gap: 0.15rem;
		padding: clamp(10px, 2vmin, 22px) 56px clamp(6px, 1.2vmin, 12px);
		text-align: center;
	}

	header :global(.dek) {
		font-family: var(--font-condensed);
		font-weight: 500;
		font-size: clamp(13px, 1.6vmin, 17px);
		letter-spacing: 0.02em;
		color: rgb(255 255 255 / 0.72);
	}

	header :global(.title) {
		font-family: var(--font-blob);
		font-weight: 900;
		font-size: clamp(24px, 4.6vmin, 52px);
		line-height: 1;
		text-transform: uppercase;
	}

	header :global(.title span) {
		display: inline-block;
	}

	header :global(.close) {
		position: absolute;
		top: clamp(6px, 1.4vmin, 16px);
		right: clamp(6px, 1.4vmin, 16px);
	}

	/*
	 * Cards fill the height. Up to three share the width; with more, each stays a third
	 * of the width and the row scrolls sideways. On narrow screens it's one per screen.
	 */
	.cards {
		--gap: clamp(10px, 2vmin, 24px);
		--pad: clamp(10px, 2.4vmin, 32px);
		--fit: min(var(--count), 3);
		display: flex;
		align-items: center;
		justify-content: safe center;
		gap: var(--gap);
		padding: 0 var(--pad) var(--pad);
		overflow-x: auto;
		overflow-y: hidden;
		overscroll-behavior-x: contain;
		scroll-snap-type: x mandatory;
		scroll-padding-inline: var(--pad);
		scrollbar-width: thin;
		container-type: size;
	}

	.cards > :global(*) {
		flex: none;
		scroll-snap-align: start;
		width: min(
			(100cqw - var(--pad) * 2 - var(--gap) * (var(--fit) - 1)) / var(--fit),
			(100cqh - var(--pad)) * 8.5 / 11
		);
	}

	.empty {
		align-self: center;
		justify-self: center;
		padding-bottom: 12vh;
		font-family: var(--font-blob);
		font-size: clamp(15px, 2vmin, 19px);
		color: rgb(255 255 255 / 0.8);
	}

	@media (max-width: 680px) {
		.cards {
			--fit: 1;
		}
		.cards > :global(*) {
			scroll-snap-align: center;
		}
	}
</style>
