import type { Entity } from "../types.ts";

export const groups: Entity[] = [
	{
		id: "pharisees",
		name: "Pharisees",
		kind: "group",
		summary:
			"A lay movement devoted to keeping the Law of Moses carefully in daily life, including the ‘traditions of the elders’. Popular with ordinary people, and Jesus' most frequent debating partners.",
		facts: [["Name", "Probably ‘separated ones’"]],
		aliases: ["Pharisees", "Pharisee"],
	},
	{
		id: "sadducees",
		name: "Sadducees",
		kind: "group",
		summary:
			"The priestly aristocracy of Jerusalem, who ran the temple. They accepted only the written Law of Moses and denied the resurrection of the dead.",
		aliases: ["Sadducees"],
	},
	{
		id: "scribes",
		name: "Scribes",
		kind: "group",
		summary:
			"Experts in the Law of Moses who copied, taught and applied it, often linked with the Pharisees. Also called lawyers or teachers of the law.",
		aliases: ["scribes", "scribe", "lawyers", "lawyer"],
	},
	{
		id: "chief-priests",
		name: "Chief priests",
		kind: "group",
		summary:
			"The high priest, former high priests and the leading priestly families who controlled the temple and led the Jewish council.",
		aliases: ["chief priests", "chief priest"],
	},
	{
		id: "high-priest",
		name: "High priest",
		kind: "term",
		summary:
			"Head of the priesthood and the temple, and president of the council. Under Rome the office was appointed and removed by the governor. In Jesus' trial, Caiaphas.",
		aliases: ["high priest"],
	},
	{
		id: "elders",
		name: "Elders",
		kind: "group",
		summary:
			"Leading lay men of Jerusalem's chief families, who sat with the priests on the council.",
		aliases: ["elders of the people", "elders"],
	},
	{
		id: "council",
		name: "Council (Sanhedrin)",
		kind: "group",
		summary:
			"The supreme Jewish court in Jerusalem, of 71 members led by the high priest. It could judge religious matters but, under Rome, not carry out executions.",
		aliases: ["council"],
	},
	{
		id: "herodians",
		name: "Herodians",
		kind: "group",
		summary:
			"Supporters of the Herod family's rule, and so of cooperation with Rome. They joined the Pharisees in testing Jesus about taxes.",
	},
	{
		id: "tax-collectors",
		name: "Tax collectors",
		kind: "group",
		summary:
			"Local men who bought the right to collect tolls and customs and kept what they could charge beyond it. Despised as cheats who worked with the occupiers.",
		aliases: ["tax collectors", "tax collector"],
	},
	{
		id: "sinners",
		name: "Sinners",
		kind: "group",
		summary:
			"People seen as openly breaking the Law, or whose work made keeping it impossible; social outcasts in pious eyes.",
		aliases: ["sinners"],
	},
	{
		id: "gentiles",
		name: "Gentiles",
		kind: "group",
		summary:
			"All the non-Jewish nations. Matthew begins with Gentile wise men and ends with a command to make disciples of all nations.",
		aliases: ["Gentiles", "Gentile"],
	},
	{
		id: "samaritans",
		name: "Samaritans",
		kind: "group",
		summary:
			"People of Samaria who kept the Law of Moses but worshipped on Mount Gerizim, not in Jerusalem. Jews and Samaritans were long-standing rivals.",
		aliases: ["Samaritans", "Samaritan"],
	},
	{
		id: "canaanite",
		name: "Canaanites",
		kind: "group",
		summary:
			"The old inhabitants of the land before Israel. Matthew calls the Syro-Phoenician woman ‘Canaanite’, recalling Israel's ancient neighbours.",
		aliases: ["Canaanite"],
	},
	{
		id: "jews",
		name: "Jews",
		kind: "group",
		summary:
			"The people of Judah and, more widely, all who worshipped the God of Israel and kept the Law. In John the word often means the leaders in Jerusalem who opposed Jesus, himself a Jew, as were his disciples and the evangelist.",
		aliases: ["Jews", "JEWS", "Jew", "Jews’"],
	},
	{
		id: "wise-men",
		name: "Wise men (magi)",
		kind: "group",
		summary:
			"Magi: scholars, astrologers and dream-interpreters, probably from Persia or Babylon. Matthew gives no number and does not call them kings; tradition counts three from the three gifts.",
		aliases: ["wise men"],
	},
	{
		id: "apostles",
		name: "The Twelve",
		kind: "group",
		summary:
			"The twelve disciples Jesus chose and sent out as apostles (‘ones sent’), a number matching the twelve tribes of Israel.",
		aliases: ["twelve apostles", "twelve disciples", "apostles"],
	},
	{
		id: "disciples",
		name: "Disciples",
		kind: "group",
		summary:
			"Followers who learn from a teacher and live as he does. In the Gospels, often the Twelve.",
		aliases: ["disciples"],
	},
	{
		id: "centurion",
		name: "Centurion",
		kind: "group",
		summary:
			"A Roman officer commanding about 80 to 100 soldiers. Two in the Gospels show faith: one at Capernaum, one at the cross, whom tradition calls Longinus.",
		aliases: ["centurion"],
	},
	{
		id: "soldiers",
		name: "Roman soldiers",
		kind: "group",
		summary:
			"Auxiliary troops of the governor, mostly recruited from Gentile cities of the region such as Caesarea and Sebaste.",
		aliases: ["soldiers of the governor"],
	},
	{
		id: "governor",
		name: "Governor",
		kind: "term",
		summary:
			"The Roman prefect of Judea, who kept order, collected tribute and alone could order an execution. In Jesus’ ministry, Pontius Pilate.",
		aliases: ["governor"],
	},
	{
		id: "tetrarch",
		name: "Tetrarch",
		kind: "term",
		summary:
			"‘Ruler of a quarter’: a title Rome gave to Herod's sons Antipas and Philip, below the rank of king.",
		aliases: ["tetrarch"],
	},
	{
		id: "zealot",
		name: "Zealot",
		kind: "term",
		summary:
			"One zealous for God and the Law. The Zealots later became a party of armed resistance against Rome (AD 66–70).",
		aliases: ["Zealot"],
	},
	{
		id: "eunuchs",
		name: "Eunuchs",
		kind: "group",
		summary:
			"Castrated men, often royal officials. Jesus uses the word for those who stay unmarried ‘for the sake of the Kingdom of Heaven’.",
		aliases: ["eunuchs"],
	},
	{
		id: "levites",
		name: "Levites",
		kind: "group",
		summary:
			"Men of the tribe of Levi who served in the temple as singers, gatekeepers and assistants to the priests.",
		aliases: ["Levites", "Levite"],
	},
	{
		id: "synagogue-ruler",
		name: "Ruler of the synagogue",
		kind: "group",
		summary:
			"The leading man of a synagogue, who looked after the building and arranged who read and taught at worship.",
		aliases: ["ruler of the synagogue", "rulers of the synagogue"],
	},
	{
		id: "greeks",
		name: "Greeks",
		kind: "group",
		summary:
			"People of Greek language and culture, and so Gentiles in general. The Greeks who came to the Passover were probably ‘God-fearers’, who worshipped the God of Israel without becoming Jews.",
		aliases: ["Greeks", "Greek"],
		scope: "Mark 7:26; John 7:35, 12:20",
	},
	{
		id: "romans",
		name: "Romans",
		kind: "group",
		summary:
			"The rulers of the land since 63 BC. The council feared that a popular Messiah would bring the legions down on temple and nation, as a revolt did in AD 70.",
	},
	{
		id: "dispersion",
		name: "The Dispersion",
		kind: "group",
		summary:
			"The Jews who lived outside the land of Israel, from Babylon to Rome: probably more than lived in it. Often called by its Greek name, the Diaspora.",
		aliases: ["Dispersion"],
	},
];

export const terms: Entity[] = [
	{
		id: "christ",
		name: "Christ / Messiah",
		kind: "term",
		summary:
			"‘Christ’ (Greek) and ‘Messiah’ (Hebrew) both mean ‘anointed one’: the king from David's line whom many expected God to send to free Israel.",
		aliases: ["Christ", "Messiah"],
	},
	{
		id: "son-of-man",
		name: "Son of Man",
		kind: "term",
		summary:
			"Jesus' favourite way of speaking of himself. It can mean simply ‘a human being’, but recalls Daniel 7's ‘one like a son of man’ who receives an everlasting kingdom.",
		aliases: ["Son of Man"],
	},
	{
		id: "son-of-god",
		name: "Son of God",
		kind: "term",
		summary:
			"A title used of Israel's king and of Israel itself; in the Gospels it marks Jesus' unique relationship to the Father.",
		aliases: [
			"Son of God",
			"Son of the living God",
			"Son of the Most High",
			"Son of the Most High God",
			"God’s Son",
			"Son",
		],
		// Where “Son” is how someone speaks to a son, or to a younger man.
		except: "Matthew 9:2, 21:28; Mark 2:5; Luke 2:48, 15:31, 16:25",
	},
	{
		id: "king-of-jews",
		name: "King of the Jews",
		kind: "term",
		summary:
			"The title the wise men use for the newborn Jesus in Matthew, and the charge written over his cross. To Rome, claiming it meant rebellion against Caesar.",
		aliases: ["King of the Jews", "KING OF THE JEWS", "King of Israel"],
	},
	{
		id: "son-of-david",
		name: "Son of David",
		kind: "term",
		summary:
			"A title for the expected Messiah as heir of King David. The sick and the crowds call Jesus by it.",
		aliases: ["son of David", "Son of David"],
	},
	{
		id: "kingdom-heaven",
		name: "Kingdom of Heaven",
		kind: "term",
		summary:
			"The reign of God breaking into the world, the heart of Jesus' preaching. Matthew mostly says ‘heaven’ where Mark and Luke say ‘Kingdom of God’, out of Jewish reverence for God's name.",
		aliases: [
			"Kingdom of Heaven",
			"Kingdom of God",
			"God’s Kingdom",
			"Kingdom of their Father",
			"Kingdom",
		],
	},
	{
		id: "good-news",
		name: "Gospel (Good News)",
		kind: "term",
		summary:
			"The ‘gospel’: the announcement that God's kingdom has come near in Jesus.",
		aliases: ["Good News"],
	},
	{
		id: "scriptures",
		name: "The Scriptures",
		kind: "term",
		summary:
			"The Hebrew Bible: the Law, the Prophets and the Writings, read in Hebrew and in Greek translation. Matthew quotes it over 60 times.",
		aliases: [
			"Scriptures",
			"Scripture",
			"the law and the prophets",
			"the law or the prophets",
		],
	},
	{
		id: "prophet",
		name: "Prophet",
		kind: "term",
		summary:
			"One who speaks God's word to the people. Matthew often says that events happened ‘that it might be fulfilled which was spoken through the prophet’.",
		aliases: ["prophet", "prophets"],
	},
	{
		id: "angel",
		name: "Angel",
		kind: "term",
		summary:
			"A messenger from God. Angels announce Jesus’ birth and his resurrection.",
		aliases: ["angel", "angels"],
	},
	{
		id: "demons",
		name: "Demons",
		kind: "term",
		summary:
			"Evil spirits, also called unclean spirits, that afflict people. Jesus' power over them is a sign that the kingdom of God has come.",
		aliases: [
			"demons",
			"demon",
			"demon-possessed",
			"unclean spirits",
			"unclean spirit",
		],
	},
	{
		id: "gehenna",
		name: "Gehenna",
		kind: "term",
		summary:
			"The Valley of Hinnom south of Jerusalem, once a place of child sacrifice and later of burning refuse; it became the name for the place of final judgement, ‘hell’.",
		at: [35.2297, 31.7686],
	},
	{
		id: "hades",
		name: "Hades",
		kind: "term",
		summary:
			"The Greek name for the realm of the dead (Hebrew Sheol). ‘The gates of Hades’ means the power of death.",
	},
	{
		id: "outer-darkness",
		name: "Outer darkness",
		kind: "term",
		summary:
			"A picture of exclusion from the light of the feast of God's kingdom: ‘weeping and gnashing of teeth’.",
		aliases: ["outer darkness"],
	},
	{
		id: "sabbath",
		name: "Sabbath",
		kind: "term",
		summary:
			"The seventh day, from Friday sunset to Saturday sunset, kept holy with rest from work as the Law commands. How to keep it was a frequent dispute.",
	},
	{
		id: "synagogue",
		name: "Synagogue",
		kind: "place",
		summary:
			"A ‘gathering’: a local meeting place for prayer, reading and teaching the Scriptures, and community business, run by local elders.",
		aliases: ["synagogue", "synagogues"],
	},
	{
		id: "passover",
		name: "Passover",
		kind: "event",
		summary:
			"The spring festival remembering Israel's deliverance from Egypt, kept on the 14th–15th of Nisan with a meal of lamb, unleavened bread and wine. Jerusalem filled with pilgrims.",
	},
	{
		id: "unleavened-bread",
		name: "Feast of Unleavened Bread",
		kind: "event",
		summary:
			"The seven-day festival that begins with Passover, when no leavened bread is eaten.",
		aliases: [
			"unleavened bread",
			"feast of unleavened bread",
			"Feast of Unleavened Bread",
		],
	},
	{
		id: "preparation-day",
		name: "Preparation Day",
		kind: "event",
		summary:
			"Friday, the day of getting ready for the Sabbath. Jesus died and was buried on it.",
		aliases: ["Preparation Day", "Preparation"],
	},
	{
		id: "baptism",
		name: "Baptism",
		kind: "term",
		summary:
			"Immersion in water. John's baptism was a sign of repentance in preparation for the coming judgement and kingdom.",
		aliases: ["baptism", "baptize", "baptized", "baptizing"],
	},
	{
		id: "repentance",
		name: "Repentance",
		kind: "term",
		summary:
			"Turning back to God: a change of mind and of life. The first word of both John's and Jesus' preaching.",
		aliases: ["repentance", "repent", "repented"],
	},
	{
		id: "parable",
		name: "Parable",
		kind: "term",
		summary:
			"A short story or comparison from everyday life that reveals something about God's kingdom, and hides it from those who will not hear.",
		aliases: ["parable", "parables"],
	},
	{
		id: "covenant",
		name: "Covenant",
		kind: "term",
		summary:
			"A binding agreement between God and his people. At the Last Supper Jesus speaks of ‘my blood of the new covenant’.",
		aliases: ["covenant"],
	},
	{
		id: "immanuel",
		name: "Immanuel",
		kind: "term",
		summary:
			"Hebrew for ‘God with us’, from Isaiah 7:14. Matthew’s Gospel begins and ends with this promise: ‘I am with you always’.",
	},
	{
		id: "hosanna",
		name: "Hosanna",
		kind: "term",
		summary:
			"Hebrew ‘save, please!’ from Psalm 118, sung at festivals; by Jesus' time a shout of praise.",
	},
	{
		id: "rabbi",
		name: "Rabbi",
		kind: "term",
		summary:
			"‘My master’: a respectful title for a teacher of the Law. Jesus tells his disciples not to seek the title. ‘Rabboni’ is a fuller Aramaic form.",
		aliases: ["Rabbi", "Rabboni"],
	},
	{
		id: "amen",
		name: "Amen",
		kind: "term",
		summary:
			"Hebrew ‘truly, so be it’. Jesus' ‘Most certainly I tell you’ translates his unusual ‘Amen, I tell you’.",
		aliases: ["Amen", "Most certainly"],
	},
	{
		id: "raca",
		name: "Raca",
		kind: "term",
		summary:
			"An Aramaic insult, roughly ‘empty-head’ or ‘good-for-nothing’.",
	},
	{
		id: "mammon",
		name: "Mammon",
		kind: "term",
		summary:
			"Aramaic for wealth or property, spoken of as a rival master to God.",
	},
	{
		id: "eli",
		name: "Eli, Eli, lima sabachthani",
		kind: "term",
		summary:
			"‘My God, my God, why have you forsaken me?’ Jesus' cry from the cross, the opening of Psalm 22, in Hebrew and Aramaic.",
		aliases: [
			"Eli, Eli, lima sabachthani",
			"Eloi, Eloi, lama sabachthani",
			"Eli",
		],
	},
	{
		id: "phylacteries",
		name: "Phylacteries",
		kind: "object",
		summary:
			"Small leather boxes holding Scripture verses, bound to the forehead and arm at prayer, following Deuteronomy 6:8.",
		aliases: ["phylacteries"],
	},
	{
		id: "fringes",
		name: "Fringes",
		kind: "object",
		summary:
			"Tassels on the four corners of a cloak, worn as a reminder of God's commandments (Numbers 15). The sick touched the fringe of Jesus' garment.",
		aliases: ["fringes", "fringe"],
	},
	{
		id: "tithe",
		name: "Tithe",
		kind: "term",
		summary:
			"A tenth of one's produce given to God for the priests and the poor. Some Pharisees tithed even garden herbs.",
		aliases: ["tithe"],
	},
	{
		id: "altar",
		name: "Altar",
		kind: "object",
		summary:
			"The great altar of burnt offering in the temple court, where sacrifices were made.",
		aliases: ["altar"],
	},
	{
		id: "oath",
		name: "Oaths",
		kind: "term",
		summary:
			"Swearing by God, heaven, the temple or the altar to back up one's word. Jesus taught a plain ‘yes’ or ‘no’ instead.",
		aliases: ["oath", "oaths"],
	},
	{
		id: "divorce-certificate",
		name: "Certificate of divorce",
		kind: "object",
		summary:
			"The written notice a husband gave his wife to divorce her (Deuteronomy 24:1), which let her remarry.",
		aliases: ["certificate of divorce"],
	},
	{
		id: "hypocrite",
		name: "Hypocrite",
		kind: "term",
		summary:
			"Greek for a stage actor: someone playing a part, whose outward piety hides a different heart.",
		aliases: ["hypocrites", "hypocrite", "Hypocrites"],
	},
	{
		id: "leprosy",
		name: "Leprosy",
		kind: "term",
		summary:
			"Biblical ‘leprosy’ covered many skin diseases that made a person ritually unclean and cut off from the community until a priest declared them clean.",
		aliases: ["leprosy", "leper", "lepers"],
	},
	{
		id: "cross",
		name: "Cross / crucifixion",
		kind: "term",
		summary:
			"Rome's execution for slaves and rebels: a slow, public death by being nailed or tied to a wooden cross. The condemned carried the crossbeam.",
		aliases: ["cross", "crucify", "crucified", "crucifixion"],
		except: "Luke 16:26",
	},
	{
		id: "crown-thorns",
		name: "Crown of thorns",
		kind: "object",
		summary:
			"A mock royal crown the soldiers twisted from thorny branches, with a reed for a sceptre and a scarlet cloak for a robe, to jeer at ‘the King of the Jews’.",
		aliases: ["crown of thorns"],
	},
	{
		id: "tomb",
		name: "Tomb",
		kind: "place",
		summary:
			"Wealthy families cut tombs into rock, with a bench for the body and a large stone rolled across the entrance.",
		aliases: ["tomb"],
	},
	{
		id: "whitewashed-tombs",
		name: "Whitewashed tombs",
		kind: "object",
		summary:
			"Tombs were whitewashed before festivals so pilgrims would not touch them by accident and become unclean.",
		aliases: ["whitened tombs"],
	},
	{
		id: "word",
		name: "The Word (Logos)",
		kind: "term",
		summary:
			"John’s name for the Son before he became man. The Greek logos means ‘word’ and ‘reason’; it recalls God creating by his word in Genesis 1, and the Wisdom of the Old Testament.",
		aliases: ["Word"],
		scope: "John 1:1-14",
	},
	{
		id: "lamb-of-god",
		name: "Lamb of God",
		kind: "term",
		summary:
			"John the Baptizer’s title for Jesus. It recalls the Passover lamb and the suffering Servant, ‘as a lamb that is led to the slaughter’ (Isaiah 53:7).",
		aliases: ["Lamb of God"],
	},
	{
		id: "counselor",
		name: "Counselor (Paraclete)",
		kind: "term",
		summary:
			"Jesus’ name in John for the Holy Spirit. The Greek parakletos is one called to someone’s side: a helper, comforter and advocate.",
		aliases: ["Counselor"],
	},
	{
		id: "eternal-life",
		name: "Eternal life",
		kind: "term",
		summary:
			"The life of the age to come, God’s own life shared with people. In John it begins already now, for those who know the Father and the Son.",
		aliases: ["eternal life"],
	},
	{
		id: "born-anew",
		name: "Born anew",
		kind: "term",
		summary:
			"The Greek can mean both ‘again’ and ‘from above’. Nicodemus takes it the first way; Jesus speaks of birth ‘of water and Spirit’, which the Church understands as baptism.",
		aliases: ["born anew"],
	},
	{
		id: "living-water",
		name: "Living water",
		kind: "term",
		summary:
			"In everyday speech, fresh running water rather than water from a cistern. Jesus uses it for the gift of the Holy Spirit.",
		aliases: ["living water"],
	},
	{
		id: "manna",
		name: "Manna",
		kind: "term",
		summary:
			"The ‘bread from heaven’ that fed Israel for forty years in the wilderness (Exodus 16). Jesus calls himself the true bread from heaven.",
		aliases: ["manna"],
	},
	{
		id: "resurrection",
		name: "Resurrection",
		kind: "term",
		summary:
			"The raising of the dead at the last day. Pharisees and most Jews hoped for it; Sadducees denied it. Christians confess that it has begun with Jesus.",
		aliases: ["resurrection"],
	},
	{
		id: "paradise",
		name: "Paradise",
		kind: "term",
		summary:
			"From a Persian word for a walled garden, used in Greek for Eden, and so for the place where the righteous rest with God.",
	},
	{
		id: "abrahams-bosom",
		name: "Abraham’s bosom",
		kind: "term",
		summary:
			"The place of honour beside Abraham, as at a banquet where guests lie side by side: a picture of the rest of the righteous dead.",
		aliases: ["Abraham’s bosom"],
	},
	{
		id: "abyss",
		name: "Abyss",
		kind: "term",
		summary:
			"The bottomless deep, thought of as the prison of evil spirits.",
		aliases: ["abyss"],
	},
	{
		id: "circumcision",
		name: "Circumcision",
		kind: "term",
		summary:
			"The sign of God’s covenant with Abraham, given to every Jewish boy on his eighth day, when he also received his name.",
		aliases: ["circumcision", "circumcise", "circumcised"],
	},
	{
		id: "purification",
		name: "Purification",
		kind: "term",
		summary:
			"Washing and offerings that made a person ritually clean again after childbirth, sickness or contact with the dead, and so able to enter the temple.",
		aliases: ["purification", "purifying"],
	},
	{
		id: "division-abijah",
		name: "Division of Abijah",
		kind: "group",
		summary:
			"One of the 24 divisions of priests, which took turns to serve in the temple for a week, twice a year. Abijah’s was the eighth (1 Chronicles 24:10).",
		aliases: ["priestly division of Abijah"],
	},
	{
		id: "incense-altar",
		name: "Altar of incense",
		kind: "object",
		summary:
			"The small golden altar inside the temple, in front of the inner veil, where a priest chosen by lot burned incense morning and evening.",
		aliases: ["altar of incense"],
	},
	{
		id: "booths",
		name: "Feast of Booths",
		kind: "event",
		summary:
			"The joyful autumn harvest feast, also called Tabernacles, when families lived for a week in huts of branches to recall the years in the wilderness. Water was poured at the altar and great lamps lit the temple court.",
		aliases: ["Feast of Booths"],
	},
	{
		id: "dedication",
		name: "Feast of the Dedication",
		kind: "event",
		summary:
			"Hanukkah: eight days in winter that recall the cleansing of the temple by Judas Maccabeus in 164 BC, after a pagan altar had been set up in it.",
		aliases: ["Feast of the Dedication"],
	},
	{
		id: "census",
		name: "The enrollment (census)",
		kind: "event",
		summary: "A registration of people and property for Roman taxes.",
		aliases: ["first enrollment"],
	},
	{
		id: "psalms",
		name: "Psalms",
		kind: "term",
		summary:
			"Israel’s book of 150 songs and prayers, many linked with David. Jesus quotes Psalm 110, ‘The Lord said to my Lord’, about the Messiah.",
		aliases: ["book of Psalms", "Psalms", "psalms"],
	},
	{
		id: "corban",
		name: "Corban",
		kind: "term",
		summary:
			"Hebrew for ‘offering’: a vow that set property apart for God, so that it could not be used for anyone else, even one’s own parents.",
	},
	{
		id: "abba",
		name: "Abba",
		kind: "term",
		summary:
			"Aramaic for ‘father’, the warm word used within a family. Jesus’ prayer in Gethsemane; the first Christians prayed it too (Romans 8:15).",
	},
	{
		id: "talitha-cumi",
		name: "Talitha cumi",
		kind: "term",
		summary:
			"Aramaic, Jesus’ everyday language: ‘Little girl, get up!’ Mark keeps his very words.",
		aliases: ["Talitha cumi"],
	},
	{
		id: "ephphatha",
		name: "Ephphatha",
		kind: "term",
		summary:
			"Aramaic for ‘Be opened!’, which Jesus said to a deaf man. Mark keeps the word itself.",
	},
	{
		id: "boanerges",
		name: "Boanerges",
		kind: "term",
		summary:
			"‘Sons of Thunder’: Jesus’ nickname for James and John, perhaps for their fiery temper. They once wanted to call down fire on a village.",
		aliases: ["Boanerges", "Sons of Thunder"],
	},
	{
		id: "feeding-trough",
		name: "Feeding trough (manger)",
		kind: "object",
		summary:
			"A trough for animals’ food, of stone or wood. Tradition since the 100s places the birth of Jesus in a cave at Bethlehem used as a stable.",
		aliases: ["feeding trough"],
	},
	{
		id: "linen-cloths",
		name: "Linen cloths",
		kind: "object",
		summary:
			"The dead were wrapped in linen with spices, and a separate cloth covered the face. In the empty tomb they were left behind.",
		aliases: ["linen cloths", "linen cloth"],
	},
	{
		id: "treasury",
		name: "Temple treasury",
		kind: "place",
		summary:
			"The part of the Court of the Women where thirteen trumpet-shaped chests stood to receive offerings.",
		aliases: ["treasury"],
	},
	{
		id: "vinegar",
		name: "Vinegar (sour wine)",
		kind: "object",
		summary:
			"Cheap, sharp wine mixed with water, the everyday drink of Roman soldiers. Giving it to Jesus recalls Psalm 69:21.",
		aliases: ["vinegar"],
	},
];

export const money: Entity[] = [
	{
		id: "denarius",
		name: "Denarius",
		kind: "money",
		summary:
			"A silver Roman coin, the usual day's wage for a labourer. Tribute to Caesar was paid in it, and it bore his image.",
		facts: [
			["Worth", "≈ one day's wages"],
			["Metal", "Silver, ≈ 3.8 g"],
		],
		aliases: ["denarius", "denarii"],
	},
	{
		id: "assarion",
		name: "Assarion",
		kind: "money",
		summary:
			"A small bronze coin worth 1⁄16 of a denarius, about half an hour's work. Two sparrows sold for one.",
		facts: [["Worth", "1⁄16 denarius"]],
		aliases: ["assarion"],
	},
	{
		id: "penny",
		name: "Penny (kodrantes)",
		kind: "money",
		summary:
			"The kodrantes, the smallest Roman bronze coin, worth 1⁄64 of a denarius: a few minutes of a day's wage.",
		facts: [["Worth", "1⁄64 denarius"]],
		aliases: ["penny", "quadrans"],
	},
	{
		id: "didrachma",
		name: "Didrachma (two-drachma coin)",
		kind: "money",
		summary:
			"A two-drachma silver coin, about two days' wages: the annual half-shekel tax every Jewish man paid for the temple.",
		facts: [["Worth", "≈ 2 denarii"]],
		aliases: ["didrachma"],
	},
	{
		id: "stater",
		name: "Stater",
		kind: "money",
		summary:
			"A silver coin worth four drachmas: exactly the temple tax for two people, Jesus and Peter.",
		facts: [["Worth", "≈ 4 denarii"]],
		aliases: ["stater"],
	},
	{
		id: "talent",
		name: "Talent",
		kind: "money",
		summary:
			"Not a coin but a weight of silver, about 30 kg, worth some 6,000 denarii: twenty years' wages for a labourer. Ten thousand talents was an unpayable sum.",
		facts: [
			["Worth", "≈ 6,000 denarii"],
			["Weight", "≈ 30–35 kg of silver"],
		],
		aliases: ["talent", "talents"],
	},
	{
		id: "silver-pieces",
		name: "Thirty pieces of silver",
		kind: "money",
		summary:
			"Judas' price, probably shekels of Tyre: about four months' wages, and the price of a slave in Exodus 21:32. Zechariah 11 mentions the same sum.",
		aliases: ["thirty pieces of silver", "pieces of silver"],
	},
	{
		id: "drachma",
		name: "Drachma",
		kind: "money",
		summary:
			"A silver Greek coin worth about a day’s wage, like the denarius. Ten may have been a woman’s savings or dowry.",
		facts: [["Worth", "≈ 1 denarius"]],
		aliases: ["drachma"],
	},
	{
		id: "mina",
		name: "Mina",
		kind: "money",
		summary:
			"A sum of 100 drachmas, about three months’ wages for a labourer; sixty made a talent.",
		facts: [["Worth", "≈ 100 denarii"]],
		aliases: ["mina", "minas"],
	},
	{
		id: "lepton",
		name: "Two small coins (lepta)",
		kind: "money",
		summary:
			"The lepton was the smallest coin in use, thin copper, worth 1⁄128 of a denarius. The widow could have kept one of her two.",
		facts: [["Worth", "1⁄128 denarius each"]],
		aliases: ["two small brass coins"],
	},
];

export const measures: Entity[] = [
	{
		id: "mile",
		name: "Mile",
		kind: "measure",
		summary:
			"The Roman mile, 1,000 paces (≈ 1.5 km). A Roman soldier could force a civilian to carry his gear for one mile.",
		facts: [["Length", "≈ 1.48 km"]],
		aliases: ["mile"],
	},
	{
		id: "measure",
		name: "Measure (seah)",
		kind: "measure",
		summary:
			"A seah, about 7 litres of flour. Three measures make bread for over a hundred people.",
		facts: [["Volume", "≈ 7 litres"]],
		aliases: ["three measures"],
	},
	{
		id: "watch",
		name: "Fourth watch",
		kind: "measure",
		summary:
			"The Romans split the night into four watches; the fourth ran from about 3 to 6 a.m.",
		aliases: ["fourth watch"],
	},
	{
		id: "ninth-hour",
		name: "Hours of the day",
		kind: "measure",
		summary:
			"The day was counted from about 6 a.m.: the third hour is about 9 a.m., the sixth noon, the ninth 3 p.m. and the eleventh 5 p.m.",
		aliases: [
			"third hour",
			"sixth hour",
			"seventh hour",
			"ninth hour",
			"tenth hour",
			"eleventh hour",
		],
	},
	{
		id: "stadia",
		name: "Stadion",
		kind: "measure",
		summary:
			"A Greek measure of distance, the length of a running track, about 185 metres. Eight made a Roman mile.",
		facts: [["Length", "≈ 185 m"]],
		aliases: ["stadia"],
	},
	{
		id: "cubit",
		name: "Cubit",
		kind: "measure",
		summary: "The length of a forearm, from the elbow to the fingertips.",
		facts: [["Length", "≈ 45 cm"]],
		aliases: ["cubit", "cubits"],
	},
	{
		id: "bath",
		name: "Bath (batos)",
		kind: "measure",
		summary:
			"A Hebrew measure for liquids. A hundred of oil was the yield of well over a hundred olive trees.",
		facts: [["Volume", "≈ 22–40 litres"]],
		aliases: ["batos"],
	},
	{
		id: "cor",
		name: "Cor",
		kind: "measure",
		summary:
			"The largest Hebrew dry measure, ten times the bath. A hundred of wheat was the harvest of a large farm.",
		facts: [["Volume", "≈ 220–400 litres"]],
		aliases: ["cors"],
	},
	{
		id: "metretes",
		name: "Metretes",
		kind: "measure",
		summary:
			"A Greek measure for liquids. Six jars of two or three each held some 500 to 700 litres.",
		facts: [["Volume", "≈ 39 litres"]],
		aliases: ["metretes"],
	},
	{
		id: "pound",
		name: "Roman pound (litra)",
		kind: "measure",
		summary:
			"The Roman pound, about a third of a kilogram. Nicodemus’ hundred pounds of spices, over 30 kg, was a burial fit for a king.",
		facts: [["Weight", "≈ 327 g"]],
		aliases: ["pound", "Roman pounds"],
		scope: "John 12:3, 19:39",
	},
];

export const nature: Entity[] = [
	{
		id: "gold-frankincense-myrrh",
		name: "Gold, frankincense and myrrh",
		kind: "object",
		summary:
			"Costly gifts fit for a king. Frankincense is an aromatic resin burned as incense; myrrh, a resin used in perfume and for burial.",
		aliases: ["frankincense", "myrrh"],
	},
	{
		id: "locusts",
		name: "Locusts and wild honey",
		kind: "nature",
		summary:
			"Desert food; locusts were among the insects the Law allowed. John's diet, like his camel-hair cloak, recalled Elijah.",
		aliases: ["locusts", "wild honey"],
	},
	{
		id: "camel",
		name: "Camel",
		kind: "nature",
		summary:
			"The largest animal in the land, and unclean to eat: so straining out a gnat but swallowing a camel, or a camel through a needle's eye.",
		aliases: ["camel", "camel’s"],
	},
	{
		id: "mustard-seed",
		name: "Mustard seed",
		kind: "nature",
		summary:
			"Proverbially the smallest of seeds, yet black mustard grows into a shrub up to 3 metres tall by the Sea of Galilee.",
		aliases: ["mustard seed", "grain of mustard seed"],
	},
	{
		id: "darnel",
		name: "Darnel",
		kind: "nature",
		summary:
			"A poisonous weed that looks like wheat until it heads out, so it cannot be weeded early.",
		aliases: ["darnel"],
	},
	{
		id: "yeast",
		name: "Yeast (leaven)",
		kind: "nature",
		summary:
			"A lump of old fermented dough mixed into new dough to make it rise; a picture of something small that spreads through the whole.",
		aliases: ["yeast"],
	},
	{
		id: "fig-tree",
		name: "Fig tree",
		kind: "nature",
		summary:
			"A common fruit tree in Israel, often a picture of the nation. Its leaves come in spring, a sign that summer is near.",
		aliases: ["fig tree"],
	},
	{
		id: "wineskins",
		name: "Wineskins",
		kind: "object",
		summary:
			"Goatskin bags for wine. New wine still ferments and stretches the skin, so it bursts old, brittle ones.",
		aliases: ["wineskins"],
	},
	{
		id: "millstone",
		name: "Millstone",
		kind: "object",
		summary:
			"A heavy stone for grinding grain; ‘a millstone’ here is the great upper stone turned by a donkey.",
		aliases: ["millstone"],
	},
	{
		id: "sparrows",
		name: "Sparrows",
		kind: "nature",
		summary:
			"Small birds sold cheaply as food for the poor: two for an assarion.",
		aliases: ["sparrows"],
	},
	{
		id: "lilies",
		name: "Lilies of the field",
		kind: "nature",
		summary:
			"Wildflowers of Galilee, perhaps anemones, which carpet the hills in spring.",
		aliases: ["lilies"],
	},
	{
		id: "vineyard",
		name: "Vineyard",
		kind: "nature",
		summary:
			"A walled plot of vines with a winepress and watchtower; in Isaiah 5 a picture of Israel.",
		aliases: ["vineyard"],
	},
	{
		id: "herd-of-pigs",
		name: "Herd of pigs",
		kind: "nature",
		summary:
			"Pigs were unclean under the Law; a large herd marks the east shore as Gentile land.",
		aliases: ["herd of pigs"],
	},
	{
		id: "nard",
		name: "Nard",
		kind: "nature",
		summary:
			"A fragrant oil from the root of a plant that grows in the Himalayas, brought by caravan and sealed in alabaster. A pound was worth nearly a year’s wages.",
		aliases: ["nard"],
	},
	{
		id: "hyssop",
		name: "Hyssop",
		kind: "nature",
		summary:
			"A small bushy herb, probably Syrian oregano. Israel used it to mark their doors with the blood of the Passover lamb (Exodus 12:22).",
		aliases: ["hyssop"],
	},
	{
		id: "sycamore",
		name: "Sycamore tree",
		kind: "nature",
		summary:
			"The sycamore fig, a broad evergreen with low branches that are easy to climb, grown in the Jordan valley and the lowlands for its fruit and wood. The tree Jesus names in Luke 17:6 is probably the black mulberry.",
		aliases: ["sycamore tree"],
	},
	{
		id: "carob-pods",
		name: "Carob pods",
		kind: "nature",
		summary:
			"The long, sweet pods of the carob tree, food for animals and for the very poor.",
		aliases: ["pods"],
	},
	{
		id: "palm-branches",
		name: "Palm branches",
		kind: "nature",
		summary:
			"A sign of victory and joy, waved at the Feast of Booths and when the Maccabees freed Jerusalem. Only John mentions palms, which gave Palm Sunday its name.",
		aliases: ["branches of the palm trees"],
	},
	{
		id: "vine",
		name: "Vine",
		kind: "nature",
		summary:
			"The grapevine, one of the land’s chief crops, cut back hard each year so that it bears more fruit. In the Prophets it is a picture of Israel; Jesus calls himself the true vine.",
		aliases: ["vine"],
	},
];
