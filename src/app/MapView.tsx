import { useEffect, useId, useMemo, useRef, useState } from "preact/hooks";
import geo from "../data/geo.json";
import { entityById } from "../data/entities/index.ts";
import { jerusalem, regionShapes } from "../data/eras.ts";
import type { Era } from "../data/types.ts";
import { mentions } from "../lib/book.ts";
import {
	easeInOut,
	fitView,
	lerpView,
	niceScale,
	placeLabels,
	pointOf,
	zoomAt,
	type LabelRequest,
	type ViewBox,
	type Zoom,
} from "../lib/mapview.ts";
import { project, UNITS_PER_KM } from "../lib/projection.ts";
import { Icon } from "./icons.tsx";
import { TONES } from "./palette.ts";
import { prefersReducedMotion } from "./settings.ts";
import { useMapGestures, ZOOM_STEP } from "./useMapGestures.ts";

interface Props {
	era: Era;
	/** The place the map centres on. */
	focus: string;
	also: string[];
	route?: string[];
	zoom: Zoom;
	/** Small, unlabelled version (for the mobile dock). */
	mini?: boolean;
	aspect?: number;
	label: string;
	/** Show exactly this area instead of fitting one around the places. */
	view?: ViewBox | null;
	/** Let the reader drag, zoom and use keys; reports the new area, or null to reset. */
	onViewChange?: (v: ViewBox | null) => void;
	/** Name of the place "Back to …" returns to. */
	homeName?: string;
}

const pts = (ring: [number, number][]) =>
	ring
		.map(([lo, la]) =>
			project(lo, la)
				.map((n) => n.toFixed(2))
				.join(","),
		)
		.join(" ");
const line = (ring: [number, number][]) =>
	"M" +
	ring
		.map(([lo, la]) =>
			project(lo, la)
				.map((n) => n.toFixed(2))
				.join(" "),
		)
		.join("L");

/** Places that the Gospels mention and that have coordinates: drawn as small dots. */
const WATER = new Set(["sea-galilee", "dead-sea", "jordan"]); // these get water labels instead
const MENTIONED = [...mentions().keys()].filter((id) => {
	const e = entityById.get(id);
	return e?.at && e.kind === "place" && !WATER.has(id);
});
/** Sites in and around Jerusalem: shown as background dots only at city zoom. */
const JERUSALEM_SITES = new Set([
	"temple",
	"golgotha",
	"gethsemane",
	"praetorium",
	"caiaphas-house",
	"field-blood",
	"mount-olives",
	"bethphage",
	"bethany",
	"gehenna",
	"bethesda",
	"siloam",
	"kidron",
	"solomons-porch",
	"gabbatha",
	"herod-lodging",
]);
/** Places worth showing even when the map is zoomed far out. */
const MAJOR = new Set([
	"jerusalem",
	"babylon",
	"nineveh",
	"ur",
	"haran",
	"susa",
	"cyrene",
	"samaria-city",
]);

const JERUSALEM_DETAIL = {
	walls: pts(jerusalem.walls),
	temple: pts(jerusalem.templeMount),
	kidron: line(jerusalem.kidron),
	hinnom: line(jerusalem.hinnom),
};

/** Eases the view to each new target, unless `instant` says to jump (drags, pinches, the wheel). */
function useAnimatedView(
	target: ViewBox,
	instant: { current: boolean },
): [ViewBox, { current: ViewBox }] {
	const [view, setView] = useState(target);
	const viewRef = useRef(view);
	viewRef.current = view;
	const key = `${target.x.toFixed(3)},${target.y.toFixed(3)},${target.w.toFixed(3)}`;
	useEffect(() => {
		const from = viewRef.current;
		if (instant.current || prefersReducedMotion() || document.hidden) {
			instant.current = false;
			viewRef.current = target;
			setView(target);
			return;
		}
		const dist =
			Math.abs(Math.log(target.h / from.h)) +
			Math.hypot(target.x - from.x, target.y - from.y) /
				Math.max(from.h, target.h);
		const ms = Math.min(1100, 450 + dist * 180);
		const t0 = performance.now();
		let raf = 0;
		const step = (now: number) => {
			const t = Math.min(1, (now - t0) / ms);
			setView(lerpView(from, target, easeInOut(t)));
			if (t < 1) raf = requestAnimationFrame(step);
		};
		raf = requestAnimationFrame(step);
		return () => cancelAnimationFrame(raf);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [key]);
	return [view, viewRef];
}

const HINT_KEY = "info-bible:map-hint-seen";
const hintSeen = () => {
	try {
		return localStorage.getItem(HINT_KEY) === "1";
	} catch {
		return true;
	}
};
const markHintSeen = () => {
	try {
		localStorage.setItem(HINT_KEY, "1");
	} catch {}
};

const Recenter = () => (
	<svg
		viewBox="0 0 24 24"
		width="16"
		height="16"
		fill="none"
		stroke="currentColor"
		stroke-width="1.7"
		stroke-linecap="round"
		aria-hidden="true"
		focusable="false"
	>
		<circle cx="12" cy="12" r="4" />
		<path d="M12 2.5v3.5M12 18v3.5M2.5 12H6M18 12h3.5" />
	</svg>
);

export function MapView({
	era,
	focus,
	also,
	route,
	zoom,
	mini,
	aspect = 4 / 3,
	label,
	view,
	onViewChange,
	homeName,
}: Props) {
	const interactive = !!onViewChange && !mini;
	const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
	const svgRef = useRef<SVGSVGElement>(null);
	const [pxWidth, setPxWidth] = useState(480);
	useEffect(() => {
		const el = svgRef.current;
		if (!el) return;
		const ro = new ResizeObserver(
			([e]) =>
				e && e.contentRect.width > 0 && setPxWidth(e.contentRect.width),
		);
		ro.observe(el);
		return () => ro.disconnect();
	}, []);

	const target = useMemo(
		() => view ?? fitView(focus, also, zoom, aspect, route ?? []),
		[focus, also.join(), route?.join(), zoom, aspect, view],
	);
	const instant = useRef(false);
	const [v, vRef] = useAnimatedView(target, instant);

	// ---- Moving and zooming ----
	useMapGestures(svgRef, interactive, {
		getView: () => vRef.current,
		setView: (next, jump) => {
			instant.current = jump;
			onViewChange?.(next);
		},
		reset: () => onViewChange?.(null),
	});
	const zoomBy = (f: number) => onViewChange?.(zoomAt(vRef.current, f));

	// A short hint, once: on first hover with a mouse, or on first sight with touch.
	// Keyboard users get the keys whenever the map has keyboard focus.
	const [hint, setHint] = useState<string | null>(null);
	const hintTimer = useRef(0);
	const flashHint = (text: string) => {
		if (hintSeen()) return;
		markHintSeen();
		setHint(text);
		clearTimeout(hintTimer.current);
		hintTimer.current = window.setTimeout(() => setHint(null), 3500);
	};
	useEffect(() => {
		if (interactive && matchMedia("(pointer: coarse)").matches)
			flashHint("Drag to move · pinch to zoom");
		return () => clearTimeout(hintTimer.current);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [interactive]);
	const keysHint = "Arrow keys move · + − zoom · 0 resets";
	const k = pxWidth / v.w; // pixels per map unit
	const u = (px: number) => px / k; // map units for a size in pixels

	const regions = Object.entries(era.regions).flatMap(([rid, pid]) => {
		const shape = regionShapes[rid];
		const pol = era.polities.find((p) => p.id === pid);
		return shape && pol
			? [<polygon key={rid} points={pts(shape)} fill={TONES[pol.tone]} />]
			: [];
	});

	const fine = v.h < 420;
	const city = v.h < 14;

	// ---- Markers and labels (skipped for the mini map) ----
	let markers = null;
	let labels = null;
	if (!mini) {
		const inView = (p: [number, number], m = 0) =>
			p[0] > v.x - m &&
			p[0] < v.x + v.w + m &&
			p[1] > v.y - m &&
			p[1] < v.y + v.h + m;
		const here = entityById.get(focus);
		const herePt = pointOf(focus);
		const alsoIds = [...new Set([...also, ...(route ?? [])])].filter(
			(id) => id !== focus,
		);
		const minorIds = MENTIONED.filter(
			(id) =>
				id !== focus &&
				!alsoIds.includes(id) &&
				(v.h < 420 || MAJOR.has(id)) &&
				(v.h < 20 || !JERUSALEM_SITES.has(id)),
		);
		const isRegion = (id: string) => entityById.get(id)?.kind === "region";

		const fs = { here: 13.5, also: 12, minor: 11, region: 10.5 };
		const reqs: (LabelRequest & {
			cls: string;
			size: number;
			text: string;
		})[] = [];
		const push = (id: string, cls: string, size: number, dotPx: number) => {
			const p = pointOf(id);
			const e = entityById.get(id);
			if (!p || !e || !inView(p)) return;
			const text =
				id === "magdala"
					? "Magdala"
					: id === "gergesa"
						? "Gergesa"
						: e.name;
			reqs.push({
				id,
				x: p[0],
				y: p[1],
				w: u(text.length * size * 0.56),
				h: u(size * 1.15),
				gap: u(dotPx + 4),
				cls,
				size,
				text,
			});
		};
		if (here) push(focus, "plabel here", fs.here, 6);
		alsoIds.forEach((id) => push(id, "plabel", fs.also, 4));
		minorIds.forEach((id) => push(id, "plabel minor", fs.minor, 3));

		// Era region labels go in first so place labels avoid them.
		const rank = v.h > 900 ? 1 : v.h > 160 ? 2 : 3;
		const regionLabels = city
			? []
			: era.labels
					.filter(
						([, lo, la, r]) => r <= rank && inView(project(lo, la)),
					)
					.map(([text, lo, la]) => {
						const [x, y] = project(lo, la);
						const water = /Sea$/.test(text);
						const size = water ? 11 : fs.region;
						const w = u(text.length * size * (water ? 0.55 : 0.78));
						return {
							text,
							x,
							y,
							water,
							size,
							box: {
								x: x - w / 2,
								y: y - u(size),
								w,
								h: u(size * 1.2),
							},
						};
					});
		const water: {
			text: string;
			at: [number, number];
			min: number;
			max: number;
		}[] = [
			{ text: "Sea of Galilee", at: [35.59, 32.79], min: 0, max: 160 },
			{ text: "Dead Sea", at: [35.5, 31.45], min: 0, max: 400 },
		];
		const waterLabels = water
			.filter((w) => v.h > w.min && v.h < w.max && !city)
			.map((w) => {
				const [x, y] = project(...w.at);
				return { text: w.text, x, y };
			});
		const placed = placeLabels(
			reqs,
			regionLabels.map((r) => r.box),
		);
		const byId = new Map(reqs.map((r) => [r.id, r]));

		// Route: gentle curves between stops, ending in an arrow.
		let routePath = "";
		const stops = (route ?? [])
			.map(pointOf)
			.filter((p): p is [number, number] => !!p);
		if (stops.length > 1) {
			routePath = `M${stops[0]![0]} ${stops[0]![1]}`;
			for (let i = 1; i < stops.length; i++) {
				const [ax, ay] = stops[i - 1]!;
				const [bx, by] = stops[i]!;
				const dx = bx - ax;
				const dy = by - ay;
				const cx = (ax + bx) / 2 - dy * 0.18;
				const cy = (ay + by) / 2 + dx * 0.18;
				routePath += `Q${cx} ${cy} ${bx} ${by}`;
			}
		}

		const km = niceScale(1 / (k * UNITS_PER_KM));
		const barW = km * UNITS_PER_KM;
		const sx = v.x + u(16);
		const sy = v.y + v.h - u(16);

		markers = (
			<g>
				{routePath && (
					<path
						d={routePath}
						class="route"
						stroke-width={u(1.8)}
						stroke-dasharray={`${u(5)} ${u(5)}`}
						marker-end={`url(#arrow-${uid})`}
					/>
				)}
				{minorIds.map((id) => {
					const p = pointOf(id);
					return p && inView(p, u(10)) ? (
						<circle
							key={id}
							cx={p[0]}
							cy={p[1]}
							r={u(2.4)}
							class="dot-minor"
						/>
					) : null;
				})}
				{alsoIds.map((id) => {
					const p = pointOf(id);
					// A region gets no dot, unless a route starts or ends there.
					if (!p || !inView(p, u(10))) return null;
					if (isRegion(id) && !route?.includes(id)) return null;
					return (
						<circle
							key={id}
							cx={p[0]}
							cy={p[1]}
							r={u(3.4)}
							class="dot-also"
							stroke-width={u(1.5)}
						/>
					);
				})}
				{herePt && (
					<g>
						<circle
							cx={herePt[0]}
							cy={herePt[1]}
							r={u(isRegion(focus) ? 22 : 12)}
							class="halo pulse"
						/>
						{!isRegion(focus) && (
							<circle
								cx={herePt[0]}
								cy={herePt[1]}
								r={u(5)}
								class="dot-here"
								stroke-width={u(2)}
							/>
						)}
					</g>
				)}
				<g class="scalebar" stroke-width={u(1.5)}>
					<line x1={sx} y1={sy} x2={sx + barW} y2={sy} />
					<line x1={sx} y1={sy - u(3)} x2={sx} y2={sy + u(3)} />
					<line
						x1={sx + barW}
						y1={sy - u(3)}
						x2={sx + barW}
						y2={sy + u(3)}
					/>
					<text
						x={sx + barW + u(5)}
						y={sy + u(3.5)}
						font-size={u(10.5)}
					>
						{km < 1 ? `${km * 1000} m` : `${km} km`}
					</text>
				</g>
			</g>
		);

		labels = (
			<g>
				{regionLabels.map((r) => (
					<text
						key={r.text}
						x={r.x}
						y={r.y}
						class={r.water ? "wlabel" : "rlabel"}
						font-size={u(r.size)}
						letter-spacing={r.water ? 0 : u(r.size * 0.16)}
					>
						{r.text}
					</text>
				))}
				{waterLabels.map((w) => (
					<text
						key={w.text}
						x={w.x}
						y={w.y}
						class="wlabel"
						font-size={u(10.5)}
					>
						{w.text}
					</text>
				))}
				{placed.map((p) => {
					const r = byId.get(p.id)!;
					return (
						<text
							key={p.id}
							x={p.x}
							y={p.y}
							class={r.cls}
							font-size={u(r.size)}
							text-anchor={p.anchor}
							stroke-width={u(3)}
						>
							{r.text}
						</text>
					);
				})}
			</g>
		);
	}

	const svg = (
		<svg
			ref={svgRef}
			class={`map-svg${interactive ? " movable" : ""}`}
			viewBox={`${v.x} ${v.y} ${v.w} ${v.h}`}
			preserveAspectRatio={mini ? "xMidYMid slice" : "xMidYMid meet"}
			role="img"
			aria-label={label}
			aria-describedby={interactive ? `keys-${uid}` : undefined}
			tabIndex={interactive ? 0 : undefined}
			onPointerEnter={
				interactive
					? (e: PointerEvent) =>
							e.pointerType === "mouse" &&
							flashHint("Drag to move · scroll to zoom")
					: undefined
			}
			onFocus={
				interactive
					? (e: FocusEvent) =>
							(e.currentTarget as Element).matches(
								":focus-visible",
							) && setHint(keysHint)
					: undefined
			}
			onBlur={
				interactive
					? () => setHint((h) => (h === keysHint ? null : h))
					: undefined
			}
		>
			<defs>
				<clipPath id={`land-${uid}`}>
					<path d={geo.coarse.land} />
					<path d={geo.fine.land} />
				</clipPath>
				<marker
					id={`arrow-${uid}`}
					viewBox="0 0 10 10"
					refX="7"
					refY="5"
					markerWidth="5"
					markerHeight="5"
					orient="auto-start-reverse"
				>
					<path d="M0 1 L9 5 L0 9 z" class="arrowhead" />
				</marker>
			</defs>
			<rect
				x={v.x - v.w}
				y={v.y - v.h}
				width={v.w * 3}
				height={v.h * 3}
				class="sea"
			/>
			<path d={geo.coarse.land} class="land" />
			{fine && <path d={geo.fine.land} class="land" />}
			<g
				clip-path={`url(#land-${uid})`}
				class="regions"
				stroke-width={u(1.4)}
			>
				{regions}
			</g>
			<path d={fine ? geo.fine.lakes : geo.coarse.lakes} class="lake" />
			{Object.entries(fine ? geo.fine.rivers : geo.coarse.rivers).map(
				([name, d]) => (
					<path
						key={name}
						d={d}
						class="river"
						stroke-width={u(fine ? 1.4 : 1)}
					/>
				),
			)}
			{city && (
				<g>
					<path
						d={JERUSALEM_DETAIL.kidron}
						class="valley"
						stroke-width={u(1.4)}
					/>
					<path
						d={JERUSALEM_DETAIL.hinnom}
						class="valley"
						stroke-width={u(1.4)}
					/>
					<polygon
						points={JERUSALEM_DETAIL.walls}
						class="walls"
						stroke-width={u(1.6)}
					/>
					<polygon
						points={JERUSALEM_DETAIL.temple}
						class="temple-mount"
						stroke-width={u(1.2)}
					/>
				</g>
			)}
			{markers}
			{labels}
			{mini &&
				(() => {
					const p = pointOf(focus);
					return p ? (
						<circle
							cx={p[0]}
							cy={p[1]}
							r={u(4.5)}
							class="dot-here"
							stroke-width={u(1.6)}
						/>
					) : null;
				})()}
		</svg>
	);
	if (!interactive) return svg;
	return (
		<>
			{svg}
			<span id={`keys-${uid}`} class="sr-only">
				{keysHint}.
			</span>
			{hint && (
				<div class="map-hint" aria-hidden="true">
					{hint}
				</div>
			)}
			{view && (
				<button
					type="button"
					class="map-reset"
					onClick={() => onViewChange!(null)}
				>
					<Recenter /> Back to {homeName ?? "the passage"}
				</button>
			)}
			<div class="map-zoom" role="group" aria-label="Zoom the map">
				<button
					type="button"
					aria-label="Zoom in"
					onClick={() => zoomBy(ZOOM_STEP)}
				>
					<Icon name="plus" size={18} />
				</button>
				<span aria-hidden="true" />
				<button
					type="button"
					aria-label="Zoom out"
					onClick={() => zoomBy(1 / ZOOM_STEP)}
				>
					<Icon name="minus" size={18} />
				</button>
			</div>
		</>
	);
}
