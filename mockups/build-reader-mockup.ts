/**
 * Builds mockups/reader.html: a static design mockup of the reader, drawn
 * from the real text, entity data and map geometry. Not part of the app.
 * Usage: bun mockups/build-reader-mockup.ts
 */
import geo from "../src/data/geo.json";
import { entityById } from "../src/data/entities/index.ts";
import { eraById, regionShapes, jerusalem } from "../src/data/eras.ts";
import { anchors } from "../src/data/timeline.ts";
import { book } from "../src/lib/book.ts";
import { linkVerseText } from "../src/lib/linker.ts";
import { project, UNITS_PER_KM } from "../src/lib/projection.ts";
import { mentions } from "../src/lib/book.ts";
import { formatRef } from "../src/lib/refs.ts";

void jerusalem;

const esc = (s: string) =>
	s
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

// ---------- Text: Matthew 4:12-25 ----------
const ch = book.chapters[3]!;
let verse = 0;
const shownQuiet = new Set<string>();
const quiet = new Set([
	"jesus",
	"god",
	"disciples",
	"kingdom-heaven",
	"christ",
]);
let html = "";
for (const b of ch.blocks) {
	let para = "";
	for (const it of b.items) {
		if (it.kind === "verse") {
			verse = it.n;
			if (verse >= 12 && verse <= 25)
				para += `<sup class="vn">${verse}</sup>`;
			continue;
		}
		if (verse < 12 || verse > 25) continue;
		if (it.kind === "note") {
			para += `<button class="note" aria-label="Footnote">*</button>`;
			continue;
		}
		for (const seg of linkVerseText(it.text, 4, verse)) {
			if (!("id" in seg)) {
				para += esc(seg.text);
				continue;
			}
			if (quiet.has(seg.id) && shownQuiet.has(seg.id)) {
				para += esc(seg.text);
				continue;
			}
			shownQuiet.add(seg.id);
			const open = seg.id === "capernaum" && verse === 13 ? " open" : "";
			para += `<a class="ent${open}" href="#/e/${seg.id}" data-kind="${entityById.get(seg.id)?.kind}">${esc(seg.text)}</a>`;
		}
	}
	if (!para.trim()) continue;
	const cls = b.type === "p" ? "p" : `q ${b.type}`;
	html += `<p class="${cls}${it0(b) ? "" : ""}">${para}</p>\n`;
}
function it0(_b: unknown) {
	return false;
}

// ---------- Map ----------
const era = eraById.get("ministry")!;
const tones = [
	"#c58a5c",
	"#b7a66e",
	"#9b90bd",
	"#d8b36a",
	"#8fb09d",
	"#c9a198",
	"#a9bccb",
	"#d6cfc2",
];
const center = project(35.47, 32.8);
const vbH = 62;
const vbW = vbH * (4 / 3);
const vb = { x: center[0] - vbW / 2, y: center[1] - vbH / 2, w: vbW, h: vbH };
const pxPerUnit = 480 / vbW;
const u = (px: number) => (px / pxPerUnit).toFixed(2);
const pts = (ring: [number, number][]) =>
	ring
		.map(([lo, la]) =>
			project(lo, la)
				.map((n) => n.toFixed(1))
				.join(","),
		)
		.join(" ");

let regions = "";
for (const [rid, pid] of Object.entries(era.regions)) {
	const shape = regionShapes[rid];
	const pol = era.polities.find((p) => p.id === pid);
	if (!shape || !pol) continue;
	regions += `<polygon points="${pts(shape)}" fill="${tones[pol.tone]}" />`;
}

const P = (id: string) => {
	const e = entityById.get(id)!;
	const [x, y] = project(...e.at!);
	return { x, y, name: e.name };
};
const labels: [string, string, number, number][] = [
	["GALILEE", "#5d5470", 35.3, 32.86],
	["GAULANITIS", "#7a6430", 35.8, 32.98],
	["DECAPOLIS", "#4f6b5b", 35.8, 32.62],
	["SAMARIA", "#6b6040", 35.2, 32.5],
];
const regionLabels = labels
	.map(([t, c, lo, la]) => {
		const [x, y] = project(lo, la);
		return `<text x="${x}" y="${y}" class="rlabel" fill="${c}" font-size="${u(10.5)}" letter-spacing="${u(2.2)}">${t}</text>`;
	})
	.join("");

// [id, label side, vertical nudge in px]
const minor: [string, 1 | -1, number][] = [
	["bethsaida", 1, -6],
	["chorazin", -1, -4],
	["magdala", -1, 2],
	["tiberias", -1, 4],
	["gergesa", 1, 3],
	["mount-tabor", 1, 3],
];
const minorSvg = minor
	.map(([id, dx, dy]) => {
		const p = P(id);
		const name =
			id === "magdala"
				? "Magdala"
				: id === "gergesa"
					? "Gergesa"
					: p.name;
		return `<circle cx="${p.x}" cy="${p.y}" r="${u(2.4)}" class="dot-minor"/><text x="${p.x + dx * Number(u(6))}" y="${p.y + Number(u(3.5 + dy))}" font-size="${u(11)}" class="plabel-minor" text-anchor="${dx > 0 ? "start" : "end"}">${esc(name)}</text>`;
	})
	.join("");
const naz = P("nazareth");
const cap = P("capernaum");
const route = `<path d="M${naz.x} ${naz.y} Q ${(naz.x + cap.x) / 2 - 4} ${(naz.y + cap.y) / 2 - 6} ${cap.x} ${cap.y}" class="route" stroke-width="${u(1.6)}" stroke-dasharray="${u(4)} ${u(4)}" marker-end="url(#arrow)"/>`;
const here = `<circle cx="${cap.x}" cy="${cap.y}" r="${u(11)}" class="halo"/><circle cx="${cap.x}" cy="${cap.y}" r="${u(4.5)}" class="dot-here" stroke-width="${u(2)}"/>
<text x="${cap.x + Number(u(9))}" y="${cap.y - Number(u(7))}" font-size="${u(13)}" class="plabel-here">Capernaum</text>`;
const nazM = `<circle cx="${naz.x}" cy="${naz.y}" r="${u(3.2)}" class="dot-also" stroke-width="${u(1.5)}"/><text x="${naz.x - Number(u(7))}" y="${naz.y + Number(u(4))}" text-anchor="end" font-size="${u(11.5)}" class="plabel">Nazareth</text>`;
const [sx, sy] = [vb.x + Number(u(18)), vb.y + vb.h - Number(u(18))];
const km10 = 10 * UNITS_PER_KM;
const scale = `<g class="scalebar"><line x1="${sx}" y1="${sy}" x2="${sx + km10}" y2="${sy}" stroke-width="${u(1.5)}"/><line x1="${sx}" y1="${sy - Number(u(3))}" x2="${sx}" y2="${sy + Number(u(3))}" stroke-width="${u(1.5)}"/><line x1="${sx + km10}" y1="${sy - Number(u(3))}" x2="${sx + km10}" y2="${sy + Number(u(3))}" stroke-width="${u(1.5)}"/><text x="${sx + km10 + Number(u(5))}" y="${sy + Number(u(3.5))}" font-size="${u(10)}">10 km</text></g>`;
const lakeLabel = (() => {
	const [x, y] = project(35.59, 32.8);
	return `<text x="${x}" y="${y}" font-size="${u(9.5)}" class="wlabel" text-anchor="middle">Sea of</text><text x="${x}" y="${y + Number(u(11))}" font-size="${u(9.5)}" class="wlabel" text-anchor="middle">Galilee</text>`;
})();
const jordanLabel = (() => {
	const [x, y] = project(35.585, 32.55);
	return `<text x="${x}" y="${y}" font-size="${u(9.5)}" class="wlabel" transform="rotate(80 ${x} ${y})">Jordan</text>`;
})();

const map = `<svg viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" role="img" aria-labelledby="map-title map-desc" class="map-svg">
<title id="map-title">Map: Capernaum, Galilee</title>
<desc id="map-desc">Jesus moves from Nazareth to Capernaum on the north shore of the Sea of Galilee. Galilee is ruled by Herod Antipas; Gaulanitis to the east by Philip; the Decapolis belongs to Syria.</desc>
<defs>
  <clipPath id="land"><path d="${geo.coarse.land}"/><path d="${geo.fine.land}"/></clipPath>
  <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 1 L9 5 L0 9 z" class="arrowhead"/></marker>
  <pattern id="paper" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="var(--land)"/></pattern>
</defs>
<rect x="${vb.x}" y="${vb.y}" width="${vb.w}" height="${vb.h}" class="sea"/>
<path d="${geo.coarse.land}" class="land"/><path d="${geo.fine.land}" class="land"/>
<g clip-path="url(#land)" class="regions" stroke-width="${u(1.4)}">${regions}</g>
<path d="${geo.fine.lakes}" class="lake"/>
${Object.values(geo.fine.rivers)
	.map((d) => `<path d="${d}" class="river" stroke-width="${u(1.4)}"/>`)
	.join("")}
${regionLabels}${lakeLabel}${jordanLabel}
${route}${minorSvg}${nazM}${here}
${scale}
</svg>`;

const legend = era.polities
	.filter((p) => ["antipas", "philip", "syria", "rome-judea"].includes(p.id))
	.map(
		(p) =>
			`<li><span class="sw" style="background:${tones[p.tone]}"></span><span><b>${esc(p.name)}</b>${p.ruler ? `<small>${esc(p.ruler)}</small>` : ""}</span></li>`,
	)
	.join("");

// ---------- Timeline ----------
const NOW = 28;
// The long view stops at the Second Temple; everything later sits in the lens below.
const majors = anchors.filter(
	(a) => a.major && a.year !== undefined && a.year < -400,
);
const X0 = -2100;
const X1 = 100;
const tx = (y: number) => ((y - X0) / (X1 - X0)) * 100;
const macroTicks = majors
	.map((a, i) => {
		const above = i % 2 === 0;
		return `<div class="tick ${above ? "up" : "down"}" style="left:${tx(a.year!).toFixed(2)}%"><span>${esc(a.short)}</span></div>`;
	})
	.join("");
const M0 = -40;
const M1 = 75;
const mx = (y: number) => ((y - M0) / (M1 - M0)) * 100;
const microIds = ["herod", "birth", "prefects", "crucifixion", "temple-falls"];
const microTicks = anchors
	.filter((a) => microIds.includes(a.id))
	.map(
		(a, i) =>
			`<div class="tick ${i % 2 ? "down" : "up"}" style="left:${mx(a.year!).toFixed(2)}%"><span>${esc(a.short)}</span></div>`,
	)
	.join("");
const fmtYear = (y: number) => (y < 0 ? `${-y} BC` : `AD ${y}`);
const rel = [
	["abraham", "after"],
	["david", "after"],
	["exile", "after"],
	["crucifixion", "before"],
	["temple-falls", "before"],
]
	.map(([id]) => {
		const a = anchors.find((x) => x.id === id)!;
		const d = NOW - a.year!;
		const n = Math.abs(d);
		const rounded =
			n >= 100
				? `≈ ${(Math.round(n / 10) * 10).toLocaleString("en")}`
				: n <= 3
					? `≈ ${n}`
					: `≈ ${n}`;
		return `<li><span class="rel ${d > 0 ? "after" : "before"}">${rounded} years ${d > 0 ? "after" : "before"}</span><span class="what">${esc(a.label)}</span><span class="when">${fmtYear(a.year!)}</span></li>`;
	})
	.join("");

// ---------- Popup ----------
const capE = entityById.get("capernaum")!;
const capRefs = (mentions().get("capernaum") ?? []).map(formatRef);
const popup = `<div class="pop" role="dialog" aria-labelledby="pop-t">
  <div class="pop-arrow"></div>
  <div class="pop-head"><span class="chip">Place</span><button class="icon-btn" aria-label="Close">${icon("x")}</button></div>
  <h3 id="pop-t">${esc(capE.name)}</h3>
  <p>${esc(capE.summary)}</p>
  <dl>${(capE.facts ?? []).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
  <div class="pop-refs"><span class="lbl">In Matthew</span>${capRefs.map((r) => `<a href="#">${r}</a>`).join("")}</div>
  <button class="btn">${icon("pin")} Show on map</button>
</div>`;

function icon(
	name:
		| "x"
		| "pin"
		| "chev-l"
		| "chev-r"
		| "sun"
		| "type"
		| "search"
		| "expand"
		| "book",
) {
	const paths: Record<string, string> = {
		x: '<path d="M6 6l12 12M18 6L6 18"/>',
		pin: '<path d="M12 21s-6-5.4-6-11a6 6 0 1 1 12 0c0 5.6-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
		"chev-l": '<path d="M15 6l-6 6 6 6"/>',
		"chev-r": '<path d="M9 6l6 6-6 6"/>',
		sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
		type: '<path d="M4 7V5h16v2M9 19h6M12 5v14"/>',
		search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
		expand: '<path d="M4 14v6h6M20 10V4h-6M4 20l7-7M20 4l-7 7"/>',
		book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
	};
	return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}

const logo = `<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" class="logo-mark">
  <circle cx="16" cy="16" r="14.5" fill="var(--accent-soft)"/>
  <path d="M8 10.5c2.6-.9 5.3-.6 8 .9 2.7-1.5 5.4-1.8 8-.9v12c-2.6-.9-5.3-.6-8 .9-2.7-1.5-5.4-1.8-8-.9z" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M16 11.4v12" stroke="var(--accent)" stroke-width="1.5"/>
  <circle cx="22.5" cy="8.5" r="2.6" fill="var(--accent)"/>
</svg>`;

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>info·bible — reader mockup</title>
<link rel="stylesheet" href="../node_modules/@fontsource-variable/literata/index.css">
<link rel="stylesheet" href="../node_modules/@fontsource-variable/inter/index.css">
<link rel="stylesheet" href="mockup.css">
</head>
<body>
<p class="mock-note">Mockup 1 · Desktop reader at 1440 px · Matthew 4:12–25, scene “Jesus moves to Capernaum”, with the Capernaum popup open. Real text, entries and map data; nothing is interactive.</p>
<div class="frame desktop">
<header class="top">
  <a class="brand" href="#">${logo}<span>info<span class="dot">·</span>bible</span></a>
  <nav class="crumbs" aria-label="Book and chapter">
    <button class="icon-btn" aria-label="Previous chapter">${icon("chev-l")}</button>
    <button class="book-btn">${icon("book")} Matthew <b>4</b></button>
    <button class="icon-btn" aria-label="Next chapter">${icon("chev-r")}</button>
  </nav>
  <div class="tools">
    <button class="icon-btn" aria-label="Search">${icon("search")}</button>
    <button class="icon-btn" aria-label="Text size">${icon("type")}</button>
    <button class="icon-btn" aria-label="Theme">${icon("sun")}</button>
  </div>
</header>
<div class="layout">
  <main class="reader">
    <p class="eyebrow">The Gospel According to</p>
    <h1>Matthew <span class="chap">4</span></h1>
    <h2 class="scene-h"><span class="scene-range">4:12–17</span> Jesus moves to Capernaum</h2>
    <div class="text">
      ${html.replace(/<p class="p">(<sup class="vn">18)/, '</div><h2 class="scene-h"><span class="scene-range">4:18–22</span> The first disciples</h2><div class="text"><p class="p">$1')}
    </div>
    ${popup}
  </main>
  <aside class="context" aria-label="Map and timeline">
    <section class="card map-card" aria-labelledby="map-h">
      <header class="card-head">
        <div>
          <p class="kicker">Where</p>
          <h2 id="map-h">Capernaum <span class="muted">· Galilee</span></h2>
        </div>
        <div class="seg" role="group" aria-label="Map zoom">
          <button>City</button><button aria-pressed="true">Area</button><button>Land</button><button>World</button>
        </div>
      </header>
      <div class="map-wrap">${map}
        <button class="icon-btn map-expand" aria-label="Enlarge map">${icon("expand")}</button>
      </div>
      <div class="era">
        <p class="era-name"><span class="era-years">AD 6 – 41</span> ${esc(era.name)}</p>
        <ul class="legend">${legend}</ul>
      </div>
    </section>
    <section class="card time-card" aria-labelledby="time-h">
      <header class="card-head">
        <div><p class="kicker">When</p><h2 id="time-h">c. AD 28 <span class="muted">· early ministry</span></h2></div>
      </header>
      <div class="track macro" aria-hidden="true">
        <div class="undated"><span>Adam</span><small>undated</small></div>
        <div class="axis">${macroTicks}<div class="lens-mark" style="left:${tx(M0).toFixed(2)}%;width:${(tx(M1) - tx(M0)).toFixed(2)}%"></div><div class="now" style="left:${tx(NOW).toFixed(2)}%"></div></div>
      </div>
      <div class="zoom-lens" aria-hidden="true"><span style="left:${tx(M0).toFixed(2)}%;width:${(tx(M1) - tx(M0)).toFixed(2)}%"></span></div>
      <div class="track micro" aria-hidden="true">
        <div class="axis">${microTicks}<div class="now" style="left:${mx(NOW).toFixed(2)}%"></div>
          <div class="span-bar" style="left:${mx(28).toFixed(2)}%;width:${(mx(30) - mx(28)).toFixed(2)}%"></div>
        </div>
        <div class="ends"><span>40 BC</span><span>AD 75</span></div>
      </div>
      <ul class="relative">${rel}</ul>
      <p class="fine">Early dates are approximate and debated; the timeline shows order and rough distance.</p>
    </section>
  </aside>
</div>
</div>

<p class="mock-note">Mockup 2 · Mobile at 390 px · Left: reading, with the “where and when” bar at the bottom. Middle: the bar opened into a sheet (map and timeline). Right: tapping a word opens its entry as a bottom sheet.</p>
<div class="phones">
  <div class="phone">
    <div class="status"><span>9:41</span><span>●●● ▮</span></div>
    <header class="m-top">
      <a class="brand" href="#">${logo}</a>
      <button class="book-btn">${icon("book")} Matthew <b>4</b></button>
      <button class="icon-btn" aria-label="Settings">${icon("type")}</button>
    </header>
    <div class="m-reader">
      <h2 class="scene-h"><span class="scene-range">4:12–17</span> Jesus moves to Capernaum</h2>
      <div class="text">${html}</div>
    </div>
    <button class="dock" aria-label="Show map and timeline: Capernaum, Galilee, c. AD 28">
      <span class="dock-map">${map.replace('class="map-svg"', 'class="map-svg mini" preserveAspectRatio="xMidYMid slice"')}</span>
      <span class="dock-text"><b>Capernaum <span class="muted">· Galilee</span></b><small>c. AD 28 · Herod Antipas rules Galilee</small></span>
      <span class="dock-chev">${icon("chev-r").replace('d="M9 6l6 6-6 6"', 'd="M6 15l6-6 6 6"')}</span>
    </button>
  </div>

  <div class="phone">
    <div class="status"><span>9:41</span><span>●●● ▮</span></div>
    <div class="m-dim"></div>
    <div class="sheet tall" role="dialog" aria-label="Map and timeline">
      <div class="grabber"></div>
      <div class="sheet-head">
        <div><p class="kicker">4:12–17 · Jesus moves to Capernaum</p><h2>Capernaum <span class="muted">· Galilee</span></h2></div>
        <button class="icon-btn" aria-label="Close">${icon("x")}</button>
      </div>
      <div class="seg wide" role="tablist"><button aria-pressed="true">Map</button><button>Timeline</button></div>
      <div class="map-wrap">${map}</div>
      <div class="seg wide zoom" role="group" aria-label="Map zoom"><button>City</button><button aria-pressed="true">Area</button><button>Land</button><button>World</button></div>
      <div class="era">
        <p class="era-name"><span class="era-years">AD 6 – 41</span> ${esc(era.name)}</p>
        <ul class="legend one">${legend}</ul>
      </div>
    </div>
  </div>

  <div class="phone">
    <div class="status"><span>9:41</span><span>●●● ▮</span></div>
    <header class="m-top">
      <a class="brand" href="#">${logo}</a>
      <button class="book-btn">${icon("book")} Matthew <b>4</b></button>
      <button class="icon-btn" aria-label="Settings">${icon("type")}</button>
    </header>
    <div class="m-reader">
      <div class="text">${html.replace('class="ent open"', 'class="ent"').replace(">Capernaum</a>", ' style="background:var(--accent-soft);text-decoration-style:solid">Capernaum</a>')}</div>
    </div>
    <div class="m-dim light"></div>
    <div class="sheet" role="dialog" aria-labelledby="m-pop-t">
      <div class="grabber"></div>
      <div class="pop-head"><span class="chip">Place</span><button class="icon-btn" aria-label="Close">${icon("x")}</button></div>
      <h3 id="m-pop-t">${esc(capE.name)}</h3>
      <p>${esc(capE.summary)}</p>
      <dl>${(capE.facts ?? []).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      <div class="pop-refs"><span class="lbl">In Matthew</span>${capRefs.map((r) => `<a href="#">${r}</a>`).join("")}</div>
      <button class="btn full">${icon("pin")} Show on map</button>
    </div>
  </div>
</div>
</body>
</html>`;

await Bun.write("mockups/reader.html", page);
console.log("wrote mockups/reader.html");
