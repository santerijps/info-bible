/**
 * Finds entity mentions in verse text. Built once from the entity list; then
 * each call is a single regex pass over a short string.
 */
import { entities } from "../data/entities/index.ts";
import type { Entity } from "../data/types.ts";
import { inRanges, key, parseRanges, type Range } from "./refs.ts";

export type Segment = { text: string } | { text: string; id: string };

interface Candidate {
	id: string;
	scope?: Range[];
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Normalises the typographic apostrophe so aliases can be typed plainly. */
const norm = (s: string) => s.replace(/’/g, "'");

export function buildLinker(list: Entity[]) {
	const byText = new Map<string, Candidate[]>();
	const add = (text: string, c: Candidate) => {
		const k = norm(text);
		const arr = byText.get(k) ?? [];
		arr.push(c);
		byText.set(k, arr);
	};
	for (const e of list) {
		const scope = e.scope ? parseRanges(e.scope) : undefined;
		const c: Candidate = scope ? { id: e.id, scope } : { id: e.id };
		for (const a of e.aliases ?? [e.name]) {
			add(a, c);
			if (a === a.toLowerCase()) add(capitalise(a), c);
		}
	}
	const texts = [...byText.keys()].sort((a, b) => b.length - a.length);
	const source = texts.map((t) => escape(t).replace(/'/g, "['’]")).join("|");
	const re = new RegExp(
		`(?<![\\p{L}\\p{N}])(?:${source})(?![\\p{L}\\p{N}])`,
		"gu",
	);

	function resolve(
		text: string,
		chapter: number,
		verse: number,
	): string | undefined {
		const cands = byText.get(norm(text));
		if (!cands) return undefined;
		const k = key(chapter, verse);
		return (
			cands.find((c) => c.scope && inRanges(c.scope, k)) ??
			cands.find((c) => !c.scope)
		)?.id;
	}

	return function link(
		text: string,
		chapter: number,
		verse: number,
	): Segment[] {
		const out: Segment[] = [];
		let last = 0;
		for (const m of text.matchAll(re)) {
			const id = resolve(m[0], chapter, verse);
			if (!id) continue;
			if (m.index > last) out.push({ text: text.slice(last, m.index) });
			out.push({ text: m[0], id });
			last = m.index + m[0].length;
		}
		if (last < text.length) out.push({ text: text.slice(last) });
		return out;
	};
}

export const linkVerseText = buildLinker(entities);
