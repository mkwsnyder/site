<script lang="ts">
	interface Props {
		src: string;
		alt: string;
		text?: string;
		class?: string;
	}

	const { src, alt, text, class: className, ...rest }: Props = $props();
</script>

<div
	class="flex flex-col p-2 bg-white shadow-md hover:shadow-xl transition-shadow {className}"
	{...rest}
>
	<img class="aspect-square w-full object-cover" {src} {alt} />

	<span class="h-10 text-black content-end caveat text-3xl">
		{text}
	</span>
</div>
