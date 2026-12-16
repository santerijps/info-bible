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
		aliases: ["scribes", "scribe"],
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
			"The people of Judah and, more widely, all who worshipped the God of Israel and kept the Law. In Matthew mostly in the title ‘King of the Jews’.",
		aliases: ["Jews", "JEWS"],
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
			"Followers who learn from a teacher and live as he does. In Matthew, usually the Twelve.",
		aliases: ["disciples"],
	},
	{
		id: "centurion",
		name: "Centurion",
		kind: "group",
		summary:
			"A Roman officer commanding about 80 to 100 soldiers. Two centurions in Matthew show faith: one at Capernaum, one at the cross.",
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
			"The Roman prefect of Judea, who kept order, collected tribute and alone could order an execution. In Matthew, Pontius Pilate.",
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
			"A title used of Israel's king and of Israel itself; in Matthew it marks Jesus' unique relationship to the Father.",
		aliases: ["Son of God", "Son of the living God", "Son"],
	},
	{
		id: "king-of-jews",
		name: "King of the Jews",
		kind: "term",
		summary:
			"The title the wise men use for the newborn Jesus, and the charge written over his cross. To Rome, claiming it meant rebellion against Caesar.",
		aliases: ["King of the Jews", "KING OF THE JEWS", "King of Israel"],
	},
	{
		id: "son-of-david",
		name: "Son of David",
		kind: "term",
		summary:
			"A title for the expected Messiah as heir of King David. The sick and the crowds in Matthew call Jesus by it.",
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
			"A messenger from God. An angel of the Lord guides Joseph in dreams and announces the resurrection.",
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
		aliases: ["unleavened bread"],
	},
	{
		id: "preparation-day",
		name: "Preparation Day",
		kind: "event",
		summary:
			"Friday, the day of getting ready for the Sabbath. Jesus died and was buried on it.",
		aliases: ["Preparation Day"],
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
			"Hebrew for ‘God with us’, from Isaiah 7:14. Matthew begins and ends with this promise: ‘I am with you always’.",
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
			"‘My master’: a respectful title for a teacher of the Law. Jesus tells his disciples not to seek the title.",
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
		aliases: ["Eli, Eli, lima sabachthani", "Eli"],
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
		aliases: ["penny"],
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
		aliases: ["third hour", "sixth hour", "ninth hour", "eleventh hour"],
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
];
