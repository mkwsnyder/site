import { fetchMarkdownPage } from '#lib/utils.js';

export async function load({ params }) {
	const { default: content, metadata } = await fetchMarkdownPage('gallery', params.slug);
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
