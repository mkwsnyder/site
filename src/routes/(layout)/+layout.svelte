<script lang="ts">
	import { homeUrl } from '#lib/constants.ts';
	import { pageTitle } from '#lib/utils.ts';
	import { onNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';

	let { children } = $props();

	// const duration = 150;
	// const distance = 20;

	onNavigate((navigation) => {
		if (!document.startViewTransition) return; // unsupported browsers just navigate normally
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<title>{pageTitle([])}</title>
</svelte:head>

<nav class="inter">
	<a href={resolve('')}>{homeUrl}</a>

	<div class="sub-nav">
		<a href={resolve('projects')}>projects</a>

		<a href={resolve('favorites')}>favorites</a>

		<a href={resolve('blog')}>blog</a>

		<a href={resolve('gallery')}>gallery</a>

		<a href={resolve('recipes')}>recipes</a>
	</div>
</nav>

<!-- {#key data.currentRoute} -->
<main class="content-grid">
	<!-- in:fly={{ duration, delay: duration, x: -distance }} -->
	<!-- out:fly={{ duration, x: distance }} -->
	{@render children()}
</main>

<!-- {/key} -->

<!--<div class="hide">-->
<!--	<div id="test">-->
<!--		{#each Array(100) as _}-->
<!--			this site isn't done yet.&nbsp;-->
<!--		{/each}-->
<!--	</div>-->
<!--</div>-->

<!--<div class="fake-body"></div>-->

<style>
	main {
		padding-block: 2rem;
	}

	nav {
		display: flex;
		/*flex-direction: row;*/
		justify-content: space-between;

		padding-inline: 4rem;
		padding-block: 2rem;

		background: #222;
	}

	.sub-nav {
		display: flex;

		gap: 2rem;
	}

	nav a {
		text-decoration: none;
		color: white;
	}

	nav a:hover {
		color: #ddc3e0;
	}
	/*.hide {*/
	/*	height: 0;*/
	/*	overflow: hidden;*/
	/*}*/

	/*#test {*/
	/*	text-wrap: nowrap;*/
	/*	font-size: 2em;*/
	/*	font-weight: bolder;*/
	/*	color: #131111;*/
	/*}*/

	/*.fake-body {*/
	/*	position: absolute;*/
	/*	inset: -30vh 30vh 30vw -30vw;*/
	/*	transform: rotate(10deg);*/
	/*	background-image: -moz-element(#test); !* why are you allowed to do this lol *!*/
	/*	background-repeat: repeat;*/
	/*	height: 160dvh;*/
	/*	width: 160dvw;*/
	/*	z-index: -1;*/
	/*}*/

	/*:global(html) {*/
	/*	overflow: hidden;*/
	/*}*/

	/* this is the secret sauce */
	/* reference: https://www.youtube.com/watch?v=c13gpBrnGEw */
	/*:global(.content-grid) {*/
	/*	--padding-inline: 2rem;*/
	/*	--content-max-width: 70ch;*/
	/*	--breakout-max-width: 80ch;*/
	/*	--breakout-big-max-width: 120rem;*/

	/*	--breakout-size: calc((var(--breakout-max-width) - var(--content-max-width)) / 2);*/
	/*	--breakout-big-size: calc(*/
	/*		(var(--breakout-big-max-width) - var(--content-max-width) - (var(--breakout-size) * 2)) / 2*/
	/*	);*/

	/*	display: grid;*/

	/*	grid-template-columns:*/
	/*		[full-start]*/
	/*		minmax(var(--padding-inline), 1fr)*/
	/*		[breakout-big-start]*/
	/*		minmax(0, var(--breakout-big-size))*/
	/*		[breakout-start]*/
	/*		minmax(0, var(--breakout-size))*/
	/*		[content-start]*/
	/*		min(100% - (var(--padding-inline) * 2), var(--content-max-width))*/
	/*		[content-end]*/
	/*		minmax(0, var(--breakout-size))*/
	/*		[breakout-end]*/
	/*		minmax(0, var(--breakout-big-size))*/
	/*		[breakout-big-end]*/
	/*		minmax(var(--padding-inline), 1fr)*/
	/*		[full-end];*/
	/*}*/

	/*:global(.content-grid > :not(.breakout, .breakout-big, .full-width)),*/
	/*:global(.bread > :not(.breakout, .breakout-big, .full-width)) {*/
	/*	grid-column: content;*/
	/*}*/

	/*:global(.content-grid > .breakout) {*/
	/*	grid-column: breakout;*/
	/*}*/

	/*:global(.content-grid > .breakout-big) {*/
	/*	grid-column: breakout-big;*/
	/*}*/

	/*:global(.content-grid > .full-width) {*/
	/*	grid-column: full;*/

	/*	display: grid;*/
	/*	grid-template-columns: inherit;*/
	/*}*/
</style>
