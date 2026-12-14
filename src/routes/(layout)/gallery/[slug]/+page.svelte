<script lang="ts">
	import BreakoutBig from '#lib/components/breakout/BreakoutBig.svelte';
	import CalendarIcon from '#lib/components/icons/CalendarIcon.svelte';
	import LocationIcon from '#lib/components/icons/LocationIcon.svelte';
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
	<p class="inter"><a href={resolve('gallery')}>back</a></p>

	<div class="flex flex-row gap-4">
		<img
			class="max-w-2/3"
			src={image}
			alt={altText}
			style:view-transition-name="gallery-{slug}"
			style:view-transition-class="gallery"
		/>
		<div>
			<h1>{name}</h1>

			<div class="flex gap-4">
				<div class="flex gap-2">
					<CalendarIcon width={16} />
					<span class="self-center">{formattedDate}</span>
				</div>

				{#if location}
					<div class="gap-2 flex">
						<LocationIcon width={16} />
						<span class="self-center">{location}</span>
					</div>
				{/if}
			</div>

			{@render content()}
		</div>
	</div>
</BreakoutBig>
