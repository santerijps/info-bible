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
	LATER_BOOKS,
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
	/** The label after the year, on the first line. */
	first: string;
	/** What did not fit on the first line, one LINE below it. */
	rest?: string;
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
	/** Era names sit in the text column, not at the left edge. */
	erasInText: boolean;
	/** Books sit in the text column, not in columns of their own. */
	booksInText: boolean;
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
	/** Baseline of the note on books written after 70, and its lines. */
	laterY: number;
	later: string[];
}

const TICKS = [-2000, -1500, -1000, -800, -600, -400, -200, -100, 1, 50];

/**
 * Pushes each item down until it is at least `gap` below the one before, or
 * below the last line of the one before, if that one has `extra` lines' height.
 */
export function flow<T extends { want: number; gap: number; extra?: number }>(
	items: T[],
): (T & { at: number })[] {
	let last = -Infinity;
	return [...items]
		.sort((a, b) => a.want - b.want)
		.map((it) => {
			const at = Math.max(it.want, last + it.gap);
			last = at + (it.extra ?? 0);
			return { ...it, at };
		});
}

/** From one baseline to the next in a wrapped label. */
export const LINE = 15;

/** How wide a label is drawn, in px; the page measures it with the real font. */
export type Measure = (text: string, bold: boolean) => number;
/** A rough measure, for tests: a little wider than the real font. */
export const estimate: Measure = (text, bold) => text.length * (bold ? 7 : 6.6);

/** Splits text at a space so its first line fits `max`; the rest is the second. */
export function wrap(
	text: string,
	max: number,
	measure: Measure,
	bold = false,
): [string, string?] {
	if (measure(text, bold) <= max) return [text];
	const words = text.split(" ");
	let n = words.length - 1;
	while (n > 1 && measure(words.slice(0, n).join(" "), bold) > max) n--;
	return [words.slice(0, n).join(" "), words.slice(n).join(" ")];
}

/** The full layout's width; wider screens scale it. */
export const WIDE = 960;
/** From this width the full layout is drawn, scaled down a little if need be. */
const FULL_FROM = 900;
/** Below this width the chart takes the phone layout. */
export const MIN_WIDE = 560;
/** Room the event text needs. */
const EVENT_TEXT = 340;

/** A book chip's width: as long as its name. */
export function chipWidth(name: string) {
	return name.length * 6.4 + 24;
}
const WIDEST_CHIP = Math.ceil(
	Math.max(...HISTORY_BOOKS.map((b) => chipWidth(b.name))),
);
/** The step between two book columns, so no chip reaches the next. */
const BOOK_COL = WIDEST_CHIP + 6;

/**
 * The phone layout is drawn at the `available` width, at least 340. From
 * FULL_FROM the full layout is WIDE, scaled to fit. In between the chart is
 * drawn at the `available` width too: era
 * names move into the text column, and the books keep two columns at the
 * right, then one, then join the text column.
 */
export function layoutHistory(
	narrow: boolean,
	here?: { year: number; label: string },
	available = WIDE,
	measure: Measure = estimate,
): HistoryLayout {
	const zoom = narrow ? 0.36 : 0.42;
	const top = 150;
	const y = scaleY(top, zoom);
	const full = !narrow && available >= FULL_FROM;
	// The phone layout is drawn at the width it has too, but never under 340:
	// narrower screens scale it down.
	const width = narrow
		? Math.max(340, Math.round(available))
		: full
			? WIDE
			: Math.round(available);
	const erasInText = !full;
	let cols: Columns;
	if (narrow)
		cols = {
			rail: 2,
			railWidth: 6,
			main: 40,
			north: 26,
			diaspora: 54,
			text: 72,
			book: 82,
			bookStep: 0,
		};
	else if (full)
		cols = {
			rail: 8,
			railWidth: 16,
			main: 300,
			north: 272,
			diaspora: 328,
			text: 360,
			book: 712,
			bookStep: 120,
		};
	else {
		// No era names on the left: the lines move in, next to the year ticks.
		const text = 210;
		// The book columns hug the right edge, the last one wide enough for any chip.
		const room = width - text - EVENT_TEXT - 12 - WIDEST_CHIP;
		const bookCols = room < 0 ? 0 : room < BOOK_COL ? 1 : 2;
		cols = {
			rail: 8,
			railWidth: 16,
			main: 150,
			north: 122,
			diaspora: 178,
			text,
			book:
				bookCols > 0
					? width - WIDEST_CHIP - (bookCols - 1) * BOOK_COL - 2
					: text + 10,
			bookStep: bookCols > 1 ? BOOK_COL : 0,
		};
	}
	const booksInText = narrow || (!full && cols.book === cols.text + 10);
	// How far event text may run: to the edge, or to the book columns.
	const textMax = (booksInText ? width - 6 : cols.book - 14) - cols.text;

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
	type Item = {
		want: number;
		gap: number;
		extra?: number;
		put: (at: number) => void;
	};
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
	if (erasInText)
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
		const year = historyYear(event.year);
		const [line, rest] = wrap(
			`${year} ${event.label}${event.disputed ? " *" : ""}`,
			textMax,
			measure,
			event.major,
		);
		items.push({
			want: ey + 4,
			gap: ROW,
			extra: rest ? LINE : 0,
			put: (at) =>
				events.push({
					event,
					index,
					x: event.north ? cols.north : cols.main,
					y: ey,
					labelY: at,
					first: line.slice(year.length + 1),
					rest,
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
	if (booksInText)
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

	// Wider screens: books in one or two columns of their own, each at its year in
	// the first column that is free, or as soon after as one is. A chip wider than
	// the step between columns must not touch the chip beside it, nor pass the
	// chart's right edge.
	if (!booksInText) {
		const n = cols.bookStep ? 2 : 1;
		const last: ({ at: number; w: number } | undefined)[] = [];
		const fits = (c: number, at: number, w: number) => {
			const end = last[c];
			if (end && end.at + 22 > at) return false;
			if (cols.book + c * cols.bookStep + w > width) return false;
			const beside = last[1 - c];
			if (n < 2 || !beside || at - beside.at >= 20) return true;
			const left = c === 0 ? w : beside.w;
			return left + 4 <= cols.bookStep;
		};
		for (const b of bookItems.sort((a, b) => a.want - b.want)) {
			const w = chipWidth(b.book.name);
			let at = b.want;
			let c = -1;
			while (c < 0) {
				for (let i = 0; i < n && c < 0; i++) if (fits(i, at, w)) c = i;
				if (c < 0) at += 1;
			}
			last[c] = { at, w };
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
	const later = wrap(
		`→ Written after AD 70: ${LATER_BOOKS}`,
		width - 6 - cols.text,
		measure,
	).filter((l): l is string => !!l);
	return {
		width,
		height: laterY + (later.length - 1) * LINE + 24,
		narrow,
		erasInText,
		booksInText,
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
		later,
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
