<script lang="ts">
	import { ink, type TextLine } from './geometry';

	let {
		line,
		size,
		fill = 'white',
		stroke = 11,
		shadow = 7
	}: { line: TextLine; size: number; fill?: string; stroke?: number; shadow?: number } = $props();
</script>

<!-- Chunky BLOB lettering: white letters, a black outline, and a hard shadow down and to the left. -->
<g class="font-heading" font-size={size} text-anchor={line.anchor ?? 'start'}>
	{#each [true, false] as isShadow (isShadow)}
		<text
			x={line.x - (isShadow ? shadow : 0)}
			y={line.y + (isShadow ? shadow : 0)}
			textLength={line.width}
			lengthAdjust="spacingAndGlyphs"
			fill={isShadow ? ink : fill}
			stroke={ink}
			stroke-width={stroke * 2}
			stroke-linejoin="round"
			paint-order="stroke"
		>
			{line.text}
		</text>
	{/each}
</g>
