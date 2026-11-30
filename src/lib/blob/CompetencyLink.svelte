<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Competency } from '#lib/competencies.ts';
	import { competencyText, pctX, pctY, pctW, pctH, ink } from './geometry';

	let { competency, morph }: { competency: Competency; morph: boolean } = $props();

	const pad = 9;
	const { capHeight, size, pitch } = competencyText;
	const column = $derived(competencyText.columns[competency.section.id]);
	const width = $derived(competencyText.widths[competency.section.id][competency.index]);
	const top = $derived(column.top + competency.index * pitch);
	const left = $derived(column.align === 'start' ? column.x : column.x - width);
</script>

<a
	href={resolve('/(blob)/[competency]', { competency: competency.slug })}
	class="competency"
	aria-label={competency.name}
	style:left={pctX(left - pad)}
	style:top={pctY(top - pad)}
	style:width={pctW(width + pad * 2)}
	style:height={pctH(capHeight + pad * 2)}
	style:view-transition-name={morph ? `competency-${competency.slug}` : undefined}
>
	<svg viewBox="{-pad} {-pad} {width + pad * 2} {capHeight + pad * 2}" aria-hidden="true">
		<text
			class="font-competency"
			x="0"
			y={capHeight}
			font-size={size}
			textLength={width}
			lengthAdjust="spacingAndGlyphs"
			fill={ink}
		>
			{competency.name.toUpperCase()}
		</text>
	</svg>
</a>

<style>
	.competency {
		position: absolute;
		display: block;
		border-radius: 999px;
		outline-offset: 2px;
		transition:
			transform 160ms ease,
			filter 160ms ease;
	}

	.competency svg {
		display: block;
		width: 100%;
		height: 100%;
		overflow: visible;
	}

	.competency text {
		transition: fill 160ms ease;
	}

	.competency:hover,
	.competency:focus-visible {
		transform: translateY(-4%) scale(1.04);
	}

	.competency:hover text,
	.competency:focus-visible text {
		fill: white;
		stroke: var(--color-ink);
		stroke-width: 8px;
		paint-order: stroke;
	}

	.competency:focus-visible {
		outline: 3px solid var(--color-ink);
	}
</style>
