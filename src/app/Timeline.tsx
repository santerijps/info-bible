import { anchors } from "../data/timeline.ts";
import type { Scene } from "../data/types.ts";
import { formatYear, relations, roughYears } from "../lib/time.ts";

/** The long view, Abraham to the first century; the lens zooms on Jesus' world. */
const X0 = -2100;
const X1 = 100;
const M0 = -40;
const M1 = 75;
const LONG = anchors.filter(
	(a) => a.major && a.year !== undefined && a.year < -400,
);
const LENS = ["herod", "birth", "prefects", "crucifixion", "temple-falls"].map(
	(id) => anchors.find((a) => a.id === id)!,
);

const pct = (y: number, a: number, b: number) =>
	`${(((y - a) / (b - a)) * 100).toFixed(2)}%`;

function Ticks({ list, a, b }: { list: typeof anchors; a: number; b: number }) {
	return (
		<>
			{list.map((t, i) => (
				<div
					key={t.id}
					class={`tick ${i % 2 ? "down" : "up"}${i === 0 ? " edge-l" : ""}${i === list.length - 1 && t.year! > b - (b - a) * 0.08 ? " edge-r" : ""}`}
					style={{ left: pct(t.year!, a, b) }}
				>
					<span>{t.short}</span>
				</div>
			))}
		</>
	);
}

function Marker({ year, a, b }: { year: Scene["year"]; a: number; b: number }) {
	if (Array.isArray(year)) {
		const [s, e] = year.map((y) => Math.min(Math.max(y, a), b)) as [
			number,
			number,
		];
		return (
			<div
				class="span-bar"
				style={{
					left: pct(s, a, b),
					width: `calc(${pct(e, a, b)} - ${pct(s, a, b)})`,
				}}
			/>
		);
	}
	if (year < a || year > b) return null;
	return <div class="now" style={{ left: pct(year, a, b) }} />;
}

export function Timeline({ year }: { year: Scene["year"] }) {
	const end = Array.isArray(year) ? year[1] : year;
	const rel = relations(end);
	const span = Array.isArray(year) ? year : null;
	const inLens = Array.isArray(year) ? year[1] >= M0 : year >= M0;

	return (
		<div class="timeline">
			<div class="track macro" aria-hidden="true">
				<div class="undated">
					<span>Adam</span>
					<small>undated</small>
				</div>
				<div class="axis">
					<Ticks list={LONG} a={X0} b={X1} />
					<div
						class="lens-mark"
						style={{
							left: pct(M0, X0, X1),
							width: `calc(${pct(M1, X0, X1)} - ${pct(M0, X0, X1)})`,
						}}
					/>
					<Marker year={year} a={X0} b={X1} />
				</div>
			</div>
			<div class="track micro" aria-hidden="true" data-sheet-peek>
				<div class="axis">
					<Ticks list={LENS} a={M0} b={M1} />
					{inLens && <Marker year={year} a={M0} b={M1} />}
				</div>
				<div class="ends">
					<span>40 BC</span>
					<span>Close-up of the shaded span</span>
					<span>AD 75</span>
				</div>
			</div>
			<ul
				class="relative"
				aria-label="How this moment relates to other events"
			>
				{span && (
					<li>
						<span class="rel after">
							Spans ≈ {roughYears(span[1] - span[0])} years
						</span>
						<span class="what">
							{formatYear(span[0])} to {formatYear(span[1])}
						</span>
						<span class="when" />
					</li>
				)}
				{rel.map((r) => (
					<li key={r.anchor.id}>
						<span class={`rel ${r.years > 0 ? "after" : "before"}`}>
							{span ? r.text.replace("≈", "ends ≈") : r.text}
						</span>
						<span class="what">{r.anchor.label}</span>
						<span class="when">
							{r.anchor.approx ?? formatYear(r.anchor.year!)}
						</span>
					</li>
				))}
			</ul>
			<p class="fine">
				Early dates are approximate and debated. The timeline shows
				order and rough distance.
			</p>
		</div>
	);
}
