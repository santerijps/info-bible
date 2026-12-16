import type { ComponentChildren } from "preact";
import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks";
import { entityById } from "../data/entities/index.ts";
import { book, mentions, type Note } from "../lib/book.ts";
import { chapterOf, formatRef, verseOf, type VerseKey } from "../lib/refs.ts";
import { chapterHref } from "../lib/route.ts";
import { Icon } from "./icons.tsx";
import { KIND_LABEL } from "./palette.ts";

export type PopupTarget =
	{ kind: "entity"; id: string } | { kind: "note"; id: string };

interface BodyProps {
	target: PopupTarget;
	current: VerseKey;
	onClose: () => void;
	onShowOnMap: (placeId: string) => void;
	onGoTo: (k: VerseKey) => void;
}

const MAX_REFS = 24;

function EntityBody({
	id,
	current,
	onClose,
	onShowOnMap,
	onGoTo,
}: Omit<BodyProps, "target"> & { id: string }) {
	const e = entityById.get(id);
	const [all, setAll] = useState(false);
	if (!e) return null;
	const refs = mentions().get(id) ?? [];
	const shown = all ? refs : refs.slice(0, MAX_REFS);
	const mapId = e.at ? e.id : e.placeId;
	return (
		<>
			<Head label={KIND_LABEL[e.kind] ?? "Entry"} onClose={onClose} />
			<h2 id="pop-title" tabIndex={-1}>
				{e.name}
			</h2>
			<p>{e.summary}</p>
			{e.facts && (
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
		</>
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

function Head({ label, onClose }: { label: string; onClose: () => void }) {
	return (
		<div class="pop-head">
			<span class="chip">{label}</span>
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
		<EntityBody {...p} id={p.target.id} />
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
