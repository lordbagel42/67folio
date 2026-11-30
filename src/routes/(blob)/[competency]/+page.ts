import { error } from '@sveltejs/kit';
import { competencies, competencyBySlug } from '#lib/competencies.ts';
import { experiencesFor } from '#lib/content.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => competencies.map((c) => ({ competency: c.slug }));

export const load: PageLoad = ({ params }) => {
	const competency = competencyBySlug.get(params.competency);
	if (!competency) error(404, 'Not found');
	return { competency, experiences: experiencesFor(competency.slug) };
};
