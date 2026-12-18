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
		const toCompetency = navigation.to?.params?.competency;
		const fromCompetency = navigation.from?.params?.competency;
		if (!toCompetency && !fromCompetency) return;
		if (!document.startViewTransition) return;
		// Only that one word takes part in the transition; the rest stay under the blur.
		flushSync(() => {
			morphing = toCompetency ?? fromCompetency;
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
		--pad: clamp(12px, 3cqmin, 40px);
		--ratio: calc(2500 / 1525);
		position: relative;
		width: 100cqw;
		height: 100cqh;
		transition: filter 300ms ease;
	}

	/*
	 * Behind an open competency. Applied to the BLOB rather than as the dialog's
	 * backdrop-filter, which view transition snapshots don't capture.
	 */
	.blurred {
		filter: blur(10px);
	}

	.fit {
		position: absolute;
		top: 50%;
		left: 50%;
		translate: -50% -50%;
		width: min(100cqw - var(--pad) * 2, (100cqh - var(--pad) * 2) * var(--ratio));
	}

	/* Tall, narrow screens: the BLOB fills the height and pans sideways, like a poster. */
	@container (max-aspect-ratio: 1 / 1) {
		.stage {
			display: flex;
			align-items: center;
			padding: var(--pad);
			overflow-x: auto;
			overscroll-behavior-x: contain;
			scrollbar-width: none;
		}

		.fit {
			position: static;
			flex: none;
			translate: none;
			width: calc((100cqh - var(--pad) * 2) * var(--ratio));
		}
	}
</style>
