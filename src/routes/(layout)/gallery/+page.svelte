<script lang="ts">
	import BreakoutBig from '#lib/components/breakout/BreakoutBig.svelte';
	import { pageTitle } from '#lib/utils.ts';
	import { resolve } from '$app/paths';
	import { navigating } from '$app/state';

	let { data } = $props();
	const { gallery } = $derived(data);

	const playIntro =
		navigating.from !== null && navigating.from.route.id !== '/(layout)/gallery/[slug]';
</script>

<svelte:head>
	<title>{pageTitle(['Gallery'])}</title>
</svelte:head>

<BreakoutBig>
	<div class="flex flex-row gap-2 flex-wrap">
		{#each gallery as art, i (art.name)}
			{@const slug = art.path.split('/').pop()!}
			<a
				class="w-full md:w-auto md:h-90 bg-neutral-800"
				class:intro={playIntro}
				href={resolve('/(layout)/gallery/[slug]', { slug })}
				data-sveltekit-preload-data="hover"
			>
				<img
					class="w-full h-auto md:h-90 md:w-auto object-cover"
					width={art.width}
					height={art.height}
					src={art.image}
					alt={art.altText}
					style:view-transition-name="gallery-{slug}"
					style:view-transition-class="gallery"
				/>
			</a>
		{/each}
	</div>
</BreakoutBig>

<style>
	.intro {
		animation: gallery-in 300ms cubic-bezier(0.33, 1, 0.68, 1) both;
	}

	@keyframes gallery-in {
		from {
			opacity: 0;
			scale: 0.95;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.intro {
			animation: none;
		}
	}
</style>
