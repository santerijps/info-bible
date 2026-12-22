/** Regenerates src/data/text/*.json from the USFM sources in data/source. */
import { parseUsfm } from "./usfm.ts";

/**
 * `title` replaces the WEB's book heading ("The Good News According to …"):
 * the app uses the traditional heading. The scripture text itself is never changed.
 */
const sources = [
	{
		id: "MAT",
		file: "data/source/70-MATengwebp.usfm",
		out: "src/data/text/matthew.json",
		title: "The Gospel According to Matthew",
	},
	{
		id: "MRK",
		file: "data/source/71-MRKengwebp.usfm",
		out: "src/data/text/mark.json",
		title: "The Gospel According to Mark",
	},
	{
		id: "LUK",
		file: "data/source/72-LUKengwebp.usfm",
		out: "src/data/text/luke.json",
		title: "The Gospel According to Luke",
	},
	{
		id: "JHN",
		file: "data/source/73-JHNengwebp.usfm",
		out: "src/data/text/john.json",
		title: "The Gospel According to John",
	},
];

for (const s of sources) {
	const book = parseUsfm(await Bun.file(s.file).text(), s.id);
	book.title = s.title;
	await Bun.write(s.out, JSON.stringify(book));
	const verses = book.chapters.reduce(
		(n, c) =>
			n +
			c.blocks.flatMap((b) => b.items).filter((i) => i.kind === "verse")
				.length,
		0,
	);
	console.log(
		`${s.id}: ${book.chapters.length} chapters, ${verses} verses, ${Object.keys(book.notes).length} notes → ${s.out}`,
	);
}
