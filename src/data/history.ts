/**
 * The whole story, Adam to AD 70, for the history page (#/history).
 * Years are approximate, negative = BC. Early dates and the dates of many
 * books are traditional and disputed; `disputed` and `note` say so.
 */

export interface HistoryEvent {
	year: number;
	label: string;
	disputed?: boolean;
	/** Drawn larger and in bold. */
	major?: boolean;
	/** Sits on the northern kingdom's line rather than the main one. */
	north?: boolean;
	/** The dictionary entry to offer from the event. */
	entityId?: string;
}

export type BookGroup =
	"law" | "history" | "wisdom" | "prophets" | "deutero" | "nt";

export interface HistoryBook {
	name: string;
	from: number;
	to: number;
	group: BookGroup;
	/** Who wrote it, or how sure the date is. */
	note?: string;
}

/** A stretch of one of the lines: the people, a kingdom, a branch. */
export interface Strand {
	from: number;
	to: number;
	label: string;
	/** Drawn dashed: in exile, or scattered. */
	dashed?: boolean;
}

export interface Power {
	from: number;
	to: number;
	label: string;
	/** Index into TONES. */
	tone: number;
}

export interface HistoryEra {
	id: string;
	name: string;
	from: number;
	to: number;
	summary: string;
}

export const UNDATED = [
	"Creation and Adam",
	"Noah and the flood",
	"Tower of Babel",
];

export const START = -2000;
export const END = 70;

export const HISTORY_EVENTS: HistoryEvent[] = [
	{
		year: -2000,
		label: "God calls Abraham",
		disputed: true,
		major: true,
		entityId: "abraham",
	},
	{ year: -1890, label: "Joseph sold into Egypt", disputed: true },
	{
		year: -1870,
		label: "Jacob’s family settles in Egypt",
		disputed: true,
		entityId: "jacob",
	},
	{
		year: -1300,
		label: "The Exodus; the Law at Sinai",
		disputed: true,
		major: true,
		entityId: "moses",
	},
	{ year: -1260, label: "Joshua enters Canaan", disputed: true },
	{ year: -1070, label: "Samuel judges Israel" },
	{ year: -1050, label: "Saul, first king" },
	{
		year: -1010,
		label: "David becomes king",
		major: true,
		entityId: "david",
	},
	{
		year: -960,
		label: "Solomon builds the first temple",
		major: true,
		entityId: "solomon",
	},
	{
		year: -930,
		label: "The kingdom divides",
		major: true,
		entityId: "rehoboam",
	},
	{
		year: -880,
		label: "Omri builds Samaria",
		north: true,
		entityId: "samaria-city",
	},
	{ year: -860, label: "Elijah and Elisha", north: true, entityId: "elijah" },
	{
		year: -722,
		label: "Assyria takes Samaria; the north is scattered",
		major: true,
		north: true,
	},
	{
		year: -701,
		label: "Sennacherib besieges Jerusalem",
		entityId: "hezekiah",
	},
	{
		year: -622,
		label: "Josiah finds the Book of the Law",
		entityId: "josiah",
	},
	{ year: -612, label: "Nineveh falls", entityId: "nineveh" },
	{
		year: -605,
		label: "First exiles to Babylon (Daniel)",
		entityId: "daniel",
	},
	{ year: -597, label: "Jechoniah taken to Babylon", entityId: "jechoniah" },
	{
		year: -586,
		label: "Jerusalem and the temple destroyed",
		major: true,
		entityId: "babylon",
	},
	{
		year: -538,
		label: "Cyrus lets the exiles return",
		major: true,
		entityId: "zerubbabel",
	},
	{ year: -516, label: "Second temple completed" },
	{ year: -480, label: "Esther in Susa", entityId: "susa" },
	{ year: -458, label: "Ezra brings the Law" },
	{ year: -445, label: "Nehemiah rebuilds the walls" },
	{ year: -332, label: "Alexander conquers the East", major: true },
	{ year: -250, label: "Septuagint translation begun" },
	{ year: -198, label: "Seleucids take Judea" },
	{ year: -167, label: "Antiochus defiles the temple; Maccabean revolt" },
	{ year: -164, label: "Temple rededicated (Hanukkah)" },
	{ year: -142, label: "Judea independent under the Hasmoneans" },
	{ year: -63, label: "Pompey takes Jerusalem", major: true },
	{
		year: -37,
		label: "Herod the Great becomes king",
		entityId: "herod-great",
	},
	{
		year: -20,
		label: "Herod begins rebuilding the temple",
		entityId: "temple",
	},
	{ year: -5, label: "Jesus is born", major: true, entityId: "jesus" },
	{
		year: -4,
		label: "Herod dies; his kingdom divided",
		entityId: "archelaus",
	},
	{ year: 6, label: "Judea under Roman prefects" },
	{
		year: 30,
		label: "Crucifixion, resurrection, Pentecost",
		major: true,
		entityId: "golgotha",
	},
	{ year: 47, label: "Paul’s journeys begin" },
	{ year: 66, label: "Jewish revolt against Rome" },
	{
		year: 70,
		label: "Rome destroys the second temple",
		major: true,
		entityId: "temple",
	},
];

export const HISTORY_BOOKS: HistoryBook[] = [
	{
		name: "Genesis–Deuteronomy",
		from: -1300,
		to: -1260,
		group: "law",
		note: "Traditionally by Moses; many scholars date the final form to c. 500 BC.",
	},
	{ name: "Joshua", from: -1240, to: -1200, group: "history" },
	{ name: "Judges", from: -1050, to: -1000, group: "history" },
	{ name: "Ruth", from: -1000, to: -950, group: "history" },
	{
		name: "Psalms",
		from: -1000,
		to: -400,
		group: "wisdom",
		note: "Many by David; collected until after the exile.",
	},
	{
		name: "Song of Songs",
		from: -960,
		to: -940,
		group: "wisdom",
		note: "Traditionally by Solomon.",
	},
	{
		name: "Proverbs",
		from: -950,
		to: -700,
		group: "wisdom",
		note: "Solomon’s sayings, collected under Hezekiah.",
	},
	{
		name: "Ecclesiastes",
		from: -940,
		to: -930,
		group: "wisdom",
		note: "Traditionally by Solomon; many scholars date it after the exile.",
	},
	{ name: "1–2 Samuel", from: -930, to: -900, group: "history" },
	{
		name: "Job",
		from: -900,
		to: -500,
		group: "wisdom",
		note: "Date unknown.",
	},
	{ name: "Jonah", from: -780, to: -760, group: "prophets" },
	{ name: "Amos", from: -760, to: -750, group: "prophets" },
	{ name: "Hosea", from: -755, to: -725, group: "prophets" },
	{
		name: "Isaiah",
		from: -740,
		to: -680,
		group: "prophets",
		note: "Many scholars date chapters 40–66 to the exile and after.",
	},
	{ name: "Micah", from: -735, to: -700, group: "prophets" },
	{ name: "Nahum", from: -660, to: -630, group: "prophets" },
	{ name: "Zephaniah", from: -630, to: -620, group: "prophets" },
	{ name: "Jeremiah", from: -627, to: -580, group: "prophets" },
	{ name: "Habakkuk", from: -610, to: -600, group: "prophets" },
	{
		name: "Daniel",
		from: -605,
		to: -535,
		group: "prophets",
		note: "Many scholars date it c. 165 BC.",
	},
	{ name: "Ezekiel", from: -593, to: -570, group: "prophets" },
	{
		name: "Lamentations",
		from: -586,
		to: -580,
		group: "prophets",
		note: "Traditionally by Jeremiah.",
	},
	{ name: "Obadiah", from: -585, to: -580, group: "prophets" },
	{
		name: "Baruch",
		from: -582,
		to: -570,
		group: "deutero",
		note: "Traditionally by Jeremiah’s scribe; many scholars date it to the 100s BC.",
	},
	{ name: "1–2 Kings", from: -560, to: -550, group: "history" },
	{ name: "Haggai", from: -520, to: -520, group: "prophets" },
	{ name: "Zechariah", from: -520, to: -480, group: "prophets" },
	{
		name: "Joel",
		from: -500,
		to: -400,
		group: "prophets",
		note: "Date uncertain.",
	},
	{ name: "Esther", from: -470, to: -400, group: "history" },
	{ name: "1–2 Chronicles", from: -450, to: -400, group: "history" },
	{ name: "Ezra", from: -440, to: -430, group: "history" },
	{ name: "Malachi", from: -440, to: -430, group: "prophets" },
	{ name: "Nehemiah", from: -430, to: -420, group: "history" },
	{ name: "Tobit", from: -250, to: -200, group: "deutero" },
	{ name: "Sirach", from: -190, to: -175, group: "deutero" },
	{ name: "Judith", from: -150, to: -100, group: "deutero" },
	{ name: "1 Esdras", from: -150, to: -100, group: "deutero" },
	{ name: "2 Maccabees", from: -124, to: -100, group: "deutero" },
	{ name: "1 Maccabees", from: -110, to: -100, group: "deutero" },
	{ name: "3 Maccabees", from: -100, to: -50, group: "deutero" },
	{ name: "Wisdom", from: -50, to: -30, group: "deutero" },
	{ name: "James", from: 45, to: 62, group: "nt" },
	{ name: "Paul’s letters", from: 48, to: 64, group: "nt" },
	{ name: "Mark", from: 55, to: 70, group: "nt" },
	{ name: "Hebrews, 1 Peter", from: 60, to: 70, group: "nt" },
	{
		name: "Matthew, Luke, Acts",
		from: 60,
		to: 85,
		group: "nt",
		note: "Dates debated; many scholars put them after 70.",
	},
];

/** Written after AD 70, past the end of the timeline. */
export const LATER_BOOKS = "John, 1–3 John, Jude, 2 Peter and Revelation";

export const BOOK_GROUPS: Record<BookGroup, { name: string; color: string }> = {
	law: { name: "Law", color: "#c58a5c" },
	history: { name: "History", color: "#b7a66e" },
	wisdom: { name: "Wisdom and poetry", color: "#9b90bd" },
	prophets: { name: "Prophets", color: "#8fb09d" },
	deutero: { name: "Deuterocanon", color: "#c9a198" },
	nt: { name: "New Testament", color: "#7fa3bd" },
};

/** The people's own line, up to the split. */
export const PEOPLE: Strand[] = [
	{ from: -2000, to: -1870, label: "Patriarchs" },
	{ from: -1870, to: -1300, label: "In Egypt" },
	{ from: -1300, to: -1260, label: "Wilderness" },
	{ from: -1260, to: -1050, label: "Judges" },
	{ from: -1050, to: -930, label: "United kingdom" },
];
export const NORTH: Strand = { from: -930, to: -722, label: "Israel (north)" };
export const SAMARITANS: Strand = {
	from: -722,
	to: 70,
	label: "Samaritans",
	dashed: true,
};
/** Judah and what follows it, on the main line. */
export const JUDAH: Strand[] = [
	{ from: -930, to: -586, label: "Kingdom of Judah" },
	{ from: -586, to: -538, label: "Exile", dashed: true },
	{ from: -538, to: -332, label: "Yehud, a Persian province" },
	{ from: -332, to: -167, label: "Greek rule" },
	{ from: -167, to: -63, label: "Hasmoneans" },
	{ from: -63, to: -4, label: "Herod" },
	{ from: -4, to: 70, label: "Roman Judea" },
];
export const DIASPORA: Strand = {
	from: -586,
	to: 70,
	label: "Diaspora",
	dashed: true,
};

export const POWERS: Power[] = [
	{ from: -2050, to: -1650, label: "Egypt, Middle Kingdom", tone: 3 },
	{ from: -1550, to: -1070, label: "Egypt, New Kingdom", tone: 3 },
	{ from: -911, to: -612, label: "Assyria", tone: 5 },
	{ from: -612, to: -539, label: "Babylon", tone: 2 },
	{ from: -539, to: -332, label: "Persia", tone: 4 },
	{ from: -332, to: -63, label: "Greek kingdoms", tone: 6 },
	{ from: -63, to: 70, label: "Rome", tone: 0 },
];

export const HISTORY_ERAS: HistoryEra[] = [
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
			"Israel in the north falls to Assyria; Judah in the south falls to Babylon.",
	},
	{
		id: "exile",
		name: "Exile and return",
		from: -586,
		to: -332,
		summary: "Exile in Babylon, return under Persia, and a second temple.",
	},
	{
		id: "greek",
		name: "Greek rule and the Maccabees",
		from: -332,
		to: -63,
		summary:
			"Alexander’s heirs rule, the Maccabees revolt, and Judea is free again.",
	},
	{
		id: "rome",
		name: "Rome",
		from: -63,
		to: 70,
		summary: "Herod, Jesus and the apostles, and the fall of the temple.",
	},
];
