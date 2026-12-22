import type { ComponentChildren } from "preact";
import { memo } from "preact/compat";
import { QUIET } from "../data/entities/index.ts";
import type { Block, Chapter, Inline } from "../lib/book.ts";
import { linkVerseText } from "../lib/linker.ts";
import { key } from "../lib/refs.ts";
import { entryHref } from "../lib/route.ts";
import { indexedScenes, type IndexedScene } from "../lib/scenes.ts";

interface Props {
	/** The book's number, as in GOSPELS. */
	book: number;
	chapter: Chapter;
	notes: Record<string, { kind: "f" | "x" }>;
}

type Piece =
	| { kind: "scene"; scene: IndexedScene }
	| { kind: "block"; type: Block["type"]; items: Inline[] };

/** Splits blocks where a scene starts mid-paragraph, and puts scene headings in. */
function piecesOf(book: number, chapter: Chapter): Piece[] {
	const out: Piece[] = [];
	const starts = new Map(indexedScenes.map((s) => [s.from, s]));
	for (const b of chapter.blocks) {
		let cur: Inline[] = [];
		for (const it of b.items) {
			const scene =
				it.kind === "verse"
					? starts.get(key(book, chapter.n, it.n))
					: undefined;
			if (scene) {
				if (cur.length)
					out.push({ kind: "block", type: b.type, items: cur });
				out.push({ kind: "scene", scene });
				cur = [];
			}
			cur.push(it);
		}
		if (cur.length) out.push({ kind: "block", type: b.type, items: cur });
	}
	return out;
}

const fmtRange = (s: IndexedScene) => s.range.replace("-", "–");

/** The text of one chapter. Rendered once per chapter: clicks are handled by the App. */
export const Reader = memo(function Reader({ book, chapter, notes }: Props) {
	const seen = new Set<string>();
	let verse = 0;
	let noteNo = 0;
	const pieces = piecesOf(book, chapter);

	const renderItems = (items: Inline[]) => {
		const nodes: ComponentChildren[] = [];
		items.forEach((it, i) => {
			if (it.kind === "verse") {
				verse = it.n;
				nodes.push(
					<sup
						class="vn"
						id={`v${chapter.n}-${it.n}`}
						data-k={key(book, chapter.n, it.n)}
						key={`v${i}`}
					>
						{it.n}
					</sup>,
				);
				return;
			}
			if (it.kind === "note") {
				noteNo++;
				const cross = notes[it.id]?.kind === "x";
				nodes.push(
					<button
						type="button"
						class="note"
						data-note={it.id}
						key={it.id}
						aria-haspopup="dialog"
						aria-label={
							cross
								? `Cross-reference ${noteNo}`
								: `Footnote ${noteNo}`
						}
					>
						{cross ? "†" : "*"}
					</button>,
				);
				return;
			}
			const segs = linkVerseText(it.text, key(book, chapter.n, verse));
			segs.forEach((seg, j) => {
				if (!("id" in seg) || (QUIET.has(seg.id) && seen.has(seg.id))) {
					nodes.push(seg.text);
					return;
				}
				seen.add(seg.id);
				nodes.push(
					<a
						class="ent"
						href={entryHref(seg.id)}
						data-entity={seg.id}
						aria-haspopup="dialog"
						aria-expanded="false"
						key={`${i}-${j}`}
					>
						{seg.text}
					</a>,
				);
			});
		});
		return nodes;
	};

	return (
		<div class="text" lang="en">
			{pieces.map((p, i) =>
				p.kind === "scene" ? (
					<h3
						class="scene-h"
						key={`s${p.scene.index}`}
						id={`scene-${p.scene.index}`}
					>
						<span class="scene-range">{fmtRange(p.scene)}</span>{" "}
						{p.scene.title}
					</h3>
				) : (
					<p class={p.type === "p" ? "p" : `q ${p.type}`} key={i}>
						{renderItems(p.items)}
					</p>
				),
			)}
		</div>
	);
});
