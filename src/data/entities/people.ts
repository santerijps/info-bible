import type { Entity } from "../types.ts";

/** How the Lord's ‘brothers’ are understood; shown on each of them. */
const BROTHERS =
	"The word can mean any close kinsman. Orthodox tradition holds they were sons of Joseph from an earlier marriage; others hold they were cousins, or later children of Mary.";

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
		"Son of Hezron, an ancestor of David known only from the genealogies.",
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
	["shealtiel", "Shealtiel", "Son of Jechoniah, born in exile in Babylon."],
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

export const people: Entity[] = [
	{
		id: "jesus",
		name: "Jesus",
		kind: "person",
		summary:
			"Jesus of Nazareth, the central figure of the gospel. Matthew presents him as the Messiah, son of David and son of Abraham, who fulfils Israel's Scriptures.",
		facts: [
			["Name", "Greek form of Yeshua, ‘the LORD saves’"],
			["Born", "c. 6–4 BC, Bethlehem"],
			["Died", "c. AD 30–33, Jerusalem"],
		],
		aliases: ["Jesus"],
		placeId: "nazareth",
	},
	{
		id: "god",
		name: "God",
		kind: "person",
		summary:
			"The God of Israel, creator of heaven and earth. Jesus often calls him ‘your Father in heaven’, and Matthew often says ‘heaven’ where other writers say ‘God’.",
		aliases: ["God", "God’s", "Father", "Father’s"],
	},
	{
		id: "holy-spirit",
		name: "Holy Spirit",
		kind: "person",
		summary:
			"The Spirit of God. In Matthew the Spirit causes Mary's pregnancy, comes on Jesus at his baptism like a dove, and is named in the closing command to baptise.",
		aliases: ["Holy Spirit", "Spirit of God", "Spirit"],
	},

	// Patriarchs and figures of Israel's past
	{
		id: "abraham",
		name: "Abraham",
		kind: "person",
		summary:
			"Father of the Jewish people. God called him from Mesopotamia to Canaan and promised that all nations would be blessed through his offspring. Matthew's genealogy begins with him.",
		facts: [["When", "c. 2000–1800 BC (traditional)"]],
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
		scope: "1:2,8:11,22:32",
	},
	{
		id: "jacob-joseph",
		name: "Jacob, father of Joseph",
		kind: "person",
		summary:
			"Father of Joseph, Mary's husband, in Matthew's genealogy. Luke names Joseph's father as Heli.",
		aliases: ["Jacob"],
		scope: "1:15-16",
	},
	{
		id: "judah",
		name: "Judah",
		kind: "person",
		summary:
			"Fourth son of Jacob. His tribe gave its name to the kingdom of Judah, to Judea, and to the word ‘Jew’. Kings David and Solomon came from it.",
		aliases: ["Judah"],
		scope: "1:2-3",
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
		scope: "1:1-17",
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
		facts: [["When", "c. 1400s–1200s BC (dates disputed)"]],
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
		facts: [["Active", "c. 740–700 BC"]],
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
		scope: "1:16-2:23",
		placeId: "nazareth",
	},
	{
		id: "mary",
		name: "Mary",
		kind: "person",
		summary:
			"The Virgin Mary, mother of Jesus, from Nazareth in Galilee. She was betrothed to Joseph when she conceived by the Holy Spirit. Orthodox and Catholic Christians honour her as the Theotokos, ‘the one who gave birth to God’.",
		aliases: ["Mary"],
		scope: "1:16-2:23,13:55",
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
		scope: "13:55",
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
		scope: "13:55",
	},
	{
		id: "judas-brother",
		name: "Jude, brother of the Lord",
		kind: "person",
		summary:
			"Called a brother of Jesus; traditionally the author of the Letter of Jude.",
		facts: [["‘Brothers’", BROTHERS]],
		aliases: ["Judas"],
		scope: "13:55",
	},

	// The Twelve and other followers
	{
		id: "peter",
		name: "Peter",
		kind: "person",
		summary:
			"Simon son of Jonah, a fisherman of Capernaum and the first apostle called. Jesus named him Peter (‘rock’). He confessed Jesus as the Christ, then denied him three times.",
		facts: [["Home", "Bethsaida, then Capernaum"]],
		aliases: [
			"Peter",
			"Peter’s",
			"Simon",
			"Simon Peter",
			"Simon Bar Jonah",
			"Bar Jonah",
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
		scope: "4:21,10:2,17:1",
	},
	{
		id: "john-zebedee",
		name: "John son of Zebedee",
		kind: "person",
		summary:
			"A fisherman, brother of James, one of the inner three disciples. Traditionally linked with the Gospel and Letters of John.",
		aliases: ["John"],
		scope: "4:21,10:2,17:1",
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
		scope: "10:3",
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
	},
	{
		id: "matthew",
		name: "Matthew",
		kind: "person",
		summary:
			"A tax collector at Capernaum whom Jesus called to follow him; one of the twelve. Early tradition names him as the author of this gospel.",
		placeId: "capernaum",
	},
	{
		id: "james-alphaeus",
		name: "James son of Alphaeus",
		kind: "person",
		summary: "One of the twelve apostles, otherwise little known.",
		aliases: ["James"],
		scope: "10:3",
	},
	{
		id: "alphaeus",
		name: "Alphaeus",
		kind: "person",
		summary: "Father of the apostle James.",
	},
	{
		id: "thaddaeus",
		name: "Thaddaeus",
		kind: "person",
		summary:
			"One of the twelve apostles, also called Lebbaeus. Luke seems to call him ‘Judas son of James’.",
		aliases: ["Thaddaeus", "Lebbaeus"],
	},
	{
		id: "simon-zealot",
		name: "Simon the Zealot",
		kind: "person",
		summary:
			"One of the twelve apostles. ‘Zealot’ may mean he had been zealous for the Law, or linked with those who resisted Rome.",
		aliases: ["Simon"],
		scope: "10:4",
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
		aliases: ["Mary Magdalene", "Magdalene"],
		placeId: "magdala",
	},
	{
		id: "mary-james",
		name: "Mary, mother of James and Joses",
		kind: "person",
		summary:
			"One of the women from Galilee who followed Jesus, watched the crucifixion and came to the tomb. Matthew calls her ‘the other Mary’.",
		aliases: ["Mary the mother of James and Joses", "other Mary", "Mary"],
		scope: "27:56-28:1",
	},
	{
		id: "simon-leper",
		name: "Simon the leper",
		kind: "person",
		summary:
			"A man of Bethany in whose house a woman anointed Jesus with costly ointment. Perhaps healed by Jesus; otherwise unknown.",
		aliases: ["Simon"],
		scope: "26:6",
		placeId: "bethany",
	},
	{
		id: "simon-cyrene",
		name: "Simon of Cyrene",
		kind: "person",
		summary:
			"A man from Cyrene in North Africa whom the soldiers forced to carry Jesus' cross. Mark names his sons, Alexander and Rufus.",
		aliases: ["Simon"],
		scope: "27:32",
		placeId: "cyrene",
	},
	{
		id: "joseph-arimathaea",
		name: "Joseph of Arimathaea",
		kind: "person",
		summary:
			"A rich disciple who asked Pilate for Jesus' body and laid it in his own new rock-cut tomb.",
		aliases: ["Joseph"],
		scope: "27:57-60",
		placeId: "arimathaea",
	},

	// John the Baptizer
	{
		id: "john-baptizer",
		name: "John the Baptizer",
		kind: "person",
		summary:
			"A prophet who preached repentance in the Judean wilderness and baptised in the Jordan, Jesus included. Herod Antipas imprisoned and beheaded him.",
		facts: [
			["Active", "c. AD 28–29"],
			["Died", "Machaerus fortress, by Josephus' account"],
		],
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
		scope: "2:1-22",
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
		aliases: ["Herod", "Herod’s"],
		scope: "14:1-12",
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
		scope: "14:3",
	},
	{
		id: "caesar",
		name: "Caesar",
		kind: "person",
		summary:
			"The title of the Roman emperor. During Jesus' ministry that was Tiberius (AD 14–37), whose head was stamped on the denarius.",
		facts: [["In Jesus' day", "Tiberius, AD 14–37"]],
		aliases: ["Caesar", "Caesar’s"],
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
];
