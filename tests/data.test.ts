import { describe, expect, test } from "bun:test";
import { entities, entityById } from "../src/data/entities/index.ts";
import { GOSPELS } from "../src/data/gospels.ts";
import { bookText, mentions, mentionsNear } from "../src/lib/book.ts";
import { linkVerseText } from "../src/lib/linker.ts";
import { bookOf, key } from "../src/lib/refs.ts";

describe("entities", () => {
	test("ids are unique", () => {
		expect(entityById.size).toBe(entities.length);
	});

	test("every entity has a summary that ends in a full stop", () => {
		for (const e of entities) {
			expect(e.summary.length, e.id).toBeGreaterThan(20);
			expect(
				/[.!?’)]$/.test(e.summary),
				`${e.id}: “${e.summary.slice(-20)}”`,
			).toBe(true);
		}
	});

	test("placeId points at a place with coordinates", () => {
		for (const e of entities) {
			if (!e.placeId) continue;
			expect(
				entityById.get(e.placeId)?.at,
				`${e.id} → ${e.placeId}`,
			).toBeDefined();
		}
	});

	test("coordinates are [lon, lat] inside the map", () => {
		for (const e of entities) {
			if (!e.at) continue;
			const [lon, lat] = e.at;
			expect(lon, e.id).toBeGreaterThan(10);
			expect(lon, e.id).toBeLessThan(50);
			expect(lat, e.id).toBeGreaterThan(24);
			expect(lat, e.id).toBeLessThan(43);
		}
	});

	test("every entity is mentioned in the Gospels, except map-only places", () => {
		const idx = mentions();
		const mapOnly = new Set([
			"hebron",
			"machaerus",
			"ur",
			"haran",
			"susa",
			"caesarea",
			"rome",
			"wilderness-judea",
			"dead-sea",
			"mount-beatitudes",
			"mount-transfiguration",
			"mount-tabor",
			"canaan",
			"caiaphas-house",
			"samaria-city",
			"soldiers",
			"herod-lodging",
			"ein-karem",
		]);
		const missing = entities
			.filter((e) => !mapOnly.has(e.id) && !idx.has(e.id))
			.map((e) => e.id);
		expect(missing).toEqual([]);
	});
});

describe("person profiles", () => {
	const isId = (s: string) => /^[a-z0-9-]+$/.test(s);
	const withProfile = entities.filter((e) => e.profile);

	test("only people have profiles, and every profile id is a person", async () => {
		const { profiles } = await import("../src/data/entities/profiles.ts");
		for (const id of Object.keys(profiles))
			expect(entityById.get(id)?.kind, id).toBe("person");
		for (const e of withProfile) expect(e.kind, e.id).toBe("person");
	});

	test("relatives written as ids point at entries, and not at themselves", () => {
		for (const e of withProfile) {
			const p = e.profile!;
			for (const k of [
				...(p.parents ?? []),
				...(p.spouses ?? []),
				...(p.siblings ?? []),
				...(p.children ?? []),
				...(p.associates ?? []),
				...[p.born, p.died, p.buried].flatMap((ev) =>
					ev?.where ? [ev.where] : [],
				),
			]) {
				const who = typeof k === "string" ? k : k[0];
				if (!isId(who)) continue;
				expect(entityById.has(who), `${e.id} → ${who}`).toBe(true);
				expect(who, e.id).not.toBe(e.id);
			}
		}
	});

	test("tags stay short, and lists hold no full stops", () => {
		for (const e of withProfile) {
			const p = e.profile!;
			if (p.lived)
				expect(p.lived.length, `${e.id}: ${p.lived}`).toBeLessThan(36);
			for (const k of p.knownFor ?? [])
				expect(k.endsWith("."), `${e.id}: ${k}`).toBe(false);
		}
	});

	test("overview rows do not repeat a fact's label", () => {
		const own = [
			"Name",
			"Also called",
			"Lived",
			"Born",
			"Died",
			"Buried",
			"Period",
			"Role",
			"People",
			"Home",
			"Known for",
			"Feast",
		];
		for (const e of withProfile)
			for (const [k] of e.facts ?? [])
				expect(own.includes(k), `${e.id}: ${k}`).toBe(false);
	});
});

describe("linker", () => {
	const linkIn = (book: number, text: string, c: number, v: number) =>
		linkVerseText(text, key(book, c, v)).flatMap((s) =>
			"id" in s ? [`${s.text}=${s.id}`] : [],
		);

	const link = (text: string, c: number, v: number) => linkIn(1, text, c, v);

	test("tells people with the same name apart across the Gospels", () => {
		expect(linkIn(2, "James", 3, 17)).toEqual(["James=james-zebedee"]);
		expect(linkIn(2, "James", 3, 18)).toEqual(["James=james-alphaeus"]);
		expect(linkIn(2, "James", 6, 3)).toEqual(["James=james-brother"]);
		expect(linkIn(3, "Herod", 1, 5)).toEqual(["Herod=herod-great"]);
		expect(linkIn(3, "Herod", 23, 8)).toEqual(["Herod=herod-antipas"]);
		expect(linkIn(3, "Philip", 3, 1)).toEqual(["Philip=philip-tetrarch"]);
		expect(linkIn(3, "Lazarus", 16, 20)).toEqual([
			"Lazarus=lazarus-beggar",
		]);
		expect(linkIn(4, "Lazarus", 11, 1)).toEqual(["Lazarus=lazarus"]);
		expect(linkIn(4, "Mary", 11, 1)).toEqual(["Mary=mary-bethany"]);
		expect(linkIn(4, "“Mary.”", 20, 16)).toEqual(["Mary=mary-magdalene"]);
		expect(linkIn(4, "Bethany beyond the Jordan", 1, 28)).toEqual([
			"Bethany beyond the Jordan=jordan-baptism",
		]);
		expect(linkIn(4, "Judas (not Iscariot)", 14, 22)).toEqual([
			"Judas=thaddaeus",
			"Iscariot=judas-iscariot",
		]);
	});

	test("leaves a word alone where it is not the entry's", () => {
		expect(linkIn(2, "Son, your sins are forgiven you.", 2, 5)).toEqual([]);
		expect(linkIn(3, "‘Father, give me my share", 15, 12)).toEqual([]);
		expect(linkIn(3, "“Father, forgive them", 23, 34)).toEqual([
			"Father=god",
		]);
	});

	test("mentions come from the open book, or else from the first that has any", () => {
		expect(mentionsNear("capernaum", 3).book).toBe(3);
		expect(
			mentionsNear("capernaum", 3).refs.every((k) => bookOf(k) === 3),
		).toBe(true);
		expect(mentionsNear("nicodemus", 1).book).toBe(4);
	});

	test("leaves the text of every verse as it is", () => {
		for (const { no } of GOSPELS)
			for (const ch of bookText(no).chapters)
				for (const b of ch.blocks)
					for (const it of b.items)
						if (it.kind === "text")
							expect(
								linkVerseText(it.text, key(no, ch.n, 1))
									.map((s) => s.text)
									.join(""),
							).toBe(it.text);
	});

	test("tells people with the same name apart by passage", () => {
		expect(link("Herod", 2, 1)).toEqual(["Herod=herod-great"]);
		expect(link("Herod", 14, 1)).toEqual(["Herod=herod-antipas"]);
		expect(link("Simon", 4, 18)).toEqual(["Simon=peter"]);
		expect(link("Simon", 26, 6)).toEqual(["Simon=simon-leper"]);
		expect(link("Simon", 27, 32)).toEqual(["Simon=simon-cyrene"]);
		expect(link("John", 3, 1)).toEqual(["John=john-baptizer"]);
		expect(link("John", 17, 1)).toEqual(["John=john-zebedee"]);
		expect(link("Joseph", 1, 18)).toEqual(["Joseph=joseph"]);
		expect(link("Joseph", 27, 57)).toEqual(["Joseph=joseph-arimathaea"]);
	});

	test("prefers the longest alias", () => {
		expect(
			link("Mary Magdalene, Mary the mother of James and Joses", 27, 56),
		).toEqual([
			"Mary Magdalene=mary-magdalene",
			"Mary the mother of James and Joses=mary-james",
		]);
		expect(link("the Son of Man is Lord of the Sabbath", 12, 8)).toEqual([
			"Son of Man=son-of-man",
			"Sabbath=sabbath",
		]);
	});

	test("matches whole words only, with either apostrophe", () => {
		expect(
			link("Pharisees' and Pharisees’ but not Pharisees2", 5, 20),
		).toEqual(["Pharisees=pharisees", "Pharisees=pharisees"]);
		expect(link("a templet", 4, 5)).toEqual([]);
	});

	test("lowercase aliases also match at the start of a sentence", () => {
		expect(link("Temple", 4, 5)).toEqual(["Temple=temple"]);
	});

	test("keeps the text intact", () => {
		const text = "Jesus went up into the temple of God.";
		expect(
			linkVerseText(text, key(1, 21, 12))
				.map((s) => s.text)
				.join(""),
		).toBe(text);
	});
});
