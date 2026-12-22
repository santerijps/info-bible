import type { Book } from "../../scripts/usfm.ts";
import { GOSPELS } from "../data/gospels.ts";
import john from "../data/text/john.json";
import luke from "../data/text/luke.json";
import mark from "../data/text/mark.json";
import matthew from "../data/text/matthew.json";
import { linkVerseText } from "./linker.ts";
import { bookOf, key, type VerseKey } from "./refs.ts";

export type { Block, Book, Chapter, Inline, Note } from "../../scripts/usfm.ts";

const texts = [matthew, mark, luke, john] as Book[];

/** The text of a book, by its number in GOSPELS. */
export const bookText = (no: number): Book => texts[no - 1]!;

/** Plain text of each verse, keyed by VerseKey. Notes are left out. */
export function verseTexts(no: number): Map<VerseKey, string> {
	const out = new Map<VerseKey, string>();
	for (const ch of bookText(no).chapters) {
		let v = 0;
		for (const bl of ch.blocks) {
			for (const it of bl.items) {
				if (it.kind === "verse") v = it.n;
				else if (it.kind === "text") {
					const k = key(no, ch.n, v);
					out.set(
						k,
						(out.get(k) ?? "") +
							(out.has(k) && bl.items.indexOf(it) === 0
								? " "
								: "") +
							it.text,
					);
				}
			}
		}
	}
	return out;
}

/** Every verse of all books that mentions each entity, in order, without repeats. */
function mentionIndex(): Map<string, VerseKey[]> {
	const idx = new Map<string, VerseKey[]>();
	for (const { no } of GOSPELS)
		for (const ch of bookText(no).chapters) {
			let k = key(no, ch.n, 0);
			for (const bl of ch.blocks) {
				for (const it of bl.items) {
					if (it.kind === "verse") k = key(no, ch.n, it.n);
					if (it.kind !== "text") continue;
					for (const seg of linkVerseText(it.text, k)) {
						if (!("id" in seg)) continue;
						const list = idx.get(seg.id) ?? [];
						if (list.at(-1) !== k) list.push(k);
						idx.set(seg.id, list);
					}
				}
			}
		}
	return idx;
}

let cached: Map<string, VerseKey[]> | undefined;
export const mentions = () => (cached ??= mentionIndex());

/** Mentions of an entity in one book or, if it has none, in the first book that has. */
export function mentionsNear(
	id: string,
	book: number,
): { book: number; refs: VerseKey[] } {
	const all = mentions().get(id) ?? [];
	const here = all.some((k) => bookOf(k) === book)
		? book
		: all[0]
			? bookOf(all[0])
			: book;
	return { book: here, refs: all.filter((k) => bookOf(k) === here) };
}
