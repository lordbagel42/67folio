<script lang="ts">
	import type { Experience } from '#lib/content.ts';
	import { swarm, type SwarmOptions } from '#lib/swarm/swarm.ts';

	let {
		experience,
		swarmOptions
	}: { experience: Experience | undefined; swarmOptions: SwarmOptions } = $props();
</script>

<!-- One experience behind a competency, as a portrait card. -->
<article class="card" {@attach swarm(swarmOptions)}>
	<div class="page">
		{#if experience}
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
							<figure data-swarm-media>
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
		{:else}
			<header><h2>Coming soon</h2></header>
			<p>The story behind this one hasn't been written yet. Check back later.</p>
		{/if}
	</div>
</article>

<style>
	.card {
		container-type: inline-size;
		aspect-ratio: 8.5 / 11;
		overflow-y: auto;
		overscroll-behavior: contain;
		border: 1px solid rgb(0 0 0 / 0.08);
		border-radius: 20px;
		background: var(--color-card);
		box-shadow: 0 24px 48px -20px rgb(0 0 0 / 0.3);
	}

	/* Hidden until the swarm draws its outline. Hiding is instant so it never shows up in the page transition. */
	.card:global([data-swarm='pending']) {
		border-color: transparent;
		background-color: transparent;
		box-shadow: none;
	}

	.card:global([data-swarm='drawn']) {
		transition:
			background-color 300ms ease,
			border-color 300ms ease,
			box-shadow 300ms ease;
	}

	/* Sized against the card itself, so text scales with it. */
	.page {
		padding: 7cqi;
		color: var(--color-card-foreground);
		font-size: clamp(12px, 3.4cqi, 17px);
		line-height: 1.6;
	}

	header {
		margin-bottom: 1em;
	}

	h2 {
		font-weight: 600;
		font-size: 1.5em;
		line-height: 1.2;
		letter-spacing: -0.02em;
		text-wrap: balance;
	}

	time {
		display: block;
		margin-top: 0.2em;
		color: var(--color-muted-foreground);
		font-size: 0.85em;
	}

	.gallery {
		display: grid;
		grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
		gap: 0.5em;
		margin: 1em 0;
	}

	figure {
		margin: 0;
		overflow: hidden;
		border-radius: 12px;
		background: var(--color-muted);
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
		margin: 1.2em 0 0.35em;
		font-weight: 600;
		font-size: 1.1em;
	}

	.card :global(strong) {
		font-weight: 600;
	}

	.card :global(a) {
		text-decoration: underline;
		text-underline-offset: 2px;
	}

	.card :global(blockquote) {
		padding-left: 0.9em;
		border-left: 3px solid var(--section, var(--color-border));
		color: var(--color-muted-foreground);
	}
</style>
