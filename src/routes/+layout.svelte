<script lang="ts">
	import '#lib/css/reset.css';
	import '#lib/css/app.css';
	import '#lib/css/prism-vsc-dark-plus.css';
	import '#lib/css/tailwind.css';

	let { children } = $props();
</script>

{@render children()}
