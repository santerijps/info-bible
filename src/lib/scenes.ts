import { scenesByBook } from "../data/scenes/index.ts";
import type { Scene } from "../data/types.ts";
import { parseRanges, type VerseKey } from "./refs.ts";

export interface IndexedScene extends Scene {
	/** Position among the scenes of all books. */
	index: number;
	/** The book's number, as in GOSPELS. */
	book: number;
	from: VerseKey;
	to: VerseKey;
}

export const indexedScenes: IndexedScene[] = scenesByBook
	.flatMap((scenes, i) => scenes.map((s) => ({ ...s, book: i + 1 })))
	.map((s, index) => {
		const r = parseRanges(s.range, s.book)[0]!;
		return { ...s, index, from: r.from, to: r.to };
	});

/** The scene that contains a verse (the last one starting at or before it). */
export function sceneAt(k: VerseKey): IndexedScene {
	let found = indexedScenes[0]!;
	for (const s of indexedScenes) {
		if (s.from <= k) found = s;
		else break;
	}
	return found;
}

export const yearMid = (y: Scene["year"]) => (Array.isArray(y) ? y[1] : y);
