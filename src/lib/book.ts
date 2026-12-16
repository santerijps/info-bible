import matthew from "../data/text/matthew.json";
import type { Book } from "../../scripts/usfm.ts";
import { linkVerseText } from "./linker.ts";
import { key, type VerseKey } from "./refs.ts";

export type { Block, Book, Chapter, Inline, Note } from "../../scripts/usfm.ts";

export const book = matthew as Book;

/** Plain text of each verse, keyed by VerseKey. Notes are left out. */
export function verseTexts(b: Book): Map<VerseKey, string> {
	const out = new Map<VerseKey, string>();
	for (const ch of b.chapters) {
		let v = 0;
		for (const bl of ch.blocks) {
			for (const it of bl.items) {
				if (it.kind === "verse") v = it.n;
				else if (it.kind === "text") {
					const k = key(ch.n, v);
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

/** Every verse that mentions each entity, in order, without repeats. */
export function mentionIndex(b: Book): Map<string, VerseKey[]> {
	const idx = new Map<string, VerseKey[]>();
	for (const ch of b.chapters) {
		let v = 0;
		for (const bl of ch.blocks) {
			for (const it of bl.items) {
				if (it.kind === "verse") v = it.n;
				if (it.kind !== "text") continue;
				for (const seg of linkVerseText(it.text, ch.n, v)) {
					if (!("id" in seg)) continue;
					const list = idx.get(seg.id) ?? [];
					const k = key(ch.n, v);
					if (list.at(-1) !== k) list.push(k);
					idx.set(seg.id, list);
				}
			}
		}
	}
	return idx;
}

let cached: Map<string, VerseKey[]> | undefined;
export const mentions = () => (cached ??= mentionIndex(book));
