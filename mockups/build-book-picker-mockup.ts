// Builds mockups/book-picker.html: choosing between the four Gospels in the chapter
// menu, in two designs, and the links at the end of a book. Desktop and phone.
// Usage: bun mockups/build-book-picker-mockup.ts
import { join } from "node:path";
import { GOSPELS, type Gospel } from "../src/data/gospels.ts";
import { bookText } from "../src/lib/book.ts";

// The styles and fonts go into the page, so that it looks right wherever it is opened.
const src = join(import.meta.dir, "../src");
let css = `${await Bun.file(join(src, "styles.css")).text()}\n${await Bun.file(join(import.meta.dir, "footer.css")).text()}`;
for (const [whole, path] of css.matchAll(/url\("?([^")]+\.woff2)"?\)/g))
	css = css.replace(
		whole,
		`url("data:font/woff2;base64,${(await Bun.file(join(src, path!)).bytes()).toBase64()}")`,
	);

const svg = (d: string, size = 20) =>
	`<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const LEFT = svg("M14.5 6l-6 6 6 6");
const RIGHT = svg("M9.5 6l6 6-6 6");
const DOWN = svg("M6 9l6 6 6-6", 16);
const BOOK = svg("M5 5a2 2 0 0 1 2-2h12v16H7a2 2 0 0 0-2 2zM5 19V5", 18);
const LOGO = `<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="var(--accent-soft)"/><path d="M8 11c2.6-.9 5.3-.6 8 .9 2.7-1.5 5.4-1.8 8-.9v12c-2.6-.9-5.3-.6-8 .9-2.7-1.5-5.4-1.8-8-.9z" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 11.9v12" stroke="var(--accent)" stroke-width="1.6"/><circle cx="22.6" cy="8.2" r="2.6" fill="var(--accent)"/></svg>`;

/** The reader is at Mark 4 in every picture of the menu. */
const HERE = { no: 2, chapter: 4 };

const top = (name: string, n: number, phone: boolean) => `
	<div class="k-top">
		<span class="k-brand">${LOGO}${phone ? "" : "info·bible"}</span>
		<span class="crumbs"><span class="icon-btn">${LEFT}</span><span class="book-btn">${BOOK} ${name} <b>${n}</b></span><span class="icon-btn">${RIGHT}</span></span>
		<span></span>
	</div>`;

const chapters = (g: Gospel) =>
	`<div class="chapters">${Array.from({ length: g.chapters }, (_, i) => i + 1)
		.map(
			(n) =>
				`<a href="#"${g.no === HERE.no && n === HERE.chapter ? ' aria-current="page"' : ""} aria-label="${g.name} ${n}">${n}</a>`,
		)
		.join("")}</div>`;

// A · Four tabs above the chapter numbers.
const TABS = (id: string) => `
	<div class="menu k-menu" data-picker>
		<div class="seg wide k-tabs" role="group" aria-label="Book">
			${GOSPELS.map((g) => `<button type="button" aria-pressed="${g.no === HERE.no}" onclick="pick(this, ${g.no})">${g.name}</button>`).join("")}
		</div>
		<div class="k-grids">
			${GOSPELS.map((g) => `<div data-book="${g.no}" id="${id}-${g.no}"${g.no === HERE.no ? "" : " hidden"}>${chapters(g)}</div>`).join("")}
		</div>
	</div>`;

// B · A list of books; the open one shows its chapters.
const LIST = `
	<div class="menu k-menu">
		${GOSPELS.map(
			(g) => `
		<details class="k-book" name="NAME"${g.no === HERE.no ? " open" : ""}>
			<summary><span class="k-name">${g.name}</span><span class="k-count">${g.chapters} chapters</span><span class="k-chev">${DOWN}</span></summary>
			${chapters(g)}
		</details>`,
		).join("")}
	</div>`;

/** Mark 4:1-6, as the reader shows it but without links and notes. */
let verse = 0;
let shown = "";
for (const b of bookText(HERE.no).chapters[HERE.chapter - 1]!.blocks)
	for (const it of b.items) {
		if (it.kind === "verse") {
			verse = it.n;
			if (verse <= 6) shown += `<sup class="vn">${verse}</sup>`;
		} else if (it.kind === "text" && verse <= 6) shown += it.text;
	}
const TEXT = `<p class="m-text">${shown}</p>`;
const frame = (cls: string, menu: string) => `
	<div class="m-frame ${cls} k-frame">${top("Mark", 4, cls === "phone")}<div class="m-page">${TEXT}</div>${menu}</div>`;

// The end of Matthew and the start of Mark.
const END = (phone: boolean) => `
	<div class="m-frame ${phone ? "phone" : "desk"}">${top("Matthew", 28, phone)}<div class="m-page">
		<p class="m-text"><sup class="vn">20</sup>teaching them to observe all things that I commanded you. Behold, I am with you always, even to the end of the age.” Amen.</p>
		<nav class="fd-nav" aria-label="Other chapters">
			<a href="#" class="prev"><span class="fd-num">27</span><span><span class="kicker">Previous</span>${phone ? "" : "Handed over to Pilate"}</span></a>
			<span class="fd-here" aria-hidden="true">28</span>
			<a href="#" class="next"><span><span class="kicker">Next book</span><span class="k-next">Mark</span></span><span class="fd-num">1</span></a>
		</nav>
	</div></div>`;

const row = (id: string, menu: string) => `
	<div class="m-row">
		<div><p class="m-cap">Desktop</p>${frame("desk", menu.replaceAll("NAME", `${id}-d`))}</div>
		<div><p class="m-cap">Phone</p>${frame("phone", menu.replaceAll("NAME", `${id}-p`))}</div>
	</div>`;

const section = (id: string, name: string, about: string, body: string) => `
<section class="m-opt">
	<div class="m-label"><span class="m-letter">${id}</span><div><h2>${name}</h2><p>${about}</p></div></div>
	${body}
</section>`;

const html = `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Book picker · info·bible mockup</title>
<style>${css}</style>
<style>
.k-frame { position: relative; min-height: 440px; }
.k-top {
	display: grid; grid-template-columns: 1fr auto 1fr; align-items: center;
	height: 60px; padding: 0 16px; border-bottom: 1px solid var(--hair); color: var(--ink);
}
.k-brand { display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 17px; }
.k-menu { position: absolute; top: 57px; left: 50%; transform: translateX(-50%); z-index: 2; width: max-content; }
.phone .k-menu { max-width: calc(100% - 16px); }
.k-tabs { margin-bottom: 12px; }
.k-tabs button { min-height: 40px; }
/* Room for Matthew's four rows, so the menu keeps its size from book to book. */
.k-grids { min-height: 178px; }
.k-book + .k-book { border-top: 1px solid var(--hair); }
.k-book summary {
	display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 4px;
	cursor: pointer; list-style: none; border-radius: 8px;
}
.k-book summary::-webkit-details-marker { display: none; }
.k-book summary:hover { color: var(--accent); }
.k-name { font-family: var(--serif); font-size: 18px; }
.k-count { margin-left: auto; font-size: 12.5px; color: var(--muted); }
.k-chev { display: grid; color: var(--muted); transition: rotate .2s; }
.k-book[open] .k-chev { rotate: 180deg; }
.k-book[open] { padding-bottom: 12px; }
.k-book .chapters { margin-top: 4px; }
.k-next { font-size: 18px; }
.m-page .fd-nav { margin-top: 40px; }
.m-page .kicker {
	display: block; margin: 0 0 3px; font: 600 11px var(--sans);
	letter-spacing: .12em; text-transform: uppercase; color: var(--muted);
}
@media (prefers-reduced-motion: reduce) { .k-chev { transition: none; } }
</style>
</head>
<body class="m-body">
<header class="m-head">
	<h1>Choosing a book</h1>
	<p>The menu under the “Mark 4” button, in two designs. Try them: the tabs and the rows work. Below: what happens at the end of a book, the same for both.</p>
	<div class="m-theme" role="group" aria-label="Theme">
		<button type="button" aria-pressed="true" onclick="setTheme('light', this)">Light</button>
		<button type="button" aria-pressed="false" onclick="setTheme('dark', this)">Dark</button>
	</div>
</header>
${section("A", "Tabs (recommended)", "The four books in one row above the chapter numbers. Any chapter of any Gospel is two taps away, and the menu keeps its size when you switch. It suits four books; a whole New Testament would need another design.", row("a", TABS("t")))}
${section("B", "List of books", "One row per book; opening one shows its chapters and closes the others. A taller menu that moves as you open rows, but it can grow to more books later.", row("b", LIST))}
${section("+", "At the end of a book", "The next arrow in the header and the footer link go on to the next Gospel, and back again from its first chapter. Only Matthew 1 has nothing before it, and only John 21 nothing after it.", `<div class="m-row"><div><p class="m-cap">Desktop</p>${END(false)}</div><div><p class="m-cap">Phone</p>${END(true)}</div></div>`)}
<script>
function pick(b, no) {
	for (const x of b.parentElement.children) x.setAttribute("aria-pressed", String(x === b));
	for (const g of b.closest("[data-picker]").querySelectorAll("[data-book]")) g.hidden = g.dataset.book !== String(no);
}
function setTheme(t, b) {
	document.documentElement.dataset.theme = t;
	for (const x of b.parentElement.children) x.setAttribute("aria-pressed", String(x === b));
}
for (const a of document.querySelectorAll('a[href="#"]')) a.addEventListener("click", (e) => e.preventDefault());
</script>
</body>
</html>
`;

await Bun.write(join(import.meta.dir, "book-picker.html"), html);
console.log("Wrote mockups/book-picker.html");
