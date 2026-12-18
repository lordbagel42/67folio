<script lang="ts">
	import Maximize2Icon from '@lucide/svelte/icons/maximize-2';
	import type { ContentImage, Experience } from '#lib/content.ts';

	let {
		experience,
		onzoom
	}: {
		experience: Experience;
		onzoom?: (images: ContentImage[], index: number) => void;
	} = $props();
</script>

<!-- One experience behind a competency, as a portrait card. -->
<article class="card">
	<div class="page">
		<header>
			<h2>{experience.title}</h2>
			{#if experience.date}<time>{experience.date}</time>{/if}
		</header>
		{#each experience.blocks as block, i (i)}
			{#if block.kind === 'images'}
				<div class="gallery">
					{#each block.images as image, j (j)}
						<figure>
							<button
								type="button"
								class="image-button"
								aria-label={`Enlarge image: ${image.alt}`}
								onclick={() => onzoom?.(block.images, j)}
							>
								<enhanced:img
									src={image.picture}
									alt={image.alt}
									sizes="(min-width: 900px) 480px, 92vw"
								/>
								<span class="zoom-hint" aria-hidden="true">
									<Maximize2Icon class="size-4" strokeWidth={2.2} />
								</span>
							</button>
						</figure>
					{/each}
				</div>
			{:else}
				<!-- eslint-disable-next-line svelte/no-at-html-tags -- Markdown from this repository. -->
				{@html block.html}
			{/if}
		{/each}
	</div>
</article>

<style>
	.card {
		container-type: inline-size;
		aspect-ratio: 8.5 / 11;
		overflow-y: auto;
		overscroll-behavior: contain;
		border-radius: 14px;
		background: white;
		box-shadow:
			0 1px 2px rgb(35 31 32 / 0.06),
			0 16px 40px -16px rgb(35 31 32 / 0.28);
	}

	/* Sized against the card itself, so text scales with it. */
	.page {
		padding: 8cqi 8cqi 9cqi;
		color: var(--color-ink);
		font-family: var(--font-blob);
		font-size: clamp(12px, 3.5cqi, 17px);
		line-height: 1.6;
	}

	header {
		margin-bottom: 1.2em;
	}

	h2 {
		font-weight: 700;
		font-size: 1.45em;
		line-height: 1.2;
		letter-spacing: -0.01em;
		text-wrap: balance;
	}

	time {
		display: block;
		margin-top: 0.3em;
		font-family: var(--font-condensed);
		font-weight: 500;
		font-size: 0.85em;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: rgb(35 31 32 / 0.62);
	}

	.gallery {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 0.85em;
		margin: 1.2em 0;
	}

	figure {
		margin: 0;
		overflow: hidden;
		border-radius: 8px;
		background: #efede8;
	}

	.image-button {
		position: relative;
		display: block;
		width: 100%;
		padding: 0;
		border: 0;
		background: none;
		cursor: zoom-in;
	}

	.image-button:focus-visible {
		outline: 2px solid var(--color-ink);
		outline-offset: 2px;
	}

	.image-button :global(img) {
		display: block;
		width: 100%;
		height: auto;
		object-fit: cover;
		transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.image-button:hover :global(img),
	.image-button:focus-visible :global(img) {
		transform: scale(1.015);
	}

	.zoom-hint {
		position: absolute;
		right: 0.55em;
		bottom: 0.55em;
		display: inline-flex;
		width: 2em;
		height: 2em;
		align-items: center;
		justify-content: center;
		border-radius: 999px;
		background: rgb(35 31 32 / 0.62);
		color: white;
		opacity: 0.85;
		transition: opacity 160ms ease;
	}

	.image-button:hover .zoom-hint,
	.image-button:focus-visible .zoom-hint {
		opacity: 1;
	}

	@media (prefers-reduced-motion: reduce) {
		.image-button :global(img),
		.zoom-hint {
			transition: none;
		}
	}

	.card :global(p),
	.card :global(ul),
	.card :global(ol),
	.card :global(blockquote) {
		margin: 0 0 0.85em;
		max-width: 65ch;
	}

	.card :global(ul) {
		padding-left: 1.2em;
		list-style: disc;
	}

	.card :global(ol) {
		padding-left: 1.4em;
		list-style: decimal;
	}

	.card :global(h3) {
		margin: 1.4em 0 0.3em;
		font-weight: 700;
		font-size: 1.05em;
	}

	.card :global(strong) {
		font-weight: 700;
	}

	.card :global(a) {
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
	}

	.card :global(blockquote) {
		margin-inline: 1.2em;
		font-style: italic;
	}
</style>
