/**
 * Builds src/data/geo.json from Natural Earth 1:10m GeoJSON (public domain).
 * Usage: bun scripts/build-geo.ts <folder with ne_10m_*.geojson>
 *
 * Output is SVG path data in map units (see src/lib/projection.ts), at two
 * levels of detail: "coarse" for the Near East, "fine" for the Holy Land.
 */
import { LAT0, LAT1, LON0, LON1, project } from "../src/lib/projection.ts";

type Pt = [number, number];
type Ring = Pt[];

const dir = process.argv[2];
if (!dir) throw new Error("Pass the folder that holds the Natural Earth files");

const read = async (name: string) =>
	(await Bun.file(`${dir}/${name}.geojson`).json()) as GeoJSON;

interface GeoJSON {
	features: {
		properties: Record<string, unknown>;
		geometry: { type: string; coordinates: unknown } | null;
	}[];
}

const WORLD_BOX = { w: LON0, s: LAT1, e: LON1, n: LAT0 };
const LAND_BOX = { w: 33.2, s: 29.2, e: 37.6, n: 34.6 };
type Box = typeof WORLD_BOX;

/** Sutherland–Hodgman clip of a closed ring against a lon/lat box. */
function clipRing(ring: Ring, b: Box): Ring {
	const edges: [(p: Pt) => boolean, (a: Pt, c: Pt) => Pt][] = [
		[(p) => p[0] >= b.w, (a, c) => lerpX(a, c, b.w)],
		[(p) => p[0] <= b.e, (a, c) => lerpX(a, c, b.e)],
		[(p) => p[1] >= b.s, (a, c) => lerpY(a, c, b.s)],
		[(p) => p[1] <= b.n, (a, c) => lerpY(a, c, b.n)],
	];
	let out = ring;
	for (const [inside, cut] of edges) {
		const input = out;
		out = [];
		for (let i = 0; i < input.length; i++) {
			const cur = input[i]!;
			const prev = input[(i + input.length - 1) % input.length]!;
			if (inside(cur)) {
				if (!inside(prev)) out.push(cut(prev, cur));
				out.push(cur);
			} else if (inside(prev)) out.push(cut(prev, cur));
		}
		if (!out.length) break;
	}
	return out;
}
const lerpX = (a: Pt, c: Pt, x: number): Pt => [
	x,
	a[1] + ((c[1] - a[1]) * (x - a[0])) / (c[0] - a[0]),
];
const lerpY = (a: Pt, c: Pt, y: number): Pt => [
	a[0] + ((c[0] - a[0]) * (y - a[1])) / (c[1] - a[1]),
	y,
];

/** Clips an open line to a box, returning the pieces inside. */
function clipLine(line: Ring, b: Box): Ring[] {
	const inside = (p: Pt) =>
		p[0] >= b.w && p[0] <= b.e && p[1] >= b.s && p[1] <= b.n;
	const parts: Ring[] = [];
	let cur: Ring = [];
	for (const p of line) {
		if (inside(p)) cur.push(p);
		else if (cur.length) {
			parts.push(cur);
			cur = [];
		}
	}
	if (cur.length) parts.push(cur);
	return parts.filter((p) => p.length > 1);
}

/** Douglas–Peucker simplification, tolerance in degrees. */
function simplify(pts: Ring, tol: number): Ring {
	if (pts.length < 3) return pts;
	const keep = new Uint8Array(pts.length);
	keep[0] = keep[pts.length - 1] = 1;
	const stack: [number, number][] = [[0, pts.length - 1]];
	while (stack.length) {
		const [a, z] = stack.pop()!;
		const [ax, ay] = pts[a]!;
		const [zx, zy] = pts[z]!;
		const dx = zx - ax;
		const dy = zy - ay;
		const len = Math.hypot(dx, dy) || 1e-12;
		let max = 0;
		let idx = -1;
		for (let i = a + 1; i < z; i++) {
			const [px, py] = pts[i]!;
			const d = Math.abs(dy * px - dx * py + zx * ay - zy * ax) / len;
			if (d > max) {
				max = d;
				idx = i;
			}
		}
		if (max > tol && idx > 0) {
			keep[idx] = 1;
			stack.push([a, idx], [idx, z]);
		}
	}
	return pts.filter((_, i) => keep[i]);
}

const area = (r: Ring) =>
	Math.abs(
		r.reduce((s, p, i) => {
			const q = r[(i + 1) % r.length]!;
			return s + p[0] * q[1] - q[0] * p[1];
		}, 0),
	) / 2;

const fmt = (n: number) => (Math.round(n * 10) / 10).toString();

function toPath(rings: Ring[], closed: boolean): string {
	return rings
		.map((r) => {
			const pts = r.map(([lon, lat]) => project(lon, lat));
			let d = "";
			let last = "";
			pts.forEach(([x, y], i) => {
				const s = `${fmt(x)} ${fmt(y)}`;
				if (s === last) return;
				d += (i === 0 ? "M" : "L") + s;
				last = s;
			});
			return closed ? `${d}Z` : d;
		})
		.join("");
}

function polygonRings(geom: { type: string; coordinates: unknown }): Ring[] {
	if (geom.type === "Polygon") return geom.coordinates as Ring[];
	if (geom.type === "MultiPolygon")
		return (geom.coordinates as Ring[][]).flat();
	return [];
}
function lineParts(geom: { type: string; coordinates: unknown }): Ring[] {
	if (geom.type === "LineString") return [geom.coordinates as Ring];
	if (geom.type === "MultiLineString") return geom.coordinates as Ring[];
	return [];
}

function areaPaths(
	fc: GeoJSON,
	box: Box,
	tol: number,
	minArea: number,
	keepFeature: (p: Record<string, unknown>) => boolean = () => true,
) {
	const rings: Ring[] = [];
	for (const f of fc.features) {
		if (!f.geometry || !keepFeature(f.properties)) continue;
		for (const ring of polygonRings(f.geometry)) {
			const clipped = clipRing(
				ring.map(([x, y]) => [x, y] as Pt),
				box,
			);
			if (clipped.length < 3 || area(clipped) < minArea) continue;
			// A closed ring starts and ends on the same point, which gives Douglas–Peucker
			// a zero-length chord; simplify it as two open halves instead.
			const mid = Math.floor(clipped.length / 2);
			const s = [
				...simplify(clipped.slice(0, mid + 1), tol).slice(0, -1),
				...simplify([...clipped.slice(mid), clipped[0]!], tol).slice(
					0,
					-1,
				),
			];
			if (s.length >= 3) rings.push(s);
		}
	}
	return toPath(rings, true);
}

const land = await read("ne_10m_land");
const lakes = await read("ne_10m_lakes");
const rivers = await read("ne_10m_rivers_lake_centerlines");

const RIVERS = new Set([
	"Jordan",
	"Nile",
	"Euphrates",
	"Tigris",
	"Orontes",
	"Litani",
	"Yarmuk",
	"Zarqa",
	"Khabur",
	"Balikh",
]);
const riverName = (p: Record<string, unknown>) =>
	String(p.name ?? p.name_en ?? "");

function riverPaths(box: Box, tol: number) {
	const out: Record<string, string> = {};
	for (const f of rivers.features) {
		const name = riverName(f.properties);
		if (!f.geometry || !RIVERS.has(name)) continue;
		const parts = lineParts(f.geometry)
			.flatMap((l) => clipLine(l, box))
			.map((l) => simplify(l, tol));
		if (parts.length) out[name] = (out[name] ?? "") + toPath(parts, false);
	}
	return out;
}

const geo = {
	source: "Natural Earth 1:10m (public domain), clipped and simplified",
	coarse: {
		land: areaPaths(land, WORLD_BOX, 0.03, 0.02),
		lakes: areaPaths(lakes, WORLD_BOX, 0.02, 0.01),
		rivers: riverPaths(WORLD_BOX, 0.03),
	},
	fine: {
		land: areaPaths(land, LAND_BOX, 0.003, 0),
		lakes: areaPaths(lakes, LAND_BOX, 0.002, 0),
		rivers: riverPaths(LAND_BOX, 0.002),
	},
};

const out = "src/data/geo.json";
await Bun.write(out, JSON.stringify(geo));
const size = (await Bun.file(out).arrayBuffer()).byteLength;
console.log(
	`wrote ${out}: ${(size / 1024).toFixed(1)} KiB; rivers: ${Object.keys(geo.coarse.rivers).join(", ")} / fine: ${Object.keys(geo.fine.rivers).join(", ")}`,
);
