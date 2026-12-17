import { useRef } from "preact/hooks";
import { entityById } from "../data/entities/index.ts";
import { eraById } from "../data/eras.ts";
import { ZOOMS, ZOOM_LABEL, type ViewBox, type Zoom } from "../lib/mapview.ts";
import { HISTORY_HREF } from "../lib/route.ts";
import type { IndexedScene } from "../lib/scenes.ts";
import { formatYear, formatYearRange } from "../lib/time.ts";
import { whereIs } from "../lib/where.ts";
import { Icon } from "./icons.tsx";
import { MapView } from "./MapView.tsx";
import { TONES } from "./palette.ts";
import { Timeline } from "./Timeline.tsx";

export interface ContextState {
	scene: IndexedScene;
	/** A place picked with "Show on map", shown instead of the scene's place. */
	focus: string | null;
	zoom: Zoom;
	/** The area the reader moved the map to, if they did. */
	view: ViewBox | null;
}

export function describe({ scene, focus }: ContextState) {
	const era = eraById.get(scene.era)!;
	const placeId = focus ?? scene.place;
	const place = entityById.get(placeId);
	const where = whereIs(placeId, era);
	// Region names are Roman-era names; in earlier eras they would be anachronistic.
	const roman = ["herod", "archelaus", "ministry"].includes(era.id);
	const regionName =
		place?.kind === "region" || !roman ? undefined : where.regionName;
	const title = place?.name ?? "";
	const ruler = where.polity?.name ?? era.name;
	const mapLabel = [
		`Map of ${title}${regionName ? `, ${regionName}` : ""}`,
		where.polity
			? `ruled at this time by ${where.polity.name}${where.polity.ruler ? ` (${where.polity.ruler})` : ""}`
			: "",
		scene.route && !focus
			? `Route: ${scene.route.map((id) => entityById.get(id)?.name).join(" to ")}`
			: "",
	]
		.filter(Boolean)
		.join(". ");
	return { era, placeId, title, regionName, ruler, mapLabel };
}

const eraYears = (from: number, to: number) =>
	`${formatYear(from)} – ${formatYear(to)}`.replace(
		/ BC – (\d+) BC/,
		"–$1 BC",
	);

export function MapCard({
	state,
	onZoom,
	onClearFocus,
	onView,
	inSheet,
}: {
	state: ContextState;
	onZoom: (z: Zoom) => void;
	onClearFocus: () => void;
	onView: (v: ViewBox | null) => void;
	inSheet?: boolean;
}) {
	const { scene, focus, zoom } = state;
	const d = describe(state);
	const zoomSeg = (
		<div
			class={`seg${inSheet ? " wide" : ""}`}
			role="group"
			aria-label="Map zoom"
		>
			{ZOOMS.map((z) => (
				<button
					type="button"
					key={z}
					aria-pressed={!state.view && z === zoom}
					onClick={() => onZoom(z)}
				>
					{ZOOM_LABEL[z]}
				</button>
			))}
		</div>
	);
	return (
		<section
			class="card map-card"
			aria-labelledby={inSheet ? undefined : "where-h"}
			aria-label={inSheet ? "Map" : undefined}
		>
			<header class="card-head main">
				<div>
					<p class="kicker">Where</p>
					<h2 id="where-h">
						{d.title}{" "}
						{d.regionName && (
							<span class="muted">· {d.regionName}</span>
						)}
					</h2>
				</div>
				{zoomSeg}
			</header>
			<div class="map-wrap">
				<MapView
					era={d.era}
					focus={d.placeId}
					also={focus ? [] : (scene.also ?? [])}
					route={focus ? undefined : scene.route}
					zoom={zoom}
					label={d.mapLabel}
					view={state.view}
					onViewChange={onView}
					homeName={d.title}
				/>
				{focus && (
					<div class="map-focus-note">
						Showing {entityById.get(focus)?.name}
						<button
							type="button"
							class="icon-btn"
							aria-label="Back to the passage's place"
							onClick={onClearFocus}
						>
							<Icon name="x" size={16} />
						</button>
					</div>
				)}
			</div>
			{inSheet && (
				<div class="map-foot" data-sheet-peek>
					{zoomSeg}
				</div>
			)}
			{scene.note && !focus && <p class="scene-note">{scene.note}</p>}
			<div class="era">
				<p class="era-name">
					<span class="era-years">
						{eraYears(d.era.from, d.era.to)}
					</span>{" "}
					{d.era.name}
				</p>
				<p class="era-summary">{d.era.summary}</p>
				<ul class="legend" aria-label="Map key">
					{d.era.polities.map((p) => (
						<li key={p.id}>
							<span
								class="sw"
								style={{ background: TONES[p.tone] }}
								aria-hidden="true"
							/>
							<span>
								<b>{p.name}</b>
								{p.ruler && <small>{p.ruler}</small>}
							</span>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}

export function TimeCard({
	scene,
	inSheet,
}: {
	scene: IndexedScene;
	inSheet?: boolean;
}) {
	const era = eraById.get(scene.era)!;
	return (
		<section
			class="card time-card"
			aria-labelledby={inSheet ? undefined : "when-h"}
			aria-label={inSheet ? "Timeline" : undefined}
		>
			<header class="card-head main">
				<div>
					<p class="kicker">When</p>
					<h2 id="when-h">
						{formatYearRange(scene.year)}{" "}
						<span class="muted">· {era.name}</span>
					</h2>
				</div>
			</header>
			<Timeline year={scene.year} />
			<a class="time-all" href={HISTORY_HREF}>
				See the whole timeline <Icon name="right" size={16} />
			</a>
		</section>
	);
}

/** The mobile bar that sums up the passage and opens the sheet. */
export function Dock({
	state,
	onOpen,
}: {
	state: ContextState;
	onOpen: () => void;
}) {
	const d = describe(state);
	// A swipe up on the dock (finger, mouse or pen) opens the sheet, as a tap does.
	const swipe = useRef<number | null>(null);
	const swiped = useRef(0);
	return (
		<button
			type="button"
			class="dock"
			onClick={() => {
				// The click that ends a swipe has already opened the sheet.
				if (performance.now() - swiped.current > 400) onOpen();
			}}
			onPointerDown={(e) => {
				if (e.button !== 0) return;
				swipe.current = e.clientY;
				// Keep the swipe even once the pointer leaves the dock.
				e.currentTarget.setPointerCapture(e.pointerId);
			}}
			onPointerMove={(e) => {
				if (swipe.current === null || swipe.current - e.clientY <= 24)
					return;
				swipe.current = null;
				swiped.current = performance.now();
				onOpen();
			}}
			onPointerUp={() => {
				swipe.current = null;
			}}
			onPointerCancel={() => {
				swipe.current = null;
			}}
			aria-haspopup="dialog"
		>
			<span class="dock-map" aria-hidden="true">
				<MapView
					era={d.era}
					focus={d.placeId}
					also={[]}
					zoom={state.zoom === "world" ? "land" : state.zoom}
					mini
					aspect={64 / 52}
					label=""
				/>
			</span>
			<span class="dock-text">
				<b>
					{d.title}{" "}
					{d.regionName && (
						<span class="muted">· {d.regionName}</span>
					)}
				</b>
				<small>
					{formatYearRange(state.scene.year)} · {d.ruler}
				</small>
			</span>
			<span class="dock-chev" aria-hidden="true">
				<Icon name="up" />
			</span>
			<span class="sr-only">Show map and timeline</span>
		</button>
	);
}
