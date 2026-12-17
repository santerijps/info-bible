import type { RefObject } from "preact";
import {
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
} from "preact/hooks";
import { entityById } from "../data/entities/index.ts";
import {
	BOOK_GROUPS,
	DIASPORA,
	HISTORY_BOOKS,
	HISTORY_ERAS,
	HISTORY_EVENTS,
	type HistoryEra,
	JUDAH,
	LATER_BOOKS,
	NORTH,
	PEOPLE,
	POWERS,
	SAMARITANS,
	type Strand,
	UNDATED,
} from "../data/history.ts";
import {
	chipWidth,
	historySpan,
	historyYear,
	LINE,
	layoutHistory,
	type Measure,
	MIN_WIDE,
	type HistoryLayout,
} from "../lib/history.ts";
import { Icon } from "./icons.tsx";
import { TONES } from "./palette.ts";

type Picked = { kind: "event" | "book"; index: number } | null;

/** Measures event labels with the chart's own font (.h-ev), so long ones wrap. */
function measureLabel(): Measure {
	const ctx = document.createElement("canvas").getContext("2d");
	if (!ctx) return (text, bold) => text.length * (bold ? 7 : 6.6);
	const family = getComputedStyle(document.documentElement)
		.getPropertyValue("--sans")
		.trim();
	return (text, bold) => {
		ctx.font = `${bold ? 600 : 400} 12.5px ${family || "sans-serif"}`;
		return ctx.measureText(text).width;
	};
}

/** Becomes true once the web fonts have loaded, so text is measured in them. */
function useFontsReady() {
	const [ready, setReady] = useState(false);
	useEffect(() => {
		let live = true;
		void document.fonts?.ready.then(() => live && setReady(true));
		return () => {
			live = false;
		};
	}, []);
	return ready;
}

/** The width inside an element's padding, kept up to date. */
function useContentWidth(ref: RefObject<HTMLElement | null>) {
	const measure = (el: HTMLElement | null) => {
		if (!el) return document.documentElement.clientWidth - 32;
		const cs = getComputedStyle(el);
		return Math.floor(
			el.clientWidth -
				parseFloat(cs.paddingLeft) -
				parseFloat(cs.paddingRight),
		);
	};
	const [width, setWidth] = useState(() => measure(null));
	useLayoutEffect(() => {
		const el = ref.current;
		if (!el) return;
		setWidth(measure(el));
		// Redraw on the next frame, not inside the observer's callback: the new
		// chart changes the page's height, which would trigger it again at once.
		let frame = 0;
		const ro = new ResizeObserver(() => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => setWidth(measure(el)));
		});
		ro.observe(el);
		return () => {
			cancelAnimationFrame(frame);
			ro.disconnect();
		};
	}, []);
	return width;
}

/**
 * The whole story, Adam to AD 70: one line that splits into two kingdoms,
 * the powers around them, the main events, and when each book was written.
 * A chart for sighted readers, and the same content as a list.
 */
export function History({
	narrow,
	here,
	back,
	onOpenEntity,
}: {
	narrow: boolean;
	/** Where the reader came from, marked on the line. */
	here?: { year: number; label: string };
	back: { href: string; label: string };
	onOpenEntity: (id: string) => void;
}) {
	const [view, setView] = useState<"chart" | "list">("chart");
	const [picked, setPicked] = useState<Picked>(null);
	const ref = useRef<HTMLElement>(null);
	const space = useContentWidth(ref);
	const phone = narrow && space < MIN_WIDE;
	const fonts = useFontsReady();
	const layout = useMemo(
		() => layoutHistory(phone, here, space, measureLabel()),
		[phone, space, fonts, here?.year, here?.label],
	);

	useEffect(() => {
		if (!picked) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") setPicked(null);
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [picked]);

	return (
		<main class="history" id="text" tabIndex={-1} ref={ref}>
			<a class="h-back" href={back.href}>
				<Icon name="left" size={16} /> {back.label}
			</a>
			<p class="eyebrow">Adam to AD 70</p>
			<h1>The story of Israel</h1>
			<p class="h-intro">
				One people, two kingdoms, exile and return: the powers around
				them, the main events, and when each book of the Bible was
				written. Early dates and the dates of many books are traditional
				and disputed; those marked * especially.
			</p>
			<div class="h-bar">
				<div class="seg" role="group" aria-label="Show as">
					<button
						type="button"
						aria-pressed={view === "chart"}
						onClick={() => setView("chart")}
					>
						Chart
					</button>
					<button
						type="button"
						aria-pressed={view === "list"}
						onClick={() => {
							setView("list");
							setPicked(null);
						}}
					>
						List
					</button>
				</div>
				<ul class="h-legend" aria-label="Kinds of book">
					{Object.values(BOOK_GROUPS).map((g) => (
						<li key={g.name}>
							<i style={{ background: g.color }} />
							{g.name}
						</li>
					))}
				</ul>
			</div>
			{view === "chart" ? (
				<>
					<p class="sr-only">
						The chart is a picture of the list view, which has the
						same content as text.
					</p>
					<Chart layout={layout} picked={picked} onPick={setPicked} />
				</>
			) : (
				<HistoryList onOpenEntity={onOpenEntity} />
			)}
			{picked && view === "chart" && (
				<Detail
					picked={picked}
					onClose={() => setPicked(null)}
					onOpenEntity={onOpenEntity}
				/>
			)}
		</main>
	);
}

function Chart({
	layout: L,
	picked,
	onPick,
}: {
	layout: HistoryLayout;
	picked: Picked;
	onPick: (p: Picked) => void;
}) {
	const { cols, narrow, erasInText, booksInText } = L;
	const isPicked = (kind: "event" | "book", index: number) =>
		picked?.kind === kind && picked.index === index;
	return (
		<svg
			class={`h-chart${narrow ? " h-phone" : ""}`}
			viewBox={`0 0 ${L.width} ${L.height}`}
			width={L.width}
			height={L.height}
			aria-hidden="true"
			focusable="false"
		>
			{/* Era bands */}
			<rect
				x="0"
				y="0"
				width={L.width}
				height={L.top - 20}
				class="h-band-u"
			/>
			{L.eras.map(({ era, y0, y1 }, i) => (
				<rect
					key={era.id}
					x="0"
					y={y0}
					width={L.width}
					height={y1 - y0}
					class={i % 2 ? "h-band-b" : "h-band-a"}
				/>
			))}
			{!erasInText && (
				<>
					<text x="42" y="22" class="h-era">
						Before history can date
					</text>
					{L.eras.map(({ era, y0 }) => (
						<text key={era.id} x="42" y={y0 + 18} class="h-era">
							{era.name}
						</text>
					))}
				</>
			)}
			{!narrow && (
				<>
					{L.ticks.map((t) => (
						<text
							key={t.year}
							x={cols.main - 64}
							y={t.y + 4}
							class="h-tick"
							text-anchor="end"
						>
							{historyYear(t.year)}
						</text>
					))}
					{L.breaks.map((b) => (
						<path
							key={b}
							d={`M${cols.main - 56} ${b - 4} l6 4 l-6 4`}
							class="h-break"
						/>
					))}
					{!booksInText && (
						<text x={cols.book} y={L.y(-2000) - 14} class="h-lane">
							Books written
						</text>
					)}
				</>
			)}
			{erasInText && (
				<text x={cols.text} y="22" class="h-era">
					Before history can date
				</text>
			)}

			{/* Powers rail */}
			{L.powers.map(({ power, y0, y1 }) => (
				<g key={power.label}>
					<rect
						x={cols.rail}
						y={y0}
						width={cols.railWidth}
						height={y1 - y0}
						rx="3"
						fill={TONES[power.tone]}
						class="h-power"
					/>
					{!narrow && y1 - y0 > power.label.length * 6 + 12 && (
						<text
							transform={`translate(${cols.rail + cols.railWidth / 2} ${y0 + 6}) rotate(90)`}
							dominant-baseline="central"
							class="h-power-t"
						>
							{power.label}
						</text>
					)}
				</g>
			))}

			{/* The lines */}
			<line
				x1={cols.main}
				x2={cols.main}
				y1="20"
				y2={L.y(-2000)}
				class="h-ln-pre"
			/>
			{L.forks.map((f, i) => (
				<path
					key={i}
					d={`M${f.from[0]} ${f.from[1]} C ${f.from[0]} ${(f.from[1] + f.to[1]) / 2}, ${f.to[0]} ${(f.from[1] + f.to[1]) / 2}, ${f.to[0]} ${f.to[1]}`}
					class={`h-ln ${f.kind === "north" ? "h-ln-north" : "h-ln-thin h-dash"}`}
				/>
			))}
			{L.strands.map((s) => (
				<line
					key={s.strand.label}
					x1={s.x}
					x2={s.x}
					y1={s.y0}
					y2={s.y1}
					class={`h-ln h-ln-${s.kind}${s.strand.dashed ? " h-dash" : ""}`}
				/>
			))}
			{L.ends.map(([x, y]) => (
				<text
					key={`${x},${y}`}
					x={x}
					y={y + 16}
					class="h-end"
					text-anchor="middle"
				>
					✕
				</text>
			))}
			{!narrow &&
				[
					[NORTH, cols.north],
					[SAMARITANS, cols.north],
					[DIASPORA, cols.diaspora + 16],
				].map(([s, x]) => (
					<text
						key={(s as Strand).label}
						transform={`translate(${(x as number) - 8} ${L.y((s as Strand).from) + 36}) rotate(90)`}
						class="h-line-t"
					>
						{(s as Strand).label}
					</text>
				))}

			{/* Text column */}
			{L.labels.map((l) =>
				l.kind === "undated" ? (
					<g key={l.text}>
						<circle cx={cols.main} cy={l.y} r="4" class="h-dot-u" />
						<line
							x1={cols.main + 5}
							x2={cols.text - 6}
							y1={l.y}
							y2={l.labelY - 4}
							class="h-lead"
						/>
						<text x={cols.text} y={l.labelY} class="h-ev">
							{l.text}
						</text>
					</g>
				) : (
					<text
						key={l.kind + l.text}
						x={cols.text}
						y={l.labelY}
						class={l.kind === "era" ? "h-era" : "h-strand"}
					>
						{l.text}
					</text>
				),
			)}
			{L.events.map((p) => (
				<g
					key={p.index}
					class={`h-pick${p.event.major ? " major" : ""}${isPicked("event", p.index) ? " on" : ""}`}
					onClick={() => onPick({ kind: "event", index: p.index })}
				>
					<circle
						cx={p.x}
						cy={p.y}
						r={p.event.major ? 4.5 : 3}
						class="h-dot"
					/>
					<line
						x1={p.x + 5}
						x2={cols.text - 6}
						y1={p.y}
						y2={p.labelY - 4}
						class="h-lead"
					/>
					<rect
						x={cols.text - 4}
						y={p.labelY - 13}
						width={
							booksInText
								? L.width - cols.text
								: cols.book - cols.text - 16
						}
						height={p.rest ? 17 + LINE : 17}
						class="h-hit"
					/>
					<text x={cols.text} y={p.labelY} class="h-ev">
						<tspan class="h-yr">{historyYear(p.event.year)}</tspan>{" "}
						{p.first}
						{p.rest && (
							<tspan x={cols.text} dy={LINE}>
								{p.rest}
							</tspan>
						)}
					</text>
				</g>
			))}
			{L.here && (
				<g class="h-here">
					<circle cx={cols.main} cy={L.here.y} r="7" />
					<line
						x1={cols.main + 8}
						x2={cols.text - 6}
						y1={L.here.y}
						y2={L.here.labelY - 4}
						class="h-lead"
					/>
					<text x={cols.text} y={L.here.labelY}>
						You are reading {L.here.label}
					</text>
				</g>
			)}
			{L.books.map((p) => {
				const g = BOOK_GROUPS[p.book.group];
				const w = chipWidth(p.book.name);
				return (
					<g
						key={`b${p.index}`}
						class={`h-pick h-book${isPicked("book", p.index) ? " on" : ""}`}
						onClick={() => onPick({ kind: "book", index: p.index })}
					>
						<rect
							x={p.x}
							y={p.labelY - 13}
							width={w}
							height="18"
							rx="9"
							class="h-chip"
						/>
						<circle
							cx={p.x + 9}
							cy={p.labelY - 4}
							r="3.5"
							fill={g.color}
						/>
						<text x={p.x + 17} y={p.labelY}>
							{p.book.name}
						</text>
					</g>
				);
			})}
			<text x={cols.text} y={L.laterY} class="h-later">
				{L.later.map((line, i) => (
					<tspan key={i} x={cols.text} dy={i ? LINE : 0}>
						{line}
					</tspan>
				))}
			</text>
		</svg>
	);
}

/** The card for a tapped event or book. */
function Detail({
	picked,
	onClose,
	onOpenEntity,
}: {
	picked: NonNullable<Picked>;
	onClose: () => void;
	onOpenEntity: (id: string) => void;
}) {
	const ev = picked.kind === "event" ? HISTORY_EVENTS[picked.index]! : null;
	const bk = picked.kind === "book" ? HISTORY_BOOKS[picked.index]! : null;
	const entity = ev?.entityId ? entityById.get(ev.entityId) : undefined;
	return (
		<div class="h-detail" role="status">
			<div>
				<p class="kicker">
					{ev
						? `${historyYear(ev.year)}${ev.disputed ? " · date disputed" : ""}`
						: `Written ${historySpan(bk!.from, bk!.to)}`}
					{bk && ` · ${BOOK_GROUPS[bk.group].name}`}
				</p>
				<p class="h-detail-t">{ev ? ev.label : bk!.name}</p>
				{bk?.note && <p class="h-detail-n">{bk.note}</p>}
				{entity && (
					<button
						type="button"
						class="h-link"
						onClick={() => onOpenEntity(entity.id)}
					>
						More about {entity.name.split(",")[0]}
					</button>
				)}
			</div>
			<button
				type="button"
				class="icon-btn"
				aria-label="Close"
				onClick={onClose}
			>
				<Icon name="x" />
			</button>
		</div>
	);
}

/** The same content as text, era by era: for screen readers, and for anyone who prefers it. */
function HistoryList({ onOpenEntity }: { onOpenEntity: (id: string) => void }) {
	const within = (e: HistoryEra, from: number, to = from) =>
		from < e.to && to >= e.from;
	const strands = (e: HistoryEra) =>
		[...PEOPLE, NORTH, SAMARITANS, ...JUDAH, DIASPORA].filter((s) =>
			within(e, s.from, s.to),
		);
	return (
		<div class="h-list">
			<section>
				<h2>Before history can date</h2>
				<p>
					{UNDATED.join(" · ")}. The Bible gives no dates here that
					history can check.
				</p>
			</section>
			{HISTORY_ERAS.map((e) => {
				const evs = HISTORY_EVENTS.filter(
					(v) =>
						(v.year >= e.from && v.year < e.to) ||
						(e.id === "rome" && v.year === e.to),
				);
				const bks = HISTORY_BOOKS.filter(
					(b) => b.from >= e.from && b.from < e.to,
				);
				const pows = POWERS.filter((p) => within(e, p.from, p.to));
				return (
					<section key={e.id}>
						<p class="kicker">{historySpan(e.from, e.to)}</p>
						<h2>{e.name}</h2>
						<p>{e.summary}</p>
						<dl>
							<div>
								<dt>Israel</dt>
								<dd>
									{strands(e)
										.map(
											(s) =>
												`${s.label} (${historySpan(Math.max(s.from, e.from), Math.min(s.to, e.to))})`,
										)
										.join(" · ")}
								</dd>
							</div>
							<div>
								<dt>Powers</dt>
								<dd>
									{pows.map((p) => p.label).join(" · ") ||
										"None that ruled Canaan"}
								</dd>
							</div>
						</dl>
						<h3>Events</h3>
						<ol class="h-list-ev">
							{evs.map((v) => {
								const ent = v.entityId
									? entityById.get(v.entityId)
									: undefined;
								return (
									<li
										key={v.label}
										class={v.major ? "major" : undefined}
									>
										<span>{historyYear(v.year)}</span>
										<span>
											{v.label}
											{v.disputed && (
												<span class="h-q">
													{" "}
													(date disputed)
												</span>
											)}
											{ent && (
												<>
													{" "}
													<button
														type="button"
														class="h-link"
														onClick={() =>
															onOpenEntity(ent.id)
														}
													>
														About{" "}
														{ent.name.split(",")[0]}
													</button>
												</>
											)}
										</span>
									</li>
								);
							})}
						</ol>
						<h3>Books written</h3>
						{bks.length ? (
							<ul class="h-list-bk">
								{bks.map((b) => (
									<li key={b.name}>
										<i
											style={{
												background:
													BOOK_GROUPS[b.group].color,
											}}
										/>
										<span>
											{b.name}{" "}
											<span class="h-q">
												{historySpan(b.from, b.to)}
											</span>
											{b.note && (
												<span class="h-q">
													{" "}
													· {b.note}
												</span>
											)}
										</span>
									</li>
								))}
							</ul>
						) : (
							<p class="h-q">
								None from this time, on the traditional dating.
							</p>
						)}
						{e.id === "rome" && (
							<p class="h-q">
								Written after AD 70: {LATER_BOOKS}.
							</p>
						)}
					</section>
				);
			})}
		</div>
	);
}
