<script lang="ts">
	import type { FavoriteMeta } from '#lib/types.ts';
	import LinkIcon from '#lib/components/icons/LinkIcon.svelte';

	let { name, description, creator, year, link, placement, image, content }: FavoriteMeta =
		$props();
</script>

<div class="metadata inter">
	<h3>{name}</h3>
	<div class="smaller">
		<div class="entry">
			<span class="fine">Creator:</span><span class="bold">{creator}</span>
		</div>
		<div class="entry">
			<span class="fine">Year:</span><span class="bold">{year}</span>
		</div>
		{#if link}
			<!-- <div class="entry"> -->
			<a href={link} target="_blank" rel="external">
				<LinkIcon size="sm" />
				<!-- </div> -->
			</a>
		{/if}
	</div>
</div>

<div class="temp-bg">
	{@render content()}

	<p class="italic">Review pending.</p>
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
