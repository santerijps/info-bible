/** Pure helpers that decide what part of the map to show. */
import { entityById } from "../data/entities/index.ts";
import type { Scene } from "../data/types.ts";
import { project, WORLD } from "./projection.ts";

export type Zoom = NonNullable<Scene["zoom"]>;
export const ZOOMS: Zoom[] = ["city", "local", "land", "world"];
export const ZOOM_LABEL: Record<Zoom, string> = {
	city: "City",
	local: "Area",
	land: "Land",
	world: "World",
};

/** Height of the view, in map units (100 = one degree of latitude). */
export const ZOOM_HEIGHT: Record<Zoom, number> = {
	city: 4.2,
	local: 62,
	land: 290,
	world: 1500,
};

export interface ViewBox {
	x: number;
	y: number;
	w: number;
	h: number;
}

export const pointOf = (id: string): [number, number] | undefined => {
	const at = entityById.get(id)?.at;
	return at ? project(at[0], at[1]) : undefined;
};

/**
 * Fits a view of the given zoom around the focus place, widened just enough
 * to include the scene's other places that are near enough to matter.
 */
export function fitView(
	focusId: string,
	others: string[],
	zoom: Zoom,
	aspect: number,
	/** Places that must be in view whatever the zoom, such as the stops of a route. */
	required: string[] = [],
): ViewBox {
	const focus = pointOf(focusId) ?? project(35.4, 31.9);
	const base = ZOOM_HEIGHT[zoom];
	const known = (ids: string[]) =>
		ids.map(pointOf).filter((p): p is [number, number] => !!p);
	// Other places count only when they are near; far ones would zoom the map right out.
	const near = known(others).filter(
		(p) =>
			Math.abs(p[0] - focus[0]) < base * 1.2 &&
			Math.abs(p[1] - focus[1]) < base * 1.2,
	);
	const pts = [focus, ...near, ...known(required)];
	const xs = pts.map((p) => p[0]);
	const ys = pts.map((p) => p[1]);
	const minX = Math.min(...xs);
	const maxX = Math.max(...xs);
	const minY = Math.min(...ys);
	const maxY = Math.max(...ys);
	const pad = 1.35;
	let h = Math.max(base, (maxY - minY) * pad, ((maxX - minX) * pad) / aspect);
	h = Math.min(h, WORLD.height);
	const w = h * aspect;
	const cx = (minX + maxX) / 2;
	const cy = (minY + maxY) / 2;
	return clampView({ x: cx - w / 2, y: cy - h / 2, w, h });
}

/** Keeps the view inside the drawn world. */
export function clampView(v: ViewBox): ViewBox {
	const w = Math.min(v.w, WORLD.width);
	const h = Math.min(v.h, WORLD.height);
	return {
		x: Math.min(Math.max(v.x, 0), WORLD.width - w),
		y: Math.min(Math.max(v.y, 0), WORLD.height - h),
		w,
		h,
	};
}

/** Closest and farthest the reader can zoom, as view heights in map units. */
export const MIN_VIEW_H = 2.5;
export const MAX_VIEW_H = WORLD.height;

/** Moves a view by a distance in map units. */
export function panBy(v: ViewBox, dx: number, dy: number): ViewBox {
	return clampView({ ...v, x: v.x + dx, y: v.y + dy });
}

/**
 * Zooms a view by `factor` (below 1 zooms in) around a point given as a
 * fraction of the view (0.5, 0.5 is the centre), keeping that point still.
 */
export function zoomAt(
	v: ViewBox,
	factor: number,
	fx = 0.5,
	fy = 0.5,
): ViewBox {
	const h = Math.min(MAX_VIEW_H, Math.max(MIN_VIEW_H, v.h * factor));
	const f = h / v.h;
	const w = v.w * f;
	const px = v.x + v.w * fx;
	const py = v.y + v.h * fy;
	return clampView({ x: px - (px - v.x) * f, y: py - (py - v.y) * f, w, h });
}

/** Interpolates two views; size changes geometrically so zooms feel even. */
export function lerpView(a: ViewBox, b: ViewBox, t: number): ViewBox {
	const h = a.h * Math.pow(b.h / a.h, t);
	const w = a.w * Math.pow(b.w / a.w, t);
	const cx = a.x + a.w / 2 + (b.x + b.w / 2 - (a.x + a.w / 2)) * t;
	const cy = a.y + a.h / 2 + (b.y + b.h / 2 - (a.y + a.h / 2)) * t;
	return { x: cx - w / 2, y: cy - h / 2, w, h };
}

export const easeInOut = (t: number) =>
	t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** A round scale-bar length, in km, about `targetPx` wide. */
export function niceScale(kmPerPx: number, targetPx = 80): number {
	const raw = kmPerPx * targetPx;
	const steps = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
	return steps.reduce(
		(best, s) =>
			Math.abs(Math.log(s / raw)) < Math.abs(Math.log(best / raw))
				? s
				: best,
		steps[0]!,
	);
}

/** Ray-casting test, for [lon, lat] points and polygons. */
export function pointInPolygon(
	[x, y]: [number, number],
	poly: [number, number][],
): boolean {
	let inside = false;
	for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
		const [xi, yi] = poly[i]!;
		const [xj, yj] = poly[j]!;
		if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
			inside = !inside;
	}
	return inside;
}

export interface Box {
	x: number;
	y: number;
	w: number;
	h: number;
}
const overlaps = (a: Box, b: Box) =>
	a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

export interface LabelRequest {
	id: string;
	x: number;
	y: number;
	/** Width and height of the text, in the same units as x and y. */
	w: number;
	h: number;
	gap: number;
}
export interface PlacedLabel {
	id: string;
	x: number;
	y: number;
	anchor: "start" | "end" | "middle";
}

/**
 * Greedy label placement: tries right, left, above and below each point, in
 * priority order, and drops a label that would overlap one already placed.
 */
export function placeLabels(
	reqs: LabelRequest[],
	blocked: Box[] = [],
): PlacedLabel[] {
	const taken = [...blocked];
	const out: PlacedLabel[] = [];
	for (const r of reqs) {
		const options: [Box, PlacedLabel][] = [
			[
				{ x: r.x + r.gap, y: r.y - r.h / 2, w: r.w, h: r.h },
				{
					id: r.id,
					x: r.x + r.gap,
					y: r.y + r.h * 0.35,
					anchor: "start",
				},
			],
			[
				{ x: r.x - r.gap - r.w, y: r.y - r.h / 2, w: r.w, h: r.h },
				{
					id: r.id,
					x: r.x - r.gap,
					y: r.y + r.h * 0.35,
					anchor: "end",
				},
			],
			[
				{ x: r.x - r.w / 2, y: r.y - r.gap - r.h, w: r.w, h: r.h },
				{
					id: r.id,
					x: r.x,
					y: r.y - r.gap - r.h * 0.2,
					anchor: "middle",
				},
			],
			[
				{ x: r.x - r.w / 2, y: r.y + r.gap, w: r.w, h: r.h },
				{
					id: r.id,
					x: r.x,
					y: r.y + r.gap + r.h * 0.8,
					anchor: "middle",
				},
			],
		];
		const ok = options.find(
			([box]) => !taken.some((t) => overlaps(t, box)),
		);
		if (!ok) continue;
		taken.push(ok[0]);
		out.push(ok[1]);
	}
	return out;
}
