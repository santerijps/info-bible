/**
 * What each book on the history page is about, and who wrote it: the book
 * card's two tabs. Keyed by the book's name in HISTORY_BOOKS.
 */

export interface BookAuthor {
	/** The dictionary entry, when there is one: its tags, feast and “More about”. */
	id?: string;
	name: string;
	/** For the tab, when the first word of the name will not do. */
	short?: string;
	/** Held by tradition, rather than named in the book itself. */
	tradition?: boolean;
	/** For tags, where there is no entry (or it has no profile). */
	lived?: string;
	role?: string;
	/** A few lines on the person, as the writer of this book. */
	summary: string;
	/** Where there is no entry with a feast. */
	feast?: string;
}

export interface BookInfo {
	summary: string;
	length?: string;
	/** How the Church uses it in worship. */
	worship?: string;
	authors: BookAuthor[];
	/** Shown before the authors: when the book names no writer. */
	unnamed?: string;
	/** Shown after the authors: others who wrote part of it. */
	also?: string;
}

const MOSES: BookAuthor = {
	id: "moses",
	name: "Moses",
	tradition: true,
	summary:
		"The prophet who led Israel out of Egypt and through the wilderness, and received the Law from God on Sinai. He saw the promised land from Mount Nebo but died before Israel entered it, and appeared with Elijah at Christ’s Transfiguration.",
};

const SAMUEL: BookAuthor = {
	name: "Samuel",
	tradition: true,
	lived: "c. 1000s BC",
	role: "Prophet and judge",
	summary:
		"The last of the judges, born to Hannah after long prayer and raised at the shrine of Shiloh. He anointed Saul, and then David, as king.",
	feast: "20 August",
};

const DAVID: BookAuthor = {
	id: "david",
	name: "David",
	summary:
		"Shepherd, musician and king of Israel, chosen by God and anointed by Samuel. He made Jerusalem his capital and planned the temple. Christ is called the Son of David, and the Psalms are his prayers.",
};

const SOLOMON = (tradition: boolean): BookAuthor => ({
	id: "solomon",
	name: "Solomon",
	tradition,
	summary:
		"Son of David and king of Israel at its height, famed for the wisdom God gave him. He built the first temple in Jerusalem, but in old age turned to his wives’ gods, and after him the kingdom split.",
});

const JEREMIAH = (tradition: boolean): BookAuthor => ({
	id: "jeremiah",
	name: "Jeremiah",
	tradition,
	summary:
		"A priest’s son from Anathoth, called as a youth, who prophesied from King Josiah to the fall of Jerusalem in 586 BC. Called the weeping prophet, he was taken against his will to Egypt, where tradition says he was stoned.",
});

const EZRA: BookAuthor = {
	name: "Ezra",
	tradition: true,
	lived: "c. 400s BC",
	role: "Priest and scribe",
	summary:
		"A priest and scribe ‘skilled in the Law of Moses’, who led a group of exiles home from Babylon. He read the Law to the people in Jerusalem and called them to keep it.",
};

const PAUL = (tradition: boolean): BookAuthor => ({
	name: "Paul",
	tradition,
	lived: "Died c. AD 67",
	role: "Apostle",
	summary:
		"Saul of Tarsus, a Pharisee who persecuted the Church until the risen Christ appeared to him on the road to Damascus. As apostle to the Gentiles he founded churches across Asia Minor and Greece, and was beheaded in Rome under Nero.",
	feast: "29 June, with Peter",
});

/** A prophet with no dictionary entry: lived, role “Prophet”, a summary and a feast. */
const prophet = (
	name: string,
	lived: string,
	summary: string,
	feast: string,
): BookAuthor => ({ name, lived, role: "Prophet", summary, feast });

export const BOOK_INFO: Record<string, BookInfo> = {
	"Genesis–Deuteronomy": {
		summary:
			"The five books of Moses. Genesis tells of creation, the fall, the flood and the patriarchs Abraham, Isaac, Jacob and Joseph. In Exodus God brings Israel out of Egypt to Sinai and gives the Law. Leviticus and Numbers set out worship and the forty years in the wilderness, and in Deuteronomy Moses renews the covenant before Israel enters the promised land.",
		length: "5 books, 187 chapters",
		worship:
			"Genesis is read at Vespers on Lenten weekdays; the songs of Exodus 15 and Deuteronomy 32 are the First and Second Odes.",
		authors: [MOSES],
	},
	Joshua: {
		summary:
			"Joshua leads Israel across the Jordan into Canaan. Jericho falls, the land is taken in a series of campaigns and divided among the twelve tribes. The book ends with Joshua renewing the covenant at Shechem: ‘as for me and my house, we will serve the Lord.’",
		length: "24 chapters",
		authors: [
			{
				name: "Joshua son of Nun",
				tradition: true,
				lived: "c. 1200s BC",
				role: "Leader of Israel",
				summary:
					"Moses’ assistant from his youth, one of the two spies who trusted God’s promise, and his successor as leader of Israel. His name is the Hebrew form of Jesus.",
				feast: "1 September",
			},
		],
	},
	Judges: {
		summary:
			"After Joshua’s death Israel turns again and again to other gods, is oppressed by its neighbours, cries out, and is saved by a judge whom God raises up: Deborah, Gideon, Jephthah, Samson and others. The book ends in disorder: ‘in those days there was no king in Israel.’",
		length: "21 chapters",
		unnamed: "Not named in the book. Jewish tradition gives it to Samuel.",
		authors: [SAMUEL],
	},
	Ruth: {
		summary:
			"In the days of the judges, Naomi loses her husband and sons in Moab. Her Moabite daughter-in-law Ruth will not leave her: ‘your people shall be my people, and your God my God.’ In Bethlehem Ruth gleans in the fields of Boaz, a kinsman, who redeems the family’s land and marries her. Their son Obed is the grandfather of David, and Ruth is named in Christ’s genealogy (Matthew 1:5).",
		length: "4 chapters",
		unnamed:
			"Not named in the book. Jewish tradition gives it to Samuel; it ends with David’s line, so it was finished in or after his day.",
		authors: [SAMUEL],
	},
	Psalms: {
		summary:
			"Israel’s book of prayer and praise: laments, thanksgivings, songs for the temple and the king, and psalms of the Law. Many look ahead to the Messiah, and Christ prays them on the cross. The Church has prayed them, more than any other book, ever since.",
		length: "150 psalms; Orthodox Bibles add Psalm 151",
		worship:
			"The whole Psalter is read every week at Vespers and Matins, and twice a week in Great Lent.",
		authors: [DAVID],
		also: "Others are by Asaph, the sons of Korah, Solomon and Moses, and many name no author.",
	},
	"Song of Songs": {
		summary:
			"A love song between a bride and her beloved, among vineyards, gardens and spices. The Church, after the Fathers, reads it as the love of God for his people, of Christ for the Church, and of Christ for each soul.",
		length: "8 chapters",
		authors: [SOLOMON(true)],
	},
	Proverbs: {
		summary:
			"Short sayings on wisdom and folly, work, speech, wealth, family and justice, under one theme: ‘the fear of the Lord is the beginning of wisdom.’ Wisdom herself speaks in its opening chapters, and it closes with the praise of a capable wife.",
		length: "31 chapters",
		worship: "Read at Vespers on Lenten weekdays.",
		authors: [SOLOMON(false)],
		also: "The book also names Agur and King Lemuel, and says the men of King Hezekiah copied out part of it (25:1).",
	},
	Ecclesiastes: {
		summary:
			"The Preacher looks at labour, pleasure, wisdom and wealth ‘under the sun’ and finds them vanity, a breath, since all end in death. He commends enjoying God’s gifts with thanks, and concludes: fear God and keep his commandments.",
		length: "12 chapters",
		authors: [SOLOMON(true)],
	},
	"1–2 Samuel": {
		summary:
			"Israel moves from judges to kings. Samuel anoints Saul, who fails, and then the young David, who kills Goliath, flees from Saul and becomes king. God promises David a house and a throne for ever; the second book tells of his reign, his sin with Bathsheba, and the troubles of his house.",
		length: "2 books, 55 chapters",
		worship: "Hannah’s prayer (1 Samuel 2) is the Third Ode.",
		unnamed:
			"The books do not name their writer. Tradition gives the first part to Samuel, and the rest to the prophets Nathan and Gad (1 Chronicles 29:29).",
		authors: [SAMUEL],
	},
	Job: {
		summary:
			"Job, a righteous man, loses his children, his wealth and his health. His friends insist he must have sinned; Job holds to his innocence and asks God for an answer. God speaks from the whirlwind, Job is humbled, and his fortunes are restored. The Fathers saw in him a figure of Christ’s patient suffering.",
		length: "42 chapters",
		worship: "Read at Vespers in the first days of Holy Week.",
		unnamed: "Not named in the book. Some old traditions credit Moses.",
		authors: [],
	},
	Jonah: {
		summary:
			"God sends Jonah to preach against Nineveh, capital of Israel’s enemy Assyria. He flees by ship instead; in a storm the sailors throw him overboard and a great fish swallows him. After three days he is cast ashore, preaches, and the whole city repents. Jonah is angry at God’s mercy, and the book ends on God’s question: should I not pity Nineveh?",
		length: "4 chapters",
		worship:
			"Read at Vespers of Holy Saturday; Jonah’s prayer from the fish (ch. 2) is the Sixth Ode.",
		authors: [
			{
				id: "jonah",
				name: "Jonah son of Amittai",
				tradition: true,
				summary:
					"A prophet from Gath-hepher in Galilee who foretold Jeroboam II’s recovery of Israel’s borders (2 Kings 14:25). Christ names his three days in the fish as the sign of his own death and rising. Tradition holds he was the son of the widow of Zarephath, raised by Elijah.",
			},
		],
	},
	Amos: {
		summary:
			"A shepherd from Judah is sent to preach in the prosperous north. He denounces those who ‘sell the righteous for silver’, worship without justice and lie on beds of ivory, and warns that Israel will go into exile. The book ends with the promise to raise up David’s fallen tent.",
		length: "9 chapters",
		authors: [
			prophet(
				"Amos",
				"c. 700s BC",
				"A herdsman and tender of sycamore figs from Tekoa, near Bethlehem, who said he was ‘no prophet’ until God took him from the flock. He preached at Bethel under Jeroboam II, until the priest there drove him out.",
				"15 June",
			),
		],
	},
	Hosea: {
		summary:
			"God tells Hosea to marry Gomer, who is unfaithful to him, and the marriage becomes a picture of Israel’s unfaithfulness to God. Through judgement the book returns to God’s unfailing love: ‘I desire mercy, not sacrifice’, a line Christ quotes twice in Matthew.",
		length: "14 chapters",
		authors: [
			prophet(
				"Hosea",
				"c. 700s BC",
				"A prophet of the northern kingdom in its last decades, before Assyria destroyed it. He named his children as signs of God’s judgement, and then of his mercy.",
				"17 October",
			),
		],
	},
	Isaiah: {
		summary:
			"Isaiah warns Judah and the nations of judgement, and promises a remnant and a coming king: the virgin who will conceive Emmanuel, the child called Wonderful Counsellor. The later chapters comfort the exiles and speak of the suffering Servant, whom the Church sees as Christ.",
		length: "66 chapters",
		worship:
			"Read at the Sixth Hour on Lenten weekdays; the song of Isaiah 26 is the Fifth Ode.",
		authors: [
			{
				id: "isaiah",
				name: "Isaiah son of Amoz",
				summary:
					"A prophet of Jerusalem for some forty years, under four kings of Judah. He saw the Lord enthroned in the temple, and a seraph touched his lips with a burning coal. Tradition holds he was martyred under King Manasseh, sawn in two.",
			},
		],
	},
	Micah: {
		summary:
			"Micah condemns Samaria and Jerusalem for injustice and false prophets, and foretells Zion ploughed like a field. He also foretells a ruler from Bethlehem whose origins are from of old (quoted in Matthew 2:6), and sums up what God asks: to do justice, love mercy and walk humbly with him.",
		length: "7 chapters",
		authors: [
			prophet(
				"Micah",
				"c. 700s BC",
				"A prophet from the country town of Moresheth in Judah, a younger contemporary of Isaiah. A century later his warning to King Hezekiah was remembered, and saved Jeremiah’s life (Jeremiah 26:18).",
				"14 August",
			),
		],
	},
	Nahum: {
		summary:
			"A poem on the fall of Nineveh, capital of Assyria, which had destroyed Israel and oppressed Judah. God is slow to anger but will not leave the guilty unpunished, and the news of Nineveh’s end comes to Judah as good news of peace.",
		length: "3 chapters",
		authors: [
			prophet(
				"Nahum",
				"c. 600s BC",
				"A prophet from Elkosh, of whom nothing more is known. Nineveh fell, as he foretold, in 612 BC.",
				"1 December",
			),
		],
	},
	Zephaniah: {
		summary:
			"Zephaniah announces the day of the Lord, a day of wrath on Judah and the nations. It ends with God rejoicing over a humble remnant: ‘the Lord your God is in your midst.’",
		length: "3 chapters",
		authors: [
			prophet(
				"Zephaniah",
				"c. 600s BC",
				"A prophet in the days of King Josiah, descended from a Hezekiah, perhaps the king. His preaching may have helped spur Josiah’s reform.",
				"3 December",
			),
		],
	},
	Jeremiah: {
		summary:
			"For forty years Jeremiah warns Judah that Babylon will take Jerusalem. He is rejected and imprisoned, and lives to see it happen. Amid the ruin God promises a new covenant, written on the heart, which Christ makes at the Last Supper.",
		length: "52 chapters",
		authors: [JEREMIAH(false)],
	},
	Habakkuk: {
		summary:
			"Habakkuk asks God why the wicked prosper, and is told he is raising up the Babylonians. When he asks again, God answers that ‘the righteous shall live by faith.’ It ends in a prayer of trust: though the fig tree does not blossom, yet I will rejoice in the Lord.",
		length: "3 chapters",
		worship: "His prayer (ch. 3) is the Fourth Ode.",
		authors: [
			prophet(
				"Habakkuk",
				"c. 600s BC",
				"A prophet in Judah just before the Babylonian invasion. In the story of Bel and the Dragon, an angel carries him to Babylon to feed Daniel in the lions’ den.",
				"2 December",
			),
		],
	},
	Daniel: {
		summary:
			"Daniel and his three friends, exiles in Babylon, stay faithful to God at the king’s court: the Three Youths in the furnace, the writing on the wall, Daniel in the lions’ den. In visions Daniel sees empires rise and fall, and ‘one like a son of man’ given an everlasting kingdom.",
		length: "12 chapters; 14 in Orthodox Bibles, with Susanna and Bel and the Dragon",
		worship:
			"The song of the Three Youths in the furnace (ch. 3) is the Seventh and Eighth Odes.",
		authors: [
			{
				id: "daniel",
				name: "Daniel",
				summary:
					"A young noble of Judah taken to Babylon in 605 BC, who served its kings and then the Persians. He was known for his wisdom and his prayer, and was kept safe through a night in the lions’ den.",
			},
		],
	},
	Ezekiel: {
		summary:
			"A priest among the exiles in Babylon sees the glory of God on a throne-chariot, and acts out the coming siege of Jerusalem. After its fall he foretells restoration: a new heart and spirit, the valley of dry bones coming to life, and a new temple with a river flowing from it.",
		length: "48 chapters",
		worship:
			"Read at the Sixth Hour in Holy Week; the vision of the dry bones (ch. 37) is read at Matins of Holy Saturday.",
		authors: [
			prophet(
				"Ezekiel",
				"c. 500s BC",
				"A priest taken to Babylon with King Jehoiachin in 597 BC, who prophesied among the exiles by the river Chebar for over twenty years.",
				"21 July",
			),
		],
	},
	Lamentations: {
		summary:
			"Five poems of grief over Jerusalem, destroyed by Babylon in 586 BC: the city sits alone like a widow. At their centre is hope: the Lord’s mercies ‘are new every morning.’",
		length: "5 chapters",
		authors: [JEREMIAH(true)],
	},
	Obadiah: {
		summary:
			"The shortest book of the Old Testament: one chapter against Edom, which gloated and plundered when Jerusalem fell. It ends: ‘the kingdom shall be the Lord’s.’",
		length: "1 chapter",
		authors: [
			prophet(
				"Obadiah",
				"c. 500s BC",
				"Nothing is known of him beyond his name, which means ‘servant of the Lord’. Some traditions identify him with King Ahab’s steward, who hid a hundred prophets from Jezebel.",
				"19 November",
			),
		],
	},
	Baruch: {
		summary:
			"Written for the exiles in Babylon: a confession of Israel’s sins, a poem in praise of Wisdom, which is the Law God gave Israel, and words of comfort for Jerusalem. Orthodox Bibles follow it with the Letter of Jeremiah, against idols.",
		authors: [
			{
				name: "Baruch son of Neriah",
				tradition: true,
				lived: "c. 600s BC",
				role: "Scribe",
				summary:
					"Jeremiah’s scribe and companion. He wrote down Jeremiah’s prophecies and read them in the temple; when King Jehoiakim burned the scroll, he wrote it again.",
				feast: "28 September",
			},
		],
	},
	"1–2 Kings": {
		summary:
			"From Solomon’s glory and the building of the temple, through the split of the kingdom, to the fall of Samaria to Assyria and of Jerusalem to Babylon. Each king is judged by whether he kept to the Lord, and between them stand the prophets Elijah and Elisha.",
		length: "2 books, 47 chapters",
		unnamed:
			"The books do not name their writer. Jewish tradition gives them to Jeremiah.",
		authors: [JEREMIAH(true)],
	},
	Haggai: {
		summary:
			"In 520 BC, eighteen years after the return from exile, Haggai rouses the people to rebuild the temple, which still lies in ruins while they panel their own houses. God promises that the glory of this house will be greater than the former.",
		length: "2 chapters",
		authors: [
			prophet(
				"Haggai",
				"c. 500s BC",
				"A prophet among the returned exiles, who preached with Zechariah and stirred the governor Zerubbabel and the high priest Joshua to build.",
				"16 December",
			),
		],
	},
	Zechariah: {
		summary:
			"Night visions encourage the rebuilding of the temple. The later chapters look to the coming king, humble and riding on a donkey, the shepherd valued at thirty pieces of silver, and the one they have pierced, all fulfilled in Christ’s Passion.",
		length: "14 chapters",
		authors: [
			prophet(
				"Zechariah son of Berechiah",
				"c. 500s BC",
				"A prophet and priest who returned from Babylon, and preached with Haggai to encourage the rebuilding of the temple.",
				"8 February",
			),
		],
	},
	Joel: {
		summary:
			"A plague of locusts becomes a sign of the day of the Lord, and a call to fasting and repentance: ‘rend your hearts and not your garments.’ God then promises to pour out his Spirit on all flesh, which Peter proclaims fulfilled at Pentecost.",
		authors: [
			{
				name: "Joel son of Pethuel",
				role: "Prophet",
				summary:
					"Nothing more is known of him, and when he preached is uncertain.",
				feast: "19 October",
			},
		],
	},
	Esther: {
		summary:
			"A Jewish orphan in Persia becomes queen. When the official Haman plots to destroy all the Jews of the empire, Esther, urged by her cousin Mordecai, risks her life before the king and saves her people, a deliverance remembered at Purim. The Greek text adds prayers by Mordecai and Esther.",
		unnamed:
			"Not named in the book. Jewish tradition gives it to the Men of the Great Assembly; some credit Mordecai.",
		authors: [],
	},
	"1–2 Chronicles": {
		summary:
			"Israel’s history retold from Adam to the return from exile, centred on David, Solomon, the temple and the kings of Judah. Written for those who came back, it shows God faithful to David’s line and to worship rightly offered.",
		length: "2 books, 65 chapters",
		unnamed:
			"The books do not name their writer. Jewish tradition gives them to Ezra.",
		authors: [EZRA],
	},
	Ezra: {
		summary:
			"The Persian king Cyrus lets the exiles go home, and they rebuild the altar and, after long opposition, the temple. Decades later Ezra the scribe arrives and calls the people back to the Law.",
		length: "10 chapters",
		authors: [EZRA],
	},
	Malachi: {
		summary:
			"The last of the prophets rebukes priests who offer blemished sacrifices, and people who rob God of tithes and break faith with their wives. He foretells a messenger to prepare the Lord’s way, and Elijah’s coming before the great day, which Christ applies to John the Forerunner.",
		authors: [
			prophet(
				"Malachi",
				"c. 400s BC",
				"His name means ‘my messenger’, and may be a title rather than a name. He preached in Jerusalem after the temple was rebuilt, around Nehemiah’s time.",
				"3 January",
			),
		],
	},
	Nehemiah: {
		summary:
			"Nehemiah, cupbearer to the Persian king, hears that Jerusalem’s walls lie broken. Sent as governor, he rebuilds them in fifty-two days despite his enemies, and with Ezra leads the people in renewing the covenant.",
		length: "13 chapters",
		authors: [
			{
				name: "Nehemiah",
				lived: "c. 400s BC",
				role: "Governor of Judah",
				summary:
					"A Jew at the Persian court who twice served as governor of Judah. Much of the book is in his own words, as a memoir.",
			},
		],
	},
	Tobit: {
		summary:
			"Tobit, a devout exile in Nineveh, is blinded; Sarah, a young kinswoman in Media, is troubled by a demon. God sends the archangel Raphael, in disguise, to guide Tobit’s son Tobias on a journey that heals them both and ends in the marriage of Tobias and Sarah.",
		length: "14 chapters",
		unnamed:
			"Not named. The story is told partly in Tobit’s own voice.",
		authors: [],
	},
	Sirach: {
		summary:
			"A long book of wisdom from Jerusalem: sayings on prayer, friendship, work, speech and family, the praise of Wisdom dwelling in Israel, and a hymn to ‘famous men’, the heroes of Israel’s history. Also called Ecclesiasticus, or the Wisdom of Sirach.",
		length: "51 chapters",
		authors: [
			{
				name: "Jesus son of Sirach",
				short: "Sirach",
				lived: "c. 100s BC",
				role: "Teacher of wisdom",
				summary:
					"A scribe and teacher in Jerusalem, around 180 BC. His grandson took the book to Egypt and translated it into Greek, as his preface tells.",
			},
		],
	},
	Judith: {
		summary:
			"When an Assyrian army under Holofernes besieges the Jewish town of Bethulia, the widow Judith rebukes its elders for setting God a deadline. She goes into the enemy camp, wins Holofernes’ trust and beheads him as he lies drunk, and his army flees.",
		length: "16 chapters",
		unnamed: "Not named.",
		authors: [],
	},
	"1 Esdras": {
		summary:
			"Retells the history from Josiah’s Passover to Ezra’s reading of the Law, much as in Chronicles, Ezra and Nehemiah. It adds the contest of three guards at the Persian court, won by Zerubbabel’s speech that truth is strongest of all.",
		length: "9 chapters",
		unnamed: "Not named.",
		authors: [],
	},
	"2 Maccabees": {
		summary:
			"Tells again of the revolt against Antiochus IV: the temple profaned and cleansed, and the martyrdom of the aged Eleazar and of seven brothers and their mother, who die confessing the resurrection. Judas Maccabeus prays for the dead and makes an offering for them.",
		length: "15 chapters",
		worship:
			"The seven Maccabee brothers, their mother Solomonia and Eleazar are commemorated on 1 August.",
		unnamed:
			"Not named. The writer abridges a five-book history by Jason of Cyrene (2:23).",
		authors: [],
	},
	"1 Maccabees": {
		summary:
			"When the Seleucid king Antiochus IV outlaws the Law and sets up an idol in the temple, the priest Mattathias and his sons rise in revolt. Judas Maccabeus retakes Jerusalem and rededicates the temple, remembered at Hanukkah, and his brothers Jonathan and Simon win Judea’s independence.",
		length: "16 chapters",
		unnamed: "Not named. Written by a Judean, probably under John Hyrcanus.",
		authors: [],
	},
	"3 Maccabees": {
		summary:
			"Set before the Maccabees, in Egypt. King Ptolemy IV, stopped from entering the temple in Jerusalem, turns on the Jews of Egypt and orders them crushed by drunken elephants. The Jews pray, and angels turn the elephants on the king’s own men.",
		length: "7 chapters",
		unnamed: "Not named.",
		authors: [],
	},
	Wisdom: {
		summary:
			"Written in Solomon’s voice: the souls of the righteous are in God’s hand though they seem to die, Wisdom is a breath of God’s power and the image of his goodness, and God’s hand guides Israel from Adam to the Exodus. The Fathers read its suffering righteous man (ch. 2) as Christ.",
		length: "19 chapters",
		worship:
			"Read at Vespers on feasts of saints: ‘the souls of the righteous are in the hand of God’ (3:1).",
		authors: [SOLOMON(true)],
		also: "Most scholars place it in Alexandria, shortly before Christ.",
	},
	James: {
		summary:
			"A letter to the twelve tribes in the dispersion, on living the faith: endure trials, be doers of the word and not hearers only, tame the tongue, do not favour the rich. ‘Faith without works is dead.’ It also gives the anointing of the sick, the Church’s mystery of Holy Unction.",
		length: "5 chapters",
		authors: [
			{
				id: "james-brother",
				name: "James, brother of the Lord",
				lived: "Died AD 62",
				role: "Bishop of Jerusalem",
				summary:
					"Leader of the church in Jerusalem and its first bishop, who spoke at the Apostles’ council. Orthodox tradition holds he was Joseph’s son from an earlier marriage. He was martyred in Jerusalem in AD 62.",
				feast: "23 October",
			},
		],
	},
	"Paul’s letters": {
		summary:
			"Thirteen letters to churches and co-workers: Romans, 1–2 Corinthians, Galatians, Ephesians, Philippians, Colossians, 1–2 Thessalonians, 1–2 Timothy, Titus and Philemon. They teach salvation by grace through faith in Christ, the Church as his body, the resurrection and life in the Spirit, and answer each church’s troubles.",
		length: "13 letters",
		worship: "A reading from the Apostle is heard at every Divine Liturgy.",
		authors: [PAUL(false)],
	},
	Mark: {
		summary:
			"The shortest Gospel, and the fastest: from John the Forerunner and Christ’s baptism, through his miracles in Galilee and Peter’s confession, on the road to Jerusalem, to the Passion and the empty tomb. It dwells on the Cross, and on how slowly the disciples understood.",
		length: "16 chapters",
		authors: [
			{
				name: "Mark",
				tradition: true,
				lived: "1st century AD",
				role: "Evangelist",
				summary:
					"John Mark of Jerusalem, companion of Paul and Barnabas, and later of Peter in Rome. Papias wrote around AD 100 that Mark set down Peter’s preaching. Tradition holds he founded the church of Alexandria and was martyred there.",
				feast: "25 April",
			},
		],
	},
	"Hebrews, 1 Peter": {
		summary:
			"Hebrews shows Christ greater than the angels, Moses and the priests: the true High Priest, whose one sacrifice fulfils the old covenant. 1 Peter encourages Christians suffering for Christ’s name, as living stones built into a holy priesthood.",
		authors: [
			PAUL(true),
			{
				id: "peter",
				name: "Peter",
				summary:
					"A fisherman of Capernaum, first called of the apostles, whom Christ named the rock. He denied Christ three times and was restored by him, led the apostles after Pentecost, and was crucified in Rome.",
			},
		],
		also: "Hebrews names no author. The Church received it as Paul’s, though some, ancient and modern, doubt he wrote it himself.",
	},
	"Matthew, Luke, Acts": {
		summary:
			"Matthew shows Jesus as the Messiah who fulfils the Law and the prophets, with his teaching gathered into five great discourses, the Sermon on the Mount first. Luke tells the story for a Gentile reader, from the Annunciation to the Ascension, and Acts, its second volume, follows the apostles from Pentecost to Paul preaching in Rome.",
		worship:
			"Acts is read at the Liturgy from Pascha to Pentecost; the songs of the Theotokos and of Zachariah (Luke 1) are the Ninth Ode.",
		authors: [
			{
				id: "matthew",
				name: "Matthew",
				tradition: true,
				summary:
					"A tax collector at Capernaum, also called Levi, who left his booth when Christ called him and became one of the Twelve. Tradition says he preached in the East and died a martyr.",
			},
			{
				name: "Luke",
				tradition: true,
				lived: "1st century AD",
				role: "Evangelist",
				summary:
					"A physician and companion of Paul on his journeys, who wrote for Theophilus after careful inquiry. Tradition says he painted the first icon of the Theotokos.",
				feast: "18 October",
			},
		],
	},
};
