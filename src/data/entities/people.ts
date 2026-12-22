import type { Entity } from "../types.ts";
import { ancestors } from "./ancestors.ts";
import { profiles } from "./profiles.ts";

/** How the Lord's ‘brothers’ are understood; shown on each of them. */
const BROTHERS =
	"The word can mean any close kinsman. Orthodox tradition holds they were sons of Joseph from an earlier marriage; others hold they were cousins, or later children of Mary.";

/** Those of Matthew's genealogy who are in Luke's too (3:23-38). */
const IN_LUKE = new Set([
	"perez",
	"hezron",
	"ram",
	"amminadab",
	"nahshon",
	"salmon",
	"boaz",
	"obed",
	"jesse",
	"shealtiel",
	"zerubbabel",
]);

/** Genealogy of Matthew 1:1-17, in order, with a line each. */
const lineage: [
	id: string,
	name: string,
	summary: string,
	aliases?: string[],
][] = [
	[
		"perez",
		"Perez",
		"Son of Judah and Tamar, twin brother of Zerah. The royal line of David descends from him.",
	],
	["zerah", "Zerah", "Twin brother of Perez, son of Judah and Tamar."],
	[
		"hezron",
		"Hezron",
		"Son of Perez, one of the clan heads of the tribe of Judah who went down to Egypt with Jacob.",
	],
	[
		"ram",
		"Ram",
		"Son of Hezron, an ancestor of David known only from the genealogies. Luke spells his name Aram.",
		["Ram", "Aram"],
	],
	[
		"amminadab",
		"Amminadab",
		"Son of Ram. His daughter Elisheba married Aaron, Moses' brother.",
	],
	[
		"nahshon",
		"Nahshon",
		"Son of Amminadab and leader of the tribe of Judah during the wilderness years after the Exodus.",
	],
	[
		"salmon",
		"Salmon",
		"Son of Nahshon and, in Matthew, husband of Rahab of Jericho.",
	],
	[
		"boaz",
		"Boaz",
		"A landowner of Bethlehem who married Ruth the Moabite; great-grandfather of David.",
	],
	["obed", "Obed", "Son of Boaz and Ruth, and grandfather of King David."],
	[
		"jesse",
		"Jesse",
		"A man of Bethlehem, father of King David. 'The root of Jesse' became a name for the coming Messiah.",
	],
	[
		"rehoboam",
		"Rehoboam",
		"Son of Solomon. Under him the kingdom split: the north became Israel, and he kept only Judah. Reigned c. 930–913 BC.",
	],
	[
		"abijah",
		"Abijah",
		"King of Judah, son of Rehoboam. Reigned c. 913–910 BC.",
	],
	[
		"asa",
		"Asa",
		"King of Judah, remembered for removing idols. Reigned c. 910–869 BC.",
	],
	[
		"jehoshaphat",
		"Jehoshaphat",
		"King of Judah, son of Asa, known for reforms and for allying with Ahab of Israel. Reigned c. 870–848 BC.",
	],
	[
		"joram",
		"Joram",
		"King of Judah (also called Jehoram), son of Jehoshaphat. Reigned c. 848–841 BC. Matthew skips three kings after him.",
	],
	[
		"uzziah",
		"Uzziah",
		"King of Judah (also called Azariah) with a long, prosperous reign, c. 792–740 BC. Isaiah's call came 'in the year King Uzziah died'.",
	],
	[
		"jotham",
		"Jotham",
		"King of Judah, son of Uzziah. Reigned c. 750–732 BC.",
	],
	[
		"ahaz",
		"Ahaz",
		"King of Judah who turned to Assyria for help. Isaiah's 'virgin shall conceive' sign (quoted in Matthew 1:23) was first given to him.",
	],
	[
		"hezekiah",
		"Hezekiah",
		"King of Judah who reformed worship and survived the Assyrian siege of Jerusalem in 701 BC.",
	],
	[
		"manasseh",
		"Manasseh",
		"King of Judah, son of Hezekiah, with the longest reign (c. 697–642 BC); remembered for idolatry.",
	],
	[
		"amon",
		"Amon",
		"King of Judah, son of Manasseh, assassinated after two years (c. 642–640 BC).",
	],
	[
		"josiah",
		"Josiah",
		"King of Judah who renewed the covenant after the Book of the Law was found in the temple. Died in battle in 609 BC.",
	],
	[
		"jechoniah",
		"Jechoniah",
		"King of Judah (also called Jehoiachin) taken captive to Babylon in 597 BC after reigning three months.",
	],
	[
		"shealtiel",
		"Shealtiel",
		"Son of Jechoniah, born in exile in Babylon. Luke calls him a son of Neri.",
	],
	[
		"zerubbabel",
		"Zerubbabel",
		"Grandson of King Jechoniah. He led exiles back from Babylon and governed Judah while the Second Temple was built (completed 516 BC).",
	],
	[
		"abiud",
		"Abiud",
		"A descendant of Zerubbabel, known only from Matthew's genealogy.",
	],
	[
		"eliakim",
		"Eliakim",
		"A descendant of Zerubbabel, known only from Matthew's genealogy.",
	],
	[
		"azor",
		"Azor",
		"An ancestor of Joseph, known only from Matthew's genealogy.",
	],
	[
		"zadok-gen",
		"Zadok",
		"An ancestor of Joseph, known only from Matthew's genealogy (not the priest Zadok of David's time).",
	],
	[
		"achim",
		"Achim",
		"An ancestor of Joseph, known only from Matthew's genealogy.",
	],
	[
		"eliud",
		"Eliud",
		"An ancestor of Joseph, known only from Matthew's genealogy.",
	],
	[
		"eleazar",
		"Eleazar",
		"Great-grandfather of Joseph, known only from Matthew's genealogy.",
	],
	["matthan", "Matthan", "Grandfather of Joseph, Mary's husband."],
];

const base: Entity[] = [
	{
		id: "jesus",
		name: "Jesus",
		kind: "person",
		summary:
			"Jesus of Nazareth, whom all four Gospels proclaim: the Messiah, son of David and Son of God, who taught, healed, was crucified under Pontius Pilate and rose from the dead.",
		aliases: ["Jesus"],
		placeId: "nazareth",
	},
	{
		id: "god",
		name: "God",
		kind: "person",
		summary:
			"The God of Israel, creator of heaven and earth. Jesus often calls him ‘your Father in heaven’, and Matthew often says ‘heaven’ where other writers say ‘God’.",
		aliases: ["God", "God’s", "Father", "Father’s", "Most High"],
		except: "Luke 15:11-32, 16:24-30",
	},
	{
		id: "holy-spirit",
		name: "Holy Spirit",
		kind: "person",
		summary:
			"The Spirit of God, by whom Mary conceived, and who came on Jesus at his baptism like a dove. In John, Jesus promises to send the Spirit as the Counselor, and Matthew ends with baptism in the name of the Father, the Son and the Holy Spirit.",
		aliases: ["Holy Spirit", "Spirit of God", "Spirit"],
	},

	// Patriarchs and figures of Israel's past
	{
		id: "abraham",
		name: "Abraham",
		kind: "person",
		summary:
			"Father of the Jewish people. God called him from Mesopotamia to Canaan and promised that all nations would be blessed through his offspring. Matthew's genealogy begins with him.",
		placeId: "hebron",
	},
	{
		id: "isaac",
		name: "Isaac",
		kind: "person",
		summary:
			"Son of Abraham and Sarah, born in their old age; father of Jacob and Esau.",
	},
	{
		id: "jacob",
		name: "Jacob",
		kind: "person",
		summary:
			"Son of Isaac, renamed Israel. His twelve sons gave their names to the twelve tribes.",
		aliases: ["Jacob"],
		scope: "Matthew 1:2, 8:11, 22:32; Mark 12:26; Luke 1:33, 3:34, 13:28, 20:37; John 4:5-12",
	},
	{
		id: "jacob-joseph",
		name: "Jacob, father of Joseph",
		kind: "person",
		summary:
			"Father of Joseph, Mary's husband, in Matthew's genealogy. Luke names Joseph's father as Heli.",
		aliases: ["Jacob"],
		scope: "Matthew 1:15-16",
	},
	{
		id: "judah",
		name: "Judah",
		kind: "person",
		summary:
			"Fourth son of Jacob. His tribe gave its name to the kingdom of Judah, to Judea, and to the word ‘Jew’. Kings David and Solomon came from it.",
		aliases: ["Judah"],
		scope: "Matthew 1:2-3; Luke 3:33",
	},
	{
		id: "tamar",
		name: "Tamar",
		kind: "person",
		summary:
			"Daughter-in-law of Judah who bore him the twins Perez and Zerah (Genesis 38). The first of four women Matthew names in the genealogy.",
	},
	{
		id: "rahab",
		name: "Rahab",
		kind: "person",
		summary:
			"A Canaanite woman of Jericho who sheltered Israel's spies and was spared when the city fell. Matthew names her as Boaz's mother.",
		placeId: "jericho",
	},
	{
		id: "ruth",
		name: "Ruth",
		kind: "person",
		summary:
			"A Moabite widow who stayed loyal to her Israelite mother-in-law Naomi, married Boaz, and became David's great-grandmother.",
		placeId: "bethlehem",
	},
	{
		id: "david",
		name: "David",
		kind: "person",
		summary:
			"Shepherd from Bethlehem who became Israel's greatest king, c. 1010–970 BC. God promised him an everlasting dynasty, so the Messiah was expected as ‘son of David’.",
		facts: [
			["Reigned", "c. 1010–970 BC"],
			["Capital", "Hebron, then Jerusalem"],
		],
		aliases: ["David"],
		placeId: "jerusalem",
	},
	{
		id: "solomon",
		name: "Solomon",
		kind: "person",
		summary:
			"Son of David and Bathsheba, king c. 970–930 BC, famed for his wisdom and wealth. He built the first temple in Jerusalem.",
		placeId: "jerusalem",
	},
	{
		id: "uriah",
		name: "Uriah",
		kind: "person",
		summary:
			"A Hittite soldier in David's army. David took his wife Bathsheba and had him killed; Matthew calls her ‘her who had been Uriah's wife’.",
		aliases: ["Uriah"],
	},
	...lineage.map(([id, name, summary, aliases]): Entity => ({
		id,
		name,
		kind: "person",
		summary,
		...(aliases ? { aliases } : {}),
		scope: IN_LUKE.has(id)
			? "Matthew 1:1-17; Luke 3:23-38"
			: "Matthew 1:1-17",
		...(id === "zadok-gen" ? { aliases: ["Zadok"] } : {}),
	})),
	{
		id: "abel",
		name: "Abel",
		kind: "person",
		summary:
			"Second son of Adam and Eve, killed by his brother Cain: the first murder in the Bible, and the first righteous blood Jesus names.",
	},
	{
		id: "noah",
		name: "Noah",
		kind: "person",
		summary:
			"The righteous man who built the ark and survived the flood with his family. Jesus compares his coming to ‘the days of Noah’.",
	},
	{
		id: "moses",
		name: "Moses",
		kind: "person",
		summary:
			"The prophet who led Israel out of Egypt and received the Law at Mount Sinai. ‘Moses’ often stands for the Law itself.",
		aliases: ["Moses", "Moses’"],
	},
	{
		id: "elijah",
		name: "Elijah",
		kind: "person",
		summary:
			"A prophet of the northern kingdom of Israel in the 800s BC who was taken up to heaven alive. Malachi promised he would return before the Day of the LORD; Jesus says John the Baptizer is that Elijah.",
	},
	{
		id: "isaiah",
		name: "Isaiah",
		kind: "person",
		summary:
			"A prophet in Jerusalem in the 700s BC. Matthew quotes his book more than any other prophet's.",
	},
	{
		id: "jeremiah",
		name: "Jeremiah",
		kind: "person",
		summary:
			"A prophet in Jerusalem who warned of, and lived through, the Babylonian destruction of the city in 586 BC.",
	},
	{
		id: "daniel",
		name: "Daniel",
		kind: "person",
		summary:
			"A Judean exile at the court of Babylon. His book speaks of ‘the abomination of desolation’ and of ‘one like a son of man’.",
	},
	{
		id: "jonah",
		name: "Jonah",
		kind: "person",
		summary:
			"A prophet sent to Nineveh who spent three days in the belly of a great fish. Jesus uses this ‘sign of Jonah’ for his own death and rising.",
		aliases: ["Jonah"],
		placeId: "nineveh",
	},
	{
		id: "rachel",
		name: "Rachel",
		kind: "person",
		summary:
			"Jacob's beloved wife, mother of Joseph and Benjamin, buried near Bethlehem. Jeremiah pictured her weeping for her exiled children.",
		placeId: "ramah",
	},
	{
		id: "queen-south",
		name: "Queen of the South",
		kind: "person",
		summary:
			"The Queen of Sheba, who travelled far to hear Solomon's wisdom (1 Kings 10). Sheba was probably in southern Arabia.",
		aliases: ["Queen of the South"],
	},
	{
		id: "zachariah",
		name: "Zachariah son of Barachiah",
		kind: "person",
		summary:
			"A prophet murdered in the temple court. Probably the Zechariah stoned in 2 Chronicles 24, the last murder in the Hebrew Bible's order, as Abel was the first.",
		aliases: ["Zachariah"],
	},
	{
		id: "barachiah",
		name: "Barachiah",
		kind: "person",
		summary: "Father of the Zachariah whose murder Jesus mentions.",
	},

	// Jesus' family
	{
		id: "joseph",
		name: "Joseph",
		kind: "person",
		summary:
			"A descendant of David, betrothed to Mary, and the guardian of Jesus. A craftsman of Nazareth; Matthew tells the birth story from his side. Orthodox Christians call him Joseph the Betrothed.",
		aliases: ["Joseph"],
		scope: "Matthew 1:16-2:23; Luke 1:26-2:52, 3:23, 4:22; John 1:45, 6:42",
		placeId: "nazareth",
	},
	{
		id: "mary",
		name: "Mary",
		kind: "person",
		summary:
			"The Virgin Mary, mother of Jesus, from Nazareth in Galilee. She was betrothed to Joseph when she conceived by the Holy Spirit. Orthodox and Catholic Christians honour her as the Theotokos, ‘the one who gave birth to God’.",
		aliases: ["Mary"],
		scope: "Matthew 1:16-2:23, 13:55; Mark 6:3; Luke 1:26-2:52",
		placeId: "nazareth",
	},
	{
		id: "james-brother",
		name: "James, brother of the Lord",
		kind: "person",
		summary:
			"Called a brother of Jesus. He later led the church in Jerusalem and was martyred there c. AD 62; traditionally the author of the Letter of James.",
		facts: [["‘Brothers’", BROTHERS]],
		aliases: ["James"],
		scope: "Matthew 13:55; Mark 6:3",
	},
	{
		id: "joses",
		name: "Joses",
		kind: "person",
		summary:
			"Called a brother of Jesus. A Joses also appears as the son of one of the Marys at the cross; they may be the same man.",
		facts: [["‘Brothers’", BROTHERS]],
		aliases: ["Joses"],
	},
	{
		id: "simon-brother",
		name: "Simon, brother of the Lord",
		kind: "person",
		summary:
			"One of the four ‘brothers’ of Jesus named by the people of Nazareth. Nothing more is known of him for certain.",
		facts: [["‘Brothers’", BROTHERS]],
		aliases: ["Simon"],
		scope: "Matthew 13:55; Mark 6:3",
	},
	{
		id: "judas-brother",
		name: "Jude, brother of the Lord",
		kind: "person",
		summary:
			"Called a brother of Jesus; traditionally the author of the Letter of Jude.",
		facts: [["‘Brothers’", BROTHERS]],
		aliases: ["Judas", "Judah"],
		scope: "Matthew 13:55; Mark 6:3",
	},

	// The Twelve and other followers
	{
		id: "peter",
		name: "Peter",
		kind: "person",
		summary:
			"Simon son of Jonah, a fisherman of Capernaum and the first apostle called. Jesus named him Peter (‘rock’). He confessed Jesus as the Christ, then denied him three times.",
		aliases: [
			"Peter",
			"Peter’s",
			"Simon",
			"Simon Peter",
			"Simon Bar Jonah",
			"Bar Jonah",
			"Cephas",
		],
		placeId: "capernaum",
	},
	{
		id: "andrew",
		name: "Andrew",
		kind: "person",
		summary:
			"Peter's brother, a fisherman, among the first four disciples Jesus called by the Sea of Galilee.",
	},
	{
		id: "james-zebedee",
		name: "James son of Zebedee",
		kind: "person",
		summary:
			"A fisherman, brother of John, one of the inner three with Peter. Executed by Herod Agrippa I c. AD 44, the first apostle to die for his faith.",
		aliases: ["James"],
		scope: "Matthew 4:21, 10:2, 17:1; Mark 1:19, 1:29, 3:17, 5:37, 9:2, 10:35, 10:41, 13:3, 14:33; Luke 5:10, 6:14, 8:51, 9:28, 9:54",
	},
	{
		id: "john-zebedee",
		name: "John son of Zebedee",
		kind: "person",
		summary:
			"A fisherman, brother of James, one of the inner three disciples. By tradition ‘the disciple whom Jesus loved’, who wrote the Gospel and Letters of John.",
		aliases: ["John"],
		scope: "Matthew 4:21, 10:2, 17:1; Mark 1:19, 1:29, 3:17, 5:37, 9:2, 9:38, 10:35, 10:41, 13:3, 14:33; Luke 5:10, 6:14, 8:51, 9:28, 9:49, 9:54, 22:8",
	},
	{
		id: "zebedee",
		name: "Zebedee",
		kind: "person",
		summary:
			"A Galilean fisherman, father of the apostles James and John, who was mending nets with them when Jesus called them.",
	},
	{
		id: "zebedee-wife",
		name: "Mother of Zebedee's sons",
		kind: "person",
		summary:
			"Wife of Zebedee who asked Jesus for places of honour for her sons, and later watched the crucifixion. Often identified with Salome (Mark 15:40).",
		aliases: ["mother of the sons of Zebedee"],
	},
	{
		id: "philip",
		name: "Philip",
		kind: "person",
		summary:
			"One of the twelve apostles. John's Gospel says he came from Bethsaida.",
		aliases: ["Philip"],
		scope: "Matthew 10:3; Mark 3:18; Luke 6:14; John 1-21",
	},
	{
		id: "bartholomew",
		name: "Bartholomew",
		kind: "person",
		summary:
			"One of the twelve apostles; his name means ‘son of Talmai’. Often identified with Nathanael in John's Gospel.",
	},
	{
		id: "thomas",
		name: "Thomas",
		kind: "person",
		summary:
			"One of the twelve apostles, also called Didymus (‘twin’); in John's Gospel the one who doubted.",
		aliases: ["Thomas", "Didymus"],
	},
	{
		id: "matthew",
		name: "Matthew",
		kind: "person",
		summary:
			"A tax collector at Capernaum whom Jesus called to follow him; one of the twelve. Mark and Luke call him Levi. Early tradition names him as the author of the Gospel of Matthew.",
		aliases: ["Matthew", ["Levi", "Mark 2:14; Luke 5:27-29"]],
		placeId: "capernaum",
	},
	{
		id: "james-alphaeus",
		name: "James son of Alphaeus",
		kind: "person",
		summary: "One of the twelve apostles, otherwise little known.",
		aliases: ["James"],
		scope: "Matthew 10:3; Mark 3:18; Luke 6:15",
	},
	{
		id: "alphaeus",
		name: "Alphaeus",
		kind: "person",
		summary:
			"Father of the apostle James. Mark gives the same name to the father of Levi (Matthew), perhaps another man.",
	},
	{
		id: "thaddaeus",
		name: "Thaddaeus",
		kind: "person",
		summary:
			"One of the twelve apostles, also called Lebbaeus. Luke seems to call him ‘Judas son of James’.",
		aliases: [
			"Thaddaeus",
			"Lebbaeus",
			"Judas the son of James",
			["Judas", "John 14:22"],
		],
	},
	{
		id: "simon-zealot",
		name: "Simon the Zealot",
		kind: "person",
		summary:
			"One of the twelve apostles. ‘Zealot’ may mean he had been zealous for the Law, or linked with those who resisted Rome.",
		aliases: ["Simon"],
		scope: "Matthew 10:4; Mark 3:18; Luke 6:15",
	},
	{
		id: "judas-iscariot",
		name: "Judas Iscariot",
		kind: "person",
		summary:
			"One of the twelve, who betrayed Jesus to the chief priests for thirty pieces of silver and later hanged himself. ‘Iscariot’ may mean ‘man of Kerioth’.",
		aliases: ["Judas Iscariot", "Judas", "Iscariot"],
	},
	{
		id: "mary-magdalene",
		name: "Mary Magdalene",
		kind: "person",
		summary:
			"A follower of Jesus from Magdala on the Sea of Galilee. She watched the crucifixion and burial and was among the first to see the risen Jesus.",
		aliases: [
			"Mary Magdalene",
			"Magdalene",
			["Mary", "Luke 8:2; John 20:1-18"],
		],
		placeId: "magdala",
	},
	{
		id: "mary-james",
		name: "Mary, mother of James and Joses",
		kind: "person",
		summary:
			"One of the women from Galilee who followed Jesus, watched the crucifixion and came to the tomb. Matthew calls her ‘the other Mary’.",
		aliases: [
			"Mary the mother of James and Joses",
			"Mary the mother of James the less and of Joses",
			"Mary the mother of Joses",
			"Mary the mother of James",
			"other Mary",
			"Mary",
		],
		scope: "Matthew 27:56-28:1; Mark 15:40-16:1; Luke 24:10",
	},
	{
		id: "simon-leper",
		name: "Simon the leper",
		kind: "person",
		summary:
			"A man of Bethany in whose house a woman anointed Jesus with costly ointment. Perhaps healed by Jesus; otherwise unknown.",
		aliases: ["Simon"],
		scope: "Matthew 26:6; Mark 14:3",
		placeId: "bethany",
	},
	{
		id: "simon-cyrene",
		name: "Simon of Cyrene",
		kind: "person",
		summary:
			"A man from Cyrene in North Africa whom the soldiers forced to carry Jesus' cross. Mark names his sons, Alexander and Rufus.",
		aliases: ["Simon"],
		scope: "Matthew 27:32; Mark 15:21; Luke 23:26",
		placeId: "cyrene",
	},
	{
		id: "joseph-arimathaea",
		name: "Joseph of Arimathaea",
		kind: "person",
		summary:
			"A rich disciple who asked Pilate for Jesus' body and laid it in his own new rock-cut tomb.",
		aliases: ["Joseph"],
		scope: "Matthew 27:57-60; Mark 15:43-45; Luke 23:50; John 19:38",
		placeId: "arimathaea",
	},

	// John the Baptizer
	{
		id: "john-baptizer",
		name: "John the Baptizer",
		kind: "person",
		summary:
			"A prophet who preached repentance in the Judean wilderness and baptised in the Jordan, Jesus included. Herod Antipas imprisoned and beheaded him.",
		facts: [["Active", "c. AD 28–29"]],
		aliases: ["John the Baptizer", "John", "John’s"],
		placeId: "jordan-baptism",
	},

	// Rulers and officials
	{
		id: "herod-great",
		name: "Herod the Great",
		kind: "person",
		summary:
			"King of Judea under Rome, 37–4 BC: a brilliant builder (he rebuilt the temple) and a ruthless ruler who killed rivals in his own family. He died soon after Jesus' birth.",
		facts: [
			["Reigned", "37–4 BC"],
			["Title", "King of Judea, ‘friend of Rome’"],
		],
		aliases: ["Herod", "Herod’s", "King Herod"],
		scope: "Matthew 2:1-22; Luke 1:5",
		placeId: "jerusalem",
	},
	{
		id: "archelaus",
		name: "Archelaus",
		kind: "person",
		summary:
			"Son of Herod the Great who ruled Judea, Samaria and Idumea after him (4 BC–AD 6). He was so brutal that Rome removed him and governed Judea directly.",
		facts: [["Ruled", "4 BC – AD 6"]],
	},
	{
		id: "herod-antipas",
		name: "Herod Antipas",
		kind: "person",
		summary:
			"Son of Herod the Great, ‘tetrarch’ of Galilee and Perea from 4 BC to AD 39. He married his half-brother's wife Herodias and had John the Baptizer beheaded.",
		facts: [
			["Ruled", "4 BC – AD 39"],
			["Capital", "Sepphoris, then Tiberias"],
		],
		aliases: ["Herod", "Herod’s", "King Herod"],
		scope: "Matthew 14:1-12; Mark 6-8; Luke 3-23",
		placeId: "tiberias",
	},
	{
		id: "herodias",
		name: "Herodias",
		kind: "person",
		summary:
			"Granddaughter of Herod the Great. She left her husband for his half-brother Herod Antipas and wanted John the Baptizer dead for condemning it.",
	},
	{
		id: "herodias-daughter",
		name: "Daughter of Herodias",
		kind: "person",
		summary:
			"Josephus names her Salome. Her dance at Herod's birthday led to her asking for John's head on a platter.",
		aliases: ["daughter of Herodias"],
	},
	{
		id: "philip-herod",
		name: "Philip, Herodias' first husband",
		kind: "person",
		summary:
			"A son of Herod the Great, first husband of Herodias (Josephus calls him Herod). Not Philip the tetrarch.",
		aliases: ["Philip", "Philip’s"],
		scope: "Matthew 14:3; Mark 6:17",
	},
	{
		id: "caesar",
		name: "Caesar",
		kind: "person",
		summary:
			"The title of the Roman emperor. During Jesus' ministry that was Tiberius (AD 14–37), whose head was stamped on the denarius.",
		facts: [["In Jesus' day", "Tiberius, AD 14–37"]],
		aliases: ["Caesar", "Caesar’s", "Tiberius Caesar"],
	},
	{
		id: "pilate",
		name: "Pontius Pilate",
		kind: "person",
		summary:
			"Roman prefect (governor) of Judea AD 26–36. He alone could order an execution; he sentenced Jesus to crucifixion. An inscription with his name was found at Caesarea.",
		facts: [
			["Governed", "AD 26–36"],
			["Seat", "Caesarea, in Jerusalem at festivals"],
		],
		aliases: ["Pontius Pilate", "Pilate"],
		placeId: "praetorium",
	},
	{
		id: "pilate-wife",
		name: "Pilate's wife",
		kind: "person",
		summary:
			"Warned Pilate after a dream to have nothing to do with ‘that righteous man’. Later tradition calls her Claudia Procula.",
		aliases: ["his wife sent to him"],
	},
	{
		id: "caiaphas",
		name: "Caiaphas",
		kind: "person",
		summary:
			"High priest AD 18–36, son-in-law of the former high priest Annas. He led the hearing against Jesus. A bone box inscribed ‘Joseph son of Caiaphas’ was found in Jerusalem in 1990.",
		facts: [["High priest", "AD 18–36"]],
		placeId: "caiaphas-house",
	},
	{
		id: "barabbas",
		name: "Barabbas",
		kind: "person",
		summary:
			"A notorious prisoner (Mark says a rebel and murderer) whom the crowd asked Pilate to release instead of Jesus. The name means ‘son of the father’.",
	},
	{
		id: "satan",
		name: "Satan",
		kind: "person",
		summary:
			"The adversary (the Hebrew word means ‘accuser’), also called the devil and the tempter, who tests Jesus in the wilderness.",
		aliases: ["Satan", "devil", "tempter"],
	},
	{
		id: "beelzebul",
		name: "Beelzebul",
		kind: "person",
		summary:
			"A name for the prince of demons. It recalls Baal-zebub, a Philistine god, and may mean ‘lord of the house’, which Jesus plays on.",
	},

	// Others in Mark, Luke and John
	{
		id: "gabriel",
		name: "Gabriel",
		kind: "person",
		summary:
			"The angel who ‘stands in the presence of God’. He explained Daniel’s visions, told Zacharias that John would be born, and brought Mary the news that she would bear the Son of God.",
	},
	{
		id: "zacharias",
		name: "Zacharias",
		kind: "person",
		summary:
			"A priest, husband of Elizabeth and father of John the Baptizer. An angel promised him a son in his old age; he doubted and could not speak until John was born. His song of praise is the Benedictus. Also spelled Zechariah.",
		aliases: ["Zacharias"],
		placeId: "ein-karem",
	},
	{
		id: "elizabeth",
		name: "Elizabeth",
		kind: "person",
		summary:
			"Wife of Zacharias, a relative of Mary, and mother of John the Baptizer in her old age. When Mary came to her she said, ‘Blessed are you among women.’",
		placeId: "ein-karem",
	},
	{
		id: "theophilus",
		name: "Theophilus",
		kind: "person",
		summary:
			"The person for whom Luke wrote his Gospel and the book of Acts. ‘Most excellent’ suggests a man of rank. The name means ‘friend of God’.",
	},
	{
		id: "simeon",
		name: "Simeon",
		kind: "person",
		summary:
			"A devout old man of Jerusalem who had been promised he would not die before he saw the Messiah. He took the child Jesus in his arms in the temple; his prayer, ‘Now you are releasing your servant’, is sung at Vespers.",
		aliases: ["Simeon"],
		scope: "Luke 2:25-35",
		placeId: "temple",
	},
	{
		id: "anna",
		name: "Anna",
		kind: "person",
		summary:
			"A prophetess and widow of great age who stayed in the temple with fasting and prayer. She gave thanks when she saw the child Jesus, and spoke of him to all who hoped for Jerusalem’s redemption.",
		placeId: "temple",
	},
	{
		id: "phanuel",
		name: "Phanuel",
		kind: "person",
		summary: "Father of the prophetess Anna, of the tribe of Asher.",
	},
	{
		id: "asher",
		name: "Asher",
		kind: "person",
		summary:
			"A son of Jacob whose tribe settled in the north-west of the land, one of the tribes scattered by Assyria. The prophetess Anna belonged to it.",
	},
	{
		id: "augustus",
		name: "Caesar Augustus",
		kind: "person",
		summary:
			"The first Roman emperor, 27 BC – AD 14, in whose reign Jesus was born. Luke says his decree of a census brought Joseph and Mary to Bethlehem.",
		facts: [["Reigned", "27 BC – AD 14"]],
		aliases: ["Caesar Augustus"],
		placeId: "rome",
	},
	{
		id: "quirinius",
		name: "Quirinius",
		kind: "person",
		summary:
			"Roman governor of Syria. Josephus dates his census of Judea to AD 6, about ten years after Herod’s death; how that fits with Luke’s ‘first enrollment’ is much debated.",
		placeId: "syria",
	},
	{
		id: "lysanias",
		name: "Lysanias",
		kind: "person",
		summary:
			"Tetrarch of Abilene, north-west of Damascus, when John began to preach. An inscription found at Abila names him.",
		placeId: "abilene",
	},
	{
		id: "philip-tetrarch",
		name: "Philip the tetrarch",
		kind: "person",
		summary:
			"Son of Herod the Great who ruled the lands north-east of the Sea of Galilee from 4 BC to AD 34. He rebuilt Caesarea Philippi and Bethsaida, and was remembered as a mild ruler.",
		facts: [["Ruled", "4 BC – AD 34"]],
		aliases: ["Philip"],
		scope: "Luke 3:1",
		placeId: "caesarea-philippi",
	},
	{
		id: "annas",
		name: "Annas",
		kind: "person",
		summary:
			"High priest AD 6–15, and father-in-law of Caiaphas. Five of his sons also held the office, and he kept great influence. In John, Jesus is taken to him first.",
		facts: [["High priest", "AD 6–15"]],
		placeId: "caiaphas-house",
	},
	{
		id: "aaron",
		name: "Aaron",
		kind: "person",
		summary:
			"Brother of Moses and Israel’s first high priest. All priests claimed descent from him; so did Elizabeth.",
	},
	{
		id: "abiathar",
		name: "Abiathar",
		kind: "person",
		summary:
			"High priest under David. When David took the consecrated bread, the priest at Nob was his father Ahimelech (1 Samuel 21); Mark places it in the time of Abiathar, the better known of the two.",
	},
	{
		id: "elisha",
		name: "Elisha",
		kind: "person",
		summary:
			"Prophet of the northern kingdom in the 800s BC, and Elijah’s successor. Jesus recalls that he healed no leper in Israel, only Naaman the Syrian.",
	},
	{
		id: "naaman",
		name: "Naaman",
		kind: "person",
		summary:
			"A Syrian general with leprosy, healed when Elisha told him to wash seven times in the Jordan (2 Kings 5).",
	},
	{
		id: "lot",
		name: "Lot",
		kind: "person",
		summary:
			"Abraham’s nephew, who lived in Sodom and was brought out before its destruction. His wife looked back and became a pillar of salt.",
		aliases: ["Lot"],
		placeId: "sodom",
	},
	{
		id: "joseph-patriarch",
		name: "Joseph son of Jacob",
		kind: "person",
		summary:
			"Jacob’s favourite son, sold into Egypt by his brothers, who rose to rule it under Pharaoh and saved his family from famine. He was buried at Shechem, near the well where Jesus met the Samaritan woman.",
		aliases: ["Joseph"],
		scope: "John 4:5",
		placeId: "sychar",
	},
	{
		id: "simon-pharisee",
		name: "Simon the Pharisee",
		kind: "person",
		summary:
			"A Pharisee who invited Jesus to dinner, and was shocked when he let a sinful woman wash his feet with her tears.",
		aliases: ["Simon"],
		scope: "Luke 7:36-50",
	},
	{
		id: "joanna",
		name: "Joanna",
		kind: "person",
		summary:
			"Wife of Chuzas, Herod Antipas’ steward. Healed by Jesus, she supported him from her own means, and was among the women who found the tomb empty.",
	},
	{
		id: "chuzas",
		name: "Chuzas",
		kind: "person",
		summary: "Steward of Herod Antipas, and husband of Joanna.",
	},
	{
		id: "susanna",
		name: "Susanna",
		kind: "person",
		summary:
			"One of the women Jesus had healed, who travelled with him and the Twelve and supported them from her own means.",
	},
	{
		id: "jairus",
		name: "Jairus",
		kind: "person",
		summary:
			"A ruler of the synagogue by the Sea of Galilee whose twelve-year-old daughter Jesus raised from death.",
		placeId: "capernaum",
	},
	{
		id: "legion",
		name: "Legion",
		kind: "person",
		summary:
			"The name given by a man possessed by many demons, who lived among the tombs. A Roman legion had about 5,000 men. Freed, he went and told his whole region what Jesus had done.",
		aliases: ["Legion", "legion"],
		placeId: "gergesa",
	},
	{
		id: "bartimaeus",
		name: "Bartimaeus",
		kind: "person",
		summary:
			"A blind beggar at Jericho who called Jesus ‘son of David’. Given his sight, he followed Jesus on the road. His name means ‘son of Timaeus’.",
		placeId: "jericho",
	},
	{
		id: "timaeus",
		name: "Timaeus",
		kind: "person",
		summary:
			"Father of the blind beggar Bartimaeus, whose name means ‘son of Timaeus’.",
	},
	{
		id: "zacchaeus",
		name: "Zacchaeus",
		kind: "person",
		summary:
			"A chief tax collector at Jericho, rich and short, who climbed a sycamore tree to see Jesus. When Jesus came to his house, he gave half his goods to the poor and promised to repay fourfold those he had cheated.",
		placeId: "jericho",
	},
	{
		id: "lazarus-beggar",
		name: "Lazarus, in the parable",
		kind: "person",
		summary:
			"The poor man at the rich man’s gate, carried after death to Abraham’s side: the only person in Jesus’ parables with a name, which means ‘God helps’. Not the Lazarus of Bethany.",
		aliases: ["Lazarus"],
		scope: "Luke 16:19-31",
	},
	{
		id: "martha",
		name: "Martha",
		kind: "person",
		summary:
			"Sister of Mary and Lazarus of Bethany, and Jesus’ hostess. Busy with serving in Luke; in John she confesses him as ‘the Christ, God’s Son’ before he raises her brother.",
		placeId: "bethany",
	},
	{
		id: "mary-bethany",
		name: "Mary of Bethany",
		kind: "person",
		summary:
			"Sister of Martha and Lazarus. She sat at Jesus’ feet to listen, and anointed them with costly nard six days before the Passover.",
		aliases: ["Mary"],
		scope: "Luke 10:38-42; John 11:1-12:8",
		placeId: "bethany",
	},
	{
		id: "lazarus",
		name: "Lazarus of Bethany",
		kind: "person",
		summary:
			"Brother of Martha and Mary, and a friend of Jesus, who raised him four days after his death. The chief priests then planned to kill him too. His tomb is shown at Bethany, whose Arabic name, al-Eizariya, comes from his.",
		aliases: ["Lazarus"],
		placeId: "bethany",
	},
	{
		id: "nathanael",
		name: "Nathanael",
		kind: "person",
		summary:
			"A man of Cana whom Philip brought to Jesus. He asked, ‘Can any good thing come out of Nazareth?’, then called Jesus the Son of God. Often identified with the apostle Bartholomew.",
		placeId: "cana",
	},
	{
		id: "nicodemus",
		name: "Nicodemus",
		kind: "person",
		summary:
			"A Pharisee and member of the council who came to Jesus by night. He later spoke up for him, and brought a great weight of myrrh and aloes to his burial.",
		placeId: "jerusalem",
	},
	{
		id: "samaritan-woman",
		name: "The Samaritan woman",
		kind: "person",
		summary:
			"She met Jesus at Jacob’s well and became the first in Samaria to tell of him. Orthodox tradition calls her Photini, ‘the enlightened one’, and honours her as Equal to the Apostles.",
		aliases: ["woman of Samaria", "Samaritan woman"],
		placeId: "jacobs-well",
	},
	{
		id: "syrophoenician",
		name: "The Syrophoenician woman",
		kind: "person",
		summary:
			"A Greek-speaking Gentile from the coast near Tyre whose persistence won healing for her daughter. Matthew calls her a Canaanite.",
		aliases: ["Syrophoenician"],
		placeId: "tyre",
	},
	{
		id: "jonah-father",
		name: "Jonah, father of Peter",
		kind: "person",
		summary:
			"Father of Simon Peter and Andrew. Some manuscripts of John call him John. Not the prophet.",
		aliases: ["Jonah"],
		scope: "John 1:42, 21:15-17",
		placeId: "bethsaida",
	},
	{
		id: "simon-iscariot",
		name: "Simon Iscariot",
		kind: "person",
		summary:
			"Father of Judas Iscariot, named only in John. ‘Iscariot’ may mean ‘man of Kerioth’, a town in Judea.",
		aliases: ["Simon Iscariot", "Simon"],
		scope: "John 6:71, 12:4, 13:2, 13:26",
	},
	{
		id: "malchus",
		name: "Malchus",
		kind: "person",
		summary:
			"The high priest’s servant whose right ear Peter cut off in the garden. Only John names both men; Luke says Jesus healed him.",
		placeId: "gethsemane",
	},
	{
		id: "alexander",
		name: "Alexander",
		kind: "person",
		summary:
			"Son of Simon of Cyrene. Mark names him and Rufus as if his readers knew them. A bone box found in Jerusalem reads ‘Alexander son of Simon’, perhaps his.",
		placeId: "cyrene",
	},
	{
		id: "rufus",
		name: "Rufus",
		kind: "person",
		summary:
			"Son of Simon of Cyrene, perhaps the Rufus whom Paul greets in Rome (Romans 16:13).",
	},
	{
		id: "salome",
		name: "Salome",
		kind: "person",
		summary:
			"A follower of Jesus from Galilee who watched the crucifixion and came to the tomb with spices. Often identified with the mother of James and John, the sons of Zebedee.",
	},
	{
		id: "mary-clopas",
		name: "Mary, wife of Clopas",
		kind: "person",
		summary:
			"One of the women who stood by the cross. She may be the same as Mary the mother of James and Joses. Clopas may be the Cleopas of the Emmaus road.",
		aliases: ["Mary the wife of Clopas"],
	},
	{
		id: "cleopas",
		name: "Cleopas",
		kind: "person",
		summary:
			"One of the two disciples who walked to Emmaus with the risen Jesus and did not know him until he broke the bread. Tradition says the other was Luke himself.",
		placeId: "emmaus",
	},
];

export const people: Entity[] = [
	...base.map((e) =>
		profiles[e.id] ? { ...e, profile: profiles[e.id] } : e,
	),
	...ancestors,
];
