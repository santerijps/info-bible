const PATHS = {
	x: "M6 6l12 12M18 6L6 18",
	pin: "M12 21s-6-5.4-6-11a6 6 0 1 1 12 0c0 5.6-6 11-6 11zM12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z",
	left: "M15 6l-6 6 6 6",
	right: "M9 6l6 6-6 6",
	up: "M6 15l6-6 6 6",
	down: "M6 9l6 6 6-6",
	type: "M4 7V5h16v2M9 19h6M12 5v14",
	book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5",
	plus: "M12 6v12M6 12h12",
	minus: "M6 12h12",
	map: "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14",
	clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
	return (
		<svg
			viewBox="0 0 24 24"
			width={size}
			height={size}
			fill="none"
			stroke="currentColor"
			stroke-width="1.6"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
			focusable="false"
		>
			<path d={PATHS[name]} />
		</svg>
	);
}

/** The app mark: an open book with a map pin's dot above it. */
export function LogoMark({ size = 28 }: { size?: number }) {
	return (
		<svg
			viewBox="0 0 32 32"
			width={size}
			height={size}
			aria-hidden="true"
			focusable="false"
		>
			<circle cx="16" cy="16" r="15" fill="var(--accent-soft)" />
			<path
				d="M8 11c2.6-.9 5.3-.6 8 .9 2.7-1.5 5.4-1.8 8-.9v12c-2.6-.9-5.3-.6-8 .9-2.7-1.5-5.4-1.8-8-.9z"
				fill="none"
				stroke="var(--accent)"
				stroke-width="1.6"
				stroke-linejoin="round"
			/>
			<path d="M16 11.9v12" stroke="var(--accent)" stroke-width="1.6" />
			<circle cx="22.6" cy="8.2" r="2.6" fill="var(--accent)" />
		</svg>
	);
}
