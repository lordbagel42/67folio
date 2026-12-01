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
		<rect
			class="underline"
			class:from-end={column.align === 'end'}
			x="0"
			y={capHeight + 7}
			{width}
			height="4"
			fill={ink}
		/>
	</svg>
</a>

<style>
	.competency {
		position: absolute;
		display: block;
		outline: none;
	}

	.competency svg {
		display: block;
		width: 100%;
		height: 100%;
		overflow: visible;
	}

	.underline {
		transform: scaleX(0);
		transform-box: fill-box;
		transform-origin: left;
		transition: transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
	}

	.underline.from-end {
		transform-origin: right;
	}

	.competency:hover .underline,
	.competency:focus-visible .underline {
		transform: none;
	}

	.competency:focus-visible {
		outline: 2px solid var(--color-ink);
		outline-offset: 4px;
		border-radius: 4px;
	}
</style>
