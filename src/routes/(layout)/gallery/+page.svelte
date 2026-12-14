<script lang="ts">
	import BreakoutBig from '#lib/components/breakout/BreakoutBig.svelte';
	import { pageTitle } from '#lib/utils.js';
	import { resolve } from '$app/paths';
	import { navigating } from '$app/state';
	import { fly, type FlyParams } from 'svelte/transition';

	let { data } = $props();
	const { gallery } = $derived(data);

	// skip the intro when coming back from an art page, so the view transition owns the image
	function intro(node: Element, params: FlyParams) {
		return navigating.from?.route.id === '/(layout)/gallery/[slug]' ? {} : fly(node, params);
	}
</script>

<svelte:head>
	<title>{pageTitle(['Gallery'])}</title>
</svelte:head>

<BreakoutBig>
	<div class="flex flex-row gap-2 flex-wrap">
		{#each gallery as art, i (art.name)}
			{@const slug = art.path.split('/').pop()!}
			<a href={resolve('/(layout)/gallery/[slug]', { slug })} data-sveltekit-preload-data="hover">
				<img
					class="h-90"
					src={art.image}
					alt={art.altText}
					in:intro|global={{ y: -20, duration: 300, delay: 30 * i + 200 }}
					style:view-transition-name="gallery-{slug}"
				/>
			</a>
		{/each}
	</div>
</BreakoutBig>

<style>
</style>
