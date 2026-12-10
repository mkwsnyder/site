import type { FavoriteMeta } from '#lib/types.ts';
import { fetchMarkdownPages } from '#lib/utils.ts';

async function category(name: string) {
	const pages = await fetchMarkdownPages<FavoriteMeta>(`favorites/${name}`, true);

	return pages
		.sort((a, b) => a.placement - b.placement)
		.map((page) => ({ ...page, path: page.path.replace(`/${name}`, '') }));
}

export const load = async () => {
	const [games, books, movies, shows, albums] = await Promise.all([
		category('games'),
		category('books'),
		category('movies'),
		category('shows'),
		category('albums'),
	]);

	return {
		favorites: { games, books, movies, shows, albums },
	};
};
