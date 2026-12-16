/**
 * Hash routes, so the site works as plain static files:
 *   #/matthew/4       chapter 4
 *   #/matthew/4/13    chapter 4, verse 13
 *   #/e/capernaum     an entry (opens its popup)
 *   #/history         the whole story, Adam to AD 70
 */
export type Route =
	| { kind: "chapter"; chapter: number; verse?: number }
	| { kind: "entry"; id: string }
	| { kind: "history" };

export const BOOK_SLUG = "matthew";

export function parseHash(hash: string, chapters: number): Route {
	const h = hash.replace(/^#\/?/, "");
	if (h === "history") return { kind: "history" };
	const entry = /^e\/([a-z0-9-]+)$/.exec(h);
	if (entry?.[1]) return { kind: "entry", id: entry[1] };
	const m = /^matthew\/(\d+)(?:\/(\d+))?$/.exec(h);
	const chapter = m ? Math.min(Math.max(Number(m[1]), 1), chapters) : 1;
	const verse = m?.[2] ? Number(m[2]) : undefined;
	return verse
		? { kind: "chapter", chapter, verse }
		: { kind: "chapter", chapter };
}

export const chapterHref = (chapter: number, verse?: number) =>
	`#/${BOOK_SLUG}/${chapter}${verse ? `/${verse}` : ""}`;
export const entryHref = (id: string) => `#/e/${id}`;
export const HISTORY_HREF = "#/history";
