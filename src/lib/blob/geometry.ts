// Geometry of the Disruption BLOB, measured from One Stone's v6 artwork (2500 units wide).
// Every shape is a stadium ("pill") or a rectangle; overlaps get their own measured colors.

export const VIEW = { x: 0, y: -150, width: 2500, height: 1525 };

/** Converts a point in blob units to a percentage of the blob's box. */
export const pctX = (x: number) => `${((x - VIEW.x) / VIEW.width) * 100}%`;
export const pctY = (y: number) => `${((y - VIEW.y) / VIEW.height) * 100}%`;
export const pctW = (w: number) => `${(w / VIEW.width) * 100}%`;
export const pctH = (h: number) => `${(h / VIEW.height) * 100}%`;

export const ink = '#231f20';

export const colors = {
	blue: '#36afc5',
	lime: '#d7df23',
	green: '#9cc720',
	teal: '#1e9bae',
	olive: '#8fa03e',
	mustard: '#c6bd16',
	yellow: '#ffdd00',
	yellowGreen: '#b9c500',
	brown: '#a57d2d',
	rust: '#ad5226',
	orangeRed: '#d75731',
	orangeRedDeep: '#d75528',
	red: '#d93334',
	redDeep: '#d93127',
	orange: '#d48b29'
} as const;

/** Horizontal bands of the BLOB: three rows per half, with the Voice row between. */
const row = {
	r1: [162, 342],
	r2: [342, 522],
	r3: [522, 702],
	voice: [702, 827],
	r4: [827, 1007],
	r5: [1007, 1187],
	r6: [1187, 1367]
} as const;

type Band = readonly [number, number];

/** A stadium spanning x0..x1 inside a band; ends are half circles. */
export function pill(x0: number, x1: number, [y0, y1]: Band): string {
	const r = (y1 - y0) / 2;
	return `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`;
}

export function rect(x0: number, x1: number, [y0, y1]: Band): string {
	return `M${x0} ${y0}H${x1}V${y1}H${x0}Z`;
}

/** Shapes used both as fills and as clip paths. */
export const shapes = {
	blueR1: pill(0, 1324, row.r1),
	limeR1: pill(1146, 2479, row.r1),
	blueR3: pill(22, 1256, row.r3),
	limeR3: pill(1077, 2484, row.r3),
	innerTop: pill(475, 1931, row.r3),
	yellowR4: pill(0, 1367, row.r4),
	redR4: pill(1181, 2473, row.r4),
	innerBottom: pill(450, 1967, row.r4),
	deepR4: pill(1181, 1543, row.r4),
	yellowR6: pill(0, 1342, row.r6),
	redR6: pill(1161, 2484, row.r6),
	deepR6: pill(1161, 1371, row.r6)
};

export type ShapeId = keyof typeof shapes;

/** Grows a band by a few units so neighbouring shapes overlap instead of leaving hairline seams. */
const bleed = ([y0, y1]: Band, by = 4): Band => [y0 - by, y1 + by];
/** Thin strips just above and below a band, for bleeding under the pills of the rows next to it. */
const above = ([y0]: Band, by = 4): Band => [y0 - by, y0 + 1];
const below = ([, y1]: Band, by = 4): Band => [y1 - 1, y1 + by];

/**
 * Paint order. `clip` lists shapes the fill is intersected with.
 * Bleed rectangles sit under the pills, only where a pill covers them completely.
 */
export const layers: { d: string; fill: string; clip?: ShapeId[] }[] = [
	// Voice row, painted first so rows 3 and 4 cover its bleed.
	{ d: rect(250, 1249, bleed(row.voice)), fill: colors.yellowGreen },
	{ d: rect(1249, 2150, bleed(row.voice)), fill: colors.mustard },
	{ d: rect(202, 567, bleed(row.voice)), fill: colors.yellow },
	{ d: pill(100, 630, row.voice), fill: colors.yellow },
	{ d: rect(1840, 2337, bleed(row.voice)), fill: colors.lime },
	{ d: pill(1777, 2400, row.voice), fill: colors.lime },

	// Top half: row 2 fills, then the pills of rows 1 and 3.
	{ d: rect(150, 1200, row.r2), fill: colors.blue },
	{ d: rect(180, 1234, above(row.r2)), fill: colors.blue },
	{ d: rect(202, 1166, below(row.r2)), fill: colors.blue },
	{ d: rect(1200, 2350, row.r2), fill: colors.lime },
	{ d: rect(1236, 2389, above(row.r2)), fill: colors.lime },
	{ d: rect(1167, 2394, below(row.r2)), fill: colors.lime },
	{ d: shapes.blueR1, fill: colors.blue },
	{ d: shapes.limeR1, fill: colors.lime },
	{ d: shapes.limeR1, fill: colors.green, clip: ['blueR1'] },
	{ d: shapes.blueR3, fill: colors.blue },
	{ d: shapes.limeR3, fill: colors.lime },
	{ d: shapes.innerTop, fill: colors.teal },
	{ d: shapes.innerTop, fill: colors.mustard, clip: ['limeR3'] },
	{ d: shapes.innerTop, fill: colors.olive, clip: ['limeR3', 'blueR3'] },

	// Bottom half: row 5 fills, then the pills of rows 4 and 6.
	{ d: rect(150, 1250, row.r5), fill: colors.yellow },
	{ d: rect(180, 1277, above(row.r5)), fill: colors.yellow },
	{ d: rect(180, 1252, below(row.r5)), fill: colors.yellow },
	{ d: rect(1250, 2350, row.r5), fill: colors.red },
	{ d: rect(1271, 2383, above(row.r5)), fill: colors.red },
	{ d: rect(1251, 2394, below(row.r5)), fill: colors.red },
	{ d: shapes.yellowR4, fill: colors.yellow },
	{ d: shapes.redR4, fill: colors.red },
	{ d: shapes.innerBottom, fill: colors.yellowGreen },
	{ d: shapes.innerBottom, fill: colors.orangeRed, clip: ['redR4'] },
	{ d: shapes.deepR4, fill: colors.orangeRedDeep, clip: ['innerBottom', 'redR4'] },
	{ d: shapes.yellowR4, fill: colors.rust, clip: ['redR4'] },
	{ d: shapes.yellowR6, fill: colors.yellow },
	{ d: shapes.redR6, fill: colors.red },
	{ d: shapes.deepR6, fill: colors.redDeep, clip: ['redR6'] },
	{ d: shapes.yellowR6, fill: colors.orange, clip: ['redR6'] }
];

/** White gaps between the rows, painted over the fills. */
export const gaps: string[] = [
	pill(-200, 241, row.r2),
	pill(1051, 1387, row.r2),
	pill(2290, 2700, row.r2),
	pill(-200, 293, row.voice),
	pill(2110, 2700, row.voice),
	pill(-200, 208, row.r5),
	pill(1098, 1427, row.r5),
	pill(2264, 2700, row.r5)
];

/** The Voice pill sits on top of everything else. */
export const voicePill = pill(930, 1568, row.voice);

/** A line of text: `x` is its anchor (start, middle or end), `y` its baseline, `width` its exact length. */
export interface TextLine {
	text: string;
	x: number;
	y: number;
	width: number;
	anchor?: 'start' | 'middle' | 'end';
}

export const title = {
	size: 196,
	lines: [
		{ text: 'DISRUPTION', x: 255, y: 137, width: 1245 },
		{ text: 'BLOB', x: 1555, y: 137, width: 521 }
	]
};

export const subtitle = {
	size: 64,
	lines: [
		{ text: 'BOLD LEARNING', x: 2118, y: 63, width: 379 },
		{ text: 'OBJECTIVES', x: 2117, y: 123, width: 286 }
	]
};

/** Big outlined section names. Baselines and widths are for the white letters. */
export const headings = {
	size: 146,
	lines: [
		{ text: 'MINDSET', x: 328, y: 291, width: 640 },
		{ text: 'KNOWLEDGE', x: 1464, y: 291, width: 908 },
		{ text: 'VOICE', x: 1023, y: 812, width: 435 },
		{ text: 'CREATIVITY', x: 222, y: 1320, width: 851 },
		{ text: 'SKILLS', x: 1679, y: 1320, width: 469 }
	]
};

/** "How might we" questions. */
export const questions = {
	size: 38.5,
	lines: [
		{ text: 'HOW MIGHT WE', x: 529, y: 426, width: 239, anchor: 'end' },
		{ text: 'PRACTICE WITH', x: 529, y: 464, width: 236, anchor: 'end' },
		{ text: 'INTENTION?', x: 529, y: 503, width: 184, anchor: 'end' },
		{ text: 'HOW MIGHT WE', x: 1979, y: 401, width: 239 },
		{ text: 'UNDERSTAND', x: 1979, y: 440, width: 205 },
		{ text: 'THE WORLD?', x: 1977, y: 478, width: 196 },
		{ text: 'HOW MIGHT WE EXPRESS OURSELVES', x: 959, y: 874, width: 565 },
		{ text: 'WITH CONFIDENCE?', x: 1088, y: 912, width: 305 },
		{ text: 'HOW MIGHT WE', x: 529, y: 1042, width: 239, anchor: 'end' },
		{ text: 'APPROACH', x: 528, y: 1080, width: 166, anchor: 'end' },
		{ text: 'CHALLENGES?', x: 529, y: 1119, width: 213, anchor: 'end' },
		{ text: 'HOW MIGHT WE', x: 1979, y: 1071, width: 239 },
		{ text: 'DEVELOP TOOLS', x: 1979, y: 1110, width: 247 },
		{ text: 'FOR LIFE?', x: 1979, y: 1149, width: 145 }
	] satisfies TextLine[]
};

/** Competency words: left columns start at x 561, right columns end at x 1953. */
export const competencyText = {
	capHeight: 32,
	size: 44.7,
	pitch: 54.2,
	columns: {
		mindset: { x: 561, top: 347, align: 'start' },
		knowledge: { x: 1953, top: 347, align: 'end' },
		creativity: { x: 561, top: 875, align: 'start' },
		skills: { x: 1953, top: 875, align: 'end' }
	},
	/** Measured widths, in the order of `sections` in competencies.ts. */
	widths: {
		mindset: [207, 104, 379, 219, 349, 268],
		knowledge: [226, 196, 413, 515, 446, 539],
		creativity: [242, 239, 207, 231, 275, 379],
		skills: [186, 268, 272, 397, 316, 436]
	}
} as const;
