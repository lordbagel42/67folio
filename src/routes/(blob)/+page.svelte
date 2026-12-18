<script lang="ts">
	import PortfolioIndex from '#lib/PortfolioIndex.svelte';
</script>

<svelte:head>
	<title>Raygen Rupe · Disruption BLOB</title>
	<meta
		name="description"
		content="Raygen Rupe's One Stone portfolio: growth across the Disruption BLOB's Bold Learning Objectives."
	/>
</svelte:head>

<div class="index-slot">
	<PortfolioIndex />
</div>

<style>
	.index-slot {
		position: absolute;
		right: clamp(14px, 2.2vmin, 28px);
		bottom: clamp(12px, 2vmin, 24px);
		z-index: 20;
	}
</style>
