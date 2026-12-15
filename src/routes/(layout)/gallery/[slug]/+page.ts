import { type GalleryMeta } from '#lib/types.js';
import { fetchMarkdownPage } from '#lib/utils.js';

export async function load({ params }) {
	const { content, metadata } = await fetchMarkdownPage<GalleryMeta>('gallery', params.slug);
	const { name, altText, date, location, image } = metadata;

	return {
		content,
		name,
		altText,
		date,
		location,
		image,
		slug: params.slug,
	};
}
