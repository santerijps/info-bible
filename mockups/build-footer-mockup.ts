// Builds mockups/footer.html: four footer designs, each at desktop and phone width.
// Usage: bun mockups/build-footer-mockup.ts
import { join } from "node:path";

const LOGO = (size = 28) =>
	`<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="var(--accent-soft)"/><path d="M8 11c2.6-.9 5.3-.6 8 .9 2.7-1.5 5.4-1.8 8-.9v12c-2.6-.9-5.3-.6-8 .9-2.7-1.5-5.4-1.8-8-.9z" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 11.9v12" stroke="var(--accent)" stroke-width="1.6"/><circle cx="22.6" cy="8.2" r="2.6" fill="var(--accent)"/></svg>`;
const ICON = (d: string) =>
	`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const I = {
	left: "M15 6l-6 6 6 6",
	right: "M9 6l6 6-6 6",
	book: "M4 5.5C6.5 4.5 9.5 4.7 12 6.5c2.5-1.8 5.5-2 8-1v13c-2.5-1-5.5-.8-8 1-2.5-1.8-5.5-2-8-1zM12 6.5v13",
	map: "M9 4L3 6.5v13L9 17l6 2.5 6-2.5V4l-6 2.5zM9 4v13M15 6.5v13",
	border: "M4 18c3-1 4-5 7-6s5 1 9-4M4 6l3 3M8 4l2 4",
	type: "M5 19L10.5 5h1L17 19M7.4 13.5h8.2",
};

const TEXT = `<p class="m-text"><sup class="vn">23</sup>Jesus went about in all Galilee, teaching in their synagogues, preaching the Good News of the Kingdom, and healing every disease and every sickness among the people. <sup class="vn">24</sup>The report about him went out into all Syria. They brought to him all who were sick, afflicted with various diseases and torments, possessed with demons, epileptics, and paralytics; and he healed them. <sup class="vn">25</sup>Great multitudes from Galilee, Decapolis, Jerusalem, Judea, and from beyond the Jordan followed him.</p>`;

const SRC = {
	text: `<a href="https://ebible.org/find/details.php?id=engwebp">World English Bible</a>`,
	map: `<a href="https://www.naturalearthdata.com/">Natural Earth</a>`,
	borders: `<a href="https://knowingthebible.net/bible-maps">Knowing the Bible maps</a>`,
	type: `<a href="https://github.com/googlefonts/literata">Literata</a> &amp; <a href="https://github.com/rsms/inter">Inter</a>`,
};

// ---------- A · Colophon ----------
const A = `
<div class="fa">
	<a class="fa-next" href="#">
		<span class="kicker">Continue reading</span>
		<span class="fa-ch">Matthew 5</span>
		<span class="fa-title">The Sermon on the Mount ${ICON(I.right)}</span>
	</a>
	<a class="fa-prev" href="#">${ICON(I.left)} Back to Matthew 3</a>
	<div class="fa-orn"><span></span>${LOGO(26)}<span></span></div>
	<p class="fa-line">The text is the ${SRC.text}, in the public domain.</p>
	<p class="fa-line">Coastlines and rivers from ${SRC.map}; borders drawn after the ${SRC.borders}.</p>
	<p class="fa-line">Set in ${SRC.type}.</p>
	<p class="fa-note">Ancient borders and early dates are approximate.</p>
</div>`;

// ---------- B · Ledger ----------
const B = `
<div class="fb">
	<nav class="fb-nav">
		<a href="#" class="fb-card prev"><span class="kicker">${ICON(I.left)} Previous</span><b>Matthew 3</b><span>John the Baptizer</span></a>
		<a href="#" class="fb-card next"><span class="kicker">Next ${ICON(I.right)}</span><b>Matthew 5</b><span>The Sermon on the Mount</span></a>
	</nav>
	<div class="fb-body">
		<div class="fb-brand">
			<div class="fb-mark">${LOGO(30)}<span class="word">info<span class="dot">·</span>bible</span></div>
			<p>Matthew with a map, a timeline and an entry for every name. Written for all Christians, from an Orthodox point of view.</p>
		</div>
		<dl class="fb-ledger">
			<dt>Text</dt><dd>${SRC.text}<small>Public domain · shown unchanged</small></dd>
			<dt>Maps</dt><dd>${SRC.map}<small>Coastlines, lakes and rivers</small></dd>
			<dt>Borders</dt><dd>${SRC.borders}<small>Used as a reference; approximate</small></dd>
			<dt>Type</dt><dd>${SRC.type}<small>SIL Open Font License</small></dd>
		</dl>
	</div>
</div>`;

// ---------- C · Tiles ----------
const C = `
<div class="fc">
	<a href="#" class="fc-next">
		<span class="fc-progress" aria-hidden="true"><span style="width:${(4 / 28) * 100}%"></span></span>
		<span class="fc-meta"><span class="kicker">Chapter 4 of 28 · next</span><b>Matthew 5 · The Sermon on the Mount</b></span>
		<span class="fc-arrow">${ICON(I.right)}</span>
	</a>
	<a href="#" class="fc-prev">${ICON(I.left)} Matthew 3</a>
	<h3 class="fc-h">Where this comes from</h3>
	<div class="fc-tiles">
		<div class="fc-tile"><span class="fc-ic">${ICON(I.book)}</span><b>The text</b><p>The ${SRC.text}, in the public domain, shown unchanged.</p></div>
		<div class="fc-tile"><span class="fc-ic">${ICON(I.map)}</span><b>The land</b><p>Coastlines, lakes and rivers from ${SRC.map}.</p></div>
		<div class="fc-tile"><span class="fc-ic">${ICON(I.border)}</span><b>The borders</b><p>Drawn by hand after the ${SRC.borders}. Approximate.</p></div>
	</div>
	<p class="fc-base">${LOGO(20)} <span>info·bible</span> · Set in ${SRC.type}</p>
</div>`;

// ---------- D · Quiet ----------
const D = (open: boolean) => `
<div class="fd">
	<nav class="fd-nav">
		<a href="#" class="prev"><span class="fd-num">3</span><span><span class="kicker">Previous</span>John the Baptizer</span></a>
		<span class="fd-here" aria-hidden="true">4</span>
		<a href="#" class="next"><span><span class="kicker">Next</span>The Sermon on the Mount</span><span class="fd-num">5</span></a>
	</nav>
	<details class="fd-credits"${open ? " open" : ""}>
		<summary>${LOGO(20)} Sources &amp; credits <span class="fd-chev">${ICON("M6 9l6 6 6-6")}</span></summary>
		<ul>
			<li><span>Text</span>${SRC.text}, public domain</li>
			<li><span>Maps</span>${SRC.map}</li>
			<li><span>Borders</span>after ${SRC.borders}</li>
			<li><span>Type</span>${SRC.type}</li>
		</ul>
		<p>Ancient borders and early dates are approximate.</p>
	</details>
</div>`;

const OPTIONS = [
	{
		id: "A",
		name: "Colophon",
		about: "Like the last page of a printed book: centred, quiet, with the next chapter as an invitation and the credits as short sentences under a small ornament.",
		desk: A,
		phone: A,
	},
	{
		id: "B",
		name: "Ledger",
		about: "Two cards that name the neighbouring chapters by their first passage, then the logo with a line about the app beside a tidy list of sources: label on the left, source and a short note on the right.",
		desk: B,
		phone: B,
	},
	{
		id: "C",
		name: "Tiles",
		about: "A wide next-chapter card with a thin bar showing how far through Matthew you are, then three small tiles explaining where the text, the land and the borders come from.",
		desk: C,
		phone: C,
	},
	{
		id: "D",
		name: "Quiet",
		about: "The most minimal: chapter numbers set large on either side of the current one, and the credits folded away under “Sources & credits”. Shown closed on desktop and open on the phone.",
		desk: D(false),
		phone: D(true),
	},
];

const frame = (cls: string, body: string) => `
<div class="m-frame ${cls}">
	<div class="m-page">
		${TEXT}
		${body}
	</div>
</div>`;

const html = `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Footer options · info·bible mockup</title>
<link rel="stylesheet" href="../src/styles.css" />
<link rel="stylesheet" href="footer.css" />
</head>
<body class="m-body">
<header class="m-head">
	<h1>Footer options</h1>
	<p>Four designs for the end of each chapter. Each is shown at desktop width (the reading column) and on a phone. Links are not live.</p>
	<div class="m-theme" role="group" aria-label="Theme">
		<button type="button" aria-pressed="true" onclick="setTheme('light', this)">Light</button>
		<button type="button" aria-pressed="false" onclick="setTheme('dark', this)">Dark</button>
	</div>
</header>
${OPTIONS.map(
	(o) => `
<section class="m-opt" id="opt-${o.id}">
	<div class="m-label"><span class="m-letter">${o.id}</span><div><h2>${o.name}</h2><p>${o.about}</p></div></div>
	<div class="m-row">
		<div><p class="m-cap">Desktop</p>${frame("desk", o.desk)}</div>
		<div><p class="m-cap">Phone</p>${frame("phone", o.phone)}</div>
	</div>
</section>`,
).join("")}
<script>
function setTheme(t, b) {
	document.documentElement.dataset.theme = t;
	for (const x of b.parentElement.children) x.setAttribute("aria-pressed", String(x === b));
}
</script>
</body>
</html>
`;

await Bun.write(join(import.meta.dir, "footer.html"), html);
console.log("Wrote mockups/footer.html");
