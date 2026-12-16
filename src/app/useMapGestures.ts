import { useEffect, useRef } from "preact/hooks";
import { panBy, zoomAt, type ViewBox } from "../lib/mapview.ts";

export interface MapGestureHandlers {
	/** The view on screen right now. */
	getView: () => ViewBox;
	/** Move to a view; `instant` skips the easing (for drags, pinches and the wheel). */
	setView: (v: ViewBox, instant: boolean) => void;
	/** Go back to the passage's own view. */
	reset: () => void;
}

/** Step sizes for the keyboard and the + − buttons. */
export const ZOOM_STEP = 0.7;
const PAN_STEP = 0.15; // of the view's size

/**
 * Drag to pan, wheel and pinch to zoom, and keys (arrows, + −, 0) on a map's SVG.
 * The element needs `touch-action: none` so the browser leaves touches to us.
 */
export function useMapGestures(
	ref: { current: SVGSVGElement | null },
	enabled: boolean,
	h: MapGestureHandlers,
) {
	const hr = useRef(h);
	hr.current = h;
	useEffect(() => {
		const el = ref.current;
		if (!el || !enabled) return;

		const pointers = new Map<number, { x: number; y: number }>();
		let start: {
			view: ViewBox;
			pts: { x: number; y: number }[];
		} | null = null;

		const rect = () => el.getBoundingClientRect();
		const begin = () => {
			start = { view: hr.current.getView(), pts: [...pointers.values()] };
		};

		const onDown = (e: PointerEvent) => {
			if (e.button !== 0 && e.pointerType === "mouse") return;
			try {
				el.setPointerCapture(e.pointerId);
			} catch {} // capture is a nicety; dragging works without it
			pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
			el.classList.add("dragging");
			begin();
		};
		const onMove = (e: PointerEvent) => {
			if (!pointers.has(e.pointerId) || !start) return;
			pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
			const now = [...pointers.values()];
			const r = rect();
			const k = r.width / start.view.w; // pixels per map unit
			if (now.length === 1 && start.pts.length === 1) {
				const dx = (now[0]!.x - start.pts[0]!.x) / k;
				const dy = (now[0]!.y - start.pts[0]!.y) / k;
				hr.current.setView(panBy(start.view, -dx, -dy), true);
			} else if (now.length >= 2 && start.pts.length >= 2) {
				// Pinch: scale by the change in finger distance, around the starting midpoint,
				// then follow the midpoint as it moves.
				const [a0, b0] = start.pts as [
					(typeof now)[0],
					(typeof now)[0],
				];
				const [a1, b1] = now as [(typeof now)[0], (typeof now)[0]];
				const d0 = Math.hypot(a0.x - b0.x, a0.y - b0.y);
				const d1 = Math.hypot(a1.x - b1.x, a1.y - b1.y);
				if (d0 < 1 || d1 < 1) return;
				const m0 = { x: (a0.x + b0.x) / 2, y: (a0.y + b0.y) / 2 };
				const m1 = { x: (a1.x + b1.x) / 2, y: (a1.y + b1.y) / 2 };
				const zoomed = zoomAt(
					start.view,
					d0 / d1,
					(m0.x - r.left) / r.width,
					(m0.y - r.top) / r.height,
				);
				const k2 = r.width / zoomed.w;
				hr.current.setView(
					panBy(zoomed, -(m1.x - m0.x) / k2, -(m1.y - m0.y) / k2),
					true,
				);
			}
		};
		const onUp = (e: PointerEvent) => {
			if (!pointers.delete(e.pointerId)) return;
			if (pointers.size === 0) {
				el.classList.remove("dragging");
				start = null;
			} else begin(); // a finger lifted mid-pinch: carry on from here
		};
		const onWheel = (e: WheelEvent) => {
			e.preventDefault();
			const r = rect();
			const lines =
				e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? r.height : 1;
			const factor = Math.exp(e.deltaY * lines * 0.0018);
			hr.current.setView(
				zoomAt(
					hr.current.getView(),
					factor,
					(e.clientX - r.left) / r.width,
					(e.clientY - r.top) / r.height,
				),
				true,
			);
		};
		const onKey = (e: KeyboardEvent) => {
			if (e.altKey || e.ctrlKey || e.metaKey) return;
			const v = hr.current.getView();
			let next: ViewBox | null = null;
			switch (e.key) {
				case "ArrowLeft":
					next = panBy(v, -v.w * PAN_STEP, 0);
					break;
				case "ArrowRight":
					next = panBy(v, v.w * PAN_STEP, 0);
					break;
				case "ArrowUp":
					next = panBy(v, 0, -v.h * PAN_STEP);
					break;
				case "ArrowDown":
					next = panBy(v, 0, v.h * PAN_STEP);
					break;
				case "+":
				case "=":
					next = zoomAt(v, ZOOM_STEP);
					break;
				case "-":
				case "_":
					next = zoomAt(v, 1 / ZOOM_STEP);
					break;
				case "0":
					e.preventDefault();
					hr.current.reset();
					return;
				default:
					return;
			}
			e.preventDefault();
			hr.current.setView(next, false);
		};

		el.addEventListener("pointerdown", onDown);
		el.addEventListener("pointermove", onMove);
		el.addEventListener("pointerup", onUp);
		el.addEventListener("pointercancel", onUp);
		el.addEventListener("wheel", onWheel, { passive: false });
		el.addEventListener("keydown", onKey);
		return () => {
			el.removeEventListener("pointerdown", onDown);
			el.removeEventListener("pointermove", onMove);
			el.removeEventListener("pointerup", onUp);
			el.removeEventListener("pointercancel", onUp);
			el.removeEventListener("wheel", onWheel);
			el.removeEventListener("keydown", onKey);
		};
		// The handlers read the latest callbacks through `hr`.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [enabled]);
}
