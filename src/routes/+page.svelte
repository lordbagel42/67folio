<script lang="ts">
	import blob from '#lib/assets/disruption-blob.png?enhanced';
</script>

<svelte:head>
	<title>Disruption BLOB</title>
	<meta
		name="description"
		content="One Stone's Disruption BLOB: Bold Learning Objectives for mindset, knowledge, creativity, skills, and voice."
	/>
</svelte:head>

<main class="grid h-dvh w-dvw place-items-center overflow-hidden bg-white">
	<enhanced:img
		src={blob}
		alt="One Stone Disruption BLOB (Bold Learning Objectives): Mindset, Knowledge, Creativity, Skills, and Voice"
		sizes="100vw"
		fetchpriority="high"
		class="size-full object-contain"
	/>
</main>
