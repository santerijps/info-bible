/**
 * A small USFM parser for the World English Bible source files.
 * It understands only the markers that occur in the gospels we ship;
 * an unknown marker throws, so a new source file can't be silently mangled.
 */

export type Inline =
	| { kind: "verse"; n: number }
	| { kind: "text"; text: string; wj?: true }
	| { kind: "note"; id: string };

export type BlockType = "p" | "q1" | "q2";

export interface Block {
	type: BlockType;
	items: Inline[];
}

export interface Note {
	id: string;
	/** "f" = translator's footnote, "x" = cross reference. */
	kind: "f" | "x";
	/** Chapter:verse the note is attached to, e.g. "1:23". */
	ref: string;
	text: string;
}

export interface Chapter {
	n: number;
	blocks: Block[];
}

export interface Book {
	id: string;
	name: string;
	title: string;
	chapters: Chapter[];
	notes: Record<string, Note>;
}

const IGNORED_HEADER = new Set([
	"id",
	"ide",
	"h",
	"toc1",
	"toc2",
	"toc3",
	"mt1",
	"mt2",
]);

/** Removes word-level markup (`\w word|strong="G1"\w*`) and keeps the word. */
export function stripWordMarkup(src: string): string {
	return src.replace(/\\\+?w ([^|\\]*)(?:\|[^\\]*)?\\\+?w\*/g, "$1");
}

function cleanNoteText(raw: string): string {
	return raw
		.replace(/\\(?:fr|xo) [^\\]*/g, "")
		.replace(/\\(?:ft|xt|fq|fqa) /g, "")
		.replace(/\\[a-z]+\*?/g, "")
		.replace(/\s+/g, " ")
		.trim();
}

export function parseUsfm(source: string, bookId: string): Book {
	const src = stripWordMarkup(source.replace(/\r\n?/g, "\n"));
	const book: Book = {
		id: bookId,
		name: "",
		title: "",
		chapters: [],
		notes: {},
	};

	let chapter: Chapter | null = null;
	let block: Block | null = null;
	let verse = 0;
	let inWj = false;
	let noteCounter = 0;
	let mt2 = "";

	const pushText = (text: string) => {
		if (!chapter) return;
		if (!block) {
			block = { type: "p", items: [] };
			chapter.blocks.push(block);
		}
		const last = block.items.at(-1);
		if (last && last.kind === "text" && Boolean(last.wj) === inWj) {
			last.text += text;
		} else {
			block.items.push(
				inWj
					? { kind: "text", text, wj: true }
					: { kind: "text", text },
			);
		}
	};

	const markerRe = /\\([a-z]+[0-9]?)(\*?)/g;
	let pos = 0;
	let m: RegExpExecArray | null;

	while ((m = markerRe.exec(src))) {
		const between = src.slice(pos, m.index);
		pos = markerRe.lastIndex;
		if (between) pushText(between);

		const [, name = "", star] = m;

		if (IGNORED_HEADER.has(name)) {
			const end = src.indexOf("\n", pos);
			const value = src.slice(pos, end === -1 ? undefined : end).trim();
			if (name === "h") book.name = value;
			if (name === "mt2") mt2 = value;
			if (name === "mt1") book.title = `${mt2} ${value}`.trim();
			pos = markerRe.lastIndex = end === -1 ? src.length : end;
			continue;
		}

		switch (name) {
			case "c": {
				const num = /^\s*(\d+)/.exec(src.slice(pos));
				if (!num?.[1])
					throw new Error("Chapter marker without a number");
				chapter = { n: Number(num[1]), blocks: [] };
				book.chapters.push(chapter);
				block = null;
				verse = 0;
				pos = markerRe.lastIndex = pos + num[0].length;
				break;
			}
			// A stanza break; the marker after it opens the next block.
			case "b":
				block = null;
				break;
			case "p":
			// Paragraphs without an indent, or carried on from the chapter before.
			case "m":
			case "nb":
			case "q1":
			case "q2": {
				if (!chapter) throw new Error(`\\${name} before first chapter`);
				block = {
					type: name === "q1" || name === "q2" ? name : "p",
					items: [],
				};
				chapter.blocks.push(block);
				// Drop the whitespace that follows a paragraph marker.
				const ws = /^\s*/.exec(src.slice(pos));
				pos = markerRe.lastIndex = pos + (ws?.[0].length ?? 0);
				break;
			}
			case "v": {
				const num = /^\s*(\d+)\s*/.exec(src.slice(pos));
				if (!num?.[1] || !chapter) throw new Error("Bad verse marker");
				verse = Number(num[1]);
				if (!block) {
					block = { type: "p", items: [] };
					chapter.blocks.push(block);
				}
				block.items.push({ kind: "verse", n: verse });
				pos = markerRe.lastIndex = pos + num[0].length;
				break;
			}
			case "wj":
				inWj = !star;
				break;
			case "f":
			case "x": {
				if (star) throw new Error(`Unbalanced \\${name}*`);
				const close = src.indexOf(`\\${name}*`, pos);
				if (close === -1) throw new Error(`Unclosed \\${name}`);
				const body = src.slice(pos, close).replace(/^\s*[+\-?]\s*/, "");
				const ref = `${chapter?.n ?? 0}:${verse}`;
				const id = `${name}${++noteCounter}`;
				book.notes[id] = {
					id,
					kind: name,
					ref,
					text: cleanNoteText(body),
				};
				if (block) (block as Block).items.push({ kind: "note", id });
				pos = markerRe.lastIndex = close + name.length + 2;
				break;
			}
			default:
				throw new Error(
					`Unsupported USFM marker \\${name}${star} near ${chapter?.n}:${verse}`,
				);
		}
	}
	if (pos < src.length) pushText(src.slice(pos));

	// Tidy whitespace: collapse runs, trim block edges, drop empty blocks.
	for (const ch of book.chapters) {
		for (const b of ch.blocks) {
			for (const it of b.items) {
				if (it.kind === "text") it.text = it.text.replace(/\s+/g, " ");
			}
			const first = b.items.find((i) => i.kind === "text");
			if (first?.kind === "text" && b.items.indexOf(first) <= 1)
				first.text = first.text.trimStart();
			const lastText = [...b.items]
				.reverse()
				.find((i) => i.kind === "text");
			if (lastText?.kind === "text")
				lastText.text = lastText.text.trimEnd();
			b.items = b.items.filter(
				(i) => i.kind !== "text" || i.text.length > 0,
			);
		}
		ch.blocks = ch.blocks.filter((b) => b.items.length > 0);
	}
	return book;
}
