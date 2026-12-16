// Builds mockups/person.html: five ways to show a fuller profile for a person,
// each as the desktop popup (Perez, Matthew 1:3) and the phone sheet (Boaz, 1:5).
// Usage: bun mockups/build-person-mockup.ts
import { join } from "node:path";

interface Person {
	name: string;
	summary: string;
	meaning: string;
	otherNames?: string;
	lived: string;
	span: [number, number];
	age: string;
	people: string;
	tribe: string;
	home: string;
	parents: string[];
	siblings: string[];
	spouse: string[];
	children: string[];
	knownFor: string[];
	stories: string[];
	scripture: string[];
	line: { n: number; prev: string; next: string };
	feast: string;
	refs: string[];
}

const PEREZ: Person = {
	name: "Perez",
	summary:
		"Son of Judah and Tamar, twin brother of Zerah. The royal line of David descends from him.",
	meaning: "‘Breach’ or ‘breaking out’ (Genesis 38:29)",
	lived: "c. 1800s BC (traditional dating)",
	span: [-1900, -1750],
	age: "Age of the Patriarchs",
	people: "Israelite",
	tribe: "Judah",
	home: "Canaan, later Egypt",
	parents: ["Judah", "Tamar"],
	siblings: ["Zerah (twin)"],
	spouse: [],
	children: ["Hezron", "Hamul"],
	knownFor: [
		"Born first, breaking out ahead of his twin, who had put out his hand first",
		"Father of the Perezites, the clan of Judah from which David came",
	],
	stories: ["Judah and Tamar", "Jacob’s family goes down to Egypt"],
	scripture: [
		"Genesis 38:27–30",
		"Genesis 46:12",
		"Numbers 26:20–21",
		"Ruth 4:12, 18",
		"1 Chronicles 2:4–5",
		"Luke 3:33",
	],
	line: { n: 5, prev: "Judah", next: "Hezron" },
	feast: "Sunday of the Holy Fathers, the Sunday before Nativity",
	refs: ["1:3"],
};

const BOAZ: Person = {
	name: "Boaz",
	summary:
		"A landowner of Bethlehem who married Ruth the Moabite; great-grandfather of David.",
	meaning: "Perhaps ‘in him is strength’",
	lived: "c. 1100s BC",
	span: [-1150, -1070],
	age: "Time of the Judges",
	people: "Israelite",
	tribe: "Judah",
	home: "Bethlehem",
	parents: ["Salmon", "Rahab"],
	siblings: [],
	spouse: ["Ruth"],
	children: ["Obed"],
	knownFor: [
		"As kinsman-redeemer, bought back Naomi’s family land and married Ruth",
		"Let Ruth glean in his fields and treated a foreigner with kindness",
	],
	stories: ["Ruth and Naomi"],
	scripture: ["Ruth 2–4", "1 Chronicles 2:11–12", "Luke 3:32"],
	line: { n: 11, prev: "Salmon", next: "Obed" },
	feast: "Sunday of the Holy Fathers, the Sunday before Nativity",
	refs: ["1:5"],
};

const X = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
const CHEV = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
const BOOK = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5C6.5 4.5 9.3 4.8 12 6.3c2.7-1.5 5.5-1.8 8-.8v13c-2.5-1-5.3-.7-8 .8-2.7-1.5-5.5-1.8-8-.8z"/><path d="M12 6.3v13"/></svg>`;

const link = (s: string) => {
	const [n, rest] = s.split(" (");
	return `<a href="#" class="p-link">${n}</a>${rest ? ` <span class="p-quiet">(${rest}</span>` : ""}`;
};
const links = (xs: string[]) => xs.map(link).join(", ");
const head = `<div class="pop-head"><span class="chip">Person</span><button type="button" class="icon-btn" aria-label="Close">${X}</button></div>`;
const title = (p: Person) => `<h2>${p.name}</h2>`;
const refs = (p: Person) =>
	`<nav class="pop-refs"><span class="lbl">In Matthew</span>${p.refs.map((r) => `<a href="#" aria-current="true">${r}</a>`).join("")}</nav>`;
const dl = (rows: [string, string][]) =>
	`<dl>${rows
		.filter(([, v]) => v)
		.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
		.join("")}</dl>`;

const family = (p: Person): [string, string][] => [
	["Parents", links(p.parents)],
	["Siblings", links(p.siblings)],
	["Spouse", links(p.spouse)],
	["Children", links(p.children)],
];

// --- A · One longer fact list -------------------------------------------------
const A = (p: Person) => `
${head}${title(p)}
<p>${p.summary}</p>
${dl([
	["Name", p.meaning],
	["Lived", p.lived],
	...family(p),
	["People", `${p.people}, tribe of ${p.tribe}`],
	["Home", p.home],
	["Known for", p.knownFor[0]],
	["Story", p.stories.join("; ")],
	["Scripture", p.scripture.join("; ")],
])}
${refs(p)}`;

// --- B · Grouped sections -----------------------------------------------------
const section = (label: string, body: string) =>
	`<section class="p-sec"><h3>${label}</h3>${body}</section>`;
const B = (p: Person) => `
${head}${title(p)}
<p>${p.summary}</p>
${section(
	"At a glance",
	dl([
		["Lived", `${p.lived}<br><span class="p-quiet">${p.age}</span>`],
		["People", `${p.people} · tribe of ${p.tribe}`],
		["Home", p.home],
		["Name", p.meaning],
	]),
)}
${section("Family", dl(family(p)))}
${section("Known for", `<ul class="p-list">${p.knownFor.map((k) => `<li>${k}</li>`).join("")}</ul>`)}
${section(
	"Read more",
	`<p class="p-small">${p.stories.map((s) => `<a href="#" class="p-link">${s}</a>`).join(" · ")}</p>
	<p class="p-small p-quiet">${p.scripture.join(" · ")}</p>`,
)}
${refs(p)}`;

// --- C · Visual: lifespan on the timeline, and a small family tree -----------
const FROM = -2100;
const TO = 100;
const pct = (y: number) => ((y - FROM) / (TO - FROM)) * 100;
const TICKS: [string, number][] = [
	["Abraham", -2000],
	["Exodus", -1300],
	["David", -1000],
	["Exile", -586],
	["Jesus", 0],
];
const lifebar = (p: Person) => `
<div class="p-life" aria-label="When ${p.name} lived, on the timeline from Abraham to Jesus">
	<div class="p-axis">
		${TICKS.map(([l, y]) => `<span class="p-tick" style="left:${pct(y)}%"><i></i><b>${l}</b></span>`).join("")}
		<span class="p-span" style="left:${pct(p.span[0])}%;width:${Math.max(pct(p.span[1]) - pct(p.span[0]), 1.6)}%"></span>
	</div>
	<p class="p-small"><b>${p.lived.replace(" (traditional dating)", "")}</b> · ${p.age}</p>
</div>`;
const node = (s: string, me = false) => {
	const [n, rest] = s.split(" (");
	return `<span class="ft-node${me ? " me" : ""}">${me ? n : `<a href="#">${n}</a>`}${rest ? `<small>${rest.replace(")", "")}</small>` : ""}</span>`;
};
const tree = (p: Person) => `
<div class="ft" aria-label="Family of ${p.name}">
	<div class="ft-row">${p.parents.map((x) => node(x)).join('<span class="ft-amp">+</span>')}</div>
	<div class="ft-down"></div>
	<div class="ft-row">${node(p.name, true)}${p.spouse.map((s) => `<span class="ft-amp">+</span>${node(s)}`).join("")}${p.siblings.map((s) => node(s)).join("")}</div>
	<div class="ft-down"></div>
	<div class="ft-row">${p.children.map((x) => node(x)).join("")}</div>
</div>`;
const C = (p: Person) => `
${head}${title(p)}
<p class="p-meaning">${p.meaning}</p>
<p>${p.summary}</p>
${lifebar(p)}
${tree(p)}
${dl([
	["People", `${p.people} · tribe of ${p.tribe}`],
	["Known for", p.knownFor[0]],
	[
		"Story",
		p.stories.map((s) => `<a href="#" class="p-link">${s}</a>`).join(", "),
	],
])}
${refs(p)}`;

// --- D · Short popup, more on demand -----------------------------------------
const D = (p: Person, open: boolean) => `
${head}${title(p)}
<p>${p.summary}</p>
<p class="p-tags"><span>${p.lived.replace(" (traditional dating)", "")}</span><span>Tribe of ${p.tribe}</span><span>${p.people}</span></p>
${refs(p)}
<details class="p-more"${open ? " open" : ""}>
	<summary>More about ${p.name} <span class="p-chev">${CHEV}</span></summary>
	<div class="p-tabs" role="tablist"><button aria-selected="true">Overview</button><button aria-selected="false">Family</button><button aria-selected="false">In Scripture</button></div>
	${dl([
		["Name", p.meaning],
		["Lived", `${p.lived}, ${p.age.toLowerCase()}`],
		["Home", p.home],
		["Known for", p.knownFor.join(". ") + "."],
		["Feast", p.feast],
	])}
</details>`;

// --- E · Profile header, then threads to follow ------------------------------
const E = (p: Person) => `
${head}
<div class="p-hero">
	<h2>${p.name}</h2>
	<p class="p-meaning">${p.meaning}</p>
	<p class="p-tags"><span>${p.lived.replace(" (traditional dating)", "")}</span><span>Tribe of ${p.tribe}</span><span>${p.home}</span></p>
</div>
<p>${p.summary}</p>
<div class="p-line">
	<span class="lbl">Line of Christ · generation ${p.line.n} from Abraham</span>
	<div><a href="#">‹ ${p.line.prev}</a><b>${p.name}</b><a href="#">${p.line.next} ›</a></div>
</div>
${section(
	"Family",
	`<div class="p-chips">${[
		...p.parents.map((x) => ["parent", x]),
		...p.spouse.map((x) => ["wife", x]),
		...p.siblings.map((x) => ["brother", x]),
		...p.children.map((x) => ["son", x]),
	]
		.map(
			([r, x]) =>
				`<a href="#"><small>${r}</small>${x.split(" (")[0]}</a>`,
		)
		.join("")}</div>`,
)}
${section("Known for", `<ul class="p-list">${p.knownFor.map((k) => `<li>${k}</li>`).join("")}</ul>`)}
${section("Read the story", `<p class="p-small">${BOOK} ${p.scripture.slice(0, 3).join(" · ")}${p.scripture.length > 3 ? ` <span class="p-quiet">+${p.scripture.length - 3} more</span>` : ""}</p>`)}
${refs(p)}`;

const OPTIONS: {
	id: string;
	name: string;
	about: string;
	f: (p: Person, phone: boolean) => string;
}[] = [
	{
		id: "A",
		name: "One longer fact list",
		about: "The popup as it is now, with more rows in the label/value list. Least new design; every row is left out when it does not apply. Long, and everything has the same weight.",
		f: (p) => A(p),
	},
	{
		id: "B",
		name: "Grouped sections",
		about: "The same facts in four small headed groups: At a glance, Family, Known for, Read more. Relatives and stories are links that open their own entries. Easy to scan, but tall.",
		f: (p) => B(p),
	},
	{
		id: "C",
		name: "Picture first: timeline bar and family tree",
		about: "Shows when the person lived as a bar on the app’s own Abraham-to-Jesus timeline, and the family as a three-row tree (parents, the person with spouse and siblings, children). Quick to grasp; works best for people with a known family.",
		f: (p) => C(p),
	},
	{
		id: "D",
		name: "Short popup, more on demand (recommended)",
		about: "The popup stays as short as today plus one row of tags. “More about Perez” opens the full profile in tabs: Overview, Family, In Scripture. Reading is not interrupted; the detail is one tap away. Shown closed on desktop and open on the phone.",
		f: (p, phone) => D(p, phone),
	},
	{
		id: "E",
		name: "Profile header, then threads to follow",
		about: "A header with the name, its meaning and tags. Under the summary, a strip for stepping along Matthew’s genealogy (‹ Judah · Perez · Hezron ›), then relatives as chips that say how they are related, and Scripture to read.",
		f: (p) => E(p),
	},
];

const VERSE_DESK = `<p class="m-text"><sup class="vn">2</sup>Abraham became the father of Isaac. Isaac became the father of Jacob. Jacob became the father of Judah and his brothers. <sup class="vn">3</sup>Judah became the father of <span class="ent" aria-expanded="true">Perez</span> and Zerah by Tamar. Perez became the father of Hezron. Hezron became the father of Ram.</p>`;
const VERSE_PHONE = `<p class="m-text"><sup class="vn">5</sup>Salmon became the father of <span class="ent" aria-expanded="true">Boaz</span> by Rahab. Boaz became the father of Obed by Ruth. Obed became the father of Jesse. <sup class="vn">6</sup>Jesse became the father of King David.</p>`;

const desk = (o: (typeof OPTIONS)[number]) =>
	`<div class="m-frame desk"><div class="m-page">${VERSE_DESK}<div class="pop m-pop">${o.f(PEREZ, false)}</div></div></div>`;
const phone = (o: (typeof OPTIONS)[number]) =>
	`<div class="m-frame phone p-phone"><div class="m-page">${VERSE_PHONE}</div><div class="p-dim"></div><div class="p-sheet"><div class="grabber"></div><div class="pop">${o.f(BOAZ, true)}</div></div></div>`;

const html = `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Person profiles · info·bible mockup</title>
<link rel="stylesheet" href="../src/styles.css" />
<link rel="stylesheet" href="footer.css" />
<link rel="stylesheet" href="person.css" />
</head>
<body class="m-body">
<header class="m-head">
	<h1>Fuller profiles for people</h1>
	<p>Five layouts for a person’s entry. Each keeps today’s one-line summary at the top and leaves out any row that does not apply. Desktop popup: Perez (Matthew 1:3). Phone sheet: Boaz (1:5).</p>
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
		<div><p class="m-cap">Desktop popup · Perez</p>${desk(o)}</div>
		<div><p class="m-cap">Phone sheet · Boaz</p>${phone(o)}</div>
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

await Bun.write(join(import.meta.dir, "person.html"), html);
console.log("Wrote mockups/person.html");
