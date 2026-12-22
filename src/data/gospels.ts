/** The books the reader can open, in order. `no` is the book's part of a VerseKey. */
export interface Gospel {
	no: number;
	id: string;
	/** In links: #/mark/4. */
	slug: string;
	name: string;
	chapters: number;
}

export const GOSPELS: readonly Gospel[] = [
	{ no: 1, id: "MAT", slug: "matthew", name: "Matthew", chapters: 28 },
	{ no: 2, id: "MRK", slug: "mark", name: "Mark", chapters: 16 },
	{ no: 3, id: "LUK", slug: "luke", name: "Luke", chapters: 24 },
	{ no: 4, id: "JHN", slug: "john", name: "John", chapters: 21 },
];

export const gospel = (no: number): Gospel => GOSPELS[no - 1]!;

/** The chapter before or after this one, across books; undefined at either end of the Gospels. */
export function neighbour(
	book: number,
	chapter: number,
	step: 1 | -1,
): { book: number; chapter: number } | undefined {
	const n = chapter + step;
	if (n >= 1 && n <= gospel(book).chapters) return { book, chapter: n };
	const other = GOSPELS[book - 1 + step];
	return (
		other && { book: other.no, chapter: step === 1 ? 1 : other.chapters }
	);
}
