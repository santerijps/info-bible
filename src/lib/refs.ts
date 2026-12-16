/** A verse position packed as chapter * 1000 + verse, so ranges compare as numbers. */
export type VerseKey = number;

export const key = (chapter: number, verse: number): VerseKey =>
	chapter * 1000 + verse;

export const chapterOf = (k: VerseKey) => Math.floor(k / 1000);
export const verseOf = (k: VerseKey) => k % 1000;

export interface Range {
	from: VerseKey;
	to: VerseKey;
}

/**
 * Parses "2:1-12", "26:57-27:2", "13:55" or "5" (a whole chapter).
 * Several ranges may be joined with commas.
 */
export function parseRanges(spec: string): Range[] {
	return spec.split(",").map((part) => {
		const p = part.trim();
		const m = /^(\d+)(?::(\d+))?(?:-(?:(\d+):)?(\d+))?$/.exec(p);
		if (!m) throw new Error(`Bad verse range "${p}"`);
		const c1 = Number(m[1]);
		if (m[2] === undefined) {
			const c2 = m[4] !== undefined ? Number(m[4]) : c1;
			return { from: key(c1, 1), to: key(c2, 999) };
		}
		const v1 = Number(m[2]);
		if (m[4] === undefined) return { from: key(c1, v1), to: key(c1, v1) };
		const c2 = m[3] !== undefined ? Number(m[3]) : c1;
		return { from: key(c1, v1), to: key(c2, Number(m[4])) };
	});
}

export const inRanges = (ranges: Range[], k: VerseKey) =>
	ranges.some((r) => k >= r.from && k <= r.to);

export const formatRef = (k: VerseKey) => `${chapterOf(k)}:${verseOf(k)}`;
