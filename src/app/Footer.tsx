import { chapterOf } from "../lib/refs.ts";
import { chapterHref } from "../lib/route.ts";
import { indexedScenes } from "../lib/scenes.ts";
import { Icon, LogoMark } from "./icons.tsx";

/** The title of the first passage in a chapter, e.g. "The Sermon on the Mount". */
const firstTitle = (n: number) =>
	indexedScenes.find((s) => chapterOf(s.from) === n)?.title ??
	indexedScenes.findLast((s) => chapterOf(s.from) < n)?.title ??
	"";

function Neighbour({ n, dir }: { n: number; dir: "prev" | "next" }) {
	const label = dir === "prev" ? "Previous" : "Next";
	const num = (
		<span class="fd-num" aria-hidden="true">
			{n}
		</span>
	);
	return (
		<a href={chapterHref(n)} class={dir} rel={dir}>
			{dir === "prev" && num}
			<span>
				<span class="kicker">{label}</span>
				<span class="sr-only">: Matthew {n}, </span>
				<span class="fd-title">{firstTitle(n)}</span>
			</span>
			{dir === "next" && num}
		</a>
	);
}

/** End of a chapter: the neighbouring chapters, then sources and credits folded away. */
export function ChapterFooter({ n, count }: { n: number; count: number }) {
	return (
		<footer class="chapter-foot">
			<nav class="fd-nav" aria-label="Other chapters">
				{n > 1 ? <Neighbour n={n - 1} dir="prev" /> : <span />}
				<span class="fd-here" aria-hidden="true">
					{n}
				</span>
				{n < count ? <Neighbour n={n + 1} dir="next" /> : <span />}
			</nav>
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
						&amp; <a href="https://github.com/rsms/inter">Inter</a>
					</li>
				</ul>
				<p>Ancient borders and early dates are approximate.</p>
			</details>
		</footer>
	);
}
