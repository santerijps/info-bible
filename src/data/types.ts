export type EntityKind =
	| "person"
	| "group"
	| "place"
	| "region"
	| "term"
	| "money"
	| "measure"
	| "object"
	| "nature"
	| "event";

export interface Entity {
	id: string;
	name: string;
	kind: EntityKind;
	/** One or two sentences: who or what this is, in plain words. */
	summary: string;
	/** Short label/value facts shown under the summary. */
	facts?: [label: string, value: string][];
	/**
	 * Words in the text that refer to this entity. Case matters for capitalised
	 * aliases; an all-lowercase alias also matches with a capital first letter.
	 * An alias may carry its own passages, which then replace `scope` for it.
	 */
	aliases?: (string | [text: string, scope: string])[];
	/**
	 * Limits the aliases to these passages ("Matthew 1:1-17", "Mark 6:3; Luke 4").
	 * Used to tell apart people who share a name. A scoped alias wins over an
	 * unscoped one with the same text.
	 */
	scope?: string;
	/** Passages where the unscoped aliases mean something else, and are not linked. */
	except?: string;
	/** For places: [longitude, latitude]. */
	at?: [number, number];
	/** Map location for a person or event, to show on the map from the popup. */
	placeId?: string;
	/** For people: the fuller profile behind “More about …”. */
	profile?: Profile;
}

/**
 * A person (or group) in someone's story: an entity id (lower case, opens that
 * entry) or a plain name, optionally with a short note such as "twin".
 */
export type Kin = string | [idOrName: string, note: string];

/** A birth, death or burial. Any part may be missing. */
export interface LifeEvent {
	/** "c. 6–4 BC", "AD 44". */
	when?: string;
	/** A place id (lower case, opens that entry) or a plain place name. */
	where?: string;
	/** How it happened, or where we know it from: "by tradition". */
	note?: string;
}

/** A person's fuller profile. Every field is optional; leave out what is not known. */
export interface Profile {
	/** What the name means, with its source if the Bible gives it. */
	meaning?: string;
	/** Other names, spellings or titles. */
	otherNames?: string;
	/** When they lived, short enough for a tag: "c. 1800s BC", "1st century AD". */
	lived?: string;
	/** How sure that date is, or where it comes from. */
	dating?: string;
	born?: LifeEvent;
	died?: LifeEvent;
	/** Where they were buried, when the Bible says and it differs from where they died. */
	buried?: LifeEvent;
	/** The period of history, in the timeline's words. */
	era?: string;
	/** People or nation: "Israelite", "Roman", "Idumean". */
	people?: string;
	/** Tribe of Israel, for Israelites. */
	tribe?: string;
	/** Office or calling: "King of Judah", "Apostle". */
	role?: string;
	home?: string;
	/** A few things they are remembered for, each one short sentence without a full stop. */
	knownFor?: string[];
	parents?: Kin[];
	spouses?: Kin[];
	siblings?: Kin[];
	children?: Kin[];
	/** People outside the family who matter in their story. */
	associates?: Kin[];
	/** Where else in the Bible to read about them. */
	scripture?: string[];
	/** Commemoration in the Orthodox calendar. */
	feast?: string;
}

export interface Polity {
	id: string;
	name: string;
	ruler?: string;
	/** Index into the map palette, 0-5. */
	tone: number;
}

export interface Era {
	id: string;
	name: string;
	/** Approximate years, negative = BC. */
	from: number;
	to: number;
	summary: string;
	/** Which polity each region belongs to in this era. */
	regions: Record<string, string>;
	polities: Polity[];
	/** Map labels for this era: [text, longitude, latitude, importance 1-3]. */
	labels: [text: string, lon: number, lat: number, rank: number][];
}

export interface Scene {
	/** Verse range in the scene's own book, e.g. "2:1-12" or "26:57-27:2". */
	range: string;
	title: string;
	/** Main place, its id from places. */
	place: string;
	/** Other places to mark on the map. */
	also?: string[];
	/** Draw a route through these places, in order. */
	route?: string[];
	era: string;
	/** Approximate year of the events (negative = BC); a range for spans. */
	year: number | [number, number];
	/** Map zoom: "city" (Jerusalem), "local" (one area), "land" (whole land), "world" (Near East). */
	zoom?: "city" | "local" | "land" | "world";
	note?: string;
}

export interface Anchor {
	id: string;
	label: string;
	short: string;
	/** Approximate year, negative = BC. Undated anchors have none. */
	year?: number;
	/** Shown when dates are disputed. */
	approx?: string;
	/** Major anchors appear on the full timeline; minor ones only when near. */
	major?: boolean;
	entityId?: string;
}
