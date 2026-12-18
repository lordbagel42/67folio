<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="frame">
	{@render children()}
</div>

<style>
	:global(:root) {
		--frame-inset: clamp(8px, 1.2vmin, 14px);
		--frame-radius: clamp(12px, 1.8vmin, 20px);
	}

	/* The poster is a white sheet on a dark wall, inset a few pixels from every edge. */
	:global(html) {
		background: var(--color-ink);
	}

	.frame {
		position: fixed;
		inset: var(--frame-inset);
		border-radius: var(--frame-radius);
		background: white;
		overflow: hidden;
		container-type: size;
	}
</style>
