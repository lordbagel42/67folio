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
		--frame-inset: clamp(6px, 1.4vmin, 14px);
		--frame-radius: clamp(14px, 2.6vmin, 28px);
	}

	.frame {
		position: fixed;
		inset: var(--frame-inset);
		border: 2px solid var(--color-ink);
		border-radius: var(--frame-radius);
		overflow: hidden;
		container-type: size;
	}
</style>
