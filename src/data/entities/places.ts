import type { Entity } from "../types.ts";

/**
 * Places and regions. Coordinates are [longitude, latitude]; for sites whose
 * location is uncertain the summary says so.
 */
export const places: Entity[] = [
	// Cities and towns
	{
		id: "jerusalem",
		name: "Jerusalem",
		kind: "place",
		at: [35.2345, 31.7767],
		summary:
			"The holy city, David's capital and the site of the temple. In Jesus' day a walled city of perhaps 40,000 people, swelling at the pilgrim festivals.",
		facts: [
			["Region", "Judea"],
			["Ruled by", "Roman prefect, from AD 6"],
		],
		aliases: ["Jerusalem", "Zion", "holy city"],
	},
	{
		id: "bethlehem",
		name: "Bethlehem",
		kind: "place",
		at: [35.2003, 31.7054],
		summary:
			"A small town about 9 km south of Jerusalem, King David's hometown and, as Micah foretold, the birthplace of Jesus.",
		facts: [
			["Distance", "≈ 9 km south of Jerusalem"],
			["Name", "‘House of bread’"],
		],
	},
	{
		id: "nazareth",
		name: "Nazareth",
		kind: "place",
		at: [35.3035, 32.7021],
		summary:
			"An obscure village in the hills of lower Galilee where Jesus grew up, perhaps a few hundred people. The large city of Sepphoris lay about 6 km away.",
		facts: [["Region", "Galilee, ruled by Herod Antipas"]],
		aliases: ["Nazareth", "Nazarene"],
	},
	{
		id: "capernaum",
		name: "Capernaum",
		kind: "place",
		at: [35.5753, 32.8806],
		summary:
			"A fishing town on the north shore of the Sea of Galilee that Jesus made his base: Matthew calls it ‘his own city’. Peter's house and a synagogue were there.",
		facts: [
			["Region", "Galilee"],
			["Name", "‘Village of Nahum’"],
		],
	},
	{
		id: "bethsaida",
		name: "Bethsaida",
		kind: "place",
		at: [35.6303, 32.91],
		summary:
			"A fishing town near where the Jordan enters the Sea of Galilee, home of Peter, Andrew and Philip. Jesus rebuked it for not repenting.",
		facts: [["Ruled by", "Philip the tetrarch"]],
	},
	{
		id: "chorazin",
		name: "Chorazin",
		kind: "place",
		at: [35.5636, 32.9114],
		summary:
			"A town in the hills about 3 km north of Capernaum, built of black basalt. Jesus rebuked it for not repenting despite his miracles.",
	},
	{
		id: "magdala",
		name: "Magadan / Magdala",
		kind: "place",
		at: [35.517, 32.825],
		summary:
			"A fishing town on the west shore of the Sea of Galilee, home of Mary Magdalene. A first-century synagogue was found there in 2009. Matthew 15:39 reads ‘Magdala’ in the WEB; other manuscripts have ‘Magadan’.",
		aliases: ["Magdala", "Magadan"],
	},
	{
		id: "gennesaret",
		name: "Gennesaret",
		kind: "place",
		at: [35.523, 32.865],
		summary:
			"A small fertile plain on the north-west shore of the Sea of Galilee, between Magdala and Capernaum. The lake was also named after it.",
	},
	{
		id: "gergesa",
		name: "Country of the Gergesenes",
		kind: "place",
		at: [35.6505, 32.8253],
		summary:
			"The east shore of the Sea of Galilee, in the Decapolis, where Jesus drove demons into pigs. Manuscripts differ: Gergesa, Gadara or Gerasa, so Mark and Luke have ‘Gadarenes’ here. Gergesa is probably Kursi, by the shore.",
		aliases: ["Gergesenes", "Gadarenes"],
	},
	{
		id: "tyre",
		name: "Tyre",
		kind: "place",
		at: [35.1955, 33.2705],
		summary:
			"An ancient Phoenician port city, rich from sea trade and purple dye. In Jesus' day it was part of the Roman province of Syria.",
	},
	{
		id: "sidon",
		name: "Sidon",
		kind: "place",
		at: [35.3729, 33.563],
		summary:
			"An old Phoenician port about 35 km north of Tyre; with Tyre, a byword for a wealthy Gentile city.",
	},
	{
		id: "caesarea-philippi",
		name: "Caesarea Philippi",
		kind: "place",
		at: [35.6947, 33.2482],
		summary:
			"A city at the springs of the Jordan below Mount Hermon, rebuilt by Philip the tetrarch in honour of Caesar. A shrine to the god Pan was there. Peter confessed Jesus as the Christ in this region.",
		facts: [["Ruled by", "Philip the tetrarch"]],
		aliases: ["Caesarea Philippi"],
	},
	{
		id: "jericho",
		name: "Jericho",
		kind: "place",
		at: [35.444, 31.858],
		summary:
			"An oasis city in the Jordan valley, about 250 m below sea level, with Herod's winter palace. Pilgrims from Galilee passed through it to climb to Jerusalem.",
		facts: [["Climb to Jerusalem", "≈ 1,000 m in 25 km"]],
	},
	{
		id: "bethany",
		name: "Bethany",
		kind: "place",
		at: [35.2611, 31.7714],
		summary:
			"A village on the east slope of the Mount of Olives, about 3 km from Jerusalem, where Jesus stayed during his last week.",
	},
	{
		id: "bethphage",
		name: "Bethphage",
		kind: "place",
		at: [35.252, 31.778],
		summary:
			"A village on the Mount of Olives near Bethany, where the disciples found the donkey for Jesus' entry into Jerusalem. The WEB spells it ‘Bethsphage’.",
		aliases: ["Bethsphage", "Bethphage"],
	},
	{
		id: "ramah",
		name: "Ramah",
		kind: "place",
		at: [35.2306, 31.8494],
		summary:
			"A town about 8 km north of Jerusalem where exiles were gathered before being taken to Babylon; Jeremiah pictures Rachel weeping there.",
	},
	{
		id: "arimathaea",
		name: "Arimathaea",
		kind: "place",
		at: [35.0236, 32.0006],
		summary:
			"Home town of Joseph who buried Jesus, probably Ramathaim (Samuel's birthplace), north-west of Jerusalem. Its location is not certain.",
		aliases: ["Arimathaea"],
	},
	{
		id: "cyrene",
		name: "Cyrene",
		kind: "place",
		at: [21.855, 32.822],
		summary:
			"A Greek city in North Africa (in modern Libya) with a large Jewish community, home of Simon who carried Jesus' cross.",
	},
	{
		id: "babylon",
		name: "Babylon",
		kind: "place",
		at: [44.4209, 32.5364],
		summary:
			"Capital of the Neo-Babylonian empire on the Euphrates. Nebuchadnezzar took Judah's leaders there in 597 and 586 BC: ‘the exile to Babylon’ marks Matthew's genealogy.",
		facts: [["Exile", "597–539 BC"]],
	},
	{
		id: "nineveh",
		name: "Nineveh",
		kind: "place",
		at: [43.153, 36.3594],
		summary:
			"Capital of the Assyrian empire on the Tigris, opposite modern Mosul. It repented at Jonah's preaching; it was destroyed in 612 BC.",
		aliases: ["Nineveh", "Ninevites"],
	},
	{
		id: "sodom",
		name: "Sodom",
		kind: "place",
		at: [35.4, 31.08],
		summary:
			"A city of the Jordan plain destroyed by fire in Abraham's day, a byword for wickedness. Its site is unknown: near the south of the Dead Sea, or north of it at Tall el-Hammam.",
	},
	{
		id: "gomorrah",
		name: "Gomorrah",
		kind: "place",
		at: [35.42, 31.0],
		summary: "Sodom's sister city, destroyed with it. Its site is unknown.",
	},
	{
		id: "hebron",
		name: "Hebron",
		kind: "place",
		at: [35.0998, 31.5326],
		summary:
			"Where Abraham, Isaac and Jacob were buried, and David's first capital. Herod built the great enclosure over the cave of Machpelah.",
	},
	{
		id: "tiberias",
		name: "Tiberias",
		kind: "place",
		at: [35.5312, 32.7922],
		summary:
			"Herod Antipas' new capital on the Sea of Galilee, founded c. AD 19 and named after the emperor Tiberius.",
	},
	{
		id: "machaerus",
		name: "Machaerus",
		kind: "place",
		at: [35.6497, 31.5592],
		summary:
			"A Herodian fortress-palace east of the Dead Sea where, by Josephus' account, John the Baptizer was imprisoned and killed.",
	},
	{
		id: "ur",
		name: "Ur",
		kind: "place",
		at: [46.1031, 30.9625],
		summary:
			"An ancient Sumerian city in southern Mesopotamia, Abraham's homeland according to Genesis.",
	},
	{
		id: "haran",
		name: "Haran",
		kind: "place",
		at: [39.0306, 36.8656],
		summary:
			"A trading city in upper Mesopotamia where Abraham's family settled before he went on to Canaan.",
	},
	{
		id: "susa",
		name: "Susa",
		kind: "place",
		at: [48.2575, 32.1897],
		summary:
			"A royal city of the Persian kings, who let the exiles return to Judah from 538 BC.",
	},
	{
		id: "samaria-city",
		name: "Samaria (city)",
		kind: "place",
		at: [35.1897, 32.2808],
		summary:
			"Capital of the northern kingdom of Israel, taken by Assyria in 722 BC. Herod rebuilt it as Sebaste.",
	},
	{
		id: "caesarea",
		name: "Caesarea Maritima",
		kind: "place",
		at: [34.8917, 32.5],
		summary:
			"Herod's harbour city on the coast, seat of the Roman governors of Judea.",
	},
	{
		id: "rome",
		name: "Rome",
		kind: "place",
		at: [12.4964, 41.9028],
		summary: "Capital of the Roman empire, which ruled Judea from 63 BC.",
	},

	// Jerusalem sites
	{
		id: "temple",
		name: "Temple",
		kind: "place",
		at: [35.2354, 31.7781],
		summary:
			"The Second Temple in Jerusalem, rebuilt from 516 BC and vastly enlarged by Herod the Great from 20 BC. The centre of Jewish worship and sacrifice; the Romans destroyed it in AD 70.",
		facts: [
			["Herod's rebuilding", "from 20/19 BC"],
			["Destroyed", "AD 70, by Rome"],
		],
		aliases: ["temple", "sanctuary", "temple of God"],
	},
	{
		id: "mount-olives",
		name: "Mount of Olives",
		kind: "place",
		at: [35.2445, 31.7784],
		summary:
			"The ridge east of Jerusalem across the Kidron valley, about 80 m higher than the Temple Mount. Jesus taught about the end of the age there.",
		aliases: [
			"Mount of Olives",
			"mount of Olives",
			"mount that is called Olivet",
			"mountain that is called Olivet",
			"Olivet",
		],
	},
	{
		id: "gethsemane",
		name: "Gethsemane",
		kind: "place",
		at: [35.2398, 31.7794],
		summary:
			"An olive grove at the foot of the Mount of Olives (the name means ‘oil press’), where Jesus prayed and was arrested.",
	},
	{
		id: "golgotha",
		name: "Golgotha",
		kind: "place",
		at: [35.2296, 31.7784],
		summary:
			"‘The place of a skull’, just outside the city walls of the time, where Jesus was crucified. Since the 300s it has been located at the Church of the Holy Sepulchre.",
		aliases: [
			"Golgotha",
			"place of a skull",
			"Place of a Skull",
			"The Skull",
		],
	},
	{
		id: "praetorium",
		name: "Praetorium",
		kind: "place",
		at: [35.2285, 31.7762],
		summary:
			"The governor's headquarters in Jerusalem, probably Herod's former palace on the west side of the city (some say the Antonia fortress by the temple).",
	},
	{
		id: "caiaphas-house",
		name: "Court of the high priest",
		kind: "place",
		at: [35.2297, 31.7715],
		summary:
			"Caiaphas' residence, where Jesus was questioned at night. Traditionally placed on the south-west hill of Jerusalem.",
		aliases: ["court of the high priest"],
	},
	{
		id: "field-blood",
		name: "Field of Blood",
		kind: "place",
		at: [35.2318, 31.7697],
		summary:
			"A potter's field bought with Judas' thirty pieces of silver as a burial ground for foreigners. Traditionally Akeldama, in the Hinnom valley south of the city.",
		aliases: ["Field of Blood", "potter’s field"],
	},

	// Landscape
	{
		id: "sea-galilee",
		name: "Sea of Galilee",
		kind: "place",
		at: [35.59, 32.82],
		summary:
			"A freshwater lake about 21 km long and 13 km wide, 210 m below sea level, ringed by fishing towns. Much of Jesus' ministry happened on and around it.",
		facts: [
			["Size", "≈ 21 × 13 km"],
			["Also called", "Lake of Gennesaret, Sea of Tiberias"],
		],
		aliases: [
			"Sea of Galilee",
			"sea of Galilee",
			"Sea of Tiberias",
			"sea of Tiberias",
			"lake of Gennesaret",
		],
	},
	{
		id: "jordan",
		name: "Jordan River",
		kind: "place",
		at: [35.56, 32.3],
		summary:
			"The river that flows from the slopes of Mount Hermon through the Sea of Galilee to the Dead Sea, the lowest point on earth. John baptised in it.",
		aliases: ["Jordan"],
	},
	{
		id: "jordan-baptism",
		name: "Baptism site",
		kind: "place",
		at: [35.548, 31.838],
		summary:
			"John's traditional baptising place, on the Jordan near Jericho, called ‘Bethany beyond the Jordan’ in John's Gospel.",
		aliases: ["Bethany beyond the Jordan"],
	},
	{
		id: "wilderness-judea",
		name: "Wilderness of Judea",
		kind: "place",
		at: [35.33, 31.62],
		summary:
			"The dry, rocky hills that fall from Jerusalem and Bethlehem to the Dead Sea, where John preached and Jesus was tempted.",
		aliases: ["wilderness of Judea"],
	},
	{
		id: "dead-sea",
		name: "Dead Sea",
		kind: "place",
		at: [35.5, 31.5],
		summary:
			"A salt lake about 430 m below sea level, the lowest place on land. The Jordan ends here.",
	},
	{
		id: "mount-beatitudes",
		name: "Mountain of the Sermon",
		kind: "place",
		at: [35.556, 32.881],
		summary:
			"Matthew names no mountain. Tradition places the Sermon on the Mount on the hill above Capernaum and Tabgha.",
	},
	{
		id: "mount-transfiguration",
		name: "Mountain of the Transfiguration",
		kind: "place",
		at: [35.857, 33.416],
		summary:
			"Matthew names only ‘a high mountain’. Mount Hermon, near Caesarea Philippi, fits the story's setting; since the 300s tradition has named Mount Tabor in Galilee.",
	},
	{
		id: "mount-tabor",
		name: "Mount Tabor",
		kind: "place",
		at: [35.3906, 32.687],
		summary:
			"A round hill rising 575 m from the Jezreel valley; the traditional site of the Transfiguration.",
	},

	// Regions
	{
		id: "galilee",
		name: "Galilee",
		kind: "region",
		at: [35.38, 32.85],
		summary:
			"The fertile northern region, ruled in Jesus' day by Herod Antipas. Jewish but surrounded by Gentile lands: Isaiah's ‘Galilee of the Gentiles’. Jesus grew up and ministered here.",
		facts: [["Ruled by", "Herod Antipas, 4 BC – AD 39"]],
		aliases: ["Galilee", "Galilean", "Galileans"],
	},
	{
		id: "judea",
		name: "Judea",
		kind: "region",
		at: [35.08, 31.6],
		summary:
			"The southern hill country around Jerusalem, the heartland of the old kingdom of Judah. From AD 6 it was governed directly by a Roman prefect.",
		facts: [["Ruled by", "Roman prefect, from AD 6"]],
	},
	{
		id: "judah-land",
		name: "Judah (land)",
		kind: "region",
		at: [35.1, 31.55],
		summary:
			"The tribal land and old kingdom of Judah in the southern hills, later called Judea. Bethlehem lay in it.",
		aliases: ["Judah"],
		scope: "Matthew 2:6; Luke 1:39",
	},
	{
		id: "samaria",
		name: "Samaria",
		kind: "region",
		at: [35.2, 32.25],
		summary:
			"The central hill country between Galilee and Judea, home of the Samaritans, whom Jews regarded as a mixed people with a rival temple on Mount Gerizim.",
	},
	{
		id: "decapolis",
		name: "Decapolis",
		kind: "region",
		at: [35.95, 32.45],
		summary:
			"‘Ten cities’: a league of Greek-speaking cities, mostly east of the Jordan, such as Gerasa, Gadara and Hippos, and Scythopolis west of it. Gentile territory under the province of Syria.",
	},
	{
		id: "perea",
		name: "Perea (beyond the Jordan)",
		kind: "region",
		at: [35.72, 31.95],
		summary:
			"The land east of the Jordan, ‘beyond the Jordan’, ruled with Galilee by Herod Antipas. Pilgrims from Galilee often travelled through it to avoid Samaria.",
		aliases: ["beyond the Jordan", "other side of the Jordan"],
	},
	{
		id: "syria",
		name: "Syria",
		kind: "region",
		at: [36.5, 34.2],
		summary:
			"The large Roman province to the north, governed from Antioch. It took in Phoenicia and the Decapolis.",
		aliases: ["Syria", "Syrian"],
	},
	{
		id: "egypt",
		name: "Egypt",
		kind: "region",
		at: [31.2, 30.4],
		summary:
			"The Nile kingdom, a Roman province from 30 BC, with large Jewish communities, especially in Alexandria. Joseph, Mary and Jesus fled there from Herod, as Israel once came out of Egypt.",
	},
	{
		id: "zebulun",
		name: "Zebulun",
		kind: "region",
		at: [35.28, 32.76],
		summary:
			"Tribal land in lower Galilee, around Nazareth, named after a son of Jacob.",
	},
	{
		id: "naphtali",
		name: "Naphtali",
		kind: "region",
		at: [35.48, 33.02],
		summary:
			"Tribal land in upper Galilee west of the Sea of Galilee, around Capernaum; the first land Assyria conquered (733 BC).",
	},
	{
		id: "israel",
		name: "Israel",
		kind: "region",
		at: [35.2, 32.0],
		summary:
			"The people descended from Jacob (renamed Israel) and their land. Matthew uses the name for the whole people of God, ‘the lost sheep of the house of Israel’.",
		aliases: ["Israel", "Israelite"],
	},
	{
		id: "canaan",
		name: "Canaan",
		kind: "region",
		at: [35.1, 31.9],
		summary:
			"The old name for the land between the Jordan and the Mediterranean, promised to Abraham.",
	},

	// Others in Mark, Luke and John
	{
		id: "cana",
		name: "Cana",
		kind: "place",
		at: [35.3014, 32.822],
		summary:
			"A village in the hills of Galilee, home of Nathanael, where Jesus turned water into wine. Probably Khirbet Qana, north of Nazareth; pilgrims visit Kafr Kanna, which is nearer.",
		facts: [["Region", "Galilee"]],
	},
	{
		id: "nain",
		name: "Nain",
		kind: "place",
		at: [35.348, 32.631],
		summary:
			"A village on the slope of the hill of Moreh, about 9 km south-east of Nazareth, where Jesus raised a widow’s only son.",
	},
	{
		id: "emmaus",
		name: "Emmaus",
		kind: "place",
		at: [35.1361, 31.8397],
		summary:
			"A village sixty stadia (about 11 km) from Jerusalem. Its site is uncertain: el-Qubeibeh, shown here, Abu Ghosh and Motza have been proposed, and Nicopolis, much further off, is the oldest tradition.",
	},
	{
		id: "dalmanutha",
		name: "Dalmanutha",
		kind: "place",
		at: [35.512, 32.838],
		summary:
			"A place on the west shore of the Sea of Galilee, named only by Mark. Matthew has Magdala here, so it was probably close by; its site is not certain.",
	},
	{
		id: "zarephath",
		name: "Zarephath",
		kind: "place",
		at: [35.2917, 33.4575],
		summary:
			"A Phoenician town between Tyre and Sidon where Elijah stayed with a widow during the famine and raised her son (1 Kings 17).",
	},
	{
		id: "ein-karem",
		name: "Ein Karem",
		kind: "place",
		at: [35.1622, 31.7672],
		summary:
			"A village in the hills west of Jerusalem, by tradition the home of Zacharias and Elizabeth and the birthplace of John the Baptizer. Luke says only ‘a city of Judah’.",
	},
	{
		id: "sychar",
		name: "Sychar",
		kind: "place",
		at: [35.287, 32.214],
		summary:
			"A town in Samaria near Jacob’s well, probably Askar, at the foot of Mount Ebal and close to ancient Shechem.",
	},
	{
		id: "jacobs-well",
		name: "Jacob’s well",
		kind: "place",
		at: [35.2853, 32.2094],
		summary:
			"A deep well near Shechem where Jesus asked a Samaritan woman for water. It is still there, inside an Orthodox church in Nablus.",
		aliases: ["Jacob’s well"],
	},
	{
		id: "mount-gerizim",
		name: "Mount Gerizim",
		kind: "place",
		at: [35.2733, 32.2003],
		summary:
			"The holy mountain of the Samaritans, 881 m high, above Jacob’s well. Their temple there was destroyed by the Jewish ruler John Hyrcanus about 110 BC, but they kept worshipping on it, as they do today.",
		aliases: ["this mountain"],
		scope: "John 4:20-21",
	},
	{
		id: "aenon",
		name: "Enon (Aenon)",
		kind: "place",
		at: [35.55, 32.37],
		summary:
			"A place with ‘much water’ near Salim, where John baptised. The name means ‘springs’. An old tradition puts it in the Jordan valley south of Scythopolis; others look near Shechem.",
		aliases: ["Enon"],
	},
	{
		id: "salim",
		name: "Salim",
		kind: "place",
		at: [35.53, 32.39],
		summary:
			"A place near Enon, where John baptised. Its site is uncertain, probably in the Jordan valley south of Scythopolis.",
	},
	{
		id: "ephraim",
		name: "Ephraim",
		kind: "place",
		at: [35.3006, 31.9528],
		summary:
			"A town on the edge of the wilderness where Jesus withdrew with his disciples before his last Passover. Probably modern Taybeh, about 20 km north-east of Jerusalem.",
	},
	{
		id: "bethesda",
		name: "Pool of Bethesda",
		kind: "place",
		at: [35.2361, 31.7815],
		summary:
			"A double pool north of the temple, by the sheep gate. Excavation has found the two basins, with porches on four sides and a fifth between them, as John describes.",
		aliases: ["Bethesda"],
	},
	{
		id: "siloam",
		name: "Siloam",
		kind: "place",
		at: [35.2351, 31.7703],
		summary:
			"The pool at the southern end of Jerusalem, fed from the Gihon spring by King Hezekiah’s tunnel. Its broad steps were found in 2004. Luke also mentions a tower there that fell and killed eighteen people.",
	},
	{
		id: "kidron",
		name: "Kidron",
		kind: "place",
		at: [35.2378, 31.7765],
		summary:
			"The valley between Jerusalem and the Mount of Olives, whose stream runs only after winter rain. David crossed it in flight from Absalom, and Jesus on the night of his arrest.",
	},
	{
		id: "solomons-porch",
		name: "Solomon’s porch",
		kind: "place",
		at: [35.2369, 31.7785],
		summary:
			"The covered colonnade along the east side of the temple court, thought to be older than Herod’s building. The first Christians met there (Acts 5:12).",
		aliases: ["Solomon’s porch"],
	},
	{
		id: "herod-lodging",
		name: "Herod Antipas’ lodging",
		kind: "place",
		at: [35.2324, 31.7764],
		summary:
			"Where Antipas stayed when he came to Jerusalem for the feasts, probably the old palace of the Hasmonean kings, between the temple and the governor’s headquarters.",
	},
	{
		id: "gabbatha",
		name: "The Pavement (Gabbatha)",
		kind: "place",
		at: [35.2281, 31.7759],
		summary:
			"The paved place outside the governor’s headquarters where Pilate sat in judgement on Jesus. The meaning of Gabbatha is uncertain, perhaps ‘raised place’.",
		aliases: ["The Pavement", "Gabbatha"],
	},
	{
		id: "idumea",
		name: "Idumaea",
		kind: "region",
		at: [34.95, 31.2],
		summary:
			"The land south of Judea, settled by Edomites after the exile and made Jewish by force about 125 BC. Herod the Great’s family came from it.",
		aliases: ["Idumaea"],
	},
	{
		id: "ituraea",
		name: "Ituraea",
		kind: "region",
		at: [35.85, 33.35],
		summary:
			"A district around Mount Hermon, named after an Arab people, part of the territory of Philip the tetrarch.",
	},
	{
		id: "trachonitis",
		name: "Trachonitis",
		kind: "region",
		at: [36.5, 33.05],
		summary:
			"‘Rough country’: the lava lands south of Damascus, known for bandits, part of the territory of Philip the tetrarch.",
	},
	{
		id: "abilene",
		name: "Abilene",
		kind: "region",
		at: [36.1, 33.62],
		summary:
			"A small district around the town of Abila, north-west of Damascus, ruled by Lysanias.",
	},
];
