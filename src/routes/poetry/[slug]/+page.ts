import { error } from '@sveltejs/kit';
import { poemBySlug, poemNeighbors, poems } from '#lib/poetry.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => poems.map((poem) => ({ slug: poem.slug }));

export const load: PageLoad = ({ params }) => {
	const poem = poemBySlug.get(params.slug);
	if (!poem) error(404, 'Poem not found');
	const { previous, next } = poemNeighbors(poem.slug);
	return { poem, previous, next, total: poems.length };
};
