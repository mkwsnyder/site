<script lang="ts">
	import { pageTitle } from '#lib/utils.ts';
	import { onNavigate } from '$app/navigation';
	import TopNav from './TopNav.svelte';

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

<TopNav />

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
</style>
