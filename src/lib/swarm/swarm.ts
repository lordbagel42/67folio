import type { Attachment } from 'svelte/attachments';
import './swarm.css';

/**
 * A swarm of multiplayer-style cursors that builds an element in front of you: one cursor
 * drags out the element's box, then the others drag out each image and text block, fill
 * in the images and type the text. Inspired by Joel Califa's Swarm site.
 *
 * Mark images with `data-swarm-media`. Text blocks (headings, paragraphs, list items) are
 * found automatically. Clicking or pressing a key finishes the build at once.
 */

const COLORS = ['#36afc5', '#e0328f', '#ffb800', '#7a5af8', '#1fb26b', '#ff6a3d'];
const TEXT_BLOCKS = 'h1, h2, h3, h4, h5, h6, p, li, blockquote, pre, time';

type Mode = 'arrow' | 'cross' | 'text';
type Box = { x: number; y: number; w: number; h: number };

const ICONS: Record<Mode, string> = {
	arrow:
		'<svg viewBox="0 0 24 24" width="24" height="24"><path d="M4 2.5v16.6l4.4-4.2 2.9 6.4 3-1.3-2.9-6.3h6.1z" fill="var(--c)" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>',
	cross:
		'<svg viewBox="0 0 24 24" width="24" height="24" style="translate:-12px -12px"><path d="M12 3v18M3 12h18" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M12 3v18M3 12h18" stroke="#111" stroke-width="1.6" stroke-linecap="round"/></svg>',
	text: '<svg viewBox="0 0 24 24" width="24" height="24" style="translate:-12px -12px"><path d="M9 4c2 0 3 1 3 2v12c0 1-1 2-3 2m6-16c-2 0-3 1-3 2v12c0 1 1 2 3 2" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M9 4c2 0 3 1 3 2v12c0 1-1 2-3 2m6-16c-2 0-3 1-3 2v12c0 1 1 2 3 2" fill="none" stroke="#111" stroke-width="1.6" stroke-linecap="round"/></svg>'
};

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function tween(ms: number, signal: AbortSignal, frame: (t: number) => void): Promise<void> {
	return new Promise((resolve) => {
		const start = performance.now();
		const step = (now: number) => {
			const t = signal.aborted ? 1 : Math.min(1, (now - start) / ms);
			frame(t);
			if (t < 1) requestAnimationFrame(step);
			else resolve();
		};
		if (signal.aborted) step(start);
		else requestAnimationFrame(step);
	});
}

const sleep = (ms: number, signal: AbortSignal) => tween(ms, signal, () => {});

function boxOf(el: Element): Box {
	const r = el.getBoundingClientRect();
	return { x: r.left, y: r.top, w: r.width, h: r.height };
}

function div(className: string, parent: HTMLElement): HTMLDivElement {
	const el = document.createElement('div');
	el.className = className;
	parent.append(el);
	return el;
}

class Cursor {
	el: HTMLDivElement;
	x: number;
	y: number;
	mode: Mode | undefined;

	constructor(layer: HTMLElement, color: string, x: number, y: number) {
		this.el = div('swarm-cursor', layer);
		this.el.style.setProperty('--c', color);
		this.x = x;
		this.y = y;
		this.set(x, y);
		this.setMode('arrow');
	}

	set(x: number, y: number) {
		this.x = x;
		this.y = y;
		this.el.style.translate = `${x}px ${y}px`;
	}

	setMode(mode: Mode) {
		if (mode === this.mode) return;
		this.mode = mode;
		this.el.innerHTML = ICONS[mode];
	}

	/** Glides to a point along a gentle curve. */
	async move(x: number, y: number, signal: AbortSignal) {
		const { x: x0, y: y0 } = this;
		const dist = Math.hypot(x - x0, y - y0);
		const bend = (Math.random() - 0.5) * dist * 0.35;
		const nx = -(y - y0) / (dist || 1);
		const ny = (x - x0) / (dist || 1);
		const cx = (x0 + x) / 2 + nx * bend;
		const cy = (y0 + y) / 2 + ny * bend;
		await tween(clamp(160 + dist * 0.55, 220, 720), signal, (t) => {
			const e = easeInOut(t);
			const a = (1 - e) ** 2;
			const b = 2 * (1 - e) * e;
			const c = e * e;
			this.set(a * x0 + b * cx + c * x, a * y0 + b * cy + c * y);
		});
	}

	/** Drags out a selection box over `box`, with a live size badge. */
	async drag(layer: HTMLElement, box: Box, signal: AbortSignal): Promise<HTMLDivElement> {
		await this.move(box.x, box.y, signal);
		this.setMode('cross');
		const selection = div('swarm-selection', layer);
		selection.style.setProperty('--c', this.el.style.getPropertyValue('--c'));
		const badge = div('swarm-badge', selection);
		await tween(clamp(220 + (box.w + box.h) * 0.35, 260, 620), signal, (t) => {
			const e = easeOut(t);
			const w = box.w * e;
			const h = box.h * e;
			Object.assign(selection.style, {
				translate: `${box.x}px ${box.y}px`,
				width: `${w}px`,
				height: `${h}px`
			});
			badge.textContent = `${Math.round(w)} × ${Math.round(h)}`;
			this.set(box.x + w, box.y + h);
		});
		return selection;
	}
}

/** Hides a text block's characters without changing its layout, then types them back in. */
class Typewriter {
	private parts: { node: Text; ghost: HTMLSpanElement; text: string }[] = [];

	constructor(el: Element) {
		const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
		const nodes: Text[] = [];
		for (let n = walker.nextNode(); n; n = walker.nextNode()) {
			if ((n as Text).data.trim()) nodes.push(n as Text);
		}
		for (const node of nodes) {
			const ghost = document.createElement('span');
			ghost.className = 'swarm-ghost';
			ghost.textContent = node.data;
			this.parts.push({ node, ghost, text: node.data });
			node.after(ghost);
			node.data = '';
		}
	}

	get length() {
		return this.parts.reduce((n, p) => n + p.text.length, 0);
	}

	/** Shows the first `count` characters. */
	show(count: number) {
		let left = count;
		for (const p of this.parts) {
			const k = clamp(left, 0, p.text.length);
			p.node.data = p.text.slice(0, k);
			p.ghost.textContent = p.text.slice(k);
			left -= k;
		}
	}

	/** Where the caret sits after `count` characters. */
	caret(count: number): Box | undefined {
		let left = count;
		for (const p of this.parts) {
			if (left <= p.text.length) {
				const range = document.createRange();
				if (left > 0) {
					range.setStart(p.node, left - 1);
					range.setEnd(p.node, left);
					const rects = range.getClientRects();
					const r = rects[rects.length - 1];
					if (r) return { x: r.right, y: r.top, w: 0, h: r.height };
				}
				const r = p.ghost.getClientRects()[0];
				return r && { x: r.left, y: r.top, w: 0, h: r.height };
			}
			left -= p.text.length;
		}
	}

	restore() {
		for (const p of this.parts) {
			p.node.data = p.text;
			p.ghost.remove();
		}
		this.parts = [];
	}
}

type Task =
	{ kind: 'media'; el: HTMLElement } | { kind: 'text'; el: HTMLElement; typer: Typewriter };

export interface SwarmOptions {
	/** Milliseconds to wait before the swarm arrives. */
	delay?: number;
	/** Where cursors come from, in viewport coordinates. Defaults to the top centre. */
	origin?: () => { x: number; y: number };
}

/** Svelte attachment: `<article {@attach swarm()}>`. */
export function swarm(options: SwarmOptions = {}): Attachment<HTMLElement> {
	return (root) => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const controller = new AbortController();
		const { signal } = controller;

		// Hide everything the swarm will build.
		root.dataset.swarm = 'pending';
		const media = [...root.querySelectorAll<HTMLElement>('[data-swarm-media]')];
		const textEls = [...root.querySelectorAll<HTMLElement>(TEXT_BLOCKS)].filter(
			(el) => !el.parentElement?.closest(TEXT_BLOCKS) && !el.closest('[data-swarm-media]')
		);
		for (const el of [...media, ...textEls]) el.dataset.swarmHidden = '';
		const tasks: Task[] = [
			...media.map((el) => ({ kind: 'media' as const, el })),
			...textEls.map((el) => ({ kind: 'text' as const, el, typer: new Typewriter(el) }))
		].sort((a, b) =>
			a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
		);

		const stage = root.closest<HTMLElement>('[data-swarm-stage]') ?? document.body;
		const layer = div('swarm-layer', stage);

		const finish = () => controller.abort();
		stage.addEventListener('pointerdown', finish, { signal });
		stage.addEventListener('keydown', finish, { signal });

		async function runText(cursor: Cursor, task: Extract<Task, { kind: 'text' }>) {
			const selection = await cursor.drag(layer, boxOf(task.el), signal);
			selection.classList.add('is-text');
			cursor.setMode('text');
			delete task.el.dataset.swarmHidden;
			const caret = div('swarm-caret', layer);
			caret.style.setProperty('--c', cursor.el.style.getPropertyValue('--c'));
			const total = task.typer.length;
			const slow = /^H\d$/.test(task.el.tagName) ? 2.2 : 1;
			await tween(clamp(total * 11 * slow, 260, 1500), signal, (t) => {
				const count = Math.round(total * t);
				task.typer.show(count);
				const at = task.typer.caret(count);
				if (!at) return;
				Object.assign(caret.style, {
					translate: `${at.x}px ${at.y}px`,
					height: `${at.h}px`
				});
				cursor.set(at.x + 2, at.y + at.h * 0.6);
			});
			task.typer.restore();
			caret.remove();
			selection.classList.add('is-done');
			setTimeout(() => selection.remove(), 300);
		}

		async function runMedia(cursor: Cursor, task: Extract<Task, { kind: 'media' }>) {
			const selection = await cursor.drag(layer, boxOf(task.el), signal);
			selection.classList.add('is-placeholder');
			cursor.setMode('arrow');
			await sleep(140, signal);
			delete task.el.dataset.swarmHidden;
			task.el.dataset.swarmReveal = '';
			await sleep(560, signal);
			delete task.el.dataset.swarmReveal;
			selection.classList.add('is-done');
			setTimeout(() => selection.remove(), 300);
		}

		async function build() {
			await sleep(options.delay ?? 0, signal);
			const origin = options.origin?.() ?? { x: innerWidth / 2, y: 0 };
			const count = clamp(Math.ceil(tasks.length / 2), 2, 5);
			const cursors = Array.from(
				{ length: count },
				(_, i) =>
					new Cursor(
						layer,
						COLORS[i % COLORS.length],
						origin.x + (i - count / 2) * 18,
						origin.y + (i % 2) * 14
					)
			);

			// The first cursor draws the card; the rest follow it in.
			const others = cursors
				.slice(1)
				.map((c, i) =>
					c.move(
						root.getBoundingClientRect().left + 40 + i * 30,
						root.getBoundingClientRect().top - 10,
						signal
					)
				);
			const outline = await cursors[0].drag(layer, boxOf(root), signal);
			root.dataset.swarm = 'drawn';
			outline.classList.add('is-done');
			setTimeout(() => outline.remove(), 300);
			await Promise.all(others);

			const queue = [...tasks];
			await Promise.all(
				cursors.map(async (cursor) => {
					for (let task = queue.shift(); task; task = queue.shift()) {
						if (task.kind === 'text') await runText(cursor, task);
						else await runMedia(cursor, task);
					}
					cursor.el.classList.add('is-leaving');
				})
			);
			await sleep(400, signal);
		}

		function cleanup() {
			controller.abort();
			for (const task of tasks) {
				if (task.kind === 'text') task.typer.restore();
				delete task.el.dataset.swarmHidden;
				delete task.el.dataset.swarmReveal;
			}
			delete root.dataset.swarm;
			layer.remove();
		}

		void build().then(cleanup);
		return cleanup;
	};
}
