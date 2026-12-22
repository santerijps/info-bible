import type { Entity } from "../types.ts";
import { people } from "./people.ts";
import { places } from "./places.ts";
import { groups, measures, money, nature, terms } from "./terms.ts";

export const entities: Entity[] = [
	...people,
	...places,
	...groups,
	...terms,
	...money,
	...measures,
	...nature,
];

export const entityById: ReadonlyMap<string, Entity> = new Map(
	entities.map((e) => [e.id, e]),
);

/** Entities linked only on their first mention in each chapter, to keep the page calm. */
export const QUIET = new Set([
	"jesus",
	"god",
	"disciples",
	"holy-spirit",
	"christ",
	"kingdom-heaven",
	"son-of-man",
	"amen",
	"prophet",
	"temple",
	"pharisees",
	"scribes",
	"chief-priests",
	"jews",
	"eternal-life",
	"counselor",
]);
