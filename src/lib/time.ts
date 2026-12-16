import { anchors } from "../data/timeline.ts";
import type { Anchor, Scene } from "../data/types.ts";

export const formatYear = (y: number) => (y < 0 ? `${-y} BC` : `AD ${y}`);

export function formatYearRange(y: Scene["year"]): string {
	if (!Array.isArray(y)) return `c. ${formatYear(y)}`;
	const [a, b] = y;
	if (a < 0 && b < 0) return `c. ${-a}–${-b} BC`;
	return `c. ${formatYear(a)} – ${formatYear(b)}`;
}

/** Rounds a span of years the way a person would say it. */
export function roughYears(n: number): string {
	const a = Math.abs(n);
	const r =
		a < 20
			? a
			: a < 100
				? Math.round(a / 5) * 5
				: a < 1000
					? Math.round(a / 10) * 10
					: Math.round(a / 50) * 50;
	return r.toLocaleString("en");
}

export interface Relation {
	anchor: Anchor;
	/** Positive: the scene is after the anchor. */
	years: number;
	text: string;
}

/**
 * Picks the anchors that best place a moment: the two nearest before and after
 * it, plus Abraham and David for a sense of depth.
 */
export function relations(year: number, max = 5): Relation[] {
	const dated = anchors.filter(
		(a) => a.major && a.year !== undefined,
	) as (Anchor & { year: number })[];
	const others = dated.filter((a) => Math.abs(year - a.year) > 1);
	const before = others
		.filter((a) => a.year < year)
		.sort((a, b) => b.year - a.year);
	const after = others
		.filter((a) => a.year > year)
		.sort((a, b) => a.year - b.year);
	const picked = new Set([...before.slice(0, 2), ...after.slice(0, 2)]);
	for (const id of ["david", "abraham"]) {
		const a = dated.find((x) => x.id === id);
		if (a && a.year < year - 1 && picked.size < max) picked.add(a);
	}
	return [...picked]
		.sort((a, b) => a.year - b.year)
		.slice(0, max)
		.map((anchor) => {
			const years = year - anchor.year;
			const text = `≈ ${roughYears(years)} ${Math.abs(years) === 1 ? "year" : "years"} ${years > 0 ? "after" : "before"}`;
			return { anchor, years, text };
		});
}
