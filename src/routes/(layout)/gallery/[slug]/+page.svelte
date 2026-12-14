<script lang="ts">
	import BreakoutBig from '#lib/components/breakout/BreakoutBig.svelte';
	import { formatDate, pageTitle } from '#lib/utils.ts';
	import { resolve } from '$app/paths';

	let { data } = $props();

	const { name, altText, date, location, image, content, slug } = $derived(data);

	const formattedDate = $derived(formatDate(date));
</script>

<svelte:head>
	<title>{pageTitle([name, 'Gallery'])}</title>
</svelte:head>

<BreakoutBig>
	<p><a href={resolve('gallery')}>Back</a></p>

	<div class="flex flex-row gap-4">
		<img class="max-w-2/3" src={image} alt={altText} style:view-transition-name="gallery-{slug}" />
		<div>
			<h1>{name}</h1>

			<!-- TODO: Location icon and date icon -->

			{#if location}
				<p>{location}</p>
			{/if}

			<p>{formattedDate}</p>

			{@render content()}
		</div>
	</div>
</BreakoutBig>
