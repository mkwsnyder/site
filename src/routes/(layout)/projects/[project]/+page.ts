import { type Project } from '#lib/types.js';
import { fetchMarkdownPage } from '#lib/utils.ts';

export async function load({ params }) {
	const { content, metadata } = await fetchMarkdownPage<Project>('projects', params.project);
	const { name, date, madeWith, description, status, type, url, github } = metadata;

	return {
		content,
		name,
		date,
		madeWith,
		description,
		status,
		type,
		url,
		github,
		slug: params.project,
	};
}
