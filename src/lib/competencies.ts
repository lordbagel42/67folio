export type SectionId = 'mindset' | 'knowledge' | 'creativity' | 'skills';

export interface Section {
	id: SectionId;
	name: string;
	question: string;
	/** Main color of the section in the BLOB. */
	color: string;
	competencies: string[];
}

export const sections: Section[] = [
	{
		id: 'mindset',
		name: 'Mindset',
		question: 'How might we practice with intention?',
		color: '#36afc5',
		competencies: ['Empathy', 'Grit', 'Desire to Grow', 'Altruism', 'Vulnerability', 'Reflection']
	},
	{
		id: 'knowledge',
		name: 'Knowledge',
		question: 'How might we understand the world?',
		color: '#d7df23',
		competencies: [
			'Research',
			'Writing',
			'Critical Reading',
			'Applied Mathematics',
			'Scientific Inquiry',
			'Information Literacy'
		]
	},
	{
		id: 'creativity',
		name: 'Creativity',
		question: 'How might we approach challenges?',
		color: '#ffdd00',
		competencies: [
			'Curiosity',
			'Synthesis',
			'Ideation',
			'Iteration',
			'Risk Taking',
			'Collaboration'
		]
	},
	{
		id: 'skills',
		name: 'Skills',
		question: 'How might we develop tools for life?',
		color: '#d93334',
		competencies: [
			'Passion',
			'Leadership',
			'Ownership',
			'Communication',
			'Management',
			'Critical Thinking'
		]
	}
];

export interface Competency {
	slug: string;
	name: string;
	section: Section;
	/** Row within its section's column, 0 to 5. */
	index: number;
}

export const slugify = (name: string) => name.toLowerCase().replaceAll(' ', '-');

export const competencies: Competency[] = sections.flatMap((section) =>
	section.competencies.map((name, index) => ({ slug: slugify(name), name, section, index }))
);

export const competencyBySlug = new Map(competencies.map((c) => [c.slug, c]));
