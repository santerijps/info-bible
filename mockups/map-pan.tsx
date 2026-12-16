// Mockup: panning and zooming the map. Uses the real map component; the controls are static.
// Served with: bun --port=5174 mockups/map-pan.html
import { render } from "preact";
import { useState } from "preact/hooks";
import { eraById } from "../src/data/eras.ts";
import { Icon } from "../src/app/icons.tsx";
import { MapView } from "../src/app/MapView.tsx";
import {
	fitView,
	ZOOMS,
	ZOOM_LABEL,
	type ViewBox,
	type Zoom,
} from "../src/lib/mapview.ts";

const era = eraById.get("ministry")!;
const also = ["nazareth", "zebulun", "naphtali"];
const route = ["nazareth", "capernaum"];
const base = fitView("capernaum", also, "local", 4 / 3, route);
// As if the reader dragged the map south-west and zoomed in a little.
const moved: ViewBox = (() => {
	const w = base.w * 0.62;
	const h = base.h * 0.62;
	return { x: base.x + base.w * 0.06, y: base.y + base.h * 0.42, w, h };
})();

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
	>
		<circle cx="12" cy="12" r="4" />
		<path d="M12 2.5v3.5M12 18v3.5M2.5 12H6M18 12h3.5" />
	</svg>
);

function Seg({ zoom, wide }: { zoom: Zoom | null; wide?: boolean }) {
	return (
		<div
			class={`seg${wide ? " wide" : ""}`}
			role="group"
			aria-label="Map zoom"
		>
			{ZOOMS.map((z) => (
				<button type="button" key={z} aria-pressed={z === zoom}>
					{ZOOM_LABEL[z]}
				</button>
			))}
		</div>
	);
}

function Map({
	view,
	hint,
	reset,
	focusRing,
}: {
	view?: ViewBox;
	hint?: string;
	reset?: boolean;
	focusRing?: boolean;
}) {
	return (
		<div class={`map-wrap pz${focusRing ? " focus" : ""}`}>
			<MapView
				era={era}
				focus="capernaum"
				also={also}
				route={route}
				zoom="local"
				view={view}
				label="Map of Capernaum"
			/>
			{hint && <div class="pz-hint">{hint}</div>}
			{reset && (
				<button type="button" class="pz-reset">
					<Recenter /> Back to Capernaum
				</button>
			)}
			<div class="pz-zoom" role="group" aria-label="Zoom the map">
				<button type="button" aria-label="Zoom in">
					<Icon name="plus" size={18} />
				</button>
				<span aria-hidden="true" />
				<button type="button" aria-label="Zoom out">
					<Icon name="minus" size={18} />
				</button>
			</div>
		</div>
	);
}

function DeskCard(props: {
	zoom: Zoom | null;
	view?: ViewBox;
	hint?: string;
	reset?: boolean;
	focusRing?: boolean;
}) {
	return (
		<section class="card map-card">
			<header class="card-head main">
				<div>
					<p class="kicker">Where</p>
					<h2>
						Capernaum <span class="muted">· Galilee</span>
					</h2>
				</div>
				<Seg zoom={props.zoom} />
			</header>
			<Map
				view={props.view}
				hint={props.hint}
				reset={props.reset}
				focusRing={props.focusRing}
			/>
			<div class="era">
				<p class="era-name">
					<span class="era-years">AD 6 – AD 41</span> {era.name}
				</p>
			</div>
		</section>
	);
}

function Phone({
	view,
	hint,
	reset,
	zoom,
}: {
	view?: ViewBox;
	hint?: string;
	reset?: boolean;
	zoom: Zoom | null;
}) {
	return (
		<div class="pz-phone">
			<div class="pz-sheet">
				<div class="pz-grab" />
				<div class="sheet-head">
					<div>
						<p class="kicker">4:12–17 · Jesus moves to Capernaum</p>
						<h2>
							Capernaum <span class="muted">· Galilee</span>
						</h2>
					</div>
					<span class="icon-btn">
						<Icon name="x" />
					</span>
				</div>
				<div class="seg wide sheet-tabs" role="group">
					<button type="button" aria-pressed="true">
						<Icon name="map" size={16} /> Map
					</button>
					<button type="button" aria-pressed="false">
						<Icon name="clock" size={16} /> Timeline
					</button>
				</div>
				<Map view={view} hint={hint} reset={reset} />
				<div class="map-foot">
					<Seg zoom={zoom} wide />
				</div>
			</div>
		</div>
	);
}

const STATES = [
	{
		n: "1",
		title: "At rest",
		about: "The map shows the passage as now. Small + and − buttons sit in the bottom-right corner. The first time the pointer rests on the map, a hint fades in for a few seconds, then never again.",
		desk: <DeskCard zoom="local" hint="Drag to move · scroll to zoom" />,
		phone: <Phone zoom="local" hint="Drag to move · pinch to zoom" />,
	},
	{
		n: "2",
		title: "After moving the map",
		about: "Once the reader drags or zooms, “Back to Capernaum” appears in the top-left and no zoom level is highlighted. The button, a zoom level, or moving on to the next passage brings the map back to the passage.",
		desk: <DeskCard zoom={null} view={moved} reset />,
		phone: <Phone zoom={null} view={moved} reset />,
	},
	{
		n: "3",
		title: "With the keyboard",
		about: "The map can be focused with Tab. Arrow keys move it, + and − zoom, and 0 goes back to the passage. The hint names the keys. Screen readers still get the map’s description.",
		desk: (
			<DeskCard
				zoom="local"
				hint="Arrow keys move · + − zoom · 0 resets"
				focusRing
			/>
		),
		phone: null,
	},
];

function Page() {
	const [theme, setTheme] = useState("light");
	document.documentElement.dataset.theme = theme;
	return (
		<>
			<header class="m-head">
				<h1>Moving and zooming the map</h1>
				<p>
					Drag to move; scroll, pinch or the + − buttons to zoom. The
					City / Area / Land / World buttons stay as quick jumps. The
					map underneath is the real one; the controls are drawn in
					place.
				</p>
				<div class="m-theme" role="group" aria-label="Theme">
					{["light", "dark"].map((t) => (
						<button
							type="button"
							key={t}
							aria-pressed={t === theme}
							onClick={() => setTheme(t)}
						>
							{t === "light" ? "Light" : "Dark"}
						</button>
					))}
				</div>
			</header>
			{STATES.map((s) => (
				<section class="m-opt" key={s.n}>
					<div class="m-label">
						<span class="m-letter">{s.n}</span>
						<div>
							<h2>{s.title}</h2>
							<p>{s.about}</p>
						</div>
					</div>
					<div class="m-row">
						<div>
							<p class="m-cap">Desktop</p>
							<div class="pz-desk">{s.desk}</div>
						</div>
						{s.phone && (
							<div>
								<p class="m-cap">Phone</p>
								{s.phone}
							</div>
						)}
					</div>
				</section>
			))}
		</>
	);
}

render(<Page />, document.getElementById("app")!);
