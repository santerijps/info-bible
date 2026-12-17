// Builds mockups/history.html: three designs for a whole-history timeline of
// Israel and its kingdoms, Adam to AD 70, with the books of the Bible, plus
// where the link to it could go.
// Usage: bun mockups/build-history-mockup.ts
import { join } from "node:path";

// ---------------------------------------------------------------- data ----

/** Approximate year, negative = BC. Disputed dates carry a flag. */
interface Ev {
	y: number;
	label: string;
	disputed?: boolean;
	major?: boolean;
}
type Cat = "law" | "history" | "wisdom" | "prophets" | "deutero" | "nt";
interface Book {
	name: string;
	from: number;
	to: number;
	cat: Cat;
	/** Shown on hover: who wrote it, and how sure the date is. */
	note?: string;
}
interface Seg {
	from: number;
	to: number;
	label: string;
	dashed?: boolean;
}
interface Power {
	from: number;
	to: number;
	label: string;
	tone: string;
}
interface Era {
	id: string;
	name: string;
	from: number;
	to: number;
	summary: string;
}

const UNDATED: string[] = [
	"Creation and Adam",
	"Noah and the flood",
	"Tower of Babel",
];

const EVENTS: Ev[] = [
	{ y: -2000, label: "God calls Abraham", disputed: true, major: true },
	{ y: -1890, label: "Joseph sold into Egypt", disputed: true },
	{ y: -1870, label: "Jacob’s family settles in Egypt", disputed: true },
	{
		y: -1300,
		label: "The Exodus; the Law at Sinai",
		disputed: true,
		major: true,
	},
	{ y: -1260, label: "Joshua enters Canaan", disputed: true },
	{ y: -1070, label: "Samuel judges Israel" },
	{ y: -1050, label: "Saul, first king" },
	{ y: -1010, label: "David becomes king", major: true },
	{ y: -960, label: "Solomon builds the first temple", major: true },
	{ y: -930, label: "The kingdom divides", major: true },
	{ y: -880, label: "Omri builds Samaria" },
	{ y: -860, label: "Elijah and Elisha" },
	{
		y: -722,
		label: "Assyria takes Samaria; the north is scattered",
		major: true,
	},
	{ y: -701, label: "Sennacherib besieges Jerusalem" },
	{ y: -622, label: "Josiah finds the Book of the Law" },
	{ y: -612, label: "Nineveh falls" },
	{ y: -605, label: "First exiles to Babylon (Daniel)" },
	{ y: -597, label: "Jechoniah taken to Babylon" },
	{ y: -586, label: "Jerusalem and the temple destroyed", major: true },
	{ y: -538, label: "Cyrus lets the exiles return", major: true },
	{ y: -516, label: "Second temple completed" },
	{ y: -480, label: "Esther in Susa" },
	{ y: -458, label: "Ezra brings the Law" },
	{ y: -445, label: "Nehemiah rebuilds the walls" },
	{ y: -332, label: "Alexander conquers the East", major: true },
	{ y: -250, label: "Septuagint translation begun" },
	{ y: -198, label: "Seleucids take Judea" },
	{ y: -167, label: "Antiochus defiles the temple; Maccabean revolt" },
	{ y: -164, label: "Temple rededicated (Hanukkah)" },
	{ y: -142, label: "Judea independent under the Hasmoneans" },
	{ y: -63, label: "Pompey takes Jerusalem", major: true },
	{ y: -37, label: "Herod the Great becomes king" },
	{ y: -20, label: "Herod begins rebuilding the temple" },
	{ y: -5, label: "Jesus is born", major: true },
	{ y: -4, label: "Herod dies; his kingdom divided" },
	{ y: 6, label: "Judea under Roman prefects" },
	{ y: 30, label: "Crucifixion, resurrection, Pentecost", major: true },
	{ y: 47, label: "Paul’s journeys begin" },
	{ y: 66, label: "Jewish revolt against Rome" },
	{ y: 70, label: "Rome destroys the second temple", major: true },
];

const BOOKS: Book[] = [
	{
		name: "Genesis–Deuteronomy",
		from: -1300,
		to: -1260,
		cat: "law",
		note: "Traditionally Moses; many scholars date the final form c. 500 BC",
	},
	{ name: "Job", from: -900, to: -500, cat: "wisdom", note: "Date unknown" },
	{ name: "Joshua", from: -1240, to: -1200, cat: "history" },
	{ name: "Judges", from: -1050, to: -1000, cat: "history" },
	{ name: "Ruth", from: -1000, to: -950, cat: "history" },
	{
		name: "Psalms",
		from: -1000,
		to: -400,
		cat: "wisdom",
		note: "Many by David; collected until after the exile",
	},
	{ name: "Song of Songs", from: -960, to: -940, cat: "wisdom" },
	{
		name: "Proverbs",
		from: -950,
		to: -700,
		cat: "wisdom",
		note: "Solomon; collected under Hezekiah",
	},
	{ name: "Ecclesiastes", from: -940, to: -930, cat: "wisdom" },
	{ name: "1–2 Samuel", from: -930, to: -900, cat: "history" },
	{ name: "Jonah", from: -780, to: -760, cat: "prophets" },
	{ name: "Amos", from: -760, to: -750, cat: "prophets" },
	{ name: "Hosea", from: -755, to: -725, cat: "prophets" },
	{
		name: "Isaiah",
		from: -740,
		to: -680,
		cat: "prophets",
		note: "Many scholars date chapters 40–66 to the exile",
	},
	{ name: "Micah", from: -735, to: -700, cat: "prophets" },
	{ name: "Nahum", from: -660, to: -630, cat: "prophets" },
	{ name: "Zephaniah", from: -630, to: -620, cat: "prophets" },
	{ name: "Jeremiah", from: -627, to: -580, cat: "prophets" },
	{ name: "Habakkuk", from: -610, to: -600, cat: "prophets" },
	{
		name: "Daniel",
		from: -605,
		to: -535,
		cat: "prophets",
		note: "Many scholars date it c. 165 BC",
	},
	{ name: "Ezekiel", from: -593, to: -570, cat: "prophets" },
	{ name: "Lamentations", from: -586, to: -580, cat: "prophets" },
	{
		name: "Baruch",
		from: -582,
		to: -570,
		cat: "deutero",
		note: "Many scholars date it to the 100s BC",
	},
	{ name: "Obadiah", from: -585, to: -580, cat: "prophets" },
	{ name: "1–2 Kings", from: -560, to: -550, cat: "history" },
	{ name: "Haggai", from: -520, to: -520, cat: "prophets" },
	{ name: "Zechariah", from: -520, to: -480, cat: "prophets" },
	{
		name: "Joel",
		from: -500,
		to: -400,
		cat: "prophets",
		note: "Date uncertain",
	},
	{ name: "Esther", from: -470, to: -400, cat: "history" },
	{ name: "1–2 Chronicles", from: -450, to: -400, cat: "history" },
	{ name: "Ezra", from: -440, to: -430, cat: "history" },
	{ name: "Malachi", from: -440, to: -430, cat: "prophets" },
	{ name: "Nehemiah", from: -430, to: -420, cat: "history" },
	{ name: "Tobit", from: -250, to: -200, cat: "deutero" },
	{ name: "Sirach", from: -190, to: -175, cat: "deutero" },
	{ name: "Judith", from: -150, to: -100, cat: "deutero" },
	{ name: "1 Esdras", from: -150, to: -100, cat: "deutero" },
	{ name: "2 Maccabees", from: -124, to: -100, cat: "deutero" },
	{ name: "1 Maccabees", from: -110, to: -100, cat: "deutero" },
	{ name: "3 Maccabees", from: -100, to: -50, cat: "deutero" },
	{ name: "Wisdom", from: -50, to: -30, cat: "deutero" },
	{ name: "James", from: 45, to: 62, cat: "nt" },
	{ name: "Paul’s letters", from: 48, to: 64, cat: "nt" },
	{ name: "Mark", from: 55, to: 70, cat: "nt" },
	{
		name: "Matthew, Luke, Acts",
		from: 60,
		to: 85,
		cat: "nt",
		note: "Dates debated; many scholars put them after 70",
	},
	{ name: "Hebrews, 1 Peter", from: 60, to: 70, cat: "nt" },
];
/** Written after AD 70: shown past the end of the timeline. */
const LATER_BOOKS = "John, 1–3 John, Jude, 2 Peter, Revelation";

const CAT: Record<Cat, [string, string]> = {
	law: ["Law", "#c58a5c"],
	history: ["History", "#b7a66e"],
	wisdom: ["Wisdom & poetry", "#9b90bd"],
	prophets: ["Prophets", "#8fb09d"],
	deutero: ["Deuterocanon", "#c9a198"],
	nt: ["New Testament", "#7fa3bd"],
};

/** The people's own line, then its two kingdoms, then what follows Judah. */
const PEOPLE: Seg[] = [
	{ from: -2000, to: -1870, label: "Patriarchs" },
	{ from: -1870, to: -1300, label: "In Egypt" },
	{ from: -1300, to: -1260, label: "Wilderness" },
	{ from: -1260, to: -1050, label: "Judges" },
	{ from: -1050, to: -930, label: "United kingdom" },
];
const NORTH: Seg[] = [{ from: -930, to: -722, label: "Israel (north)" }];
const SAMARITANS: Seg = {
	from: -722,
	to: 70,
	label: "Samaritans",
	dashed: true,
};
const JUDAH: Seg[] = [
	{ from: -930, to: -586, label: "Kingdom of Judah" },
	{ from: -586, to: -538, label: "Exile", dashed: true },
	{ from: -538, to: -332, label: "Yehud, a Persian province" },
	{ from: -332, to: -167, label: "Greek rule" },
	{ from: -167, to: -63, label: "Hasmoneans" },
	{ from: -63, to: -4, label: "Herod" },
	{ from: -4, to: 70, label: "Roman Judea" },
];
const DIASPORA: Seg = {
	from: -586,
	to: 70,
	label: "Diaspora: Babylon, Egypt, the wider world",
	dashed: true,
};

const POWERS: Power[] = [
	{ from: -2050, to: -1650, label: "Egypt, Middle Kingdom", tone: "#d8b36a" },
	{ from: -1550, to: -1070, label: "Egypt, New Kingdom", tone: "#d8b36a" },
	{ from: -911, to: -612, label: "Assyria", tone: "#c9a198" },
	{ from: -612, to: -539, label: "Babylon", tone: "#9b90bd" },
	{ from: -539, to: -332, label: "Persia", tone: "#8fb09d" },
	{ from: -332, to: -63, label: "Greek kingdoms", tone: "#a9bccb" },
	{ from: -63, to: 70, label: "Rome", tone: "#c58a5c" },
];

const ERAS: Era[] = [
	{
		id: "patriarchs",
		name: "The patriarchs",
		from: -2000,
		to: -1870,
		summary: "Abraham, Isaac and Jacob live as wanderers in Canaan.",
	},
	{
		id: "egypt",
		name: "Egypt and the Exodus",
		from: -1870,
		to: -1260,
		summary:
			"Jacob’s family settles in Egypt, is enslaved, and is led out by Moses.",
	},
	{
		id: "judges",
		name: "The judges",
		from: -1260,
		to: -1050,
		summary:
			"The tribes settle Canaan, led from crisis to crisis by judges.",
	},
	{
		id: "united",
		name: "The united kingdom",
		from: -1050,
		to: -930,
		summary: "Saul, David and Solomon; Jerusalem and the first temple.",
	},
	{
		id: "divided",
		name: "Two kingdoms",
		from: -930,
		to: -586,
		summary:
			"Israel in the north falls to Assyria; Judah in the south to Babylon.",
	},
	{
		id: "exile",
		name: "Exile and return",
		from: -586,
		to: -332,
		summary: "Exile in Babylon, return under Persia, a second temple.",
	},
	{
		id: "greek",
		name: "Greek rule and the Maccabees",
		from: -332,
		to: -63,
		summary:
			"Alexander’s heirs rule, the Maccabees revolt, Judea is free again.",
	},
	{
		id: "rome",
		name: "Rome",
		from: -63,
		to: 70,
		summary: "Herod, Jesus and the apostles, and the fall of the temple.",
	},
];

// -------------------------------------------------------------- helpers ----

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const yr = (y: number) => (y < 0 ? `${-y} BC` : y === 0 ? "1 BC" : `AD ${y}`);
const span = (a: number, b: number) =>
	a === b
		? yr(a)
		: a < 0 && b < 0
			? `${-a}–${-b} BC`
			: a > 0 && b > 0
				? `AD ${a}–${b}`
				: `${yr(a)} – ${yr(b)}`;
/** Rough text width in px for Inter at a size. */
const tw = (s: string, size = 12) => s.length * size * 0.55;

/**
 * A scale that gives later, busier centuries more room: piecewise linear,
 * px per year in each part. The breaks are marked on the axis.
 */
const PARTS: [from: number, to: number, perYear: number][] = [
	[-2100, -1000, 0.7],
	[-1000, -200, 2.6],
	[-200, 80, 5.4],
];
function scaler(start: number, k: number) {
	return (y: number) => {
		let at = start;
		for (const [a, b, p] of PARTS) {
			if (y <= b) return at + (Math.max(y, a) - a) * p * k;
			at += (b - a) * p * k;
		}
		return at;
	};
}

// -------------------------------------------------- A · horizontal lanes ----

function designA(phone: boolean) {
	const k = phone ? 0.24 : 0.3;
	const UND = phone ? 110 : 150;
	const x = scaler(UND + 10, k);
	const W = Math.round(x(80) + 40);
	const AXIS = 30;
	const POW = 54;
	const LINE = { north: 118, main: 140, dias: 164 };
	const EVT = 200;
	const parts: string[] = [];

	// Era shading and names
	ERAS.forEach((e, i) => {
		parts.push(
			`<rect x="${x(e.from)}" y="${AXIS}" width="${x(e.to) - x(e.from)}" height="100%" class="${i % 2 ? "era-b" : "era-a"}"/>`,
		);
	});
	parts.push(
		`<rect x="0" y="${AXIS}" width="${UND}" height="100%" class="era-u"/>`,
	);

	// Axis
	const ticks = [-2000, -1500, -1000, -800, -600, -400, -200, -100, 0, 50];
	parts.push(
		`<line x1="0" x2="${W}" y1="${AXIS}" y2="${AXIS}" class="axis"/>`,
	);
	parts.push(`<text x="10" y="${AXIS - 10}" class="tick">Undated</text>`);
	for (const t of ticks)
		parts.push(
			`<line x1="${x(t)}" x2="${x(t)}" y1="${AXIS - 4}" y2="${AXIS}" class="axis"/><text x="${x(t)}" y="${AXIS - 10}" class="tick" text-anchor="middle">${t === 0 ? "BC | AD" : yr(t).replace("AD ", "AD ")}</text>`,
		);
	for (const b of [-1000, -200])
		parts.push(
			`<path d="M${x(b) - 4} ${AXIS + 4} l4 -8 l4 8" class="brk"><title>The scale changes here: later centuries get more room</title></path>`,
		);

	// Powers
	parts.push(`<text x="8" y="${POW + 14}" class="lane">Powers around</text>`);
	for (const p of POWERS) {
		const w = x(p.to) - x(p.from);
		parts.push(
			`<g><title>${esc(p.label)}, ${span(p.from, p.to)}</title><rect x="${x(p.from)}" y="${POW}" width="${w}" height="20" rx="4" fill="${p.tone}" class="pow"/>${tw(p.label, 11) < w - 8 ? `<text x="${x(p.from) + 6}" y="${POW + 14}" class="pow-t">${esc(p.label)}</text>` : ""}</g>`,
		);
	}

	// People and kingdoms
	parts.push(`<text x="8" y="${LINE.main - 22}" class="lane">Israel</text>`);
	parts.push(
		`<line x1="20" x2="${x(-2000)}" y1="${LINE.main}" y2="${LINE.main}" class="ln-pre"/>`,
	);
	UNDATED.forEach((u, i) => {
		const ux = 24 + i * ((UND - 30) / 2);
		parts.push(
			`<circle cx="${ux}" cy="${LINE.main}" r="4" class="dot-u"><title>${esc(u)}, undated</title></circle>`,
		);
	});
	const seg = (s: Seg, yy: number, cls: string) => {
		const a = x(s.from);
		const b = x(s.to);
		const label =
			tw(s.label, 11) < b - a - 6
				? `<text x="${a + 4}" y="${yy - 8}" class="seg-t">${esc(s.label)}</text>`
				: "";
		return `<g><title>${esc(s.label)}, ${span(s.from, s.to)}</title><line x1="${a}" x2="${b}" y1="${yy}" y2="${yy}" class="${cls}${s.dashed ? " dash" : ""}"/>${label}</g>`;
	};
	PEOPLE.forEach((s) => parts.push(seg(s, LINE.main, "ln ln-main")));
	// Branch to the north, and on to the Samaritans after 722
	parts.push(
		`<path d="M${x(-930)} ${LINE.main} C ${x(-920)} ${LINE.main}, ${x(-925)} ${LINE.north}, ${x(-905)} ${LINE.north}" class="ln ln-north"/>`,
	);
	parts.push(seg({ ...NORTH[0]!, from: -905 }, LINE.north, "ln ln-north"));
	parts.push(
		`<text x="${x(-722) + 4}" y="${LINE.north + 4}" class="end-t">✕</text>`,
	);
	parts.push(seg({ ...SAMARITANS, from: -715 }, LINE.north, "ln ln-thin"));
	JUDAH.forEach((s) => parts.push(seg(s, LINE.main, "ln ln-main")));
	parts.push(
		`<path d="M${x(-586)} ${LINE.main} C ${x(-578)} ${LINE.main}, ${x(-582)} ${LINE.dias}, ${x(-566)} ${LINE.dias}" class="ln ln-thin dash"/>`,
	);
	parts.push(
		seg(
			{ ...DIASPORA, from: -566 },
			LINE.dias + 18,
			"ln ln-thin dash",
		).replace(
			`y1="${LINE.dias + 18}" y2="${LINE.dias + 18}"`,
			`y1="${LINE.dias}" y2="${LINE.dias}"`,
		),
	);
	parts.push(
		`<text x="${x(70) + 6}" y="${LINE.main + 4}" class="end-t">✕</text>`,
	);

	// Events: dots on a rule, labels in as many rows as they need
	parts.push(`<text x="8" y="${EVT - 8}" class="lane">Events</text>`);
	parts.push(`<line x1="0" x2="${W}" y1="${EVT}" y2="${EVT}" class="rule"/>`);
	const rows: number[] = [];
	const list = phone ? EVENTS.filter((e) => e.major) : EVENTS;
	let bottom = EVT;
	for (const e of list) {
		const ex = x(e.y);
		const w = tw(e.label, 11.5) + 10;
		let r = rows.findIndex((end) => end < ex - 4);
		if (r < 0) r = rows.push(0) - 1;
		rows[r] = ex + w;
		const ly = EVT + 20 + r * 17;
		bottom = Math.max(bottom, ly);
		parts.push(
			`<g class="evt${e.major ? " major" : ""}"><title>${esc(e.label)}, ${yr(e.y)}${e.disputed ? " (date disputed)" : ""}</title><line x1="${ex}" x2="${ex}" y1="${EVT}" y2="${ly - 4}" class="lead"/><circle cx="${ex}" cy="${EVT}" r="${e.major ? 4 : 3}"/><text x="${ex + 4}" y="${ly}">${esc(e.label)}${e.disputed ? " *" : ""}</text></g>`,
		);
	}

	// Books
	const BK = bottom + 40;
	parts.push(`<text x="8" y="${BK - 10}" class="lane">Books written</text>`);
	const brows: number[] = [];
	let bb = BK;
	for (const b of BOOKS) {
		const a = x(b.from);
		const w = Math.max(x(b.to) - a, 4);
		const tx = tw(b.name, 11) + 12;
		let r = brows.findIndex((end) => end < a - 3);
		if (r < 0) r = brows.push(0) - 1;
		brows[r] = Math.max(a + w, a + tx);
		const by = BK + r * 19;
		bb = Math.max(bb, by + 16);
		parts.push(
			`<g class="book"><title>${esc(b.name)}: ${span(b.from, b.to)}${b.note ? `. ${esc(b.note)}` : ""}</title><rect x="${a}" y="${by}" width="${w}" height="14" rx="3" fill="${CAT[b.cat][1]}"/><text x="${a + w + 3 > a + 2 && w > tx ? a + 4 : a + w + 3}" y="${by + 11}">${esc(b.name)}</text></g>`,
		);
	}
	parts.push(
		`<text x="${x(70) + 6}" y="${BK + 11}" class="later">→ After 70: ${LATER_BOOKS}</text>`,
	);
	const H = bb + 20;
	return `<div class="hA-scroll"><svg class="hA" viewBox="0 0 ${W + (phone ? 40 : 230)} ${H}" width="${W + (phone ? 40 : 230)}" height="${H}" role="img" aria-label="Timeline of Israel from Adam to AD 70">${parts.join("")}</svg></div>`;
}

// ------------------------------------------------ B · vertical branching ----

function designB(phone: boolean) {
	const k = phone ? 0.36 : 0.42;
	const TOP = 150;
	const y = scaler(TOP, k);
	const H = Math.round(y(80) + 80);
	const W = phone ? 335 : 960;
	// Columns
	const RAIL = phone ? 4 : 8; // the powers rail
	const MAIN = phone ? 52 : 300;
	const NORTHX = MAIN - (phone ? 16 : 28);
	const DIAS = MAIN + (phone ? 16 : 28);
	const TEXT = phone ? 78 : 360; // events
	const BOOKX = phone ? 78 : 712;
	const parts: string[] = [];

	// Era bands with names
	ERAS.forEach((e, i) => {
		parts.push(
			`<rect x="0" y="${y(e.from)}" width="${W}" height="${y(e.to) - y(e.from)}" class="${i % 2 ? "era-b" : "era-a"}"/>`,
		);
		if (!phone)
			parts.push(
				`<text x="42" y="${y(e.from) + 16}" class="era-t">${esc(e.name)}</text>`,
			);
	});
	parts.push(
		`<rect x="0" y="0" width="${W}" height="${TOP - 20}" class="era-u"/>`,
	);
	parts.push(
		`<text x="${phone ? TEXT : 42}" y="18" class="era-t">Before history can date</text>`,
	);

	// Year labels (desktop only, at the left)
	if (!phone)
		for (const t of [
			-2000, -1500, -1000, -800, -600, -400, -200, -100, 0, 50,
		])
			parts.push(
				`<text x="${MAIN - 70}" y="${y(t) + 4}" class="tick" text-anchor="end">${t === 0 ? "BC | AD" : yr(t)}</text>`,
			);

	// Powers rail
	for (const p of POWERS) {
		const a = y(p.from);
		const b = y(p.to);
		parts.push(
			`<g><title>${esc(p.label)}, ${span(p.from, p.to)}</title><rect x="${RAIL}" y="${a}" width="${phone ? 6 : 16}" height="${b - a}" rx="3" fill="${p.tone}" class="pow"/>${!phone && b - a > tw(p.label, 10) + 10 ? `<text transform="translate(${RAIL + 12} ${a + 6}) rotate(90)" class="pow-v">${esc(p.label)}</text>` : ""}</g>`,
		);
	}

	// The line: undated, people, branch, Judah, diaspora
	parts.push(
		`<line x1="${MAIN}" x2="${MAIN}" y1="20" y2="${y(-2000)}" class="ln-pre"/>`,
	);
	const vseg = (s: Seg, xx: number, cls: string) =>
		`<g><title>${esc(s.label)}, ${span(s.from, s.to)}</title><line x1="${xx}" x2="${xx}" y1="${y(s.from)}" y2="${y(s.to)}" class="${cls}${s.dashed ? " dash" : ""}"/></g>`;
	PEOPLE.forEach((s) => parts.push(vseg(s, MAIN, "ln ln-main")));
	parts.push(
		`<path d="M${MAIN} ${y(-930)} C ${MAIN} ${y(-915)}, ${NORTHX} ${y(-920)}, ${NORTHX} ${y(-900)}" class="ln ln-north"/>`,
	);
	parts.push(vseg({ ...NORTH[0]!, from: -900 }, NORTHX, "ln ln-north"));
	parts.push(
		`<text x="${NORTHX}" y="${y(-722) + 14}" class="end-t" text-anchor="middle">✕</text>`,
	);
	parts.push(vseg({ ...SAMARITANS, from: -705 }, NORTHX, "ln ln-thin"));
	JUDAH.forEach((s) => parts.push(vseg(s, MAIN, "ln ln-main")));
	parts.push(
		`<path d="M${MAIN} ${y(-586)} C ${MAIN} ${y(-580)}, ${DIAS} ${y(-582)}, ${DIAS} ${y(-570)}" class="ln ln-thin dash"/>`,
	);
	parts.push(vseg({ ...DIASPORA, from: -570 }, DIAS, "ln ln-thin"));
	parts.push(
		`<text x="${MAIN}" y="${y(70) + 18}" class="end-t" text-anchor="middle">✕</text>`,
	);
	// Line labels, rotated along the line on desktop
	if (!phone) {
		const vlab = (s: string, xx: number, a: number) =>
			`<text transform="translate(${xx - 8} ${y(a) + 6}) rotate(90)" class="seg-v">${esc(s)}</text>`;
		parts.push(
			vlab("Israel (north)", NORTHX, -900),
			vlab("Samaritans", NORTHX, -700),
			vlab("Diaspora", DIAS + 16, -560),
		);
	}

	// Items to the right of the line: events (and on the phone, books too)
	type Item = { y: number; html: (yy: number) => string; h: number };
	const evItems: Item[] = [];
	UNDATED.forEach((u, i) => {
		const uy = 44 + i * 28;
		evItems.push({
			y: uy,
			h: 20,
			html: (yy) =>
				`<circle cx="${MAIN}" cy="${uy}" r="4" class="dot-u"/><line x1="${MAIN}" x2="${TEXT - 6}" y1="${uy}" y2="${yy - 4}" class="lead"/><text x="${TEXT}" y="${yy}" class="ev-t">${esc(u)}</text>`,
		});
	});
	if (phone)
		for (const e of ERAS)
			evItems.push({
				y: y(e.from) - 4,
				h: 26,
				html: (yy) =>
					`<text x="${TEXT}" y="${yy}" class="era-t">${esc(e.name)}</text>`,
			});
	const segLabels = [...PEOPLE, ...JUDAH];
	for (const s of segLabels)
		evItems.push({
			y: y(s.from) + 2,
			h: 20,
			html: (yy) =>
				`<text x="${TEXT}" y="${yy}" class="seg-l">${esc(s.label)}</text>`,
		});
	for (const e of EVENTS) {
		const ey = y(e.y);
		const onLine =
			e.y > -930 &&
			e.y < -722 &&
			/Samaria|Elijah|Omri|Assyria/.test(e.label)
				? NORTHX
				: MAIN;
		evItems.push({
			y: ey + 4,
			h: 18,
			html: (yy) =>
				`<g class="evt${e.major ? " major" : ""}"><title>${esc(e.label)}, ${yr(e.y)}${e.disputed ? " (date disputed)" : ""}</title><circle cx="${onLine}" cy="${ey}" r="${e.major ? 4.5 : 3}"/><line x1="${onLine + 5}" x2="${TEXT - 6}" y1="${ey}" y2="${yy - 4}" class="lead"/><text x="${TEXT}" y="${yy}"><tspan class="yr">${yr(e.y)}</tspan> ${esc(e.label)}${e.disputed ? " *" : ""}</text></g>`,
		});
	}
	const bookItems: Item[] = BOOKS.map((b) => ({
		y: y(b.from) + 4,
		h: 22,
		html: (yy) =>
			`<g class="bk"><title>${esc(b.name)}: ${span(b.from, b.to)}${b.note ? `. ${esc(b.note)}` : ""}</title><rect x="${BOOKX}" y="${yy - 13}" width="${tw(b.name, 11.5) + 22}" height="18" rx="9" class="bk-bg"/><circle cx="${BOOKX + 9}" cy="${yy - 4}" r="3.5" fill="${CAT[b.cat][1]}"/><text x="${BOOKX + 16}" y="${yy}">${esc(b.name)}</text></g>`,
	}));

	// Lay out a column top to bottom, pushing items down when they would overlap.
	const flow = (items: Item[]) => {
		let last = -Infinity;
		return items
			.sort((a, b) => a.y - b.y)
			.map((it) => {
				const yy = Math.max(it.y, last + it.h);
				last = yy;
				return it.html(yy);
			});
	};
	if (phone) {
		// One stream: segment labels, events and books in order
		const merged = [
			...evItems,
			...bookItems.map((b) => ({
				...b,
				html: (yy: number) =>
					b
						.html(yy)
						.replaceAll(`x="${BOOKX}`, `x="${BOOKX + 10}`)
						.replaceAll(`cx="${BOOKX + 9}`, `cx="${BOOKX + 19}`)
						.replaceAll(`x="${BOOKX + 16}`, `x="${BOOKX + 26}`),
			})),
		];
		parts.push(...flow(merged));
	} else {
		parts.push(...flow(evItems));
		// Books in two columns: each goes in the first column that is free.
		const cols = [-Infinity, -Infinity];
		parts.push(
			`<text x="${BOOKX}" y="${y(-2000) - 14}" class="lane">Books written</text>`,
		);
		for (const b of bookItems.sort((a, b) => a.y - b.y)) {
			let c = cols.findIndex((end) => end + 22 <= b.y);
			if (c < 0) c = cols[0]! <= cols[1]! ? 0 : 1;
			const yy = Math.max(b.y, cols[c]! + 22);
			cols[c] = yy;
			parts.push(
				b
					.html(yy)
					.replaceAll(`x="${BOOKX}`, `x="${BOOKX + c * 116}`)
					.replaceAll(
						`cx="${BOOKX + 9}`,
						`cx="${BOOKX + c * 116 + 9}`,
					)
					.replaceAll(
						`x="${BOOKX + 16}`,
						`x="${BOOKX + c * 116 + 16}`,
					),
			);
		}
	}
	parts.push(
		`<text x="${TEXT}" y="${H - 20}" class="later">→ Written after 70: ${LATER_BOOKS}</text>`,
	);
	return `<svg class="hB" viewBox="0 0 ${W} ${H + (phone ? 300 : 0)}" width="${W}" height="${H + (phone ? 300 : 0)}" role="img" aria-label="Timeline of Israel from Adam to AD 70">${parts.join("")}</svg>`;
}

// --------------------------------------------------------- C · era cards ----

function designC(phone: boolean) {
	// An overview strip on top: eras to scale (same scale as A), with the two kingdoms drawn in.
	const total = ERAS.at(-1)!.to - ERAS[0]!.from;
	const strip = `<div class="c-strip" role="list">${ERAS.map((e, i) => {
		const w = Math.max(((e.to - e.from) / total) * 100, 7);
		return `<a role="listitem" href="#c-${e.id}" class="${i === 4 ? "on" : ""}" style="flex:${w} 1 0"><b>${esc(phone ? e.name.split(" ").slice(-1)[0]! : e.name)}</b><span>${span(e.from, e.to)}</span></a>`;
	}).join("")}</div>`;

	const card = (e: Era, i: number) => {
		const inEra = (a: number, b = a) => a < e.to && b >= e.from;
		const evs = EVENTS.filter((v) => v.y >= e.from && v.y < e.to);
		const books = BOOKS.filter((b) => b.from >= e.from && b.from < e.to);
		const powers = POWERS.filter((p) => inEra(p.from, p.to));
		// Kingdom bars for this era, to scale within the card
		const lines = [
			...PEOPLE.map((s) => ({ ...s, row: 1 })),
			...NORTH.map((s) => ({ ...s, row: 0 })),
			{ ...SAMARITANS, row: 0 },
			...JUDAH.map((s) => ({ ...s, row: 1 })),
			{ ...DIASPORA, row: 2 },
		].filter((s) => inEra(s.from, s.to));
		const pct = (yv: number) =>
			((Math.min(Math.max(yv, e.from), e.to) - e.from) /
				(e.to - e.from)) *
			100;
		const bars = lines
			.map(
				(s) =>
					`<span class="c-bar r${s.row}${s.dashed ? " dash" : ""}${s.label.startsWith("Israel") ? " north" : ""}" style="left:${pct(s.from)}%;width:${pct(s.to) - pct(s.from)}%" title="${esc(s.label)}">${esc(s.label)}</span>`,
			)
			.join("");
		const open = i === 4;
		return `<article class="c-card${open ? " open" : ""}" id="c-${e.id}">
	<header><p class="kicker">${span(e.from, e.to)}${e.from <= -1260 ? " · traditional dates" : ""}</p><h3>${esc(e.name)}</h3><p>${esc(e.summary)}</p></header>
	<div class="c-bars">${bars}</div>
	<p class="c-pow">${powers.map((p) => `<span><i style="background:${p.tone}"></i>${esc(p.label)}</span>`).join("")}</p>
	${
		open || !phone
			? `<div class="c-cols">
		<div><h4>Events</h4><ol>${evs.map((v) => `<li${v.major ? ' class="major"' : ""}><span>${yr(v.y)}</span>${esc(v.label)}${v.disputed ? " *" : ""}</li>`).join("")}</ol></div>
		<div><h4>Books written</h4><p class="c-books">${books.length ? books.map((b) => `<span title="${esc(b.note ?? "")}"><i style="background:${CAT[b.cat][1]}"></i>${esc(b.name)}</span>`).join("") : `<em>None from this time, on the traditional dating</em>`}${e.id === "rome" ? `<span class="later-c">After 70: ${LATER_BOOKS}</span>` : ""}</p></div>
	</div>`
			: `<button class="c-more">Events and books ›</button>`
	}
</article>`;
	};
	const pre = `<article class="c-card pre"><header><p class="kicker">Undated</p><h3>From Adam to Babel</h3><p>${UNDATED.join(" · ")}. The Bible gives no dates here that history can check.</p></header></article>`;
	const shown = phone ? [ERAS[3]!, ERAS[4]!, ERAS[5]!] : ERAS;
	return `<div class="hC${phone ? " phone" : ""}">${strip}${phone ? "" : pre}${shown.map((e) => card(e, ERAS.indexOf(e))).join("")}</div>`;
}

// ---------------------------------------------- D · where the link goes ----

const CLOCK = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2"/></svg>`;
const RIGHT = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`;

const footerLink = `
<div class="d-foot">
	<nav class="d-nav"><a><span class="kicker">Previous</span>John the Baptizer</a><span class="d-here">4</span><a class="r"><span class="kicker">Next</span>The Sermon on the Mount</a></nav>
	<a class="d-whole" href="#">${CLOCK}<span><b>The whole story</b><span>Israel and its kingdoms, from Adam to AD 70, and when each book was written</span></span>${RIGHT}</a>
	<p class="d-credits">Sources &amp; credits ⌄ <span>GitHub</span></p>
</div>`;
const cardLink = `
<div class="d-card">
	<p class="kicker">When</p>
	<h3>c. AD 28 · <span>Judea under Roman governors</span></h3>
	<div class="d-mini"><i style="left:2%"></i><i style="left:30%"></i><i style="left:55%"></i><i style="left:78%"></i><b style="left:93%"></b></div>
	<a href="#" class="d-all">See the whole timeline ${RIGHT}</a>
</div>`;

// ----------------------------------------------------------------- page ----

const legend = `<p class="lg">${Object.values(CAT)
	.map(([n, c]) => `<span><i style="background:${c}"></i>${n}</span>`)
	.join(
		"",
	)}<span class="lg-note">* date disputed · hover for details</span></p>`;
const head = (sub: string) =>
	`<div class="h-head"><p class="kicker">History · Adam to AD 70</p><h2>The story of Israel</h2><p class="h-sub">${sub}</p></div>`;

const OPTIONS = [
	{
		id: "A",
		name: "Lanes across",
		about: "Time runs left to right in four lanes: the powers around Israel, Israel’s own line, events, and books. Israel’s line splits into two kingdoms at 930 BC; the north ends at 722 and lives on as the Samaritans; Judah goes into exile and a dashed Diaspora line branches off. Later centuries get more room, and the axis marks where the scale changes. Wide, so it scrolls sideways; on a phone it shows major events only.",
		desk: () =>
			head("Scroll sideways. Tap anything for details.") +
			legend +
			designA(false),
		phone: () => head("Scroll sideways.") + designA(true),
	},
	{
		id: "B",
		name: "One line down the page (recommended)",
		about: "The same line, turned to run down the page like a family tree. Events sit to one side, books in their own column, and the powers around Israel are a coloured rail at the edge. Era names mark each band. It scrolls the way a phone does, so it needs no sideways scrolling, and it reads in order like a story. On the phone, events and books share one column.",
		desk: () =>
			head("Scroll down. Tap anything for details.") +
			legend +
			designB(false),
		phone: () => head("Scroll down.") + designB(true),
	},
	{
		id: "C",
		name: "Era by era",
		about: "A strip of eras across the top; each era is a card with its kingdoms drawn to scale, the powers of the day, its events and the books written then. Least like a chart and easiest to read, but the branching shows only inside each card, not as one continuous line.",
		desk: () =>
			head("Choose an era, or scroll through them.") + designC(false),
		phone: () => head("Choose an era.") + designC(true),
	},
];

const html = `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Whole timeline · info·bible mockup</title>
<link rel="stylesheet" href="../src/styles.css" />
<link rel="stylesheet" href="footer.css" />
<link rel="stylesheet" href="history.css" />
</head>
<body class="m-body">
<header class="m-head">
	<h1>A timeline of the whole story</h1>
	<p>Three designs for one page that shows Israel and its kingdoms from Adam to the fall of the second temple: the branching of the kingdoms, the exiles, the powers around them, the main events, and when each book was written. Dates are conventional and many are disputed; hover over anything to see the details. Below the designs: where the link to the page could go.</p>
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
		<div class="h-desk-wrap"><p class="m-cap">Desktop</p><div class="m-frame h-desk"><div class="h-page">${o.desk()}</div></div></div>
		<div><p class="m-cap">Phone</p><div class="m-frame phone h-phone"><div class="h-page">${o.phone()}</div></div></div>
	</div>
</section>`,
).join("")}
<section class="m-opt">
	<div class="m-label"><span class="m-letter">D</span><div><h2>Where the link goes</h2><p>The page gets its own address (#/history), so it can be shared. Two ways in, which can be used together: a line in the chapter footer, above the credits, and a link under the timeline card beside the map. Opening it from a chapter could mark where that chapter falls.</p></div></div>
	<div class="m-row">
		<div><p class="m-cap">Chapter footer</p><div class="m-frame desk"><div class="m-page">${footerLink}</div></div></div>
		<div><p class="m-cap">Timeline card</p><div class="m-frame phone"><div class="m-page">${cardLink}</div></div></div>
	</div>
</section>
<script>
function setTheme(t, b) {
	document.documentElement.dataset.theme = t;
	for (const x of b.parentElement.children) x.setAttribute("aria-pressed", String(x === b));
}
</script>
</body>
</html>
`;

await Bun.write(join(import.meta.dir, "history.html"), html);
console.log("Wrote mockups/history.html");
