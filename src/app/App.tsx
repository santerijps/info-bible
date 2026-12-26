import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
} from "preact/hooks";
import { entityById } from "../data/entities/index.ts";
import { gospel, neighbour } from "../data/gospels.ts";
import { bookText, mentions } from "../lib/book.ts";
import type { ViewBox, Zoom } from "../lib/mapview.ts";
import {
	bookOf,
	chapterName,
	chapterOf,
	key,
	type VerseKey,
} from "../lib/refs.ts";
import { chapterHref, parseHash, verseHref, type Route } from "../lib/route.ts";
import { indexedScenes, sceneAt } from "../lib/scenes.ts";
import { ChapterFooter } from "./Footer.tsx";
import {
	Dock,
	MapCard,
	TimeCard,
	describe,
	type ContextState,
} from "./Context.tsx";
import { Icon, LogoMark } from "./icons.tsx";
import { ChapterMenu, Menu, SettingsMenu } from "./Menus.tsx";
import {
	FloatingPopup,
	PopupBody,
	type PopupTarget,
	type ProfileTab,
} from "./Popup.tsx";
import { History } from "./History.tsx";
import { Reader } from "./Reader.tsx";
import { Sheet } from "./Sheet.tsx";
import { prefersReducedMotion, useNarrow, useSettings } from "./settings.ts";

const READING_LINE = 0.32; // the verse at this height of the window is "current"

/** A sensible zoom for showing one place on its own. */
function zoomFor(placeId: string): Zoom {
	const e = entityById.get(placeId);
	const [lon, lat] = e?.at ?? [35.2, 31.8];
	if (lon < 33.5 || lon > 37.5 || lat < 29.5 || lat > 34.5) return "world";
	if (e?.kind === "region") return "land";
	if (Math.abs(lon - 35.235) < 0.03 && Math.abs(lat - 31.776) < 0.03)
		return "city";
	return "local";
}

interface OpenPopup {
	target: PopupTarget;
	anchor: HTMLElement | null;
	/** Entries opened before this one in the same popup, by following relatives. */
	trail?: { id: string; tab: ProfileTab | null }[];
	/** The profile tab to show open. */
	tab?: ProfileTab | null;
}

/** The key of a verse's chapter: that of its verse 0. */
const chapterStart = (k: VerseKey) => key(bookOf(k), chapterOf(k), 0);

/** The start of a scene's year or span. */
const yearOf = (y: number | [number, number]) => (Array.isArray(y) ? y[0] : y);

/** The title in index.html, which search engines show. */
const HOME_TITLE = document.title;

function useRoute(): Route {
	const [route, setRoute] = useState(() => parseHash(location.hash));
	useEffect(() => {
		const on = () => setRoute(parseHash(location.hash));
		window.addEventListener("hashchange", on);
		return () => window.removeEventListener("hashchange", on);
	}, []);
	return route;
}

export function App() {
	const route = useRoute();
	const narrow = useNarrow();
	const [settings, setSettings] = useSettings();

	// An entry link (#/e/id) opens the chapter of its first mention. The
	// history page keeps the chapter the reader came from, to go back to.
	const pendingEntry = useRef<string | null>(null);
	const lastChapter = useRef(key(1, 1, 0));
	/** The open chapter, as the key of its verse 0. */
	const chapterKey =
		route.kind === "chapter"
			? key(route.book, route.chapter, 0)
			: route.kind === "entry"
				? chapterStart(mentions().get(route.id)?.[0] ?? key(1, 1, 1))
				: lastChapter.current;
	lastChapter.current = chapterKey;
	const bookNo = bookOf(chapterKey);
	const chapterNo = chapterOf(chapterKey);
	const { name: bookName } = gospel(bookNo);
	const before = neighbour(bookNo, chapterNo, -1);
	const after = neighbour(bookNo, chapterNo, 1);
	const book = bookText(bookNo);
	const here = chapterName(bookNo, chapterNo);
	const onHistory = route.kind === "history";
	if (route.kind === "entry") pendingEntry.current = route.id;
	const chapter = book.chapters[chapterNo - 1]!;

	const [verse, setVerse] = useState<VerseKey>(
		chapterKey + (route.kind === "chapter" ? (route.verse ?? 1) : 1),
	);
	const scene = sceneAt(verse);
	// Where the reader was, kept while the history page is open: its jump to
	// the top would otherwise move the tracked verse before tracking stops.
	const reading = useRef(verse);
	if (!onHistory) reading.current = verse;
	const [zoomPick, setZoomPick] = useState<Zoom | null>(null);
	const [focus, setFocus] = useState<string | null>(null);
	const [popup, setPopup] = useState<OpenPopup | null>(null);
	const [sheet, setSheet] = useState<null | "map" | "time">(null);
	/** The sheet was opened by a view transition, which animates it itself. */
	const [sheetMorph, setSheetMorph] = useState(false);
	const [menu, setMenu] = useState<null | {
		kind: "chapters" | "settings";
		anchor: HTMLElement;
	}>(null);
	const readerRef = useRef<HTMLElement>(null);

	// Where the reader dragged or zoomed the map to, if anywhere.
	const [mapView, setMapView] = useState<ViewBox | null>(null);

	// A new scene resets the map to that scene's own view.
	useEffect(() => {
		setZoomPick(null);
		setFocus(null);
		setMapView(null);
	}, [scene.index]);

	const ctx: ContextState = {
		scene,
		focus,
		zoom: zoomPick ?? scene.zoom ?? "land",
		view: mapView,
	};

	// ---- Chapter changes: scroll to the verse asked for, or to the top ----
	useLayoutEffect(() => {
		setPopup(null);
		if (route.kind === "history") {
			document.title = "The story of Israel · info·bible";
			window.scrollTo({ top: 0 });
			return;
		}
		document.title = location.hash ? `${here} · info·bible` : HOME_TITLE;
		const v = route.kind === "chapter" ? route.verse : undefined;
		if (v) {
			const el = document.getElementById(`v${chapterNo}-${v}`);
			// Wait for the web fonts: text set in a fallback font would move after the scroll.
			const first = !document.body.dataset.ready;
			void document.fonts.ready.then(() => {
				el?.scrollIntoView({
					block: "start",
					behavior:
						first || prefersReducedMotion() ? "auto" : "smooth",
				});
				document.body.dataset.ready = "1";
			});
			el?.classList.add("flash");
			setTimeout(() => el?.classList.remove("flash"), 2400);
			setVerse(chapterKey + v);
		} else if (route.kind === "chapter") {
			window.scrollTo({ top: 0 });
			setVerse(chapterKey + 1);
		}
	}, [chapterKey, route.kind === "chapter" ? route.verse : route.kind]);

	// ---- Chapter changes: bring the new text in with a short, quiet motion ----
	// One chapter on slides in from the right, one back from the left; any other
	// jump, or another book, only fades. With reduced motion, only a quick fade.
	const shownChapter = useRef(chapterKey);
	useLayoutEffect(() => {
		const from = shownChapter.current;
		shownChapter.current = chapterKey;
		const el = readerRef.current;
		if (from === chapterKey || !el?.animate) return;
		const step = (chapterKey - from) / 1000;
		const still = prefersReducedMotion();
		const dx = still || Math.abs(step) !== 1 ? 0 : 16 * Math.sign(step);
		el.animate(
			[
				{ opacity: 0, transform: `translateX(${dx}px)` },
				{ opacity: 1, transform: "none" },
			],
			{
				duration: still ? 120 : 240,
				easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
			},
		);
	}, [chapterKey]);

	// ---- An entry link: open its popup at its first mention ----
	useEffect(() => {
		const id = pendingEntry.current;
		if (!id) return;
		pendingEntry.current = null;
		history.replaceState(null, "", chapterHref(bookNo, chapterNo));
		const anchor = document.querySelector<HTMLElement>(
			`.ent[data-entity="${id}"]`,
		);
		void document.fonts.ready.then(() => {
			anchor?.scrollIntoView({ block: "center" });
			setPopup({ target: { kind: "entity", id }, anchor });
		});
	}, [route]);

	// ---- Scroll tracking: which verse sits on the reading line ----
	useEffect(() => {
		if (onHistory) return;
		let markers: { k: number; top: number }[] = [];
		const measure = () => {
			markers = [...document.querySelectorAll<HTMLElement>(".vn")].map(
				(el) => ({
					k: Number(el.dataset.k),
					top: el.getBoundingClientRect().top + window.scrollY,
				}),
			);
		};
		let raf = 0;
		const update = () => {
			raf = 0;
			const line = window.scrollY + window.innerHeight * READING_LINE;
			let lo = 0;
			let hi = markers.length - 1;
			let best = markers[0]?.k ?? chapterKey + 1;
			while (lo <= hi) {
				const mid = (lo + hi) >> 1;
				if (markers[mid]!.top <= line) {
					best = markers[mid]!.k;
					lo = mid + 1;
				} else hi = mid - 1;
			}
			// At the very bottom of the page, the last verse is current.
			if (
				window.innerHeight + window.scrollY >=
					document.documentElement.scrollHeight - 4 &&
				markers.length
			)
				best = markers.at(-1)!.k;
			setVerse(best);
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(update);
		};
		measure();
		update();
		const ro = new ResizeObserver(() => {
			measure();
			onScroll();
		});
		ro.observe(document.body);
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			ro.disconnect();
			window.removeEventListener("scroll", onScroll);
			if (raf) cancelAnimationFrame(raf);
		};
	}, [chapterKey, onHistory]);

	// ---- Clicks on linked words and notes (one listener for the whole text) ----
	const onTextClick = (e: MouseEvent) => {
		const t = (e.target as Element).closest<HTMLElement>(".ent, .note");
		if (!t || e.ctrlKey || e.metaKey || e.shiftKey) return; // let modified clicks open the link
		e.preventDefault();
		const target: PopupTarget = t.dataset.entity
			? { kind: "entity", id: t.dataset.entity }
			: { kind: "note", id: t.dataset.note! };
		setPopup((cur) => (cur?.anchor === t ? null : { target, anchor: t }));
	};

	// Keep aria-expanded on the linked word in step with the popup.
	useEffect(() => {
		const a = popup?.anchor;
		a?.setAttribute("aria-expanded", "true");
		return () => a?.setAttribute("aria-expanded", "false");
	}, [popup?.anchor]);

	const closePopup = useCallback(() => setPopup(null), []);
	const closePopupAndRefocus = useCallback(() => {
		setPopup((cur) => {
			cur?.anchor?.focus({ preventScroll: true });
			return null;
		});
	}, []);

	const showOnMap = (placeId: string) => {
		setFocus(placeId === scene.place ? null : placeId);
		setZoomPick(zoomFor(placeId));
		setMapView(null);
		setPopup(null);
		// The whole-story page has no map: go back to the reading, map open there.
		if (onHistory) location.hash = verseHref(reading.current);
		if (narrow) setSheet("map");
		else if (!onHistory)
			document
				.querySelector(".map-card")
				?.scrollIntoView({ block: "nearest", behavior: "smooth" });
	};

	// Only the opening that set it is a morph; any later opening slides.
	useEffect(() => {
		if (!sheet) setSheetMorph(false);
	}, [sheet]);

	// The dock's little map grows into the sheet's map where the browser can morph
	// one into the other; elsewhere the sheet just slides up.
	const openFromDock = () => {
		if (!document.startViewTransition || prefersReducedMotion()) {
			setSheetMorph(false);
			setSheet("map");
			return;
		}
		document.startViewTransition(() => {
			setSheetMorph(true);
			setSheet("map");
			// Preact renders in a microtask and the sheet opens in a layout effect,
			// so the new state is on screen by the next task.
			return new Promise<void>((done) => setTimeout(done, 0));
		});
	};

	const goTo = (k: VerseKey) => {
		setPopup(null);
		setSheet(null);
		location.hash = verseHref(k);
	};

	// Following a relative opens their entry in the same popup; Back returns.
	const openEntity = (id: string, tab: ProfileTab | null) =>
		setPopup((cur) =>
			cur && cur.target.kind === "entity"
				? {
						anchor: cur.anchor,
						target: { kind: "entity", id },
						trail: [
							...(cur.trail ?? []),
							{ id: cur.target.id, tab },
						],
						tab,
					}
				: cur,
		);
	const prev = popup?.trail?.at(-1);
	const prevEntity = prev && entityById.get(prev.id);
	const goBack = () =>
		setPopup((cur) => {
			const last = cur?.trail?.at(-1);
			if (!cur || !last) return cur;
			return {
				anchor: cur.anchor,
				target: { kind: "entity", id: last.id },
				trail: cur.trail!.slice(0, -1),
				tab: last.tab,
			};
		});

	const popupBody = popup && (
		<PopupBody
			target={popup.target}
			current={verse}
			onClose={closePopupAndRefocus}
			onShowOnMap={showOnMap}
			onGoTo={goTo}
			onOpenEntity={openEntity}
			back={
				prevEntity
					? { name: prevEntity.name, onBack: goBack }
					: undefined
			}
			tab={popup.tab}
		/>
	);

	const cards = (inSheet: boolean) => (
		<>
			{(!inSheet || sheet === "map") && (
				<MapCard
					state={ctx}
					onZoom={(z) => {
						setZoomPick(z);
						setMapView(null);
					}}
					onClearFocus={() => {
						setFocus(null);
						setMapView(null);
					}}
					onView={setMapView}
					inSheet={inSheet}
				/>
			)}
			{(!inSheet || sheet === "time") && (
				<TimeCard scene={scene} inSheet={inSheet} />
			)}
		</>
	);

	const d = useMemo(() => describe(ctx), [scene.index, focus, ctx.zoom]);

	return (
		<>
			<a class="skip" href="#text">
				Skip to the text
			</a>
			<header class="top">
				<a
					class="brand"
					href={chapterHref(1, 1)}
					aria-label="info·bible, go to Matthew 1"
				>
					<LogoMark />
					<span class="word" aria-hidden="true">
						info<span class="dot">·</span>bible
					</span>
				</a>
				<nav class="crumbs" aria-label="Chapter">
					<a
						class="icon-btn"
						href={
							before && chapterHref(before.book, before.chapter)
						}
						role="link"
						aria-label={`Previous chapter${before && before.book !== bookNo ? `, ${chapterName(before.book, before.chapter)}` : ""}`}
						aria-disabled={before ? undefined : "true"}
					>
						<Icon name="left" />
					</a>
					<button
						type="button"
						class="book-btn"
						aria-haspopup="dialog"
						aria-expanded={menu?.kind === "chapters"}
						onClick={(e) =>
							setMenu(
								menu?.kind === "chapters"
									? null
									: {
											kind: "chapters",
											anchor: e.currentTarget,
										},
							)
						}
					>
						<Icon name="book" /> {bookName} <b>{chapterNo}</b>
						<span class="sr-only">, choose a chapter</span>
					</button>
					<a
						class="icon-btn"
						href={after && chapterHref(after.book, after.chapter)}
						role="link"
						aria-label={`Next chapter${after && after.book !== bookNo ? `, ${chapterName(after.book, after.chapter)}` : ""}`}
						aria-disabled={after ? undefined : "true"}
					>
						<Icon name="right" />
					</a>
				</nav>
				<div class="tools">
					<button
						type="button"
						class="icon-btn"
						aria-label="Reading settings"
						aria-haspopup="dialog"
						aria-expanded={menu?.kind === "settings"}
						onClick={(e) =>
							setMenu(
								menu?.kind === "settings"
									? null
									: {
											kind: "settings",
											anchor: e.currentTarget,
										},
							)
						}
					>
						<Icon name="type" />
					</button>
				</div>
			</header>

			{onHistory ? (
				<History
					narrow={narrow}
					here={{
						year: yearOf(sceneAt(reading.current).year),
						label: here,
					}}
					back={{
						href: verseHref(reading.current),
						label: `Back to ${here}`,
					}}
					onOpenEntity={(id) =>
						setPopup({
							target: { kind: "entity", id },
							anchor: null,
						})
					}
				/>
			) : (
				<div class="layout">
					<main
						class="reader"
						id="text"
						ref={readerRef}
						tabIndex={-1}
						onClick={onTextClick}
					>
						<p class="eyebrow">The Gospel According to</p>
						<h1>
							{bookName} <span class="chap">{chapterNo}</span>
						</h1>
						<Reader
							book={bookNo}
							chapter={chapter}
							notes={book.notes}
						/>
						<ChapterFooter book={bookNo} n={chapterNo} />
						{popup &&
							popup.anchor &&
							!narrow &&
							readerRef.current && (
								<FloatingPopup
									anchor={popup.anchor}
									container={readerRef.current}
									onClose={closePopup}
								>
									{popupBody}
								</FloatingPopup>
							)}
					</main>
					{!narrow && (
						<aside
							class="context desktop"
							aria-label="Map and timeline"
						>
							{cards(false)}
						</aside>
					)}
				</div>
			)}

			{popup && (narrow || !popup.anchor) && (
				<Sheet onClose={closePopupAndRefocus} labelledBy="pop-title">
					<div class="pop in-sheet">{popupBody}</div>
				</Sheet>
			)}

			{narrow && !sheet && !onHistory && (
				<Dock state={ctx} onOpen={openFromDock} />
			)}
			{narrow && sheet && !onHistory && (
				<Sheet
					tall
					start="half"
					instant={sheetMorph}
					onClose={() => {
						setSheetMorph(false);
						setSheet(null);
					}}
					label="Map and timeline"
				>
					<div class="sheet-head">
						<div>
							<p class="kicker">
								{scene.range.replace("-", "–")} · {scene.title}
							</p>
							<h2 tabIndex={-1}>
								{d.title}{" "}
								{d.regionName && (
									<span class="muted">· {d.regionName}</span>
								)}
							</h2>
						</div>
						<button
							type="button"
							class="icon-btn"
							aria-label="Close"
							data-sheet-close
							onClick={() => setSheet(null)}
						>
							<Icon name="x" />
						</button>
					</div>
					<div
						class="seg wide sheet-tabs"
						role="group"
						aria-label="Show"
					>
						<button
							type="button"
							aria-pressed={sheet === "map"}
							onClick={() => setSheet("map")}
						>
							<Icon name="map" size={16} /> Map
						</button>
						<button
							type="button"
							aria-pressed={sheet === "time"}
							onClick={() => setSheet("time")}
						>
							<Icon name="clock" size={16} /> Timeline
						</button>
					</div>
					<div class="context">{cards(true)}</div>
				</Sheet>
			)}

			{menu && (
				<Menu
					anchor={menu.anchor}
					label={
						menu.kind === "chapters"
							? "Choose a chapter"
							: "Reading settings"
					}
					align={menu.kind === "settings" ? "end" : "center"}
					onClose={() => setMenu(null)}
				>
					{menu.kind === "chapters" ? (
						<ChapterMenu
							book={bookNo}
							current={chapterNo}
							onPick={() => setMenu(null)}
						/>
					) : (
						<SettingsMenu
							settings={settings}
							onChange={setSettings}
						/>
					)}
				</Menu>
			)}
			<p class="sr-only" aria-live="polite">
				{scene.title}
			</p>
		</>
	);
}

// Exposed for tests and debugging.
export const _scenes = indexedScenes;
