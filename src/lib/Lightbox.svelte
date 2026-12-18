<script lang="ts">
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import XIcon from '@lucide/svelte/icons/x';
	import type { ContentImage } from '#lib/content.ts';

	let {
		images,
		index = 0,
		onclose,
		onindex
	}: {
		images: ContentImage[];
		index?: number;
		onclose: () => void;
		onindex: (index: number) => void;
	} = $props();

	let closeButton: HTMLButtonElement | undefined = $state();
	const current = $derived(images[index]);

	function step(direction: -1 | 1) {
		if (images.length < 2) return;
		onindex((index + direction + images.length) % images.length);
	}

	$effect(() => {
		closeButton?.focus();
	});

	function onkeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			event.preventDefault();
			event.stopPropagation();
			onclose();
		} else if (event.key === 'ArrowLeft') {
			event.preventDefault();
			event.stopPropagation();
			step(-1);
		} else if (event.key === 'ArrowRight') {
			event.preventDefault();
			event.stopPropagation();
			step(1);
		}
	}
</script>

<div
	class="lightbox"
	role="dialog"
	aria-modal="true"
	aria-label="Enlarged image"
	tabindex="-1"
	{onkeydown}
	onclick={(event) => {
		const target = event.target as HTMLElement | null;
		if (target?.closest('.lightbox-figure, .lightbox-button')) return;
		event.stopPropagation();
		onclose();
	}}
>
	<button
		bind:this={closeButton}
		type="button"
		class="lightbox-button lightbox-close"
		aria-label="Close enlarged image"
		onclick={(event) => {
			event.stopPropagation();
			onclose();
		}}
	>
		<XIcon class="size-5" strokeWidth={2.2} aria-hidden="true" />
	</button>

	{#if images.length > 1}
		<button
			type="button"
			class="lightbox-button lightbox-prev"
			aria-label="Previous image"
			onclick={(event) => {
				event.stopPropagation();
				step(-1);
			}}
		>
			<ArrowLeftIcon class="size-5" strokeWidth={2.2} aria-hidden="true" />
		</button>
		<button
			type="button"
			class="lightbox-button lightbox-next"
			aria-label="Next image"
			onclick={(event) => {
				event.stopPropagation();
				step(1);
			}}
		>
			<ArrowRightIcon class="size-5" strokeWidth={2.2} aria-hidden="true" />
		</button>
	{/if}

	<figure class="lightbox-figure">
		<enhanced:img src={current.picture} alt={current.alt} sizes="92vw" />
		{#if current.alt}
			<figcaption>{current.alt}</figcaption>
		{/if}
	</figure>
</div>

<style>
	.lightbox {
		position: fixed;
		inset: 0;
		z-index: 100;
		display: grid;
		place-items: center;
		padding: clamp(1rem, 5vw, 4rem);
		background: rgb(12 10 10 / 0.92);
	}

	.lightbox-figure {
		display: flex;
		max-width: min(92vw, 1500px);
		max-height: 88vh;
		flex-direction: column;
		align-items: center;
		gap: 0.85rem;
		margin: 0;
	}

	.lightbox-figure :global(img) {
		display: block;
		width: auto;
		max-width: 100%;
		height: auto;
		max-height: 80vh;
		border-radius: 6px;
		box-shadow: 0 24px 80px rgb(0 0 0 / 0.45);
	}

	.lightbox-figure figcaption {
		max-width: 70ch;
		font-family: var(--font-blob);
		font-size: 0.9rem;
		line-height: 1.45;
		text-align: center;
		color: rgb(255 255 255 / 0.78);
	}

	.lightbox-button {
		position: fixed;
		z-index: 1;
		display: inline-flex;
		width: 44px;
		height: 44px;
		align-items: center;
		justify-content: center;
		border: 1px solid rgb(255 255 255 / 0.24);
		border-radius: 999px;
		background: rgb(35 31 32 / 0.72);
		color: white;
		cursor: pointer;
		transition:
			background-color 150ms ease,
			border-color 150ms ease;
	}

	.lightbox-button:hover,
	.lightbox-button:focus-visible {
		border-color: rgb(255 255 255 / 0.7);
		background: rgb(35 31 32 / 0.95);
	}

	.lightbox-button:focus-visible {
		outline: 2px solid white;
		outline-offset: 3px;
	}

	.lightbox-close {
		top: clamp(1rem, 2.5vw, 2rem);
		right: clamp(1rem, 2.5vw, 2rem);
	}

	.lightbox-prev,
	.lightbox-next {
		top: 50%;
		translate: 0 -50%;
	}

	.lightbox-prev {
		left: clamp(0.75rem, 2.5vw, 2rem);
	}

	.lightbox-next {
		right: clamp(0.75rem, 2.5vw, 2rem);
	}

	@media (max-width: 560px) {
		.lightbox {
			padding: 1rem;
		}

		.lightbox-prev,
		.lightbox-next {
			top: auto;
			bottom: 1rem;
			translate: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.lightbox-button {
			transition: none;
		}
	}
</style>
