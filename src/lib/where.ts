import { entityById } from "../data/entities/index.ts";
import { regionNames, regionShapes } from "../data/eras.ts";
import type { Era, Polity } from "../data/types.ts";
import { pointInPolygon } from "./mapview.ts";

const area = (r: [number, number][]) =>
	Math.abs(
		r.reduce(
			(s, p, i) =>
				s +
				p[0] * r[(i + 1) % r.length]![1] -
				r[(i + 1) % r.length]![0] * p[1],
			0,
		),
	) / 2;

export interface Whereabouts {
	regionId?: string;
	regionName?: string;
	polity?: Polity;
}

/** Which region of the era's map a place lies in, and who ruled it. Smaller regions win. */
export function whereIs(placeId: string, era: Era): Whereabouts {
	const e = entityById.get(placeId);
	if (!e?.at) return {};
	const candidates = Object.keys(era.regions)
		.filter(
			(r) => regionShapes[r] && pointInPolygon(e.at!, regionShapes[r]!),
		)
		.sort((a, b) => area(regionShapes[a]!) - area(regionShapes[b]!));
	const regionId = candidates[0];
	if (!regionId) return {};
	const polity = era.polities.find((p) => p.id === era.regions[regionId]);
	return { regionId, regionName: regionNames[regionId], polity };
}
