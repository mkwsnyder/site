<script lang="ts">
	import type { FavoriteMeta } from '#lib/types.ts';
	import LinkIcon from '#lib/components/icons/LinkIcon.svelte';
	import { changeLightness } from '../../../lib/utils';

	interface Props {
		color: string;
	}

	let { name, creator, year, link, content, color }: FavoriteMeta & Props = $props();
</script>

<div class="metadata inter">
	<h3
		style="color: {changeLightness(-25, color)}; text-shadow: 1px 1px 1px {changeLightness(
			10,
			color,
		)}"
	>
		{name}
	</h3>
	<div class="smaller" style="color: {changeLightness(-25, color)}">
		<div class="entry">
			<span class="fine">Creator:</span><span class="bold">{creator}</span>
		</div>
		<div class="entry">
			<span class="fine">Year:</span><span class="bold">{year}</span>
		</div>
		{#if link}
			<a href={link} target="_blank" rel="external">
				<LinkIcon size="sm" fill={changeLightness(-25, color)} />
			</a>
		{/if}
	</div>
</div>

<div class="temp-bg">
	{@render content()}

	<p class="italic">Review pending.</p>
	<div style="color: {changeLightness(-25, color)}">
		{@render content()}
	</div>
</div>

<style>
	.metadata {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
	}

	.smaller {
		display: flex;
		flex-direction: row;
		gap: 2.5rem;
	}

	.entry {
		height: 100%;
		display: flex;
		gap: 0.5rem;
	}

	.fine {
		font-weight: 300;
	}

	.bold {
		font-weight: bold;
	}

	.temp-bg {
		background: rgba(0, 0, 0, 0.2);
		padding: 1rem;
		border-radius: 0.25rem;
	}
</style>
