/**
 * Historical regions and who ruled them in each era. Shapes are approximate
 * and drawn by hand from standard Bible atlases; they extend into the sea
 * and are clipped to the coastline when drawn. Neighbouring shapes share
 * corner points so their borders meet cleanly.
 */
import type { Era } from "./types.ts";

type P = [number, number];

// Shared corner points ([lon, lat]).
const carmel: P = [35.03, 32.73];
const seaCarmel: P = [34.6, 32.8];
const galNW: P = [35.15, 33.08];
const galNE: P = [35.62, 33.12];
const lakeN: P = [35.63, 32.9];
const lakeE: P = [35.62, 32.82];
const lakeS: P = [35.57, 32.7];
const jordanGal: P = [35.55, 32.58];
const jezreel: P = [35.25, 32.55];
const scyW: P = [35.38, 32.42];
const scyS: P = [35.55, 32.33];
const samSE: P = [35.55, 32.1];
const samSW: P = [34.97, 32.1];
const jordanMouth: P = [35.55, 31.77];
const deadMid: P = [35.5, 31.5];
const deadS: P = [35.45, 31.3];
const judSW: P = [34.88, 31.62];
const judW: P = [34.88, 31.75];
const judS: P = [35.2, 31.35];
const idumW: P = [34.72, 31.5];
const idumSW: P = [34.55, 31.15];
const negevS: P = [35.0, 30.85];
const arabah: P = [35.42, 31.0];
const pereaN: P = [35.6, 32.4];
const pereaNE: P = [35.78, 32.35];
const pereaE: P = [35.85, 31.9];
const pereaSE: P = [35.78, 31.45];
const pereaS: P = [35.5, 31.45];
const decN: P = [35.7, 32.85];
const decNE: P = [35.95, 32.75];
const decE: P = [36.2, 32.65];
const decSE: P = [36.15, 32.3];
const decS: P = [36.0, 31.95];
const philN: P = [35.62, 33.38];
const philNE: P = [35.9, 33.55];
const damascus: P = [36.4, 33.5];
const philE: P = [37.0, 33.1];
const philSE: P = [36.9, 32.65];
const sinaiN: P = [34.3, 30.9];
const gaza: P = [34.2, 31.25];

export const regionShapes: Record<string, P[]> = {
	galilee: [carmel, galNW, galNE, lakeN, lakeE, lakeS, jordanGal, jezreel],
	samaria: [carmel, jezreel, scyW, scyS, samSE, samSW],
	/** Scythopolis (Beth-shean): the one Decapolis city west of the Jordan. */
	scythopolis: [jezreel, jordanGal, scyS, scyW],
	judea: [samSW, samSE, jordanMouth, deadMid, deadS, judS, judSW, judW],
	idumea: [judSW, judS, deadS, arabah, negevS, idumSW, idumW],
	coast: [
		seaCarmel,
		carmel,
		samSW,
		judW,
		judSW,
		idumW,
		idumSW,
		gaza,
		[33.9, 31.4],
	],
	perea: [
		[35.56, 32.4],
		pereaN,
		pereaNE,
		pereaE,
		pereaSE,
		pereaS,
		deadMid,
		jordanMouth,
		samSE,
	],
	decapolis: [
		lakeE,
		lakeN,
		decN,
		decNE,
		decE,
		decSE,
		decS,
		pereaE,
		pereaNE,
		pereaN,
		[35.56, 32.4],
		jordanGal,
		lakeS,
	],
	philip: [
		galNE,
		philN,
		philNE,
		damascus,
		philE,
		philSE,
		decE,
		decNE,
		decN,
		lakeN,
	],
	phoenicia: [
		seaCarmel,
		carmel,
		galNW,
		galNE,
		philN,
		philNE,
		[36.1, 34.0],
		[36.0, 34.6],
		[35.6, 34.6],
		[34.6, 33.6],
	],
	syria: [
		[34.5, 34.6],
		[35.6, 34.6],
		[36.0, 34.6],
		[36.1, 34.0],
		philNE,
		damascus,
		philE,
		[38.5, 33.0],
		[39.6, 34.4],
		[39.6, 37.8],
		[34.5, 37.8],
	],
	nabatea: [
		pereaSE,
		pereaE,
		decS,
		decSE,
		decE,
		philSE,
		philE,
		[38.5, 33.0],
		[39.6, 30.0],
		[37.6, 27.0],
		[34.9, 27.0],
		[34.9, 29.5],
		sinaiN,
		idumSW,
		negevS,
		arabah,
		deadS,
		deadMid,
		pereaS,
	],
	egypt: [
		gaza,
		sinaiN,
		[34.9, 29.5],
		[34.9, 27.0],
		[33.6, 24.0],
		[24.0, 24.0],
		[24.0, 32.6],
		[30.0, 31.8],
		[33.9, 31.4],
	],
	mesopotamia: [
		[38.5, 33.0],
		[39.6, 34.4],
		[39.6, 37.8],
		[48.8, 38.2],
		[48.8, 29.6],
		[47.6, 29.6],
		[44.0, 28.8],
		[39.6, 30.0],
	],
	asia: [
		[25.0, 36.5],
		[34.5, 37.8],
		[34.5, 36.0],
		[36.2, 36.6],
		[39.6, 37.8],
		[39.6, 38.9],
		[25.0, 38.9],
	],
	// Old Testament neighbours (used only in Old Testament eras).
	ammon: [pereaN, pereaNE, decSE, decS, pereaE],
	moab: [
		pereaE,
		decS,
		[36.15, 31.4],
		[35.95, 31.0],
		[35.6, 31.0],
		arabah,
		deadS,
		deadMid,
		pereaS,
		pereaSE,
	],
	edom: [
		arabah,
		[35.6, 31.0],
		[35.95, 31.0],
		[35.75, 29.6],
		[34.95, 29.55],
		negevS,
	],
	aram: [
		galNE,
		philN,
		philNE,
		[36.1, 34.0],
		[36.9, 34.3],
		[37.2, 33.3],
		philE,
		philSE,
		decE,
		decNE,
		decN,
		lakeN,
	],
	yehud: [
		[34.97, 31.97],
		[35.45, 31.97],
		[35.47, 31.55],
		[35.05, 31.55],
	],
};

/** Display names of the regions, for "Capernaum · Galilee" style headings. */
export const regionNames: Record<string, string> = {
	galilee: "Galilee",
	samaria: "Samaria",
	scythopolis: "Decapolis",
	judea: "Judea",
	idumea: "Idumea",
	coast: "Coastal plain",
	perea: "Perea",
	decapolis: "Decapolis",
	philip: "Gaulanitis",
	phoenicia: "Phoenicia",
	syria: "Syria",
	nabatea: "Nabatea",
	egypt: "Egypt",
	mesopotamia: "Mesopotamia",
	asia: "Asia Minor",
	ammon: "Ammon",
	moab: "Moab",
	edom: "Edom",
	aram: "Aram",
	yehud: "Yehud",
};

const T = {
	herod: 0,
	rome: 1,
	antipas: 2,
	philip: 3,
	syria: 4,
	nabatea: 5,
	egypt: 6,
	neutral: 7,
} as const;

type Label = Era["labels"][number];

/** Region names used on the map in the Roman period. Rank 1 shows at every zoom, 3 only when close. */
const romanLabels: Label[] = [
	["Galilee", 35.3, 32.86, 2],
	["Samaria", 35.2, 32.25, 2],
	["Judea", 35.08, 31.72, 2],
	["Idumea", 34.95, 31.2, 2],
	["Perea", 35.7, 31.95, 3],
	["Decapolis", 35.95, 32.45, 2],
	["Gaulanitis", 35.8, 32.98, 3],
	["Trachonitis", 36.55, 33.05, 3],
	["Phoenicia", 35.42, 33.45, 3],
	["Syria", 36.9, 34.6, 1],
	["Nabatea", 36.6, 30.6, 1],
	["Egypt", 30.6, 28.8, 1],
	["Parthia", 44.2, 34.4, 1],
	["Asia Minor", 31.5, 38.3, 1],
	["Mediterranean Sea", 31.0, 33.6, 1],
	["Red Sea", 35.0, 25.8, 1],
];

const LABELS: Record<string, Label[]> = {
	patriarchs: [
		["Canaan", 35.1, 31.9, 1],
		["Egypt", 30.6, 28.8, 1],
		["Mesopotamia", 43.2, 34.8, 1],
		["Mediterranean Sea", 31.0, 33.6, 1],
	],
	united: [
		["Israel", 35.2, 32.2, 1],
		["Philistines", 34.45, 31.5, 2],
		["Ammon", 35.98, 32.0, 2],
		["Moab", 35.85, 31.3, 2],
		["Edom", 35.55, 30.4, 2],
		["Aram", 36.4, 33.6, 2],
		["Phoenicia", 35.42, 33.45, 2],
		["Egypt", 30.6, 28.8, 1],
		["Mediterranean Sea", 31.0, 33.6, 1],
	],
	divided: [
		["Israel", 35.3, 32.5, 1],
		["Judah", 35.05, 31.55, 1],
		["Philistines", 34.45, 31.5, 2],
		["Ammon", 35.98, 32.0, 2],
		["Moab", 35.85, 31.3, 2],
		["Edom", 35.55, 30.4, 2],
		["Aram", 36.4, 33.6, 2],
		["Assyria", 43.5, 35.3, 1],
		["Egypt", 30.6, 28.8, 1],
		["Mediterranean Sea", 31.0, 33.6, 1],
	],
	persian: [
		["Yehud", 35.2, 31.75, 2],
		["Persian Empire", 42.5, 34.0, 1],
		["Egypt", 30.6, 28.8, 1],
		["Mediterranean Sea", 31.0, 33.6, 1],
	],
	herod: romanLabels.filter(
		([t]) => !["Perea", "Gaulanitis", "Trachonitis"].includes(t),
	),
	archelaus: romanLabels,
	ministry: romanLabels,
};

export const eras: Era[] = (<Omit<Era, "labels">[]>[
	{
		id: "patriarchs",
		name: "The patriarchs",
		from: -2100,
		to: -1500,
		summary:
			"Before Israel had a land of its own: Canaan was a patchwork of city-states between the great powers of Egypt and Mesopotamia. Dates for Abraham are traditional and uncertain.",
		regions: {
			galilee: "canaan",
			samaria: "canaan",
			judea: "canaan",
			idumea: "canaan",
			coast: "canaan",
			perea: "canaan",
			phoenicia: "canaan",
			philip: "canaan",
			egypt: "egypt",
			mesopotamia: "meso",
		},
		polities: [
			{ id: "canaan", name: "Canaan, city-states", tone: T.herod },
			{ id: "egypt", name: "Egypt, Middle Kingdom", tone: T.egypt },
			{ id: "meso", name: "Mesopotamia: Ur, Haran", tone: T.syria },
		],
	},
	{
		id: "united",
		name: "The united kingdom",
		from: -1010,
		to: -930,
		summary:
			"David and Solomon rule all twelve tribes from Jerusalem; neighbouring kingdoms pay tribute. Its full extent is debated.",
		regions: {
			galilee: "israel",
			samaria: "israel",
			judea: "israel",
			idumea: "israel",
			perea: "israel",
			philip: "israel",
			coast: "philistia",
			ammon: "vassal",
			moab: "vassal",
			edom: "vassal",
			aram: "vassal",
			phoenicia: "tyre",
			egypt: "egypt",
		},
		polities: [
			{
				id: "israel",
				name: "Israel under David and Solomon",
				tone: T.herod,
			},
			{
				id: "vassal",
				name: "Tributary kingdoms",
				ruler: "Ammon, Moab, Edom, Aram",
				tone: T.philip,
			},
			{ id: "philistia", name: "Philistines", tone: T.nabatea },
			{ id: "tyre", name: "Phoenicia (Tyre)", tone: T.syria },
			{ id: "egypt", name: "Egypt", tone: T.egypt },
		],
	},
	{
		id: "divided",
		name: "Two kingdoms: Israel and Judah",
		from: -930,
		to: -586,
		summary:
			"After Solomon the kingdom splits. The north (Israel, capital Samaria) falls to Assyria in 722 BC; Judah, ruled by David's line from Jerusalem, falls to Babylon in 586 BC.",
		regions: {
			galilee: "israel",
			samaria: "israel",
			perea: "israel",
			philip: "israel",
			judea: "judah",
			idumea: "judah",
			coast: "philistia",
			ammon: "ammon",
			moab: "moab",
			edom: "edom",
			aram: "aram",
			phoenicia: "tyre",
			egypt: "egypt",
			mesopotamia: "assyria",
		},
		polities: [
			{
				id: "israel",
				name: "Kingdom of Israel (north)",
				ruler: "capital: Samaria",
				tone: T.antipas,
			},
			{
				id: "judah",
				name: "Kingdom of Judah (south)",
				ruler: "David's line, Jerusalem",
				tone: T.herod,
			},
			{ id: "philistia", name: "Philistines", tone: T.nabatea },
			{ id: "ammon", name: "Ammon", tone: T.philip },
			{ id: "moab", name: "Moab", tone: T.philip },
			{ id: "edom", name: "Edom", tone: T.philip },
			{ id: "aram", name: "Aram-Damascus", tone: T.syria },
			{ id: "tyre", name: "Phoenicia", tone: T.syria },
			{ id: "assyria", name: "Assyria, then Babylon", tone: T.rome },
			{ id: "egypt", name: "Egypt", tone: T.egypt },
		],
	},
	{
		id: "persian",
		name: "Exile and return",
		from: -586,
		to: -332,
		summary:
			"Babylon destroys Jerusalem and deports its leaders (586 BC). Persia conquers Babylon in 539 BC and lets exiles return; Judah becomes the small province of Yehud and rebuilds the temple (516 BC).",
		regions: {
			yehud: "yehud",
			galilee: "persia",
			samaria: "persia",
			judea: "persia",
			idumea: "persia",
			coast: "persia",
			perea: "persia",
			philip: "persia",
			phoenicia: "persia",
			syria: "persia",
			ammon: "persia",
			moab: "persia",
			edom: "persia",
			aram: "persia",
			mesopotamia: "persia",
			egypt: "persia",
			asia: "persia",
		},
		polities: [
			{
				id: "yehud",
				name: "Province of Yehud (Judah)",
				ruler: "Zerubbabel, later Nehemiah",
				tone: T.herod,
			},
			{
				id: "persia",
				name: "Babylonian, then Persian, empire",
				tone: T.rome,
			},
		],
	},
	{
		id: "herod",
		name: "Kingdom of Herod the Great",
		from: -37,
		to: -4,
		summary:
			"Rome rules the East. Herod the Great reigns as a client king over almost all the land of Israel; Phoenicia and the Decapolis belong to the province of Syria.",
		regions: {
			galilee: "herod",
			samaria: "herod",
			judea: "herod",
			idumea: "herod",
			coast: "herod",
			perea: "herod",
			philip: "herod",
			decapolis: "syria",
			phoenicia: "syria",
			syria: "syria",
			nabatea: "nabatea",
			egypt: "egypt",
			asia: "rome",
			mesopotamia: "parthia",
		},
		polities: [
			{
				id: "herod",
				name: "Kingdom of Herod",
				ruler: "Herod the Great, 37–4 BC",
				tone: T.herod,
			},
			{ id: "syria", name: "Roman province of Syria", tone: T.syria },
			{ id: "nabatea", name: "Nabatean kingdom", tone: T.nabatea },
			{ id: "egypt", name: "Roman Egypt", tone: T.egypt },
			{ id: "rome", name: "Other Roman provinces", tone: T.rome },
			{ id: "parthia", name: "Parthian empire", tone: T.neutral },
		],
	},
	{
		id: "archelaus",
		name: "Herod's kingdom divided",
		from: -4,
		to: 6,
		summary:
			"At Herod's death Rome splits his kingdom among three sons: Archelaus takes Judea, Samaria and Idumea; Antipas Galilee and Perea; Philip the north-east.",
		regions: {
			judea: "archelaus",
			samaria: "archelaus",
			idumea: "archelaus",
			coast: "archelaus",
			galilee: "antipas",
			perea: "antipas",
			philip: "philip",
			decapolis: "syria",
			phoenicia: "syria",
			syria: "syria",
			nabatea: "nabatea",
			egypt: "egypt",
			asia: "rome",
			mesopotamia: "parthia",
		},
		polities: [
			{
				id: "archelaus",
				name: "Archelaus, ethnarch",
				ruler: "Judea, Samaria, Idumea, 4 BC – AD 6",
				tone: T.herod,
			},
			{
				id: "antipas",
				name: "Herod Antipas, tetrarch",
				ruler: "Galilee and Perea",
				tone: T.antipas,
			},
			{
				id: "philip",
				name: "Philip, tetrarch",
				ruler: "Gaulanitis, Trachonitis and more",
				tone: T.philip,
			},
			{ id: "syria", name: "Roman province of Syria", tone: T.syria },
			{ id: "nabatea", name: "Nabatean kingdom", tone: T.nabatea },
			{ id: "egypt", name: "Roman Egypt", tone: T.egypt },
			{ id: "rome", name: "Other Roman provinces", tone: T.rome },
			{ id: "parthia", name: "Parthian empire", tone: T.neutral },
		],
	},
	{
		id: "ministry",
		name: "Judea under Roman governors",
		from: 6,
		to: 41,
		summary:
			"Rome deposes Archelaus and rules Judea, Samaria and Idumea through a prefect (Pontius Pilate AD 26–36), while Herod's sons Antipas and Philip still rule Galilee and the north-east.",
		regions: {
			judea: "rome-judea",
			samaria: "rome-judea",
			idumea: "rome-judea",
			coast: "rome-judea",
			galilee: "antipas",
			perea: "antipas",
			philip: "philip",
			decapolis: "syria",
			phoenicia: "syria",
			syria: "syria",
			nabatea: "nabatea",
			egypt: "egypt",
			asia: "rome",
			mesopotamia: "parthia",
		},
		polities: [
			{
				id: "rome-judea",
				name: "Roman Judea",
				ruler: "Prefect Pontius Pilate, AD 26–36",
				tone: T.rome,
			},
			{
				id: "antipas",
				name: "Herod Antipas, tetrarch",
				ruler: "Galilee and Perea, 4 BC – AD 39",
				tone: T.antipas,
			},
			{
				id: "philip",
				name: "Philip, tetrarch",
				ruler: "4 BC – AD 34",
				tone: T.philip,
			},
			{
				id: "syria",
				name: "Roman province of Syria",
				ruler: "with the Decapolis and Phoenicia",
				tone: T.syria,
			},
			{
				id: "nabatea",
				name: "Nabatean kingdom",
				ruler: "King Aretas IV",
				tone: T.nabatea,
			},
			{ id: "egypt", name: "Roman Egypt", tone: T.egypt },
			{ id: "rome", name: "Other Roman provinces", tone: T.neutral },
			{ id: "parthia", name: "Parthian empire", tone: T.neutral },
		],
	},
]).map((e) => ({ ...e, labels: LABELS[e.id] ?? [] }));

// Scythopolis follows the Decapolis when there is one, otherwise the land around it.
for (const e of eras)
	e.regions.scythopolis ??= e.regions.decapolis ?? e.regions.samaria ?? "";

export const eraById: ReadonlyMap<string, Era> = new Map(
	eras.map((e) => [e.id, e]),
);

/**
 * First-century Jerusalem, drawn when the map is zoomed in on the city.
 * Approximate, after standard reconstructions (before Agrippa's third wall).
 */
export const jerusalem = {
	walls: [
		[35.2343, 31.7808],
		[35.2318, 31.7805],
		[35.2305, 31.779],
		[35.23, 31.7772],
		[35.2276, 31.7766],
		[35.2268, 31.7735],
		[35.2282, 31.77],
		[35.233, 31.769],
		[35.2355, 31.7705],
		[35.2365, 31.7735],
		[35.2366, 31.7763],
		[35.2373, 31.7806],
	] as P[],
	templeMount: [
		[35.2343, 31.7808],
		[35.2373, 31.7806],
		[35.2366, 31.7763],
		[35.234, 31.7761],
	] as P[],
	kidron: [
		[35.2381, 31.784],
		[35.2376, 31.7785],
		[35.2372, 31.776],
		[35.236, 31.77],
		[35.2345, 31.7678],
	] as P[],
	hinnom: [
		[35.2262, 31.7775],
		[35.2262, 31.773],
		[35.2275, 31.7693],
		[35.231, 31.768],
		[35.2345, 31.7678],
	] as P[],
};
