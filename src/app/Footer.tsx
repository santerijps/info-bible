import { gospel, neighbour } from "../data/gospels.ts";
import { chapterName, key } from "../lib/refs.ts";
import { chapterHref, HISTORY_HREF } from "../lib/route.ts";
import { indexedScenes, sceneAt } from "../lib/scenes.ts";
import { Icon, LogoMark } from "./icons.tsx";

const REPO = "https://github.com/santerijps/info-bible";

/** GitHub's mark (Octicons mark-github, MIT), drawn in the text colour. */
function GitHubMark() {
	return (
		<svg
			viewBox="0 0 16 16"
			width="18"
			height="18"
			fill="currentColor"
			aria-hidden="true"
			focusable="false"
		>
			<path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
		</svg>
	);
}

/** The title of the first passage in a chapter, e.g. "The Sermon on the Mount". */
const firstTitle = (book: number, n: number) => {
	const first = key(book, n, 1);
	return (
		indexedScenes.find(
			(s) => s.from >= first && s.from < key(book, n + 1, 0),
		)?.title ?? sceneAt(first).title
	);
};

/** Link to the chapter before or after `n`; into another book, it names the book instead of the passage. */
function Neighbour({
	book: from,
	n: at,
	dir,
}: {
	book: number;
	n: number;
	dir: "prev" | "next";
}) {
	const to = neighbour(from, at, dir === "prev" ? -1 : 1);
	if (!to) return <span />;
	const { book, chapter: n } = to;
	const crosses = book !== from;
	const label = `${dir === "prev" ? "Previous" : "Next"}${crosses ? " book" : ""}`;
	const num = (
		<span class="fd-num" aria-hidden="true">
			{n}
		</span>
	);
	return (
		<a href={chapterHref(book, n)} class={dir} rel={dir}>
			{dir === "prev" && num}
			<span>
				<span class="kicker">{label}</span>
				<span class="sr-only">
					: {chapterName(book, n)}
					{crosses ? "" : ", "}
				</span>
				{crosses ? (
					<span class="fd-book" aria-hidden="true">
						{gospel(book).name}
					</span>
				) : (
					<span class="fd-title">{firstTitle(book, n)}</span>
				)}
			</span>
			{dir === "next" && num}
		</a>
	);
}

/** End of a chapter: the neighbouring chapters, then sources and credits folded away. */
export function ChapterFooter({ book, n }: { book: number; n: number }) {
	return (
		<footer class="chapter-foot">
			<nav class="fd-nav" aria-label="Other chapters">
				<Neighbour book={book} n={n} dir="prev" />
				<span class="fd-here" aria-hidden="true">
					{n}
				</span>
				<Neighbour book={book} n={n} dir="next" />
			</nav>
			<a class="fd-history" href={HISTORY_HREF}>
				The whole timeline, from Adam to AD 70
			</a>
			<div class="fd-row">
				<details class="fd-credits">
					<summary>
						<LogoMark size={20} /> Sources &amp; credits
						<span class="fd-chev" aria-hidden="true">
							<Icon name="down" size={16} />
						</span>
					</summary>
					<ul>
						<li>
							<span>Text</span>
							<a href="https://ebible.org/find/details.php?id=engwebp">
								World English Bible
							</a>
							, public domain
						</li>
						<li>
							<span>Maps</span>
							<a href="https://www.naturalearthdata.com/">
								Natural Earth
							</a>
						</li>
						<li>
							<span>Borders</span>
							after the{" "}
							<a href="https://knowingthebible.net/bible-maps">
								Knowing the Bible maps
							</a>
						</li>
						<li>
							<span>Type</span>
							<a href="https://github.com/googlefonts/literata">
								Literata
							</a>{" "}
							&amp;{" "}
							<a href="https://github.com/rsms/inter">Inter</a>
						</li>
					</ul>
					<p>Ancient borders and early dates are approximate.</p>
				</details>
				{/* After the credits in reading order; shown at the right end of their line. */}
				<a class="gh-link" href={REPO}>
					<GitHubMark />
					<span>GitHub</span>
					<span class="sr-only">: the source code of info·bible</span>
				</a>
			</div>
		</footer>
	);
}
