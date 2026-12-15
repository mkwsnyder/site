<script lang="ts">
	import Breakout from '#lib/components/breakout/Breakout.svelte';
	import Shelf from './Shelf.svelte';
	import type { FavoriteMeta } from '#lib/types.js';
	import { pageTitle } from '#lib/utils.js';

	let { data } = $props();
	const { games, books, movies, shows, albums } = $derived(data.favorites);

	// let activeContent: Snippet = $state();

	// function setActive(s: Snippet) {
	// 	activeContent = s;
	// }

	const media: { name: string; color: string; favorites: FavoriteMeta[] }[] = $derived([
		{
			name: 'Games',
			color: 'hsl(0, 51%, 58%)', // #cb5d5d
			favorites: games,
		},
		{
			name: 'Books',
			color: 'hsl(281, 29%, 37%)', // #684379
			favorites: books,
		},
		{
			name: 'Movies',
			color: 'hsl(228, 44%, 52%)', // #4e64ba
			favorites: movies,
		},
		{
			name: 'Shows',
			color: 'hsl(120, 33%, 53%)', // #60af60
			favorites: shows,
		},
		{
			name: 'Albums',
			color: 'hsl(53, 33%, 52%)', // #ada45b
			favorites: albums,
		},
	]);
</script>

<svelte:head>
	<title>{pageTitle('Favorites')}</title>
</svelte:head>

<!-- <div style="background: purple">hey</div>
<div class="breakout" style="background: red">hey</div>
<div class="breakout-big" style="background: yellow">hey</div>
<div class="full-width" style="background: green">hey</div> -->

<!-- <h2>Games</h2> -->

<p>These are some of my favorite media; they are ordered.</p>

<Breakout>
	<div class="shelves">
		{#each media as collection (collection.name)}
			<Shelf {...collection} />
		{/each}
	</div>
</Breakout>

<!-- <Breakout>
	<Shelf name="Games" favorites={games} />
</Breakout> -->

<!-- <hr /> -->

<!-- <h2>Books</h2> -->

<!-- <Breakout>
	<Shelf name="Books" favorites={books} />
</Breakout> -->

<!-- <hr /> -->

<!-- <h2>Movies</h2> -->

<!-- <Breakout>
	<Shelf name="Movies" favorites={movies} />
</Breakout> -->

<!-- <hr /> -->

<!-- <h2>Shows</h2> -->

<!-- <Breakout>
	<Shelf name="Shows" favorites={shows} />
</Breakout> -->

<!-- <h2>Music</h2> -->

<!-- <Breakout>
	<Shelf name="Music" favorites={albums} />
</Breakout> -->

<style>
	.shelves {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	/*.shelf {
		display: grid;
		gap: 0.5rem;
		padding: 0.5rem;
		grid-template-columns: 1fr 1fr 1fr;

		background: #222;
	}*/
</style>
