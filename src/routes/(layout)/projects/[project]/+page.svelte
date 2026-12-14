<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatDate, pageTitle } from '#lib/utils.ts';

	let { data } = $props();
	const { name, description, status, type, madeWith, url, github, date, content } = $derived(data);

	const formattedDate = $derived(formatDate(date));
</script>

<svelte:head>
	<title>{pageTitle([name, 'Projects'])}</title>
</svelte:head>

<h1>{name}</h1>
<!-- style:view-transition-name="project-{slug}" -->
<p class="inter"><a href={resolve('projects')}>back</a></p>

<div class="inter">
	<div><b>Date of last activity (approx):</b> {formattedDate}</div>
	<div><b>Status:</b> {status}</div>
	<!-- <div><b>Description:</b> {description}</div> -->
	<div><b>Made with:</b> {madeWith.join(', ')}</div>
	<div><b>Type:</b> {type}</div>

	{#if url}
		<div><b>URL:</b> <a href={url} target="_blank" rel="external">{url}</a></div>
	{/if}

	{#if github}
		<div>
			<b>GitHub Repo:</b> <a href={github} target="_blank" rel="external">{github}</a>
		</div>
	{/if}
</div>

<!-- :P -->
<p>&nbsp;</p>

<p>
	<i>{description}</i>
</p>

{@render content()}
<p><i>More details to come later.</i></p>

<style></style>
