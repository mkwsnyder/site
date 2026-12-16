import { imageSize } from 'image-size';
import type { GalleryMeta } from '#lib/types.ts';
import { fetchMarkdownPages } from '#lib/utils.ts';

// NOTE: all this nonsense is to get the width and height of the images. It runs on build. However, the dev server runs this code every time, so
// 	it caches the sizes to make dev work easier.

const sizes = new Map<string, { width: number; height: number }>();

export async function load({ fetch }) {
	const pages = await fetchMarkdownPages<GalleryMeta>('gallery');

	const gallery = await Promise.all(
		pages.map(async (page) => {
			let size = sizes.get(page.image);
			if (!size) {
				const bytes = new Uint8Array(await (await fetch(page.image)).arrayBuffer());
				size = imageSize(bytes);
				sizes.set(page.image, size);
			}
			return { ...page, width: size.width, height: size.height };
		}),
	);

	return { gallery: gallery.sort((a, b) => +new Date(b.date) - +new Date(a.date)) };
}
