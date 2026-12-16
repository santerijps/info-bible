import { describe, expect, test } from "bun:test";
import { entityById } from "../src/data/entities/index.ts";
import { eraById, regionShapes } from "../src/data/eras.ts";
import { book } from "../src/lib/book.ts";
import {
	fitView,
	lerpView,
	niceScale,
	MAX_VIEW_H,
	MIN_VIEW_H,
	panBy,
	placeLabels,
	pointOf,
	ZOOMS,
	zoomAt,
} from "../src/lib/mapview.ts";
import { formatRef, key, parseRanges } from "../src/lib/refs.ts";
import { chapterHref, parseHash } from "../src/lib/route.ts";
import { indexedScenes, sceneAt } from "../src/lib/scenes.ts";
import { formatYearRange, relations, roughYears } from "../src/lib/time.ts";

describe("refs", () => {
	test("parses ranges", () => {
		expect(parseRanges("2:1-12")).toEqual([{ from: 2001, to: 2012 }]);
		expect(parseRanges("26:57-27:2")).toEqual([{ from: 26057, to: 27002 }]);
		expect(parseRanges("13:55, 5")).toEqual([
			{ from: 13055, to: 13055 },
			{ from: 5001, to: 5999 },
		]);
		expect(formatRef(key(4, 13))).toBe("4:13");
	});
});

describe("scenes", () => {
	test("cover every verse of Matthew, in order, without gaps", () => {
		const verses: number[] = [];
		for (const ch of book.chapters)
			for (const b of ch.blocks)
				for (const it of b.items)
					if (it.kind === "verse") verses.push(key(ch.n, it.n));
		let s = 0;
		for (const v of verses) {
			while (indexedScenes[s] && v > indexedScenes[s]!.to) s++;
			const scene = indexedScenes[s];
			expect(
				scene && v >= scene.from && v <= scene.to,
				`verse ${formatRef(v)}`,
			).toBe(true);
		}
		for (let i = 1; i < indexedScenes.length; i++)
			expect(indexedScenes[i]!.from).toBeGreaterThan(
				indexedScenes[i - 1]!.to,
			);
	});

	test("point at known places and eras", () => {
		for (const s of indexedScenes) {
			expect(
				entityById.get(s.place)?.at,
				`${s.range} place ${s.place}`,
			).toBeDefined();
			for (const id of [...(s.also ?? []), ...(s.route ?? [])])
				expect(
					entityById.get(id)?.at,
					`${s.range} → ${id}`,
				).toBeDefined();
			expect(eraById.has(s.era), s.era).toBe(true);
		}
	});

	test("sceneAt finds the scene for a verse", () => {
		expect(sceneAt(key(4, 13)).title).toBe("Jesus moves to Capernaum");
		expect(sceneAt(key(27, 35)).place).toBe("golgotha");
	});
});

describe("eras", () => {
	test("every region an era names has a shape, and every polity exists", () => {
		for (const era of eraById.values()) {
			for (const [region, polity] of Object.entries(era.regions)) {
				expect(
					regionShapes[region],
					`${era.id}: ${region}`,
				).toBeDefined();
				expect(
					era.polities.some((p) => p.id === polity),
					`${era.id}: ${region} → ${polity}`,
				).toBe(true);
			}
		}
	});
});

describe("route", () => {
	test("parses and builds hashes", () => {
		expect(parseHash("#/matthew/4", 28)).toEqual({
			kind: "chapter",
			chapter: 4,
		});
		expect(parseHash("#/matthew/4/13", 28)).toEqual({
			kind: "chapter",
			chapter: 4,
			verse: 13,
		});
		expect(parseHash("#/matthew/99", 28)).toEqual({
			kind: "chapter",
			chapter: 28,
		});
		expect(parseHash("", 28)).toEqual({ kind: "chapter", chapter: 1 });
		expect(parseHash("#/e/capernaum", 28)).toEqual({
			kind: "entry",
			id: "capernaum",
		});
		expect(chapterHref(5, 3)).toBe("#/matthew/5/3");
	});
});

describe("time", () => {
	test("rounds like a person would", () => {
		expect(roughYears(3)).toBe("3");
		expect(roughYears(42)).toBe("40");
		expect(roughYears(614)).toBe("610");
		expect(roughYears(1028)).toBe("1,050");
	});

	test("relates a moment to anchors on both sides", () => {
		const r = relations(28);
		const ids = r.map((x) => x.anchor.id);
		expect(ids).toContain("crucifixion");
		expect(ids).toContain("temple-falls");
		expect(ids).toContain("david");
		expect(r.find((x) => x.anchor.id === "crucifixion")?.text).toBe(
			"≈ 2 years before",
		);
	});

	test("formats ranges", () => {
		expect(formatYearRange(28)).toBe("c. AD 28");
		expect(formatYearRange([-2000, -1000])).toBe("c. 2000–1000 BC");
		expect(formatYearRange([-586, -5])).toBe("c. 586–5 BC");
	});
});

describe("map view", () => {
	test("fits a view around the focus with the right aspect", () => {
		const v = fitView("capernaum", ["nazareth"], "local", 4 / 3);
		expect(v.w / v.h).toBeCloseTo(4 / 3);
		expect(v.h).toBeGreaterThanOrEqual(62);
	});

	test("keeps every route stop in view, at every zoom", () => {
		const routes = indexedScenes.filter((s) => s.route?.length);
		expect(routes.length).toBeGreaterThan(0);
		for (const s of routes) {
			for (const zoom of ZOOMS) {
				for (const aspect of [4 / 3, 64 / 52]) {
					const v = fitView(
						s.place,
						s.also ?? [],
						zoom,
						aspect,
						s.route,
					);
					for (const id of [s.place, ...s.route!]) {
						const p = pointOf(id)!;
						const where = `${s.range} ${id} at ${zoom}`;
						expect(p[0], where).toBeGreaterThan(v.x);
						expect(p[0], where).toBeLessThan(v.x + v.w);
						expect(p[1], where).toBeGreaterThan(v.y);
						expect(p[1], where).toBeLessThan(v.y + v.h);
					}
				}
			}
		}
	});

	test("zooms around a point and keeps it still", () => {
		const v = { x: 1000, y: 500, w: 80, h: 60 };
		const z = zoomAt(v, 0.5, 0.25, 0.75);
		expect(z.h).toBeCloseTo(30);
		expect(z.w / z.h).toBeCloseTo(4 / 3);
		// The point a quarter across and three quarters down stays where it was.
		expect(z.x + z.w * 0.25).toBeCloseTo(v.x + v.w * 0.25);
		expect(z.y + z.h * 0.75).toBeCloseTo(v.y + v.h * 0.75);
	});

	test("limits zoom and keeps views inside the world", () => {
		const v = { x: 1000, y: 500, w: 8, h: 6 };
		expect(zoomAt(v, 0.01).h).toBeCloseTo(MIN_VIEW_H);
		const out = zoomAt(v, 1000);
		expect(out.h).toBeLessThanOrEqual(MAX_VIEW_H);
		expect(out.w / out.h).toBeCloseTo(4 / 3);
		const far = panBy(v, -1e6, 1e6);
		expect(far.x).toBe(0);
		expect(far.y + far.h).toBeCloseTo(MAX_VIEW_H);
		expect(panBy(v, 3, -2)).toEqual({ x: 1003, y: 498, w: 8, h: 6 });
	});

	test("interpolates views", () => {
		const a = { x: 0, y: 0, w: 40, h: 30 };
		const b = { x: 100, y: 100, w: 4, h: 3 };
		expect(lerpView(a, b, 0)).toEqual(a);
		const end = lerpView(a, b, 1);
		expect(end.x).toBeCloseTo(100);
		expect(end.h).toBeCloseTo(3);
	});

	test("picks round scale bars", () => {
		expect(niceScale(0.12)).toBe(10);
		expect(niceScale(5)).toBe(500);
	});

	test("labels do not overlap", () => {
		const placed = placeLabels([
			{ id: "a", x: 0, y: 0, w: 10, h: 2, gap: 1 },
			{ id: "b", x: 1, y: 0, w: 10, h: 2, gap: 1 },
			{ id: "c", x: 0.5, y: 0.2, w: 10, h: 2, gap: 1 },
		]);
		expect(placed.map((p) => p.id)).toEqual(["a", "b", "c"]);
		expect(new Set(placed.map((p) => `${p.anchor}${p.x}${p.y}`)).size).toBe(
			3,
		);
	});
});
