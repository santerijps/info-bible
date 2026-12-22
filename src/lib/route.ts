import { GOSPELS, gospel } from "../data/gospels.ts";
import { bookOf, chapterOf, verseOf, type VerseKey } from "./refs.ts";

/**
 * Hash routes, so the site works as plain static files:
 *   #/mark/4          Mark, chapter 4
 *   #/mark/4/13       Mark, chapter 4, verse 13
 *   #/e/capernaum     an entry (opens its popup)
 *   #/history         the whole story, Adam to AD 70
 * Anything else opens Matthew 1.
 */
export type Route =
	| { kind: "chapter"; book: number; chapter: number; verse?: number }
	| { kind: "entry"; id: string }
	| { kind: "history" };

export function parseHash(hash: string): Route {
	const h = hash.replace(/^#\/?/, "");
	if (h === "history") return { kind: "history" };
	const entry = /^e\/([a-z0-9-]+)$/.exec(h);
	if (entry?.[1]) return { kind: "entry", id: entry[1] };
	const m = /^([a-z]+)(?:\/(\d+)(?:\/(\d+))?)?$/.exec(h);
	const g = GOSPELS.find((b) => b.slug === m?.[1]);
	if (!m || !g) return { kind: "chapter", book: 1, chapter: 1 };
	const chapter = Math.min(Math.max(Number(m[2] ?? 1), 1), g.chapters);
	const verse = Number(m[3] ?? 0);
	return verse
		? { kind: "chapter", book: g.no, chapter, verse }
		: { kind: "chapter", book: g.no, chapter };
}

export const chapterHref = (book: number, chapter: number) =>
	`#/${gospel(book).slug}/${chapter}`;
export const verseHref = (k: VerseKey) =>
	`${chapterHref(bookOf(k), chapterOf(k))}/${verseOf(k)}`;
export const entryHref = (id: string) => `#/e/${id}`;
export const HISTORY_HREF = "#/history";
