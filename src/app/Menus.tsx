import type { ComponentChildren } from "preact";
import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks";
import { gospel, GOSPELS } from "../data/gospels.ts";
import { chapterHref } from "../lib/route.ts";
import type { Settings } from "./settings.ts";

/** A small non-modal menu under a button. Escape or a click outside closes it. */
export function Menu({
	anchor,
	label,
	onClose,
	children,
	align = "center",
}: {
	anchor: HTMLElement;
	label: string;
	onClose: () => void;
	children: ComponentChildren;
	align?: "center" | "end";
}) {
	const ref = useRef<HTMLDivElement>(null);
	const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
	useLayoutEffect(() => {
		const el = ref.current;
		if (!el) return;
		const a = anchor.getBoundingClientRect();
		const w = el.offsetWidth;
		const want =
			align === "end" ? a.right - w : a.left + a.width / 2 - w / 2;
		setPos({
			top: a.bottom + 8,
			left: Math.max(8, Math.min(want, window.innerWidth - w - 8)),
		});
	}, [anchor, align]);
	// Only once it is placed: a hidden element cannot take focus.
	const placed = pos !== null;
	useEffect(() => {
		if (!placed) return;
		const find = (sel: string) =>
			ref.current?.querySelector<HTMLElement>(sel);
		(find("[aria-current='page']") ?? find("button, a"))?.focus();
	}, [anchor, placed]);
	// Read onClose through a ref: callers pass a new one on every render, and re-running
	// the effect would pull focus back to the first item each time.
	const closeRef = useRef(onClose);
	closeRef.current = onClose;
	useEffect(() => {
		const onClose = () => closeRef.current();
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				onClose();
				anchor.focus();
			}
		};
		const onDown = (e: PointerEvent) => {
			const t = e.target as Node;
			if (!ref.current?.contains(t) && !anchor.contains(t)) onClose();
		};
		document.addEventListener("keydown", onKey);
		document.addEventListener("pointerdown", onDown);
		return () => {
			document.removeEventListener("keydown", onKey);
			document.removeEventListener("pointerdown", onDown);
		};
	}, [anchor]);
	return (
		<div
			ref={ref}
			class="menu"
			role="dialog"
			aria-label={label}
			style={
				pos
					? { top: pos.top, left: pos.left }
					: { visibility: "hidden", top: 0, left: 0 }
			}
		>
			{children}
		</div>
	);
}

/** Tabs for the books, over the chapter numbers of the chosen one. */
export function ChapterMenu({
	book,
	current,
	onPick,
}: {
	/** The book's number, as in GOSPELS. */
	book: number;
	current: number;
	onPick: () => void;
}) {
	const [shown, setShown] = useState(book);
	const { name, chapters } = gospel(shown);
	return (
		<>
			<div class="seg wide books" role="group" aria-label="Book">
				{GOSPELS.map((g) => (
					<button
						type="button"
						key={g.no}
						aria-pressed={g.no === shown}
						onClick={() => setShown(g.no)}
					>
						{g.name}
					</button>
				))}
			</div>
			<nav class="chapters" aria-label={`Chapters of ${name}`}>
				{Array.from({ length: chapters }, (_, i) => i + 1).map((n) => (
					<a
						key={n}
						href={chapterHref(shown, n)}
						aria-current={
							shown === book && n === current ? "page" : undefined
						}
						onClick={onPick}
						aria-label={`Chapter ${n}`}
					>
						{n}
					</a>
				))}
			</nav>
		</>
	);
}

function Choice<K extends keyof Settings>({
	legend,
	name,
	value,
	options,
	onChange,
}: {
	legend: string;
	name: K;
	value: Settings[K];
	options: [Settings[K], string][];
	onChange: (p: Partial<Settings>) => void;
}) {
	return (
		<fieldset>
			<legend>{legend}</legend>
			<div class="seg wide" role="group" aria-label={legend}>
				{options.map(([v, text]) => (
					<button
						type="button"
						key={v}
						aria-pressed={v === value}
						onClick={() =>
							onChange({ [name]: v } as Partial<Settings>)
						}
					>
						{text}
					</button>
				))}
			</div>
		</fieldset>
	);
}

export function SettingsMenu({
	settings,
	onChange,
}: {
	settings: Settings;
	onChange: (p: Partial<Settings>) => void;
}) {
	return (
		<div class="settings">
			<Choice
				legend="Theme"
				name="theme"
				value={settings.theme}
				onChange={onChange}
				options={[
					["system", "Auto"],
					["light", "Light"],
					["dark", "Dark"],
				]}
			/>
			<Choice
				legend="Text size"
				name="size"
				value={settings.size}
				onChange={onChange}
				options={[
					["s", "S"],
					["m", "M"],
					["l", "L"],
					["xl", "XL"],
				]}
			/>
			<Choice
				legend="Linked words"
				name="links"
				value={settings.links}
				onChange={onChange}
				options={[
					["underlined", "Underlined"],
					["quiet", "Quiet"],
				]}
			/>
		</div>
	);
}
