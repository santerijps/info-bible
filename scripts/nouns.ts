/**
 * Lists capitalised words in a book that no entity covers, with counts.
 * Usage: bun scripts/nouns.ts [--all]
 */
import book from "../src/data/text/matthew.json";
import type { Book } from "./usfm.ts";
import { linkVerseText } from "../src/lib/linker.ts";

const all = process.argv.includes("--all");
const counts = new Map<string, number>();
const b = book as Book;
for (const ch of b.chapters) {
	let verse = 0;
	for (const bl of ch.blocks) {
		for (const it of bl.items) {
			if (it.kind === "verse") verse = it.n;
			if (it.kind !== "text") continue;
			const segs = all
				? [{ text: it.text }]
				: linkVerseText(it.text, ch.n, verse).filter(
						(s) => !("id" in s),
					);
			for (const s of segs) {
				// Skip words that start a sentence or a quotation.
				for (const mm of s.text.matchAll(
					/(?<![.!?:;“‘"]\s|^)\b([A-Z][a-z’']+)/g,
				)) {
					const w = mm[1]!;
					counts.set(w, (counts.get(w) ?? 0) + 1);
				}
			}
		}
	}
}
const sorted = [...counts].sort((a, z) => z[1] - a[1]);
console.log(sorted.map(([w, n]) => `${w} ${n}`).join("\n"));
