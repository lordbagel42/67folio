<script lang="ts">
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { flushSync } from 'svelte';
	import Blob from '#lib/blob/Blob.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// The competency whose word morphs into the page heading (or back) during a navigation.
	let morphing: string | undefined = $state();

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		// Only that one word takes part in the transition; the rest stay under the blur.
		flushSync(() => {
			morphing = navigation.to?.params?.competency ?? navigation.from?.params?.competency;
		});
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<main class="stage" class:blurred={!!page.params.competency}>
	<div class="fit">
		<Blob openSlug={page.params.competency} {morphing} />
	</div>
</main>

{@render children()}

<style>
	.stage {
		--pad: clamp(10px, 3cqmin, 40px);
		--ratio: calc(2500 / 1525);
		position: relative;
		width: 100cqw;
		height: 100cqh;
	}

	/*
	 * Behind an open competency. Applied to the BLOB rather than as the dialog's
	 * backdrop-filter, which view transition snapshots don't capture.
	 */
	.blurred {
		filter: blur(14px) saturate(1.1);
	}

	.blurred::after {
		content: '';
		position: absolute;
		inset: 0;
		background: rgb(255 255 255 / 0.35);
	}

	.fit {
		position: absolute;
		top: 50%;
		left: 50%;
		translate: -50% -50%;
		width: min(100cqw - var(--pad) * 2, (100cqh - var(--pad) * 2) * var(--ratio));
	}

	/* On tall, narrow screens, turn the BLOB sideways so it fills the frame. */
	@container (max-aspect-ratio: 1 / 1) {
		.fit {
			width: min(100cqh - var(--pad) * 2, (100cqw - var(--pad) * 2) * var(--ratio));
			rotate: -90deg;
		}
	}
</style>
