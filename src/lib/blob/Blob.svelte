<script lang="ts">
	import { competencies } from '#lib/competencies.ts';
	import CompetencyLink from './CompetencyLink.svelte';
	import OutlinedText from './OutlinedText.svelte';
	import {
		VIEW,
		colors,
		gaps,
		headings,
		ink,
		layers,
		questions,
		shapes,
		subtitle,
		title,
		voicePill,
		type ShapeId
	} from './geometry';
	import { LOGO_MARK, LOGO_TRANSFORM, LOGO_WORDMARK } from './logo';

	let { openSlug, morphing }: { openSlug?: string; morphing?: string } = $props();

	const clipIds = [...new Set(layers.flatMap((layer) => layer.clip ?? []))] as ShapeId[];
	const name = { text: 'RAYGEN RUPE', x: 76, y: 96, width: 690 };
</script>

<div class="blob" style:aspect-ratio="{VIEW.width} / {VIEW.height}">
	<svg
		viewBox="{VIEW.x} {VIEW.y} {VIEW.width} {VIEW.height}"
		role="img"
		aria-label="Raygen Rupe's Disruption BLOB: One Stone's Bold Learning Objectives"
	>
		<defs>
			{#each clipIds as id (id)}
				<clipPath id="blob-clip-{id}"><path d={shapes[id]} /></clipPath>
			{/each}
		</defs>

		<!-- Name, as a sticker above the title. -->
		<g transform="translate(255 -142) rotate(-1.5)">
			<path
				d="M50 6H788A50 50 0 0 1 788 106H50A50 50 0 0 1 50 6Z"
				fill={ink}
				transform="translate(-8 8)"
			/>
			<path
				d="M50 6H788A50 50 0 0 1 788 106H50A50 50 0 0 1 50 6Z"
				fill={colors.blue}
				stroke={ink}
				stroke-width="8"
			/>
			<OutlinedText line={name} size={98} stroke={8} shadow={6} />
		</g>

		<!-- Header: One Stone logo, title and subtitle. -->
		<g transform={LOGO_TRANSFORM}>
			<path d={LOGO_MARK} fill={colors.blue} />
			<path d={LOGO_WORDMARK} fill={ink} />
		</g>
		<g class="font-title" fill={ink} font-size={title.size}>
			{#each title.lines as line (line.text)}
				<text x={line.x} y={line.y} textLength={line.width} lengthAdjust="spacingAndGlyphs">
					{line.text}
				</text>
			{/each}
		</g>
		<g class="font-condensed-bold" fill={ink} font-size={subtitle.size}>
			{#each subtitle.lines as line (line.text)}
				<text x={line.x} y={line.y} textLength={line.width} lengthAdjust="spacingAndGlyphs">
					{line.text}
				</text>
			{/each}
		</g>

		<!-- The BLOB itself. -->
		{#each layers as layer, i (i)}
			{#if layer.clip?.length}
				{@const [outer, ...inner] = layer.clip}
				<g clip-path="url(#blob-clip-{outer})">
					{#if inner.length}
						<path d={layer.d} fill={layer.fill} clip-path="url(#blob-clip-{inner[0]})" />
					{:else}
						<path d={layer.d} fill={layer.fill} />
					{/if}
				</g>
			{:else}
				<path d={layer.d} fill={layer.fill} />
			{/if}
		{/each}
		{#each gaps as d (d)}
			<path {d} fill="var(--color-background)" />
		{/each}
		<path d={voicePill} fill={colors.brown} />

		{#each headings.lines as line (line.text)}
			<OutlinedText {line} size={headings.size} />
		{/each}

		<g class="font-condensed" fill={ink} font-size={questions.size}>
			{#each questions.lines as line (line.text + line.y)}
				<text
					x={line.x}
					y={line.y}
					text-anchor={line.anchor ?? 'start'}
					textLength={line.width}
					lengthAdjust="spacingAndGlyphs"
				>
					{line.text}
				</text>
			{/each}
		</g>
	</svg>

	{#each competencies as competency (competency.slug)}
		<CompetencyLink
			{competency}
			morph={competency.slug === morphing && competency.slug !== openSlug}
		/>
	{/each}
</div>

<style>
	.blob {
		position: relative;
		width: 100%;
	}

	svg {
		display: block;
		width: 100%;
		height: 100%;
		overflow: visible;
	}
</style>
