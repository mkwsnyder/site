<script lang="ts">
	import { pageTitle } from '#lib/utils.ts';
	import { onNavigate } from '$app/navigation';
	import TopNav from './TopNav.svelte';

	let { children } = $props();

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

<!-- TODO: css reset is requiring the !important which is annoying -->
<main class="content-grid my-2! md:my-8!">
	{@render children()}
</main>
