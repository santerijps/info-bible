/**
 * Lists capitalised words that no entity covers, book by book, with counts.
 * Usage: bun scripts/nouns.ts [--all]
 */
import { GOSPELS } from "../src/data/gospels.ts";
import { bookText } from "../src/lib/book.ts";
import { linkVerseText } from "../src/lib/linker.ts";
import { formatRef, key } from "../src/lib/refs.ts";

const all = process.argv.includes("--all");
for (const { no, name } of GOSPELS) {
	const found = new Map<string, string[]>();
	for (const ch of bookText(no).chapters) {
		let k = key(no, ch.n, 0);
		for (const bl of ch.blocks) {
			for (const it of bl.items) {
				if (it.kind === "verse") k = key(no, ch.n, it.n);
				if (it.kind !== "text") continue;
				const segs = all
					? [{ text: it.text }]
					: linkVerseText(it.text, k).filter((s) => !("id" in s));
				for (const s of segs) {
					// Skip words that start a sentence or a quotation.
					for (const mm of s.text.matchAll(
						/(?<![.!?:;“‘"]\s|^)\b([A-Z][a-z’']+)/g,
					)) {
						const w = mm[1]!;
						found.set(w, [...(found.get(w) ?? []), formatRef(k)]);
					}
				}
			}
		}
	}
	const sorted = [...found].sort((a, z) => z[1].length - a[1].length);
	console.log(`\n${name}`);
	for (const [w, refs] of sorted)
		console.log(`${w} ${refs.length}  ${refs.slice(0, 6).join(" ")}`);
}
