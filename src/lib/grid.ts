/** Spherical transverse Mercator matching the OS National Grid's origin and scale, in kilometres. */
const R = 6378 * 0.9996;
const RAD = Math.PI / 180;
const LON0 = -2 * RAD;
const LAT0 = 49 * RAD;

/** Drawing area. x = easting, y = TOP - northing (so y grows downwards as in SVG). */
export const TOP = 1230;
export const MAP = { x: -25, y: 0, w: 700, h: 1240 } as const;

export function project(lat: number, lon: number): [number, number] {
  const p = lat * RAD;
  const l = lon * RAD - LON0;
  const e = 400 + R * Math.atanh(Math.cos(p) * Math.sin(l));
  const n = -100 + R * (Math.atan2(Math.tan(p), Math.cos(l)) - LAT0);
  return [e, TOP - n];
}

/** True when a point falls on the part of the world we draw (UK, Isle of Man, Ireland's near side). */
export function onMap(lat: number, lon: number): boolean {
  return lat > 49.8 && lat < 60.95 && lon > -8.3 && lon < 1.8;
}
