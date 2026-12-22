/**
 * Finds entity mentions in verse text. Built once from the entity list; then
 * each call is a single regex pass over a short string.
 */
import { entities } from "../data/entities/index.ts";
import type { Entity } from "../data/types.ts";
import { inRanges, parseRanges, type Range, type VerseKey } from "./refs.ts";

export type Segment = { text: string } | { text: string; id: string };

interface Candidate {
	id: string;
	scope?: Range[];
	except?: Range[];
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
		const except = e.except ? parseRanges(e.except) : undefined;
		for (const alias of e.aliases ?? [e.name]) {
			const [a, spec] =
				typeof alias === "string" ? [alias, e.scope] : alias;
			const c: Candidate = spec
				? { id: e.id, scope: parseRanges(spec) }
				: { id: e.id, except };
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

	function resolve(text: string, k: VerseKey): string | undefined {
		const cands = byText.get(norm(text));
		if (!cands) return undefined;
		return (
			cands.find((c) => c.scope && inRanges(c.scope, k)) ??
			cands.find((c) => !c.scope && !(c.except && inRanges(c.except, k)))
		)?.id;
	}

	return function link(text: string, k: VerseKey): Segment[] {
		const out: Segment[] = [];
		let last = 0;
		for (const m of text.matchAll(re)) {
			const id = resolve(m[0], k);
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
