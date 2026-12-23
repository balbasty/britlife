// Turns Natural Earth 1:10m map subunits (public domain, filtered to the UK, Ireland and the Isle of Man)
// into SVG paths on a spherical approximation of the OS National Grid. Units are kilometres; y points down.
// Usage: node scripts/build-map.mjs <uk.geojson> > src/data/uk-map.json
import { readFileSync } from 'node:fs';
import { project } from '../src/lib/grid.ts';
const MIN_AREA = 4; // km² of the triangle a point must span to be kept
const MIN_ISLAND = 9; // km²

const tri = (a, b, c) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2;
const area = r => Math.abs(r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
function simplify(ring) { // Visvalingam-Whyatt
  const pts = ring.slice();
  while (pts.length > 4) {
    let best = Infinity, at = -1;
    for (let i = 0; i < pts.length; i++) {
      const t = tri(pts[(i + pts.length - 1) % pts.length], pts[i], pts[(i + 1) % pts.length]);
      if (t < best) { best = t; at = i; }
    }
    if (best > MIN_AREA) break;
    pts.splice(at, 1);
  }
  return pts;
}
const out = {};
for (const f of JSON.parse(readFileSync(process.argv[2], 'utf8')).features) {
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  out[f.properties.id] = polys.map(p => p[0].slice(0, -1).map(([lon, lat]) => project(lat, lon)))
    .filter(r => area(r) > MIN_ISLAND)
    .map(simplify)
    .map(r => 'M' + r.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z').join('');
}
process.stdout.write(JSON.stringify(out));
