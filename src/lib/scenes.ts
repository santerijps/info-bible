import { scenes } from "../data/scenes.ts";
import type { Scene } from "../data/types.ts";
import { parseRanges, type VerseKey } from "./refs.ts";

export interface IndexedScene extends Scene {
	index: number;
	from: VerseKey;
	to: VerseKey;
}

export const indexedScenes: IndexedScene[] = scenes.map((s, index) => {
	const r = parseRanges(s.range)[0]!;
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
