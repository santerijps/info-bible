import { useEffect, useState } from "preact/hooks";

export interface Settings {
	theme: "system" | "light" | "dark";
	size: "s" | "m" | "l" | "xl";
	links: "underlined" | "quiet";
}

const KEY = "info-bible:settings";
const DEFAULTS: Settings = { theme: "system", size: "m", links: "underlined" };

function load(): Settings {
	try {
		return {
			...DEFAULTS,
			...(JSON.parse(
				localStorage.getItem(KEY) ?? "{}",
			) as Partial<Settings>),
		};
	} catch {
		return DEFAULTS;
	}
}

/** Applies settings to <html> so CSS can follow them. Also runs before first paint (see index.html). */
export function applySettings(s: Settings) {
	const root = document.documentElement;
	const dark =
		s.theme === "dark" ||
		(s.theme === "system" &&
			matchMedia("(prefers-color-scheme: dark)").matches);
	root.dataset.theme = dark ? "dark" : "light";
	root.dataset.size = s.size;
	root.dataset.links = s.links;
}

export function useSettings() {
	const [settings, setSettings] = useState<Settings>(load);
	useEffect(() => {
		applySettings(settings);
		try {
			localStorage.setItem(KEY, JSON.stringify(settings));
		} catch {
			/* private mode: settings last for this visit only */
		}
		if (settings.theme !== "system") return;
		const mq = matchMedia("(prefers-color-scheme: dark)");
		const on = () => applySettings(settings);
		mq.addEventListener("change", on);
		return () => mq.removeEventListener("change", on);
	}, [settings]);
	return [
		settings,
		(patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch })),
	] as const;
}

/** True while the window is narrow enough for the mobile layout. */
export function useNarrow(query = "(max-width: 999px)") {
	const [narrow, setNarrow] = useState(() => matchMedia(query).matches);
	useEffect(() => {
		const mq = matchMedia(query);
		const on = () => setNarrow(mq.matches);
		mq.addEventListener("change", on);
		return () => mq.removeEventListener("change", on);
	}, [query]);
	return narrow;
}

export const prefersReducedMotion = () =>
	matchMedia("(prefers-reduced-motion: reduce)").matches;
