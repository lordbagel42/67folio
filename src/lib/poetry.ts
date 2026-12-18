import { parse as parseYaml } from 'yaml';

export type PoetryCollection = 'mine' | 'read';

export interface Poem {
	slug: string;
	title: string;
	author: string;
	collection: PoetryCollection;
	/** Position in the whole collection, starting at 1. */
	number: number;
	stanzas: string[];
}

const files = import.meta.glob<string>('/src/content/poetry/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

interface Frontmatter {
	title?: unknown;
	author?: unknown;
	collection?: unknown;
}

function splitFrontmatter(source: string): { data: Frontmatter; body: string } {
	const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
	if (!match) return { data: {}, body: source };
	return { data: (parseYaml(match[1]) ?? {}) as Frontmatter, body: source.slice(match[0].length) };
}

const loaded: Omit<Poem, 'number'>[] = Object.entries(files)
	.sort(([a], [b]) => a.localeCompare(b))
	.map(([path, source]) => {
		const { data, body } = splitFrontmatter(source);
		if (typeof data.title !== 'string' || !data.title.trim()) {
			throw new Error(`${path}: add a title to the frontmatter`);
		}
		if (typeof data.author !== 'string' || !data.author.trim()) {
			throw new Error(`${path}: add an author to the frontmatter`);
		}
		if (data.collection !== 'mine' && data.collection !== 'read') {
			throw new Error(`${path}: collection must be "mine" or "read"`);
		}
		const slug = path
			.slice(path.lastIndexOf('/') + 1)
			.replace(/\.md$/, '')
			.replace(/^\d+-/, '');
		const stanzas = body
			.trim()
			.replace(/[ \t]+$/gm, '')
			.split(/\n\s*\n/)
			.map((stanza) => stanza.trimEnd())
			.filter(Boolean);
		if (!stanzas.length) throw new Error(`${path}: add the poem below the frontmatter`);
		return {
			slug,
			title: data.title.trim(),
			author: data.author.trim(),
			collection: data.collection,
			stanzas
		};
	});

export const poems: Poem[] = loaded.map((poem, index) => ({ ...poem, number: index + 1 }));

export const poemBySlug = new Map(poems.map((poem) => [poem.slug, poem]));

export const minePoems = poems.filter((poem) => poem.collection === 'mine');

export const readPoems = poems.filter((poem) => poem.collection === 'read');

export function poemNeighbors(slug: string) {
	const index = poems.findIndex((poem) => poem.slug === slug);
	return {
		previous: index > 0 ? poems[index - 1] : undefined,
		next: index >= 0 && index < poems.length - 1 ? poems[index + 1] : undefined
	};
}
