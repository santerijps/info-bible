import type { ComponentChildren } from "preact";
import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks";
import { entityById } from "../data/entities/index.ts";
import { book, mentions, type Note } from "../lib/book.ts";
import { chapterOf, formatRef, verseOf, type VerseKey } from "../lib/refs.ts";
import { chapterHref, entryHref } from "../lib/route.ts";
import type { Entity, Kin, LifeEvent, Profile } from "../data/types.ts";
import { Icon } from "./icons.tsx";
import { KIND_LABEL } from "./palette.ts";

export type PopupTarget =
	{ kind: "entity"; id: string } | { kind: "note"; id: string };

/** The tabs of a person's fuller profile, behind “More about …”. */
export type ProfileTab = "overview" | "people" | "scripture";

interface BodyProps {
	target: PopupTarget;
	current: VerseKey;
	onClose: () => void;
	onShowOnMap: (placeId: string) => void;
	onGoTo: (k: VerseKey) => void;
	/** Open another entry in the same popup, keeping the profile open on this tab. */
	onOpenEntity: (id: string, tab: ProfileTab | null) => void;
	/** The entry this one was opened from, to step back to. */
	back?: { name: string; onBack: () => void };
	/** The profile tab to show open, when arriving from another entry. */
	tab?: ProfileTab | null;
}

const MAX_REFS = 24;

function EntityBody({
	id,
	current,
	onClose,
	onShowOnMap,
	onGoTo,
	onOpenEntity,
	back,
	tab,
}: Omit<BodyProps, "target"> & { id: string }) {
	const e = entityById.get(id);
	const [all, setAll] = useState(false);
	const [open, setOpen] = useState<ProfileTab | null>(tab ?? null);
	// Arriving from another entry (tab is then set, even if to null): the link
	// that was clicked is gone, so move focus to the new title.
	useEffect(() => {
		if (tab !== undefined)
			document
				.getElementById("pop-title")
				?.focus({ preventScroll: true });
	}, []);
	if (!e) return null;
	const refs = mentions().get(id) ?? [];
	const shown = all ? refs : refs.slice(0, MAX_REFS);
	const mapId = e.at ? e.id : e.placeId;
	const profile = e.profile;
	return (
		<>
			<Head
				label={KIND_LABEL[e.kind] ?? "Entry"}
				onClose={onClose}
				back={back}
			/>
			<h2 id="pop-title" tabIndex={-1}>
				{e.name}
			</h2>
			<p>{e.summary}</p>
			{profile && <Tags p={profile} />}
			{!profile && e.facts && (
				<dl>
					{e.facts.map(([k, v]) => (
						<div key={k}>
							<dt>{k}</dt>
							<dd>{v}</dd>
						</div>
					))}
				</dl>
			)}
			{refs.length > 0 && (
				<nav
					class="pop-refs"
					aria-label={`Where Matthew mentions ${e.name}`}
				>
					<span class="lbl">In Matthew</span>
					{shown.map((k) => (
						<a
							key={k}
							href={chapterHref(chapterOf(k), verseOf(k))}
							aria-current={k === current ? "true" : undefined}
							onClick={(ev) => {
								ev.preventDefault();
								onGoTo(k);
							}}
						>
							{formatRef(k)}
						</a>
					))}
					{refs.length > shown.length && (
						<button
							type="button"
							class="btn"
							style="min-height:26px;padding:2px 8px;font-size:13px"
							onClick={() => setAll(true)}
						>
							+{refs.length - shown.length} more
						</button>
					)}
				</nav>
			)}
			{mapId && (
				<button
					type="button"
					class="btn"
					onClick={() => onShowOnMap(mapId)}
				>
					<Icon name="pin" /> Show on map
				</button>
			)}
			{profile && (
				<More
					e={e}
					p={profile}
					open={open}
					onOpen={setOpen}
					onOpenEntity={(to) => onOpenEntity(to, open)}
				/>
			)}
		</>
	);
}

/** One row of tags under the summary: when, which people or tribe, what role. */
function Tags({ p }: { p: Profile }) {
	const tags = [
		p.lived,
		p.tribe ? `Tribe of ${p.tribe.split(",")[0]}` : p.people,
		p.role?.split(/[;,]/)[0],
	].filter((t): t is string => !!t);
	if (!tags.length) return null;
	return (
		<ul class="pop-tags" aria-label="In brief">
			{tags.map((t) => (
				<li key={t}>{t}</li>
			))}
		</ul>
	);
}

const TABS: [ProfileTab, string][] = [
	["overview", "Overview"],
	["people", "People"],
	["scripture", "In Scripture"],
];

/** “More about …”: the fuller profile, folded away until asked for, in tabs. */
function More({
	e,
	p,
	open,
	onOpen,
	onOpenEntity,
}: {
	e: Entity;
	p: Profile;
	open: ProfileTab | null;
	onOpen: (t: ProfileTab | null) => void;
	onOpenEntity: (id: string) => void;
}) {
	const family = familyRows(p);
	const tabs = TABS.filter(
		([t]) =>
			t === "overview" ||
			(t === "people" && (family.length > 0 || !!p.associates?.length)) ||
			(t === "scripture" && !!p.scripture?.length),
	);
	const tab = tabs.some(([t]) => t === open) ? open! : "overview";
	const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
	const onKey = (ev: KeyboardEvent, i: number) => {
		const step =
			ev.key === "ArrowRight" ? 1 : ev.key === "ArrowLeft" ? -1 : 0;
		const to =
			ev.key === "Home"
				? 0
				: ev.key === "End"
					? tabs.length - 1
					: step
						? (i + step + tabs.length) % tabs.length
						: -1;
		if (to < 0) return;
		ev.preventDefault();
		onOpen(tabs[to]![0]);
		tabRefs.current[to]?.focus();
	};
	const firstName = e.name.split(",")[0];
	return (
		<div class="pop-more">
			<button
				type="button"
				class="pop-more-toggle"
				aria-expanded={open ? "true" : "false"}
				aria-controls="pop-more-body"
				onClick={() => onOpen(open ? null : "overview")}
			>
				More about {firstName}
				<Icon name="down" />
			</button>
			{open && (
				<div id="pop-more-body">
					{tabs.length > 1 && (
						<div
							class="pop-tabs"
							role="tablist"
							aria-label={`About ${firstName}`}
						>
							{tabs.map(([t, label], i) => (
								<button
									key={t}
									ref={(el) => {
										tabRefs.current[i] = el;
									}}
									type="button"
									role="tab"
									id={`pop-tab-${t}`}
									aria-selected={t === tab ? "true" : "false"}
									aria-controls="pop-tabpanel"
									tabIndex={t === tab ? 0 : -1}
									onClick={() => onOpen(t)}
									onKeyDown={(ev) => onKey(ev, i)}
								>
									{label}
								</button>
							))}
						</div>
					)}
					<div
						id="pop-tabpanel"
						role={tabs.length > 1 ? "tabpanel" : undefined}
						aria-labelledby={
							tabs.length > 1 ? `pop-tab-${tab}` : undefined
						}
					>
						{tab === "overview" && (
							<Overview e={e} p={p} onOpen={onOpenEntity} />
						)}
						{tab === "people" && (
							<People
								family={family}
								associates={p.associates}
								onOpen={onOpenEntity}
							/>
						)}
						{tab === "scripture" && (
							<ul class="pop-scripture">
								{p.scripture!.map((s) => (
									<li key={s}>{s}</li>
								))}
							</ul>
						)}
					</div>
				</div>
			)}
		</div>
	);
}

function Overview({
	e,
	p,
	onOpen,
}: {
	e: Entity;
	p: Profile;
	onOpen: (id: string) => void;
}) {
	const rows: [string, ComponentChildren][] = [];
	const add = (k: string, v: ComponentChildren) => {
		if (v) rows.push([k, v]);
	};
	add("Name", p.meaning);
	add("Also called", p.otherNames);
	// Born and died, where known, say more than the span; the span is in the tags.
	const dated = !!(p.born?.when || p.died?.when);
	const dating = p.dating && <span class="pop-dating">{p.dating}</span>;
	add(
		"Lived",
		!dated && p.lived && (
			<>
				{p.lived}
				{dating}
			</>
		),
	);
	add(
		"Born",
		p.born && <Life ev={p.born} extra={dated && dating} onOpen={onOpen} />,
	);
	add(
		"Died",
		p.died && (
			<Life
				ev={p.died}
				extra={dated && !p.born?.when && dating}
				onOpen={onOpen}
			/>
		),
	);
	add("Buried", p.buried && <Life ev={p.buried} onOpen={onOpen} />);
	add("Period", p.era);
	add("Role", p.role);
	add(
		"People",
		[p.people, p.tribe && `tribe of ${p.tribe}`]
			.filter(Boolean)
			.join(" · "),
	);
	add("Home", p.home);
	for (const [k, v] of e.facts ?? []) add(k, v);
	add(
		"Known for",
		p.knownFor?.length && (
			<ul class="pop-known">
				{p.knownFor.map((k) => (
					<li key={k}>{k}</li>
				))}
			</ul>
		),
	);
	add("Feast", p.feast);
	return <Rows rows={rows} />;
}

function Rows({ rows }: { rows: [string, ComponentChildren][] }) {
	return (
		<dl>
			{rows.map(([k, v]) => (
				<div key={k}>
					<dt>{k}</dt>
					<dd>{v}</dd>
				</div>
			))}
		</dl>
	);
}

/** Family rows that have someone in them, labelled singular or plural. */
export function familyRows(p: Profile): [string, Kin[]][] {
	const rows: [string, string, Kin[] | undefined][] = [
		["Parent", "Parents", p.parents],
		["Spouse", "Spouses", p.spouses],
		["Sibling", "Siblings", p.siblings],
		["Child", "Children", p.children],
	];
	return rows
		.filter(([, , kin]) => kin?.length)
		.map(([one, many, kin]) => [kin!.length > 1 ? many : one, kin!]);
}

/** An entity id is lower case; anything else is a plain name. */
export const isKinId = (s: string) => /^[a-z0-9-]+$/.test(s);

/** A name that opens its own entry when it has one, or plain text when not. */
function Ref({ who, onOpen }: { who: string; onOpen: (id: string) => void }) {
	const linked = isKinId(who) ? entityById.get(who) : undefined;
	if (!linked) return <>{who}</>;
	return (
		<a
			class="pop-ref"
			href={entryHref(who)}
			onClick={(ev) => {
				if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
				ev.preventDefault();
				onOpen(who);
			}}
		>
			{linked.name}
		</a>
	);
}

/** A birth, death or burial: “c. 6–4 BC, Bethlehem”, with how we know underneath. */
function Life({
	ev,
	extra,
	onOpen,
}: {
	ev: LifeEvent;
	extra?: ComponentChildren;
	onOpen: (id: string) => void;
}) {
	return (
		<>
			{ev.when}
			{ev.when && ev.where && ", "}
			{ev.where && <Ref who={ev.where} onOpen={onOpen} />}
			{ev.note && <span class="pop-dating">{ev.note}</span>}
			{extra}
		</>
	);
}

/** The People tab: family by relation, then others in the story, one a line. */
function People({
	family,
	associates,
	onOpen,
}: {
	family: [string, Kin[]][];
	associates?: Kin[];
	onOpen: (id: string) => void;
}) {
	return (
		<>
			{family.length > 0 && (
				<Rows
					rows={family.map(([k, kin]) => [
						k,
						<KinList kin={kin} onOpen={onOpen} />,
					])}
				/>
			)}
			{associates?.length ? (
				<>
					<h3 class="pop-sub">Associated with</h3>
					<KinList kin={associates} onOpen={onOpen} lines />
				</>
			) : null}
		</>
	);
}

function KinList({
	kin,
	onOpen,
	lines,
}: {
	kin: Kin[];
	onOpen: (id: string) => void;
	/** One a line, with the note after a dash, rather than a comma-separated run. */
	lines?: boolean;
}) {
	return (
		<ul class={lines ? "pop-assoc" : "pop-kin"}>
			{kin.map((k) => {
				const [who, note] = typeof k === "string" ? [k, undefined] : k;
				return (
					<li key={who}>
						<Ref who={who} onOpen={onOpen} />
						{note &&
							(lines ? (
								<span class="pop-quiet"> – {note}</span>
							) : (
								<span class="pop-quiet"> ({note})</span>
							))}
					</li>
				);
			})}
		</ul>
	);
}

function NoteBody({ id, onClose }: { id: string; onClose: () => void }) {
	const n: Note | undefined = book.notes[id];
	if (!n) return null;
	return (
		<>
			<Head
				label={n.kind === "x" ? "Cross-reference" : "Translator's note"}
				onClose={onClose}
			/>
			<h2 id="pop-title" tabIndex={-1}>
				Matthew {n.ref}
			</h2>
			<p>{n.kind === "x" ? `Compare ${n.text}` : n.text}</p>
		</>
	);
}

function Head({
	label,
	onClose,
	back,
}: {
	label: string;
	onClose: () => void;
	back?: { name: string; onBack: () => void };
}) {
	return (
		<div class="pop-head">
			{back ? (
				<button type="button" class="pop-back" onClick={back.onBack}>
					<Icon name="left" size={16} />
					<span class="sr-only">Back to </span>
					{back.name}
				</button>
			) : (
				<span class="chip">{label}</span>
			)}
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

export function PopupBody(p: BodyProps) {
	return p.target.kind === "entity" ? (
		<EntityBody {...p} key={p.target.id} id={p.target.id} />
	) : (
		<NoteBody id={p.target.id} onClose={p.onClose} />
	);
}

/**
 * Desktop popup: a non-modal dialog placed under the word (or above it when
 * there is no room). Escape and clicks outside close it; focus returns to the word.
 */
export function FloatingPopup({
	anchor,
	container,
	children,
	onClose,
}: {
	anchor: HTMLElement;
	container: HTMLElement;
	children: ComponentChildren;
	onClose: () => void;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const [pos, setPos] = useState<{
		top: number;
		left: number;
		above: boolean;
	} | null>(null);

	useLayoutEffect(() => {
		const el = ref.current;
		if (!el) return;
		const place = () => {
			const a = anchor.getBoundingClientRect();
			const c = container.getBoundingClientRect();
			const h = el.offsetHeight;
			const w = el.offsetWidth;
			const above =
				a.bottom + 12 + h > window.innerHeight && a.top - 12 - h > 64;
			const top = above ? a.top - c.top - h - 10 : a.bottom - c.top + 10;
			const left = Math.min(
				Math.max(a.left - c.left - 28, -8),
				c.width - w + 8,
			);
			setPos({ top, left, above });
		};
		place();
		const ro = new ResizeObserver(place);
		ro.observe(el);
		window.addEventListener("resize", place);
		return () => {
			ro.disconnect();
			window.removeEventListener("resize", place);
		};
	}, [anchor, container]);

	useEffect(() => {
		ref.current
			?.querySelector<HTMLElement>("#pop-title")
			?.focus({ preventScroll: true });
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				e.preventDefault();
				onClose();
				anchor.focus({ preventScroll: true });
			}
		};
		const onDown = (e: PointerEvent) => {
			const t = e.target as Node;
			if (ref.current?.contains(t) || anchor.contains(t)) return;
			if ((t as Element).closest?.(".ent, .note")) return; // the App opens the new one
			onClose();
		};
		document.addEventListener("keydown", onKey);
		document.addEventListener("pointerdown", onDown);
		return () => {
			document.removeEventListener("keydown", onKey);
			document.removeEventListener("pointerdown", onDown);
		};
	}, [anchor, onClose]);

	return (
		<div
			ref={ref}
			class="pop"
			role="dialog"
			aria-labelledby="pop-title"
			style={
				pos
					? `top:${pos.top}px;left:${pos.left}px`
					: "visibility:hidden;top:0;left:0"
			}
		>
			{children}
		</div>
	);
}

/** Mobile (and fallback) bottom sheet: a modal <dialog>, so focus is trapped and Escape closes it. */
export function Sheet({
	children,
	onClose,
	tall,
	label,
	labelledBy,
}: {
	children: ComponentChildren;
	onClose: () => void;
	tall?: boolean;
	label?: string;
	labelledBy?: string;
}) {
	const ref = useRef<HTMLDialogElement>(null);
	// Callers pass a new onClose on every render; read it through a ref so the dialog
	// opens once, rather than closing and reopening (and re-animating) on each render.
	const closeRef = useRef(onClose);
	closeRef.current = onClose;
	useEffect(() => {
		const d = ref.current;
		if (!d) return;
		if (!d.open) d.showModal();
		d.querySelector<HTMLElement>("#pop-title, .sheet-head h2")?.focus({
			preventScroll: true,
		});
		const onCancel = (e: Event) => {
			e.preventDefault();
			closeRef.current();
		};
		const onClick = (e: MouseEvent) => {
			if (e.target === d) closeRef.current(); // the backdrop
		};
		d.addEventListener("cancel", onCancel);
		d.addEventListener("click", onClick);
		return () => {
			d.removeEventListener("cancel", onCancel);
			d.removeEventListener("click", onClick);
			if (d.open) d.close();
		};
	}, []);
	return (
		<dialog
			ref={ref}
			class={`sheet${tall ? " tall" : ""}`}
			aria-label={label}
			aria-labelledby={labelledBy}
		>
			<div class="grabber" aria-hidden="true" />
			{children}
		</dialog>
	);
}
