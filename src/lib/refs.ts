import { GOSPELS, gospel } from "../data/gospels.ts";

/**
 * A verse position packed as book * 1,000,000 + chapter * 1000 + verse, so
 * ranges compare as numbers, across books too.
 */
export type VerseKey = number;

export const key = (book: number, chapter: number, verse: number): VerseKey =>
	book * 1_000_000 + chapter * 1000 + verse;

export const bookOf = (k: VerseKey) => Math.floor(k / 1_000_000);
export const chapterOf = (k: VerseKey) => Math.floor(k / 1000) % 1000;
export const verseOf = (k: VerseKey) => k % 1000;

export interface Range {
	from: VerseKey;
	to: VerseKey;
}

const bookByName = new Map(GOSPELS.map((g) => [g.name, g.no]));

/**
 * Parses "Mark 2:1-12", "Matthew 26:57-27:2" or "Luke 5" (a whole chapter).
 * Several ranges may be joined with commas or semicolons; a book name holds
 * until the next one. `book` is the book of ranges before any name.
 */
export function parseRanges(spec: string, book?: number): Range[] {
	let b = book;
	return spec.split(/[,;]/).map((part) => {
		const p = part.trim();
		const m =
			/^(?:([A-Z][a-z]+) )?(\d+)(?::(\d+))?(?:-(?:(\d+):)?(\d+))?$/.exec(
				p,
			);
		if (m?.[1]) b = bookByName.get(m[1]);
		if (!m || !b) throw new Error(`Bad verse range "${p}" in "${spec}"`);
		const c1 = Number(m[2]);
		if (m[3] === undefined) {
			const c2 = m[5] !== undefined ? Number(m[5]) : c1;
			return { from: key(b, c1, 1), to: key(b, c2, 999) };
		}
		const v1 = Number(m[3]);
		if (m[5] === undefined)
			return { from: key(b, c1, v1), to: key(b, c1, v1) };
		const c2 = m[4] !== undefined ? Number(m[4]) : c1;
		return { from: key(b, c1, v1), to: key(b, c2, Number(m[5])) };
	});
}

export const inRanges = (ranges: Range[], k: VerseKey) =>
	ranges.some((r) => k >= r.from && k <= r.to);

/** "4:13" */
export const formatRef = (k: VerseKey) => `${chapterOf(k)}:${verseOf(k)}`;
/** "Mark 4" */
export const chapterName = (book: number, chapter: number) =>
	`${gospel(book).name} ${chapter}`;
