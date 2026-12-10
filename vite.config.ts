import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { svelteDevtools } from '@sveltejs/vite-devtools-svelte';

export default defineConfig({
	devtools: { apply: 'serve' },
	plugins: [
		mdsvex({ extensions: ['.svx', '.md'] }),
		svelteDevtools({ inspector: { toggleKeyCombo: 'meta-shift' } }),
		sveltekit({
			preprocess: [vitePreprocess()],
			extensions: ['.svelte', '.svx', '.md'],
			adapter: adapter(),
		}),
	],
	server: { fs: { allow: ['md'] } },
});
