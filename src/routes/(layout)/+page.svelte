<script lang="ts">
	import Polaroid from '#lib/components/Polaroid.svelte';
	import { pageTitle } from '#lib/utils.ts';
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>{pageTitle([])}</title>
</svelte:head>

<h1>WIP Personal Site</h1>

<div>
	<Polaroid
		class="w-52 float-right rotate-6 translate-x-8"
		src="https://6tfv44zxmv.ufs.sh/f/m2Vjr4arYXupt2T1rAYQPdO1yzTJ56jNeERVXrA2ouSp9CGZ"
		alt="Picrew picture of someone with long hair and a starry jacket."
		text="Rain (she/they)"
	/>
	<p>
		Hello, and welcome to my (very) in progress portfolio/everything site. As you can see, it's
		currently lacking all the niceties you might expect from any decent site (e.g. responsive
		themes, or a theme at all for that matter), along with most information.
	</p>
	<p>Check back soon&trade; for a more "complete" version.</p>
	<p>
		If you're a recruiter, take a looks at the <a href={resolve('projects')}>Projects page</a> to see
		work I've done.
	</p>
</div>
