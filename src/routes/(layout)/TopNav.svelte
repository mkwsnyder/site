<script lang="ts">
	import HamburgerMenuIcon from '#lib/components/icons/HamburgerMenuIcon.svelte';
	import { homeUrl } from '#lib/constants.ts';
	import { resolve } from '$app/paths';
	import { quartOut } from 'svelte/easing';
	import { fade } from 'svelte/transition';

	let showMobileNav = $state(false);

	function toggleMobileNav() {
		showMobileNav = !showMobileNav;
	}

	function hideMobileNav() {
		showMobileNav = false;
	}
</script>

{#snippet navLinks()}
	<a href={resolve('projects')} onclick={hideMobileNav}>projects</a>

	<a href={resolve('favorites')} onclick={hideMobileNav}>favorites</a>

	<a href={resolve('blog')} onclick={hideMobileNav}>blog</a>

	<a href={resolve('gallery')} onclick={hideMobileNav}>gallery</a>

	<a href={resolve('recipes')} onclick={hideMobileNav}>recipes</a>
{/snippet}

<nav class="inter px-8 md:px-16 sticky top-0 z-50">
	<a href={resolve('')}>{homeUrl}</a>

	<div class="hidden md:flex gap-8">
		{@render navLinks()}
	</div>

	<button
		class="absolute right-0 top-0 bottom-0 w-24 block md:hidden bg-transparent border-none"
		onclick={toggleMobileNav}
	>
		<HamburgerMenuIcon width={24} />
	</button>
</nav>

{#if showMobileNav}
	<div
		class="fixed inset-0 bg-neutral-800 z-100 flex flex-col inter"
		transition:fade={{ duration: 200, easing: quartOut }}
	>
		<button
			class="w-24 h-20 self-end text-5xl! cursor-pointer bg-transparent border-none"
			onclick={toggleMobileNav}
		>
			&cross;
		</button>
		<div class="flex flex-col text-center text-2xl [&>a]:py-4">
			{@render navLinks()}
		</div>
	</div>
{/if}

<style>
	nav {
		display: flex;
		/*flex-direction: row;*/
		justify-content: space-between;

		/*padding-inline: 4rem;*/
		padding-block: 2rem;

		background: #222;
	}

	a {
		text-decoration: none;
		color: white;
	}

	a:hover {
		color: #ddc3e0;
	}
</style>
