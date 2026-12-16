/**
 * Equirectangular projection centred on the Holy Land: 100 map units per
 * degree of latitude, with longitude shrunk by cos(31.5°) so shapes near
 * Jerusalem keep their true proportions.
 */
export const LON0 = 19;
export const LAT0 = 39;
export const LON1 = 49;
export const LAT1 = 24;
export const SCALE = 100;
const K = Math.cos((31.5 * Math.PI) / 180);

export const project = (lon: number, lat: number): [number, number] => [
	(lon - LON0) * K * SCALE,
	(LAT0 - lat) * SCALE,
];

export const unproject = (x: number, y: number): [number, number] => [
	x / (K * SCALE) + LON0,
	LAT0 - y / SCALE,
];

export const WORLD = {
	width: project(LON1, LAT1)[0],
	height: project(LON1, LAT1)[1],
};

/** Map units per kilometre, for scale bars. */
export const UNITS_PER_KM = SCALE / 111.2;
