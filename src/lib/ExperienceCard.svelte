<script lang="ts">
	import type { Experience } from '#lib/content.ts';

	let { experience }: { experience: Experience } = $props();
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
				<div
					class="gallery"
					class:single={block.images.length === 1}
					style:--columns={Math.min(block.images.length, 3)}
				>
					{#each block.images as image, j (j)}
						<figure>
							<enhanced:img
								src={image.picture}
								alt={image.alt}
								sizes="(min-width: 900px) 30vw, 90vw"
							/>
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
		grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
		gap: 0.5em;
		margin: 1.2em 0;
	}

	figure {
		margin: 0;
		overflow: hidden;
		border-radius: 6px;
		background: #efede8;
	}

	figure :global(img) {
		display: block;
		width: 100%;
		height: 100%;
		aspect-ratio: 1;
		object-fit: cover;
	}

	.single figure :global(img) {
		aspect-ratio: 16 / 10;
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
