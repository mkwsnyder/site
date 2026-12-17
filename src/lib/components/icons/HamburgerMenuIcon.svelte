<script lang="ts">
	import { type IconProps, iconSize } from '#lib/icon.ts';

	let { alt = 'Menu Icon', size, ...rest }: IconProps = $props();
	const { width, height } = $derived(iconSize(size));
</script>

<!-- <svg
	{width}
	{height}
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 384 512"
	fill="#e8eaed"
	{...rest}
>
	<title>{alt}</title>
	<!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
<!-- <path
		d="M0 188.6C0 84.4 86 0 192 0S384 84.4 384 188.6c0 119.3-120.2 262.3-170.4 316.8-11.8 12.8-31.5 12.8-43.3 0-50.2-54.5-170.4-197.5-170.4-316.8zM192 256a64 64 0 1 0 0-128 64 64 0 1 0 0 128z"
	/>
</svg> -->

<svg
	{width}
	{height}
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 448 512"
	fill="#e8eaed"
	{...rest}
>
	<title>{alt}</title>
	<!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
	<path
		d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"
	/></svg
>
