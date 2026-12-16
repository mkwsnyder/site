<script lang="ts">
	import BreakoutBig from '#lib/components/breakout/BreakoutBig.svelte';
	import { pageTitle } from '#lib/utils.ts';
	import { resolve } from '$app/paths';
	import { navigating } from '$app/state';
	import { scale, type ScaleParams } from 'svelte/transition';

	let { data } = $props();
	const { gallery } = $derived(data);

	// skip the intro when coming back from an art page, so the view transition owns the image
	function intro(node: Element, params: ScaleParams) {
		return navigating.from?.route.id === '/(layout)/gallery/[slug]' ? {} : scale(node, params);
	}
</script>

<svelte:head>
	<title>{pageTitle(['Gallery'])}</title>
</svelte:head>

<BreakoutBig>
	<div class="flex flex-row gap-2 flex-wrap">
		{#each gallery as art, i (art.name)}
			{@const slug = art.path.split('/').pop()!}
			<a
				class="h-90 bg-neutral-800"
				href={resolve('/(layout)/gallery/[slug]', { slug })}
				data-sveltekit-preload-data="hover"
			>
				<img
					class="h-90 w-auto object-cover"
					width={art.width}
					height={art.height}
					src={art.image}
					alt={art.altText}
					in:intro|global={{ start: 0.95, opacity: 0, duration: 300, delay: 30 * i + 200 }}
					style:view-transition-name="gallery-{slug}"
					style:view-transition-class="gallery"
				/>
				<!--
				in:intro|global={{ y: -20, duration: 300, delay: 30 * i + 200 }} -->
			</a>
		{/each}
	</div>
</BreakoutBig>

<style>
	img {
		flex-grow: ratio;
	}
</style>
