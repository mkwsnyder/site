import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { svelteDevtools } from '@sveltejs/vite-devtools-svelte';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
	devtools: { apply: 'serve' },
	plugins: [
		mdsvex({ extensions: ['.svx', '.md'] }),
		svelteDevtools({ inspector: { toggleKeyCombo: 'meta-shift' } }),
		tailwindcss(),
		sveltekit({
			preprocess: [vitePreprocess()],
			extensions: ['.svelte', '.svx', '.md'],
			adapter: adapter(),
		}),
	],
	server: { fs: { allow: ['md'] } },
});
