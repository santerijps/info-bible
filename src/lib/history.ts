/**
 * Lays out the history chart: one line down the page that splits into two
 * kingdoms, with events beside it and books in their own column. Pure, so it
 * can be tested; History.tsx draws what this returns.
 */
import {
	DIASPORA,
	END,
	HISTORY_BOOKS,
	HISTORY_ERAS,
	HISTORY_EVENTS,
	type HistoryBook,
	type HistoryEra,
	type HistoryEvent,
	JUDAH,
	NORTH,
	PEOPLE,
	POWERS,
	type Power,
	SAMARITANS,
	START,
	type Strand,
	UNDATED,
} from "../data/history.ts";

/**
 * Later, busier centuries get more room: px per year in each part, before
 * the overall zoom. The chart marks where the scale changes.
 */
export const SCALE_PARTS: [from: number, to: number, perYear: number][] = [
	[-2100, -1000, 0.7],
	[-1000, -200, 2.6],
	[-200, 80, 5.4],
];

export function scaleY(top: number, zoom: number) {
	return (year: number) => {
		let at = top;
		for (const [a, b, p] of SCALE_PARTS) {
			if (year <= b) return at + (Math.max(year, a) - a) * p * zoom;
			at += (b - a) * p * zoom;
		}
		return at;
	};
}

/** Lines of text never sit closer than this, in px. */
export const ROW = 18;

export interface Columns {
	/** The powers rail, at the left edge. */
	rail: number;
	railWidth: number;
	main: number;
	north: number;
	diaspora: number;
	/** Where event text starts. */
	text: number;
	/** Where book chips start; on narrow screens, in the event column. */
	book: number;
	/** Gap between book columns, if there are two. */
	bookStep: number;
}

export interface PlacedEvent {
	event: HistoryEvent;
	index: number;
	/** Where the dot sits on its line. */
	x: number;
	y: number;
	/** Baseline of the label, pushed down so labels never overlap. */
	labelY: number;
}
export interface PlacedBook {
	book: HistoryBook;
	index: number;
	x: number;
	labelY: number;
}
export interface PlacedLabel {
	text: string;
	labelY: number;
	kind: "strand" | "era" | "undated";
	/** For undated items: where the dot sits. */
	y?: number;
}
export interface PlacedStrand {
	strand: Strand;
	x: number;
	y0: number;
	y1: number;
	kind: "main" | "north" | "thin";
}

export interface HistoryLayout {
	width: number;
	height: number;
	narrow: boolean;
	cols: Columns;
	/** Top of the dated part; above it, the undated beginning. */
	top: number;
	y: (year: number) => number;
	eras: { era: HistoryEra; y0: number; y1: number }[];
	ticks: { year: number; y: number }[];
	/** Where the scale changes. */
	breaks: number[];
	powers: { power: Power; y0: number; y1: number }[];
	strands: PlacedStrand[];
	/** The bends where a line leaves the main one. */
	forks: {
		from: [number, number];
		to: [number, number];
		kind: "north" | "thin";
	}[];
	/** Where a line ends: the north in 722, everything in AD 70. */
	ends: [number, number][];
	labels: PlacedLabel[];
	events: PlacedEvent[];
	books: PlacedBook[];
	/** Where the reader is, if given. */
	here?: { y: number; labelY: number; label: string };
	/** Baseline of the note on books written after 70. */
	laterY: number;
}

const TICKS = [-2000, -1500, -1000, -800, -600, -400, -200, -100, 1, 50];

/** Pushes each item down until it is at least `gap` below the one before. */
export function flow<T extends { want: number; gap: number }>(
	items: T[],
): (T & { at: number })[] {
	let last = -Infinity;
	return [...items]
		.sort((a, b) => a.want - b.want)
		.map((it) => {
			const at = Math.max(it.want, last + it.gap);
			last = at;
			return { ...it, at };
		});
}

export function layoutHistory(
	narrow: boolean,
	here?: { year: number; label: string },
): HistoryLayout {
	const zoom = narrow ? 0.36 : 0.42;
	const top = 150;
	const y = scaleY(top, zoom);
	const width = narrow ? 340 : 960;
	const cols: Columns = narrow
		? {
				rail: 2,
				railWidth: 6,
				main: 40,
				north: 26,
				diaspora: 54,
				text: 72,
				book: 82,
				bookStep: 0,
			}
		: {
				rail: 8,
				railWidth: 16,
				main: 300,
				north: 272,
				diaspora: 328,
				text: 360,
				book: 712,
				bookStep: 120,
			};

	const eras = HISTORY_ERAS.map((era) => ({
		era,
		y0: y(era.from),
		y1: y(era.to),
	}));
	const ticks = TICKS.map((year) => ({ year, y: y(year) }));
	const powers = POWERS.map((power) => ({
		power,
		y0: y(power.from),
		y1: y(power.to),
	}));

	// The lines. Bends take 20 years of space on the scale.
	const strands: PlacedStrand[] = [
		...PEOPLE.map((s) => ({
			strand: s,
			x: cols.main,
			y0: y(s.from),
			y1: y(s.to),
			kind: "main" as const,
		})),
		{
			strand: NORTH,
			x: cols.north,
			y0: y(NORTH.from + 30),
			y1: y(NORTH.to),
			kind: "north",
		},
		{
			strand: SAMARITANS,
			x: cols.north,
			y0: y(SAMARITANS.from + 15),
			y1: y(SAMARITANS.to),
			kind: "thin",
		},
		...JUDAH.map((s) => ({
			strand: s,
			x: cols.main,
			y0: y(s.from),
			y1: y(s.to),
			kind: "main" as const,
		})),
		{
			strand: DIASPORA,
			x: cols.diaspora,
			y0: y(DIASPORA.from + 16),
			y1: y(DIASPORA.to),
			kind: "thin",
		},
	];
	const forks: HistoryLayout["forks"] = [
		{
			from: [cols.main, y(NORTH.from)],
			to: [cols.north, y(NORTH.from + 30)],
			kind: "north",
		},
		{
			from: [cols.main, y(DIASPORA.from)],
			to: [cols.diaspora, y(DIASPORA.from + 16)],
			kind: "thin",
		},
	];
	const ends: [number, number][] = [
		[cols.north, y(NORTH.to)],
		[cols.main, y(END)],
	];

	// The text column: undated items, strand and era names, events, and on
	// narrow screens the books too, pushed down so nothing overlaps.
	type Item = { want: number; gap: number; put: (at: number) => void };
	const labels: PlacedLabel[] = [];
	const events: PlacedEvent[] = [];
	const books: PlacedBook[] = [];
	const items: Item[] = [];
	UNDATED.forEach((text, i) => {
		const dot = 44 + i * 28;
		items.push({
			want: dot + 4,
			gap: ROW,
			put: (at) =>
				labels.push({ text, labelY: at, kind: "undated", y: dot }),
		});
	});
	if (narrow)
		for (const { era, y0 } of eras)
			items.push({
				want: y0 - 4,
				gap: 26,
				put: (at) =>
					labels.push({ text: era.name, labelY: at, kind: "era" }),
			});
	for (const s of [...PEOPLE, ...JUDAH])
		items.push({
			want: y(s.from) + 2,
			gap: ROW,
			put: (at) =>
				labels.push({ text: s.label, labelY: at, kind: "strand" }),
		});
	HISTORY_EVENTS.forEach((event, index) => {
		const ey = y(event.year);
		items.push({
			want: ey + 4,
			gap: ROW,
			put: (at) =>
				events.push({
					event,
					index,
					x: event.north ? cols.north : cols.main,
					y: ey,
					labelY: at,
				}),
		});
	});
	let hereOut: HistoryLayout["here"];
	if (here && here.year >= START && here.year <= END) {
		const hy = y(here.year);
		items.push({
			want: hy + 4,
			gap: ROW + 4,
			put: (at) => (hereOut = { y: hy, labelY: at, label: here.label }),
		});
	}
	const bookItems = HISTORY_BOOKS.map((book, index) => ({
		book,
		index,
		want: y(book.from) + 4,
	}));
	if (narrow)
		for (const b of bookItems)
			items.push({
				want: b.want,
				gap: 22,
				put: (at) =>
					books.push({
						book: b.book,
						index: b.index,
						x: cols.book,
						labelY: at,
					}),
			});

	let bottom = 0;
	for (const it of flow(items)) {
		it.put(it.at);
		bottom = Math.max(bottom, it.at);
	}

	// Wide screens: books in two columns of their own, each in the first that is free.
	if (!narrow) {
		const free = [-Infinity, -Infinity];
		for (const b of bookItems.sort((a, b) => a.want - b.want)) {
			let c = free.findIndex((end) => end + 22 <= b.want);
			if (c < 0) c = free[0]! <= free[1]! ? 0 : 1;
			const at = Math.max(b.want, free[c]! + 22);
			free[c] = at;
			books.push({
				book: b.book,
				index: b.index,
				x: cols.book + c * cols.bookStep,
				labelY: at,
			});
			bottom = Math.max(bottom, at);
		}
	}

	const laterY = Math.max(bottom, y(END)) + 44;
	return {
		width,
		height: laterY + 24,
		narrow,
		cols,
		top,
		y,
		eras,
		ticks,
		breaks: [-1000, -200].map(y),
		powers,
		strands,
		forks,
		ends,
		labels,
		events,
		books,
		here: hereOut,
		laterY,
	};
}

/** "2000 BC", "AD 30"; there is no year 0, so 1 is the turn of the eras. */
export function historyYear(year: number): string {
	if (year < 0) return `${-year} BC`;
	if (year === 1) return "BC | AD";
	return `AD ${year}`;
}

export function historySpan(a: number, b: number): string {
	if (a === b) return historyYear(a);
	if (a < 0 && b < 0) return `${-a}–${-b} BC`;
	if (a > 0 && b > 0) return `AD ${a}–${b}`;
	return `${-a} BC – AD ${b}`;
}
