import { describe, expect, test } from "bun:test";
import { BOOK_INFO } from "../src/data/books.ts";
import { entityById } from "../src/data/entities/index.ts";
import {
	DIASPORA,
	END,
	HISTORY_BOOKS,
	HISTORY_ERAS,
	HISTORY_EVENTS,
	JUDAH,
	NORTH,
	PEOPLE,
	POWERS,
	SAMARITANS,
	START,
} from "../src/data/history.ts";
import {
	chipWidth,
	estimate,
	historyYear,
	LINE,
	layoutHistory,
	ROW,
	scaleY,
} from "../src/lib/history.ts";
import { parseHash } from "../src/lib/route.ts";

/** Positions are sums of fractions; allow for rounding. */
const EPS = 1e-6;

describe("history route", () => {
	test("#/history opens the history page", () => {
		expect(parseHash("#/history", 28)).toEqual({ kind: "history" });
	});
});

describe("history data", () => {
	test("events run in order, inside the timeline", () => {
		for (let i = 1; i < HISTORY_EVENTS.length; i++)
			expect(
				HISTORY_EVENTS[i]!.year,
				HISTORY_EVENTS[i]!.label,
			).toBeGreaterThanOrEqual(HISTORY_EVENTS[i - 1]!.year);
		expect(HISTORY_EVENTS[0]!.year).toBeGreaterThanOrEqual(START);
		expect(HISTORY_EVENTS.at(-1)!.year).toBeLessThanOrEqual(END);
	});

	test("events link only to entries that exist", () => {
		for (const e of HISTORY_EVENTS)
			if (e.entityId)
				expect(entityById.has(e.entityId), e.entityId).toBe(true);
	});

	test("books end after they start, and before the timeline ends", () => {
		for (const b of HISTORY_BOOKS) {
			expect(b.to, b.name).toBeGreaterThanOrEqual(b.from);
			expect(b.from, b.name).toBeLessThanOrEqual(END);
		}
	});

	test("the main line runs without gaps, and the branches leave it", () => {
		const main = [...PEOPLE, ...JUDAH];
		expect(main[0]!.from).toBe(START);
		expect(main.at(-1)!.to).toBe(END);
		for (let i = 1; i < main.length; i++)
			expect(main[i]!.from, main[i]!.label).toBe(main[i - 1]!.to);
		expect(NORTH.from).toBe(PEOPLE.at(-1)!.to);
		expect(SAMARITANS.from).toBe(NORTH.to);
		expect(JUDAH.some((s) => s.from === DIASPORA.from)).toBe(true);
	});

	test("eras cover the timeline end to end", () => {
		expect(HISTORY_ERAS[0]!.from).toBe(START);
		expect(HISTORY_ERAS.at(-1)!.to).toBe(END);
		for (let i = 1; i < HISTORY_ERAS.length; i++)
			expect(HISTORY_ERAS[i]!.from).toBe(HISTORY_ERAS[i - 1]!.to);
	});

	test("every book has a summary and an author tab, linking only to entries that exist", () => {
		for (const b of HISTORY_BOOKS) {
			const info = BOOK_INFO[b.name];
			expect(info, b.name).toBeDefined();
			expect(info!.summary.length, b.name).toBeGreaterThan(0);
			expect(
				info!.authors.length > 0 || !!info!.unnamed,
				b.name,
			).toBe(true);
			for (const a of info!.authors)
				if (a.id) expect(entityById.has(a.id), a.id).toBe(true);
		}
		const names = new Set(HISTORY_BOOKS.map((b) => b.name));
		for (const name of Object.keys(BOOK_INFO))
			expect(names.has(name), name).toBe(true);
	});

	test("powers do not overlap one another", () => {
		for (let i = 1; i < POWERS.length; i++)
			expect(POWERS[i]!.from).toBeGreaterThanOrEqual(POWERS[i - 1]!.to);
	});
});

describe("history layout", () => {
	test("the scale runs down the page", () => {
		const y = scaleY(0, 1);
		expect(y(-1000)).toBeGreaterThan(y(-2000));
		expect(y(70)).toBeGreaterThan(y(1));
		// Later centuries get more room.
		expect(y(-100) - y(-200)).toBeGreaterThan(y(-1900) - y(-2000));
	});

	for (const [name, narrow, width] of [
		["wide", false, 960],
		["two book columns", false, 880],
		["one book column", false, 720],
		["books in the text", false, 600],
		["narrow", true, 340],
		["wider phone", true, 520],
	] as const) {
		const L = layoutHistory(
			narrow,
			{ year: 28, label: "Matthew 4" },
			width,
		);
		const booksApart = !L.booksInText;

		test(`${name}: every event and book is placed once`, () => {
			expect(L.events.map((e) => e.index).sort((a, b) => a - b)).toEqual(
				HISTORY_EVENTS.map((_, i) => i),
			);
			expect(L.books.map((b) => b.index).sort((a, b) => a - b)).toEqual(
				HISTORY_BOOKS.map((_, i) => i),
			);
		});

		test(`${name}: labels never sit above their dot`, () => {
			for (const e of L.events)
				expect(e.labelY, e.event.label).toBeGreaterThanOrEqual(e.y);
		});

		test(`${name}: lines of text in a column never overlap`, () => {
			const textCol = [
				...L.labels.map((l) => l.labelY),
				...L.events.map((e) => e.labelY),
				...(L.here ? [L.here.labelY] : []),
				...(booksApart ? [] : L.books.map((b) => b.labelY)),
			].sort((a, b) => a - b);
			for (let i = 1; i < textCol.length; i++)
				expect(textCol[i]! - textCol[i - 1]!).toBeGreaterThanOrEqual(
					ROW - EPS,
				);
			if (booksApart) {
				const byCol = new Map<number, number[]>();
				for (const b of L.books)
					byCol.set(b.x, [...(byCol.get(b.x) ?? []), b.labelY]);
				for (const ys of byCol.values()) {
					ys.sort((a, b) => a - b);
					for (let i = 1; i < ys.length; i++)
						expect(ys[i]! - ys[i - 1]!).toBeGreaterThanOrEqual(
							22 - EPS,
						);
				}
			}
		});

		test(`${name}: a wrapped label's second line clears the next label`, () => {
			const col = [
				...L.labels.map((l) => ({ y: l.labelY, lines: 1 })),
				...L.events.map((e) => ({
					y: e.labelY,
					lines: e.rest ? 2 : 1,
				})),
				...(L.here ? [{ y: L.here.labelY, lines: 1 }] : []),
				...(booksApart
					? []
					: L.books.map((b) => ({ y: b.labelY, lines: 1 }))),
			].sort((a, b) => a.y - b.y);
			for (let i = 1; i < col.length; i++)
				expect(col[i]!.y - col[i - 1]!.y).toBeGreaterThanOrEqual(
					ROW + (col[i - 1]!.lines - 1) * LINE - EPS,
				);
		});

		test(`${name}: every line of an event fits beside the line`, () => {
			const max =
				(L.booksInText ? L.width - 6 : L.cols.book - 14) - L.cols.text;
			for (const e of L.events) {
				const lines = [
					`${historyYear(e.event.year)} ${e.first}`,
					...(e.rest ? [e.rest] : []),
				];
				for (const line of lines)
					expect(
						estimate(line, !!e.event.major),
						line,
					).toBeLessThanOrEqual(max);
			}
		});

		test(`${name}: book chips never touch and stay inside`, () => {
			const chips = L.books.map((b) => ({
				name: b.book.name,
				x0: b.x,
				x1: b.x + chipWidth(b.book.name),
				y: b.labelY,
			}));
			for (const a of chips) {
				expect(a.x1, a.name).toBeLessThanOrEqual(L.width);
				for (const b of chips)
					if (a !== b && Math.abs(a.y - b.y) < 20)
						expect(
							a.x1 <= b.x0 || b.x1 <= a.x0,
							`${a.name} / ${b.name}`,
						).toBe(true);
			}
		});

		test(`${name}: everything fits inside the chart`, () => {
			const ys = [
				...L.events.map((e) => e.labelY),
				...L.books.map((b) => b.labelY),
				L.laterY,
			];
			expect(Math.max(...ys)).toBeLessThan(L.height);
		});
	}

	test("the reader's place is marked only inside the timeline", () => {
		expect(
			layoutHistory(false, { year: 28, label: "x" }).here,
		).toBeDefined();
		expect(
			layoutHistory(false, { year: 120, label: "x" }).here,
		).toBeUndefined();
	});

	test("years read naturally", () => {
		expect(historyYear(-586)).toBe("586 BC");
		expect(historyYear(30)).toBe("AD 30");
	});
});
