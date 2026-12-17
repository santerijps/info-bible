import type { ComponentChildren } from "preact";
import { useLayoutEffect, useRef, useState } from "preact/hooks";
import { Icon } from "./icons.tsx";
import { prefersReducedMotion } from "./settings.ts";

/** Where an open sheet rests. A short sheet only has "full", its own height. */
export type SheetStop = "full" | "half";

const SLIDE_MS = 300;
const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";
/** How far a press moves before it counts as a drag, in px. */
const SLOP = 6;
/** A release faster than this, in px per ms, goes on to the next stop. */
const FLICK = 0.4;
/** The share of the window a half-open sheet shows when nothing in it asks for more. */
const HALF = 0.6;
/** A half-open sheet never shows less of the window than this. */
const MIN_HALF = 0.45;
/** Room under the part a half-open sheet must show, for the "Show more" strip. */
const MORE_ROOM = 60;
/** A click this soon after a drag ends is part of the drag, not a tap. */
const CLICK_AFTER_DRAG_MS = 350;
/** Presses here move what is under them, never the sheet. */
const OWN_GESTURES = ".map-svg, input, textarea, select, [data-no-drag]";
/** Presses here always move the sheet, even when its content could scroll. */
const HANDLES = ".grabber, .sheet-head, .sheet-tabs, .pop-head";

interface Gesture {
	y0: number;
	off0: number;
	lastY: number;
	lastT: number;
	/** Recent speed, px per ms; positive is downwards. */
	v: number;
	mode: "?" | "drag" | "scroll";
	handle: boolean;
}

/**
 * Mobile (and fallback) bottom sheet: a modal <dialog>, so focus is trapped and
 * Escape closes it. It follows a finger or mouse up and down, rests at half or
 * full height ("tall" sheets) or at its own height, and slides away when dragged
 * down, closed with a button marked data-sheet-close, Escape or the backdrop.
 */
export function Sheet({
	children,
	onClose,
	tall,
	label,
	labelledBy,
	start = "full",
	instant,
}: {
	children: ComponentChildren;
	onClose: () => void;
	tall?: boolean;
	label?: string;
	labelledBy?: string;
	/** Where a tall sheet opens. */
	start?: SheetStop;
	/** Open in place, without sliding: a view transition is animating it. */
	instant?: boolean;
}) {
	const ref = useRef<HTMLDialogElement>(null);
	// Callers pass a new onClose on every render; read it through a ref so the dialog
	// opens once, rather than closing and reopening (and re-animating) on each render.
	const closeRef = useRef(onClose);
	closeRef.current = onClose;
	const [stop, setStop] = useState<SheetStop>(tall ? start : "full");
	// The handlers below live as long as the dialog; they reach these through refs.
	const stopRef = useRef(stop);
	const moreRef = useRef<HTMLDivElement>(null);
	const api = useRef({ toggle: () => {}, expand: () => {}, refit: () => {} });

	useLayoutEffect(() => {
		const d = ref.current;
		if (!d) return;
		let off = 0; // the sheet's current distance below its full-height position
		let closing = false;
		let dragEnd = -Infinity;
		let g: Gesture | null = null;

		const height = () => d.offsetHeight;
		// Half open, the sheet shows down to the end of its [data-sheet-peek] part (the
		// whole map with its zoom buttons, say) whatever the window's height.
		const peek = () => {
			const el = d.querySelector("[data-sheet-peek]");
			const least = Math.round(innerHeight * MIN_HALF);
			if (!el) return Math.max(least, Math.round(innerHeight * HALF));
			const end =
				el.getBoundingClientRect().bottom -
				d.getBoundingClientRect().top +
				d.scrollTop;
			return Math.max(least, Math.ceil(end) + MORE_ROOM);
		};
		const offsetOf = (s: SheetStop) =>
			s === "half" && tall ? Math.max(0, height() - peek()) : 0;
		const closedOffset = () => height() + 24;
		// A half stop that would show the whole sheet is the full stop.
		const fit = (s: SheetStop): SheetStop =>
			s === "half" && offsetOf("half") <= 0 ? "full" : s;
		// At half height, the content below fades out under a "Show more" button.
		const markMore = () => {
			const m = moreRef.current;
			if (!m) return;
			const shown = height() - offsetOf("half");
			m.hidden =
				stopRef.current !== "half" || d.scrollHeight <= shown + 4;
			m.style.top = `${shown - MORE_ROOM}px`;
		};

		const place = (y: number, animate: boolean) => {
			off = y;
			const slide = animate && !prefersReducedMotion();
			d.style.transition = slide
				? `transform ${SLIDE_MS}ms ${EASE}`
				: "none";
			d.style.transform = `translate3d(0, ${y}px, 0)`;
			const shown = 1 - Math.max(0, y) / closedOffset();
			d.style.setProperty(
				"--sheet-dim",
				String(Math.min(1, shown * 1.4)),
			);
		};
		const rest = (want: SheetStop) => {
			const s = fit(want);
			stopRef.current = s;
			setStop(s);
			d.dataset.stop = s;
			if (s === "half") d.scrollTop = 0;
			place(offsetOf(s), true);
			markMore();
		};
		const close = () => {
			if (closing) return;
			closing = true;
			place(closedOffset(), true);
			setTimeout(
				() => closeRef.current(),
				prefersReducedMotion() ? 0 : SLIDE_MS,
			);
		};
		api.current.toggle = () =>
			rest(stopRef.current === "full" ? "half" : "full");
		api.current.expand = () => rest("full");
		// After the content changes (another tab, say), keep a half-open sheet
		// showing what it must.
		api.current.refit = () => {
			if (g || closing || stopRef.current !== "half") return;
			if (fit("half") === "full") return rest("full");
			const to = offsetOf("half");
			if (Math.abs(to - off) > 1) place(to, true);
			markMore();
		};

		// Open: from just below the screen up to the first stop.
		if (!d.open) d.showModal();
		stopRef.current = fit(stopRef.current);
		if (stopRef.current !== stop) setStop(stopRef.current);
		d.dataset.stop = stopRef.current;
		markMore();
		if (instant) {
			place(offsetOf(stopRef.current), false);
		} else {
			place(closedOffset(), false);
			void d.offsetHeight; // start the slide from there
			place(offsetOf(stopRef.current), true);
		}
		d.querySelector<HTMLElement>("#pop-title, .sheet-head h2")?.focus({
			preventScroll: true,
		});

		const begin = (y: number, target: EventTarget | null) => {
			const el = target as Element | null;
			if (closing || el?.closest?.(OWN_GESTURES)) return;
			// Catch the sheet where it is, even mid-slide.
			const now = new DOMMatrix(getComputedStyle(d).transform).m42;
			place(now, false);
			g = {
				y0: y,
				off0: now,
				lastY: y,
				lastT: performance.now(),
				v: 0,
				mode: "?",
				handle: !!el?.closest?.(HANDLES),
			};
		};
		/** Returns true while the sheet itself is being dragged. */
		const move = (y: number, cancelable: boolean): boolean => {
			if (!g) return false;
			const dy = y - g.y0;
			if (g.mode === "?") {
				if (Math.abs(dy) < SLOP) return false;
				const atTop = d.scrollTop <= 0;
				g.mode =
					g.handle || stopRef.current !== "full" || (atTop && dy > 0)
						? "drag"
						: "scroll";
			}
			// Scrolled back to the top and still pulling down: the sheet takes over.
			if (g.mode === "scroll") {
				if (!(cancelable && d.scrollTop <= 0 && y > g.lastY)) {
					g.lastY = y;
					return false;
				}
				g.mode = "drag";
				g.y0 = y;
				g.off0 = off;
			}
			const t = performance.now();
			const v = (y - g.lastY) / Math.max(1, t - g.lastT);
			g.v = g.v * 0.6 + v * 0.4;
			g.lastY = y;
			g.lastT = t;
			const raw = g.off0 + (y - g.y0);
			d.dataset.dragging = "";
			place(raw < 0 ? raw / 3 : raw, false); // resist past the top
			return true;
		};
		const end = () => {
			const ended = g;
			g = null;
			if (!ended || ended.mode !== "drag") return;
			delete d.dataset.dragging;
			dragEnd = performance.now();
			const stops: number[] = [offsetOf("full")];
			if (tall) stops.push(offsetOf("half"));
			stops.push(closedOffset());
			stops.sort((a, b) => a - b);
			let to: number;
			if (ended.v < -FLICK)
				to = stops.filter((s) => s < off - 1).pop() ?? 0;
			else if (ended.v > FLICK)
				to = stops.find((s) => s > off + 1) ?? closedOffset();
			else
				to = stops.reduce((a, b) =>
					Math.abs(b - off) < Math.abs(a - off) ? b : a,
				);
			if (to >= closedOffset()) close();
			else rest(to === offsetOf("full") ? "full" : "half");
		};

		// Touch: preventDefault on a non-passive touchmove keeps the page from
		// scrolling while the sheet moves.
		const onTouchStart = (e: TouchEvent) =>
			e.touches.length === 1
				? begin(e.touches[0]!.clientY, e.target)
				: end();
		const onTouchMove = (e: TouchEvent) => {
			const t = e.touches[0];
			if (t && move(t.clientY, e.cancelable) && e.cancelable)
				e.preventDefault();
		};
		// Mouse and pen.
		const onPointerMove = (e: PointerEvent) => {
			if (move(e.clientY, true)) e.preventDefault();
		};
		const onPointerUp = () => {
			end();
			removeEventListener("pointermove", onPointerMove);
			removeEventListener("pointerup", onPointerUp);
		};
		const onPointerDown = (e: PointerEvent) => {
			if (e.pointerType === "touch" || e.button !== 0) return;
			begin(e.clientY, e.target);
			if (!g) return;
			addEventListener("pointermove", onPointerMove);
			addEventListener("pointerup", onPointerUp);
		};

		const onCancel = (e: Event) => {
			e.preventDefault();
			close();
		};
		const onClick = (e: MouseEvent) => {
			if (performance.now() - dragEnd < CLICK_AFTER_DRAG_MS) {
				e.stopPropagation();
				e.preventDefault();
				return;
			}
			const t = e.target as Element;
			// A click reported on the dialog itself is on the backdrop only if it lands
			// above the sheet: one on the sheet's padding, or the end of a drag across
			// two of its parts, is reported there too.
			const backdrop =
				t === d && e.clientY < d.getBoundingClientRect().top;
			if (backdrop || t.closest("[data-sheet-close]")) {
				e.stopPropagation();
				e.preventDefault();
				close();
			}
		};
		const onResize = () => {
			place(offsetOf(stopRef.current), false);
			markMore();
		};

		d.addEventListener("cancel", onCancel);
		d.addEventListener("click", onClick, true);
		d.addEventListener("touchstart", onTouchStart, { passive: true });
		d.addEventListener("touchmove", onTouchMove, { passive: false });
		d.addEventListener("touchend", end);
		d.addEventListener("touchcancel", end);
		d.addEventListener("pointerdown", onPointerDown);
		addEventListener("resize", onResize);
		return () => {
			d.removeEventListener("cancel", onCancel);
			d.removeEventListener("click", onClick, true);
			d.removeEventListener("touchstart", onTouchStart);
			d.removeEventListener("touchmove", onTouchMove);
			d.removeEventListener("touchend", end);
			d.removeEventListener("touchcancel", end);
			d.removeEventListener("pointerdown", onPointerDown);
			removeEventListener("resize", onResize);
			onPointerUp();
			if (d.open) d.close();
		};
	}, []);
	// Every render may change the content, so the half stop may need to move.
	useLayoutEffect(() => api.current.refit());

	return (
		<dialog
			ref={ref}
			class={`sheet${tall ? " tall" : ""}`}
			aria-label={label}
			aria-labelledby={labelledBy}
		>
			{tall ? (
				<button
					type="button"
					class="grabber"
					aria-label={stop === "full" ? "Show less" : "Show more"}
					onClick={() => api.current.toggle()}
				/>
			) : (
				<div class="grabber" aria-hidden="true" />
			)}
			{children}
			{tall && (
				<div class="sheet-more" ref={moreRef} hidden>
					<button type="button" onClick={() => api.current.expand()}>
						Show more <Icon name="up" size={16} />
					</button>
				</div>
			)}
		</dialog>
	);
}
