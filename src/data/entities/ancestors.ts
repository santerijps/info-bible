import type { Entity, Kin, Profile } from "../types.ts";

/*
 * The names of Luke 3:23-38 that Matthew's genealogy does not have, from Heli
 * back to Adam. Several names come twice, in different generations, so each
 * is tied to its own verse.
 */

const FATHERS =
	"Sunday of the Holy Fathers, the Sunday before Nativity, with all the ancestors of Christ";
const FOREFATHERS =
	"Sunday of the Holy Forefathers, two Sundays before Nativity";

/** Someone of whom Luke gives only the name. */
const unknown: [
	id: string,
	name: string,
	verse: number,
	father: Kin,
	son: Kin,
][] = [
	["matthat-1", "Matthat", 24, "levi-1", "heli"],
	["levi-1", "Levi", 24, "melchi-1", "matthat-1"],
	["melchi-1", "Melchi", 24, "jannai", "levi-1"],
	["jannai", "Jannai", 24, "joseph-1", "melchi-1"],
	["joseph-1", "Joseph", 24, "mattathias-1", "jannai"],
	["mattathias-1", "Mattathias", 25, "amos-ancestor", "joseph-1"],
	["amos-ancestor", "Amos", 25, "nahum-ancestor", "mattathias-1"],
	["nahum-ancestor", "Nahum", 25, "esli", "amos-ancestor"],
	["esli", "Esli", 25, "naggai", "nahum-ancestor"],
	["naggai", "Naggai", 25, "maath", "esli"],
	["maath", "Maath", 26, "mattathias-2", "naggai"],
	["mattathias-2", "Mattathias", 26, "semein", "maath"],
	["semein", "Semein", 26, "joseph-2", "mattathias-2"],
	["joseph-2", "Joseph", 26, "judah-1", "semein"],
	["judah-1", "Judah", 26, "joanan", "joseph-2"],
	["joanan", "Joanan", 27, "rhesa", "judah-1"],
	["rhesa", "Rhesa", 27, "zerubbabel", "joanan"],
	["melchi-2", "Melchi", 28, "addi", "neri"],
	["addi", "Addi", 28, "cosam", "melchi-2"],
	["cosam", "Cosam", 28, "elmodam", "addi"],
	["elmodam", "Elmodam", 28, "er", "cosam"],
	["er", "Er", 28, "jose", "elmodam"],
	["jose", "Jose", 29, "eliezer", "er"],
	["eliezer", "Eliezer", 29, "jorim", "jose"],
	["jorim", "Jorim", 29, "matthat-2", "eliezer"],
	["matthat-2", "Matthat", 29, "levi-2", "jorim"],
	["levi-2", "Levi", 29, "simeon-ancestor", "matthat-2"],
	["simeon-ancestor", "Simeon", 30, "judah-2", "levi-2"],
	["judah-2", "Judah", 30, "joseph-3", "simeon-ancestor"],
	["joseph-3", "Joseph", 30, "jonan", "judah-2"],
	["jonan", "Jonan", 30, "eliakim-ancestor", "joseph-3"],
	["eliakim-ancestor", "Eliakim", 30, "melea", "jonan"],
	["melea", "Melea", 31, "menan", "eliakim-ancestor"],
	["menan", "Menan", 31, "mattatha", "melea"],
	["mattatha", "Mattatha", 31, "nathan", "menan"],
];

/** Which stretch of history the unknown names fall in. */
const eraOf = (verse: number) =>
	verse <= 27
		? { lived: "After the exile", era: "Exile and return, or later" }
		: {
				lived: "Between David and the exile",
				era: "Two kingdoms: Israel and Judah",
			};

const genesis = (
	id: string,
	name: string,
	verse: number,
	summary: string,
	profile: Profile,
): Entity => ({
	id,
	name,
	kind: "person",
	summary,
	aliases: [name],
	scope: `Luke 3:${verse}`,
	profile: {
		dating: "The Bible gives no dates that history can check.",
		feast: FOREFATHERS,
		...profile,
	},
});

const BEFORE_FLOOD = {
	lived: "Before the flood",
	era: "From Adam to Noah",
};
const AFTER_FLOOD = {
	lived: "Between Noah and Abraham",
	era: "From Noah to Abraham",
};

export const ancestors: Entity[] = [
	{
		id: "heli",
		name: "Heli",
		kind: "person",
		summary:
			"Named as Joseph’s father in Luke’s genealogy, where Matthew names Jacob. An old explanation, from Julius Africanus, is that the two were half-brothers: Heli died childless and Jacob raised up a son for him by his widow.",
		scope: "Luke 3:23",
		profile: {
			lived: "1st century BC",
			dating: "Not recorded; estimated from the number of generations.",
			era: "Herod and the Roman prefects",
			people: "Jewish",
			tribe: "Judah, of the house of David",
			parents: ["matthat-1"],
			children: ["joseph"],
			feast: FATHERS,
		},
	},
	...unknown.map(([id, name, verse, father, son]): Entity => ({
		id,
		name,
		kind: "person",
		summary:
			"An ancestor of Joseph, Mary’s husband, known only from Luke’s genealogy of Jesus.",
		aliases: [name],
		scope: `Luke 3:${verse}`,
		profile: {
			...eraOf(verse),
			dating: "Not recorded; estimated from the number of generations.",
			tribe: "Judah",
			parents: [father],
			children: [son],
			feast: FATHERS,
		},
	})),
	{
		id: "neri",
		name: "Neri",
		kind: "person",
		summary:
			"Father of Shealtiel in Luke’s genealogy, where Matthew has King Jechoniah. Perhaps Shealtiel was Neri’s son by birth and Jechoniah’s heir in law, or the other way round.",
		scope: "Luke 3:27",
		profile: {
			lived: "c. 600s BC",
			era: "Two kingdoms: Israel and Judah",
			tribe: "Judah",
			parents: ["melchi-2"],
			children: ["shealtiel"],
			feast: FATHERS,
		},
	},
	{
		id: "nathan",
		name: "Nathan",
		kind: "person",
		summary:
			"A son of David and Bathsheba, born in Jerusalem. Luke traces Jesus’ line through him; Matthew traces it through his brother, King Solomon.",
		scope: "Luke 3:31",
		profile: {
			lived: "c. 900s BC",
			era: "The united kingdom",
			people: "Israelite",
			tribe: "Judah",
			home: "Jerusalem",
			parents: ["david", "Bathsheba"],
			siblings: ["solomon", ["Absalom", "half-brother"]],
			children: ["mattatha"],
			knownFor: ["Not the prophet Nathan who rebuked David"],
			scripture: ["2 Samuel 5:14", "1 Chronicles 3:5", "Zechariah 12:12"],
			feast: FATHERS,
		},
	},
	genesis(
		"terah",
		"Terah",
		34,
		"Father of Abraham. He set out with his family from Ur for Canaan, but settled on the way at Haran and died there.",
		{
			lived: "c. 2000s BC",
			dating: "Traditional dating; historians disagree.",
			era: "The patriarchs",
			home: "Ur, then Haran",
			died: { where: "haran" },
			parents: ["nahor"],
			children: [
				"abraham",
				["Nahor", "named after his grandfather"],
				"Haran",
			],
			scripture: ["Genesis 11:24–32", "Joshua 24:2"],
		},
	),
	genesis(
		"nahor",
		"Nahor",
		34,
		"Father of Terah and grandfather of Abraham, who had a brother of the same name.",
		{
			...AFTER_FLOOD,
			parents: ["serug"],
			children: ["terah"],
			scripture: ["Genesis 11:22–25"],
		},
	),
	genesis(
		"serug",
		"Serug",
		35,
		"Great-grandfather of Abraham, in the line of Shem.",
		{
			...AFTER_FLOOD,
			parents: ["reu"],
			children: ["nahor"],
			scripture: ["Genesis 11:20–23"],
		},
	),
	genesis(
		"reu",
		"Reu",
		35,
		"Son of Peleg, in the line from Shem to Abraham.",
		{
			...AFTER_FLOOD,
			parents: ["peleg"],
			children: ["serug"],
			scripture: ["Genesis 11:18–21"],
		},
	),
	genesis(
		"peleg",
		"Peleg",
		35,
		"Son of Eber. His name sounds like the Hebrew for ‘divide’, for ‘in his days the earth was divided’.",
		{
			...AFTER_FLOOD,
			parents: ["eber"],
			siblings: ["Joktan"],
			children: ["reu"],
			scripture: ["Genesis 10:25", "Genesis 11:16–19"],
		},
	),
	genesis(
		"eber",
		"Eber",
		35,
		"Great-grandson of Shem. The word ‘Hebrew’ has often been traced to his name.",
		{
			...AFTER_FLOOD,
			parents: ["shelah"],
			children: ["peleg", "Joktan"],
			scripture: ["Genesis 10:21–25", "Genesis 11:14–17"],
		},
	),
	genesis(
		"shelah",
		"Shelah",
		35,
		"Father of Eber, in the line from Shem to Abraham.",
		{
			...AFTER_FLOOD,
			parents: [["cainan-2", "in Luke and the Greek Genesis"]],
			children: ["eber"],
			scripture: ["Genesis 11:12–15"],
		},
	),
	genesis(
		"cainan-2",
		"Cainan",
		36,
		"Son of Arphaxad. Luke names him, as the Greek Old Testament does; the Hebrew text of Genesis goes straight from Arphaxad to Shelah.",
		{
			...AFTER_FLOOD,
			parents: ["arphaxad"],
			children: ["shelah"],
			scripture: ["Genesis 11:12–13, in the Greek"],
		},
	),
	genesis(
		"arphaxad",
		"Arphaxad",
		36,
		"Son of Shem, born two years after the flood.",
		{
			...AFTER_FLOOD,
			parents: ["shem"],
			children: ["cainan-2"],
			scripture: ["Genesis 10:22", "Genesis 11:10–13"],
		},
	),
	genesis(
		"shem",
		"Shem",
		36,
		"Son of Noah who came through the flood in the ark. Abraham’s family descends from him, and the word ‘Semitic’ comes from his name.",
		{
			lived: "Before Abraham",
			era: "Noah and the flood",
			parents: ["noah"],
			siblings: ["Ham", "Japheth"],
			children: ["arphaxad", ["Elam", "and three more sons"]],
			scripture: ["Genesis 6:10", "Genesis 9:18–27", "Genesis 11:10–11"],
		},
	),
	genesis(
		"lamech",
		"Lamech",
		36,
		"Father of Noah, whom he named in hope of comfort from the toil of the cursed ground.",
		{
			...BEFORE_FLOOD,
			parents: ["methuselah"],
			children: ["noah"],
			scripture: ["Genesis 5:25–31"],
		},
	),
	genesis(
		"methuselah",
		"Methuselah",
		37,
		"Son of Enoch and grandfather of Noah, given the longest life in the Bible: 969 years.",
		{
			...BEFORE_FLOOD,
			parents: ["enoch"],
			children: ["lamech"],
			scripture: ["Genesis 5:21–27"],
		},
	),
	genesis(
		"enoch",
		"Enoch",
		37,
		"One who ‘walked with God, and was not found, for God took him’: with Elijah, one of two in the Old Testament taken up without dying.",
		{
			...BEFORE_FLOOD,
			parents: ["jared"],
			children: ["methuselah"],
			scripture: ["Genesis 5:18–24", "Hebrews 11:5", "Jude 14–15"],
		},
	),
	genesis(
		"jared",
		"Jared",
		37,
		"Father of Enoch, in the line from Seth to Noah.",
		{
			...BEFORE_FLOOD,
			parents: ["mahalaleel"],
			children: ["enoch"],
			scripture: ["Genesis 5:15–20"],
		},
	),
	genesis(
		"mahalaleel",
		"Mahalaleel",
		37,
		"Son of Cainan, in the line from Seth to Noah.",
		{
			...BEFORE_FLOOD,
			parents: ["cainan-1"],
			children: ["jared"],
			scripture: ["Genesis 5:12–17"],
		},
	),
	genesis(
		"cainan-1",
		"Cainan",
		37,
		"Son of Enos and great-grandson of Adam, called Kenan in many Bibles.",
		{
			...BEFORE_FLOOD,
			otherNames: "Kenan",
			parents: ["enos"],
			children: ["mahalaleel"],
			scripture: ["Genesis 5:9–14"],
		},
	),
	genesis(
		"enos",
		"Enos",
		38,
		"Son of Seth, in whose time ‘men began to call on the LORD’s name’.",
		{
			...BEFORE_FLOOD,
			otherNames: "Enosh",
			parents: ["seth"],
			children: ["cainan-1"],
			scripture: ["Genesis 4:26", "Genesis 5:6–11"],
		},
	),
	genesis(
		"seth",
		"Seth",
		38,
		"Third son of Adam and Eve, born after Cain killed Abel. The line to Noah, and so to all people, runs through him.",
		{
			...BEFORE_FLOOD,
			parents: ["adam", "Eve"],
			siblings: ["Cain", "abel"],
			children: ["enos"],
			scripture: ["Genesis 4:25–26", "Genesis 5:3–8"],
		},
	),
	genesis(
		"adam",
		"Adam",
		38,
		"The first man, made by God from the dust of the ground in his own image. Luke takes Jesus’ line back to him, and so to all humankind; Paul calls Christ ‘the last Adam’.",
		{
			...BEFORE_FLOOD,
			meaning: "Hebrew for ‘man’, close to adamah, ‘ground’",
			home: "The garden of Eden, then east of it",
			spouses: ["Eve"],
			children: ["Cain", "abel", "seth"],
			knownFor: [
				"Named the animals and tended the garden",
				"Ate from the forbidden tree with Eve and was sent out of Eden",
			],
			scripture: [
				"Genesis 1–5",
				"Romans 5:12–21",
				"1 Corinthians 15:21–49",
			],
		},
	),
];
