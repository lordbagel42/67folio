<script lang="ts">
	import { afterNavigate, goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import XIcon from '@lucide/svelte/icons/x';
	import {
		Dialog,
		DialogClose,
		DialogContent,
		DialogDescription,
		DialogTitle
	} from '@ui-sdk/svelte/dialog';
	import ExperienceCard from '#lib/ExperienceCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const competency = $derived(data.competency);
	const cards = $derived(data.experiences.length ? data.experiences : [undefined]);

	// Closing goes back to the BLOB: through history when we came from it, so Back works as expected.
	let cameFromBlob = false;
	afterNavigate(({ from }) => {
		cameFromBlob = from?.route.id === '/(blob)';
	});

	function close() {
		if (cameFromBlob) history.back();
		else void goto(resolve('/(blob)'), { reset: false });
	}

	let title: HTMLElement | undefined = $state();
	// Cursors fly in from the heading the word just turned into.
	const origin = () => {
		const r = title?.getBoundingClientRect();
		return r ? { x: r.left + r.width / 2, y: r.bottom } : { x: innerWidth / 2, y: 0 };
	};
</script>

<svelte:head>
	<title>{competency.name} · Raygen Rupe</title>
	<meta
		name="description"
		content="{competency.name}: how Raygen Rupe has grown in {competency.section
			.name} at One Stone."
	/>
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
		data-swarm-stage
		style="--section: {competency.section.color}"
	>
		<header>
			<DialogDescription class="eyebrow">
				<span class="section">{competency.section.name}</span>
				{competency.section.question}
			</DialogDescription>
			<DialogTitle class="title">
				<span bind:this={title} style:view-transition-name="competency-{competency.slug}">
					{competency.name}
				</span>
			</DialogTitle>
			<DialogClose
				aria-label="Back to the BLOB"
				class="close inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-black/5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
			>
				<XIcon class="size-6" />
			</DialogClose>
		</header>

		<div class="cards" style:--count={cards.length}>
			{#each cards as experience, i (experience?.id ?? i)}
				<ExperienceCard {experience} swarmOptions={{ delay: 380 + i * 160, origin }} />
			{/each}
		</div>
	</DialogContent>
</Dialog>

<style>
	/* The dialog is see-through: the BLOB stays visible, blurred, behind the cards. */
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
		border: 2px solid var(--color-ink);
		border-radius: var(--frame-radius);
		background: transparent;
		color: var(--color-ink);
		outline: none;
	}

	:global(.sheet::backdrop) {
		background: rgb(255 255 255 / 0.35);
		backdrop-filter: blur(14px) saturate(1.1);
		animation: 360ms ease both backdrop-in;
	}

	@keyframes -global-backdrop-in {
		from {
			background: rgb(255 255 255 / 0);
			backdrop-filter: blur(0) saturate(1);
		}
	}

	header {
		position: relative;
		display: grid;
		justify-items: center;
		gap: 0.15rem;
		padding: clamp(10px, 2vmin, 22px) 56px clamp(6px, 1.2vmin, 12px);
		text-align: center;
	}

	header :global(.eyebrow) {
		font-family: var(--font-condensed);
		font-weight: 500;
		font-size: clamp(11px, 1.4vmin, 15px);
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.section {
		margin-right: 0.4em;
		padding: 0.1em 0.6em;
		border-radius: 999px;
		background: var(--section);
		font-weight: 700;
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

	@media (max-width: 680px) {
		.cards {
			--fit: 1;
			scroll-snap-type: x mandatory;
		}
		.cards > :global(*) {
			scroll-snap-align: center;
		}
	}
</style>
