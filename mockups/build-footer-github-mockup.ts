// Builds mockups/footer-github.html: footer D with a link to the GitHub repository,
// in two placements, each at desktop and phone width.
// Usage: bun mockups/build-footer-github-mockup.ts
import { join } from "node:path";

const REPO = "https://github.com/santerijps/info-bible";
const LOGO = (size = 20) =>
	`<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="var(--accent-soft)"/><path d="M8 11c2.6-.9 5.3-.6 8 .9 2.7-1.5 5.4-1.8 8-.9v12c-2.6-.9-5.3-.6-8 .9-2.7-1.5-5.4-1.8-8-.9z" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 11.9v12" stroke="var(--accent)" stroke-width="1.6"/><circle cx="22.6" cy="8.2" r="2.6" fill="var(--accent)"/></svg>`;
// GitHub's mark (Octicons mark-github, MIT), drawn in the text colour.
const GITHUB = (size = 18) =>
	`<svg viewBox="0 0 16 16" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>`;
const CHEV = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;

const TEXT = `<p class="m-text"><sup class="vn">25</sup>Great multitudes from Galilee, Decapolis, Jerusalem, Judea, and from beyond the Jordan followed him.</p>`;

const nav = (phone: boolean) => `
	<nav class="fd-nav">
		<a href="#" class="prev"><span class="fd-num">3</span><span><span class="kicker">Previous</span>${phone ? "" : "John the Baptizer"}</span></a>
		<span class="fd-here" aria-hidden="true">4</span>
		<a href="#" class="next"><span><span class="kicker">Next</span>${phone ? "" : "The Sermon on the Mount"}</span><span class="fd-num">5</span></a>
	</nav>`;

const list = (withCode: boolean) => `
		<ul>
			<li><span>Text</span><a href="#">World English Bible</a>, public domain</li>
			<li><span>Maps</span><a href="#">Natural Earth</a></li>
			<li><span>Borders</span>after the <a href="#">Knowing the Bible maps</a></li>
			<li><span>Type</span><a href="#">Literata</a> &amp; <a href="#">Inter</a></li>
			${withCode ? `<li><span>Code</span><a href="${REPO}" class="gh-inline">${GITHUB(14)} santerijps/info-bible</a> on GitHub</li>` : ""}
		</ul>
		<p>Ancient borders and early dates are approximate.</p>`;

// 1 · Beside "Sources & credits": always visible, right-aligned.
const ONE = (phone: boolean, open: boolean) => `
<div class="fd">
	${nav(phone)}
	<div class="fd-row">
		<details class="fd-credits"${open ? " open" : ""}>
			<summary>${LOGO()} Sources &amp; credits <span class="fd-chev">${CHEV}</span></summary>
			${list(false)}
		</details>
		<a class="gh-link" href="${REPO}">${GITHUB()}<span>GitHub</span></a>
	</div>
</div>`;

// 2 · Inside the credits, as one more line.
const TWO = (phone: boolean, open: boolean) => `
<div class="fd">
	${nav(phone)}
	<details class="fd-credits"${open ? " open" : ""}>
		<summary>${LOGO()} Sources &amp; credits <span class="fd-chev">${CHEV}</span></summary>
		${list(true)}
	</details>
</div>`;

const OPTIONS = [
	{
		id: "1",
		name: "Beside the credits (recommended)",
		about: "The GitHub mark and the word “GitHub” sit at the right end of the “Sources & credits” line, in the same quiet grey, and turn the accent colour on hover. Always visible, even with the credits folded away. Shown closed and open.",
		f: ONE,
	},
	{
		id: "2",
		name: "Inside the credits",
		about: "One more line in the folded list: “Code · santerijps/info-bible on GitHub”. Tidier, but hidden until the credits are opened.",
		f: TWO,
	},
];

const frame = (cls: string, body: string) => `
<div class="m-frame ${cls}"><div class="m-page">${TEXT}${body}</div></div>`;

const html = `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Footer + GitHub · info·bible mockup</title>
<link rel="stylesheet" href="../src/styles.css" />
<link rel="stylesheet" href="footer.css" />
<style>
.fd-row { position: relative; }
.gh-link {
	position: absolute; top: 0; right: 0;
	display: inline-flex; align-items: center; gap: 7px;
	min-height: 36px; padding: 0 2px;
	font-size: 13.5px; font-weight: 550; text-decoration: none;
	color: var(--muted) !important; transition: color .2s;
}
.gh-link:hover { color: var(--accent) !important; }
.gh-inline { display: inline-flex; align-items: center; gap: 5px; }
.gh-inline svg { color: var(--ink-2); }
</style>
</head>
<body class="m-body">
<header class="m-head">
	<h1>Footer with a GitHub link</h1>
	<p>Footer D as it is now, plus a link to the repository with GitHub’s mark. Two placements, each on desktop and phone.</p>
	<div class="m-theme" role="group" aria-label="Theme">
		<button type="button" aria-pressed="true" onclick="setTheme('light', this)">Light</button>
		<button type="button" aria-pressed="false" onclick="setTheme('dark', this)">Dark</button>
	</div>
</header>
${OPTIONS.map(
	(o) => `
<section class="m-opt">
	<div class="m-label"><span class="m-letter">${o.id}</span><div><h2>${o.name}</h2><p>${o.about}</p></div></div>
	<div class="m-row">
		<div><p class="m-cap">Desktop · credits closed</p>${frame("desk", o.f(false, false))}</div>
		<div><p class="m-cap">Phone · credits open</p>${frame("phone", o.f(true, true))}</div>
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

await Bun.write(join(import.meta.dir, "footer-github.html"), html);
console.log("Wrote mockups/footer-github.html");
