import type { Picture } from '@sveltejs/enhanced-img';
import { Lexer, Parser, type Token, type Tokens } from 'marked';
import { parse as parseYaml } from 'yaml';
import { competencyBySlug } from '#lib/competencies.ts';

/**
 * Experiences live in src/content/<competency-slug>/<name>.md. Each file is one card
 * in that competency's page; files are ordered by name. Images sit next to the
 * Markdown and are referenced relatively, like ![A robot](./robot.jpg).
 */
const files = import.meta.glob<string>(['/src/content/*/*.md', '!/src/content/poetry/*.md'], {
	eager: true,
	query: '?raw',
	import: 'default'
});

const images = import.meta.glob<Picture>(
	[
		'/src/content/*/*.{avif,gif,heif,jpeg,jpg,png,tiff,webp}',
		'!/src/content/poetry/*.{avif,gif,heif,jpeg,jpg,png,tiff,webp}'
	],
	{ eager: true, query: { enhanced: true, w: '1600;1000;600' }, import: 'default' }
);

export interface ContentImage {
	picture: Picture;
	alt: string;
}

/** A Markdown block: rendered HTML, or a paragraph that holds only images. */
export type Block = { kind: 'html'; html: string } | { kind: 'images'; images: ContentImage[] };

export interface Experience {
	id: string;
	title: string;
	date?: string;
	blocks: Block[];
}

interface Frontmatter {
	title?: string;
	date?: string | Date;
}

function splitFrontmatter(source: string): { data: Frontmatter; body: string } {
	const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
	if (!match) return { data: {}, body: source };
	return { data: (parseYaml(match[1]) ?? {}) as Frontmatter, body: source.slice(match[0].length) };
}

function resolveImage(dir: string, href: string, file: string): Picture {
	const path = new URL(href, `file://${dir}/`).pathname;
	const picture = images[path];
	if (!picture) throw new Error(`${file}: image ${href} not found at ${path}`);
	return picture;
}

const isImageOnly = (token: Token): token is Tokens.Paragraph =>
	token.type === 'paragraph' &&
	(token as Tokens.Paragraph).tokens.every(
		(t) => t.type === 'image' || (t.type === 'text' && !t.raw.trim()) || t.type === 'br'
	);

function toBlocks(markdown: string, dir: string, file: string): Block[] {
	const blocks: Block[] = [];
	for (const token of Lexer.lex(markdown)) {
		if (token.type === 'space') continue;
		if (isImageOnly(token)) {
			blocks.push({
				kind: 'images',
				images: token.tokens
					.filter((t): t is Tokens.Image => t.type === 'image')
					.map((t) => ({ picture: resolveImage(dir, t.href, file), alt: t.text }))
			});
		} else {
			blocks.push({ kind: 'html', html: Parser.parse([token]) });
		}
	}
	return blocks;
}

function formatDate(date: string | Date | undefined) {
	if (!date) return undefined;
	const value = typeof date === 'string' ? new Date(date) : date;
	return value.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

const experiences = new Map<string, Experience[]>();

for (const [path, source] of Object.entries(files).sort(([a], [b]) => a.localeCompare(b))) {
	const dir = path.slice(0, path.lastIndexOf('/'));
	const slug = dir.slice(dir.lastIndexOf('/') + 1);
	if (!competencyBySlug.has(slug)) {
		throw new Error(
			`${path}: "${slug}" is not a competency. Use one of: ${[...competencyBySlug.keys()].join(', ')}`
		);
	}
	const { data, body } = splitFrontmatter(source);
	if (!data.title) throw new Error(`${path}: add a title to the frontmatter`);
	const list = experiences.get(slug) ?? [];
	list.push({
		id: path,
		title: data.title,
		date: formatDate(data.date),
		blocks: toBlocks(body, dir, path)
	});
	experiences.set(slug, list);
}

export const experiencesFor = (slug: string): Experience[] => experiences.get(slug) ?? [];
