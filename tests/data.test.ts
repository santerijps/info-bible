import { describe, expect, test } from "bun:test";
import { entities, entityById } from "../src/data/entities/index.ts";
import { book, mentionIndex } from "../src/lib/book.ts";
import { buildLinker } from "../src/lib/linker.ts";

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

	test("every entity is mentioned in Matthew, except map-only places", () => {
		const idx = mentionIndex(book);
		const mapOnly = new Set([
			"hebron",
			"tiberias",
			"machaerus",
			"ur",
			"haran",
			"susa",
			"samaria-city",
			"caesarea",
			"rome",
			"jordan-baptism",
			"wilderness-judea",
			"dead-sea",
			"mount-beatitudes",
			"mount-transfiguration",
			"mount-tabor",
			"samaria",
			"canaan",
			"pilate-wife",
			"zebedee-wife",
			"soldiers",
			"measure",
			"watch",
			"ninth-hour",
			"outer-darkness",
			"caiaphas-house",
			"philip",
		]);
		const missing = entities
			.filter((e) => !mapOnly.has(e.id) && !idx.has(e.id))
			.map((e) => e.id);
		expect(missing).toEqual([]);
	});
});

describe("linker", () => {
	const link = (text: string, c: number, v: number) =>
		buildLinker(entities)(text, c, v).flatMap((s) =>
			"id" in s ? [`${s.text}=${s.id}`] : [],
		);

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
			buildLinker(entities)(text, 21, 12)
				.map((s) => s.text)
				.join(""),
		).toBe(text);
	});
});
