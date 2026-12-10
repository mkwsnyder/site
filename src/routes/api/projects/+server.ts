import type { Project } from '#lib/types.ts';
import { fetchMarkdownPages } from '#lib/utils.ts';

export const GET = async () => {
	const allProjects = await fetchMarkdownPages<Project>('projects');

	const sortedProjects = allProjects.sort((a, b) => {
		return Date.parse(b.date) - Date.parse(a.date);
	});

	return Response.json(sortedProjects);
};
