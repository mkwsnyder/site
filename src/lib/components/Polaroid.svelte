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
	class="flex flex-col p-2 gap-2 bg-white shadow-md hover:shadow-xl transition-shadow {className}"
	{...rest}
>
	<img class="aspect-square w-full object-cover bg-black" {src} {alt} />

	<span class=" text-black content-end caveat text-lg md:text-2xl">
		{text}
	</span>
</div>
