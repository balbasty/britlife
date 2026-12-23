/* Drawing kit for the fact pictures: small functions that return SVG strings. Flat colour, light from the left.
 *
 * Add a topic: create scripts/pictures/sets/<name>.mjs exporting an array of
 *   { id: 'topic.fact', cue: 'Six wives', alt: '...', look: '...', quiz: true, draw: () => [layer, layer, ...] }
 * then:  node scripts/draw-pictures.mjs <name>            write public/pictures/*.svg
 *        node scripts/pictures/sheet.mjs <name> <dir>     PNG contact sheets at 400px and 96px: look at them!
 *        node scripts/draw-pictures.mjs <name> --apply    also put image and cue into content/*.json
 *
 * Canvas 400 x 300, origin top left; layers are painted back to front. Examples:
 *   sky('#e9b44c', '#f6dd9b')                                full background in stepped bands
 *   p('M0 200 L400 180 V300 H0Z', C.green)                   a path;  s(d, colour, width) is a stroked one
 *   curve([[0,200],[120,170],[400,190]])                     smooth path through points (closed: curve(pts, true))
 *   form('M80 90h60v90h-60Z', C.red, 'M115 0h99v300h-99Z')   a shape with a shadow clipped inside it: gives volume
 *   at(200, 80, 0.6, head({ hair: 'short', beard: 'full' }))  place, scale (rot and flip in the last options argument)
 *   crown('arched', 200, 60, 70)                             kinds: saxon fleur arched small coronet circlet
 *   repeat([[40, 250], [90, 260, .8]], oak(0, 0, 1))       one drawing at many places: cheap, helps stay under 12 KB
 *   person(90, 280, 120, { dress: 'gown', c: C.navy })       little full-length figure standing at x, y
 * Units: head() is about 90 tall round its centre, hand() about 60 long from the wrist, person() 100 from the feet up.
 */
export const C = {
  ink: '#1d2f38', paper: '#fbf3df', cream: '#f0dfb8', white: '#fffaf0', gold: '#e5a52f', goldDk: '#b5731f', goldLt: '#f7d374',
  red: '#b93a2c', redDk: '#842622', wine: '#5d1a2b', orange: '#e37a2b', pink: '#e9a9a0', rose: '#cf5f6a',
  green: '#4f7f53', greenDk: '#26493c', olive: '#86894a', teal: '#2f7f86', tealDk: '#1c4b56', sea: '#3f8c98',
  blue: '#3f78ab', navy: '#1f3158', sky: '#bcdde2', purple: '#6d4b86', plum: '#3b2547', mauve: '#b79ac0',
  brown: '#7a4a2b', brownDk: '#472a1e', tan: '#c99a62', stone: '#9fa7a6', stoneDk: '#6b7678', snow: '#e8eef0',
  skin: '#efc19a', skinDk: '#cf9068', skin2: '#c98d62', skin2Dk: '#a06a45', skin3: '#8a5738', skin3Dk: '#643b26',
};

let prefix = 'p', count = 0;
export const begin = id => { prefix = id.replace(/[^a-z0-9]/g, ''); count = 0; };
const flat = x => Array.isArray(x) ? x.map(flat).join('') : x || '';
export const range = (n, f = i => i) => Array.from({ length: n }, (_, i) => f(i));

// ---- basic marks
export const p = (d, fill, extra = '') => `<path fill="${fill}" d="${d}"${extra && ' ' + extra}/>`;
export const s = (d, stroke, w = 3, extra = '') => `<path fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"${extra && ' ' + extra}/>`;
export const c = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${extra && ' ' + extra}/>`;
export const e = (x, y, rx, ry, fill, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"${extra && ' ' + extra}/>`;
export const box = (x, y, w, h, fill, extra = '') => p(`M${x} ${y}h${w}v${h}h${-w}Z`, fill, extra);
/** Many round dots of one size (w across) in one short path: pearls, buttons, snow, berries. */
export const dots = (list, fill, w) => s(list.map(([x, y]) => `M${x} ${y}h.1`).join(''), fill, w);
export const fade = (opacity, ...kids) => `<g opacity="${opacity}">${flat(kids)}</g>`;
/** Place children at x, y with a scale; a last plain-object argument may hold { rot, flip }. */
export function at(x, y, k, ...kids) {
  const last = kids.at(-1), o = last && typeof last === 'object' && !Array.isArray(last) ? kids.pop() : {};
  return `<g transform="translate(${x} ${y})${o.rot ? ` rotate(${o.rot})` : ''}${o.flip ? ` scale(${-k} ${k})` : k !== 1 ? ` scale(${k})` : ''}">${flat(kids)}</g>`;
}
/** Smooth path through points. */
export function curve(pts, closed = false, t = 1) {
  const n = pts.length, q = i => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${pts[0].join(' ')}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, g, h] = [q(i - 1), q(i), q(i + 1), q(i + 2)];
    d += `C${b[0] + (g[0] - a[0]) / 6 * t} ${b[1] + (g[1] - a[1]) / 6 * t} ${g[0] - (h[0] - b[0]) / 6 * t} ${g[1] - (h[1] - b[1]) / 6 * t} ${g[0]} ${g[1]}`;
  }
  return closed ? d + 'Z' : d;
}
/** Children clipped to the outline d. */
export function clip(d, ...kids) {
  const id = prefix + ++count;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${flat(kids)}</g>`;
}
/** A shape with a shadow (path or list of paths) that never leaves its outline. */
export function form(d, fill, shadow, tone = C.ink, opacity = .22) {
  const a = prefix + ++count, b = a + 'c', dim = opacity < 1 ? `opacity="${opacity}"` : '';
  return p(d, fill, `id="${a}"`) + `<clipPath id="${b}"><use href="#${a}"/></clipPath><g clip-path="url(#${b})">${[].concat(shadow).map(x => p(x, tone, dim)).join('')}</g>`;
}
/** The same drawing at many places: [[x, y, scale = 1, extra transform], ...]. Keeps files small (limit 12 KB). Draw the child at 0,0. */
export function repeat(places, child) {
  const id = prefix + ++count, t = ([x, y, k = 1, more = '']) => `transform="translate(${x} ${y})${k !== 1 ? ` scale(${k})` : ''}${more}"`;
  return places.map((q, i) => i ? `<use href="#${id}" ${t(q)}/>` : `<g ${t(q)}><g id="${id}">${flat(child)}</g></g>`).join('');
}

// ---- settings
export const sky = (top, low, { steps = 4, to = 300 } = {}) => range(steps, i => box(0, i ? to * i / steps : 0, 400, i === steps - 1 ? 300 - to * i / steps : to / steps + 1, mix(top, low, steps > 1 ? i / (steps - 1) : 0)));
export function mix(a, b, t) {
  const h = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)), [m, n] = [h(a), h(b)];
  return '#' + m.map((v, i) => Math.round(v + (n[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
export const rays = (x, y, n, fill, { r = 520, from = 0, sweep = 360, w = .5, opacity = .35 } = {}) =>
  p(range(n, i => { const a = (from + sweep * i / n) * Math.PI / 180, b = a + sweep / n * w * Math.PI / 180; return `M${x} ${y}L${x + r * Math.cos(a)} ${y + r * Math.sin(a)} ${x + r * Math.cos(b)} ${y + r * Math.sin(b)}Z`; }).join(''), fill, `opacity="${opacity}"`);
/** Land or water below a smooth line of points. */
export const land = (pts, fill) => p(curve(pts) + 'V300H0Z', fill);
export const foam = (list, colour = C.paper, w = 2.5, opacity = .8) => s(list.map(([x, y, l]) => `M${x} ${y}h${l}`).join(''), colour, w, `opacity="${opacity}"`);
export const cloud = (x, y, k, fill) => at(x, y, k, p('M-56 0C-74 0-74-22-56-22C-54-42-28-46-18-32C-6-52 28-48 32-26C52-32 66-10 54 0C44 8 30 2 22 4C8 12-6 4-16 4C-30 10-44 6-56 0Z', fill));
/** Hanging cloth: folds n, between x and x + w, from y to y + h. */
export const curtain = (x, y, w, h, fill, n = 6, dark = C.ink) => box(x, y, w, h, fill) + range(n, i => p(`M${x + w * (i + .55) / n} ${y}h${w / n * .45}l${-w / n * .12} ${h}h${-w / n * .4}Z`, dark, 'opacity=".22"')).join('');
export const brick = (x, y, w, h, rows, cols, line, width = 2) => s(range(rows, r => {
  const yy = y + h * r / rows, hh = h / rows; return `M${x} ${yy}h${w}` + range(cols, i => `M${x + w * (i + (r % 2 ? .5 : 0)) / cols} ${yy}v${hh}`).join('');
}).join(''), line, width);
export const arch = (x, y, w, h) => `M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z`;
export const oak = (x, y, k, leaf = C.green, trunk = C.brownDk) => at(x, y, k, p('M-9 0C-4-20-6-36-22-52L-16-56-4-44-2-66H4L5-46 20-58 25-53C8-38 6-20 12 0Z', trunk), form('M-58-58C-76-78-56-100-40-96C-38-124 0-132 12-114C34-124 58-104 50-88C72-80 64-52 44-54C30-42 12-50 4-54C-14-42-44-42-58-58Z', leaf, 'M80-140V-30H-60C10-40 40-70 30-130Z'));
export const castle = (x, y, k, fill, dark = C.ink) => at(x, y, k, form('M-60 0V-60h-4v-14h8v6h6v-6h8v6h6v-6h8v14h-4v12h16V-88h-5v-16h9v7h8v-7h8v7h8v-7h9v16h-5v40H36V-60h-4v-14h8v6h6v-6h8v6h6v-6h8v14h-4V0Z', fill, ['M-42-74h14V0h-14ZM10-104h20V0H10ZM52-74h20V0H52Z']), p('M-9 0v-20a9 9 0 0 1 18 0V0ZM-3-72h5v12h-5ZM-50-46h4v10h-4ZM46-46h4v10h-4Z', dark));
export const house = (x, y, w, h, wall, roof, light = C.goldLt) => box(x, y - h, w, h, wall) + p(`M${x - 4} ${y - h}L${x + w / 2} ${y - h - w * .5} ${x + w + 4} ${y - h}Z`, roof) + p(`M${x + w * .16} ${y - h * .8}h${w * .24}v${h * .26}h${-w * .24}ZM${x + w * .6} ${y - h * .8}h${w * .24}v${h * .26}h${-w * .24}Z`, light) + box(x + w * .38, y - h * .38, w * .24, h * .38, roof);

// ---- ships (origin at the waterline, bow to the right)
export const longship = (x, y, k, { hull = C.brownDk, sail = C.red, stripe = C.paper, shields = [C.gold, C.red], flip } = {}) => at(x, y, k,
  s('M0-6V-82', hull, 4), p('M-36-78Q2-84 38-78Q46-52 36-26Q0-34-36-26Q-28-52-36-78Z', sail),
  p('M-21-80q8 26 0 52l13-1.500q7-25 0-52ZM7-81.500q9 26 2 52l13 1q8-28 0-52Z', stripe),
  p('M-70-40C-74-54-60-56-58-48C-60-28-50-14-30-12H30C50-14 60-28 60-54C58-66 74-70 82-58L70-54C70-24 58 0 34 4H-32C-56 2-68-18-70-40Z', hull),
  range(6, i => c(-32 + i * 13, -10, 6, shields[i % 2]) + c(-32 + i * 13, -10, 1.8, hull)), { flip });
export const galleon = (x, y, k, { hull = C.brown, sail = C.paper, flag = C.red, shade = C.ink, flip } = {}) => at(x, y, k,
  s('M-34-20V-104M6-20V-124M42-20V-96M56-24L88-46', hull, 3.500),
  [[-34, -96, 34, 1], [6, -114, 44, 1.250], [42, -88, 30, .95]].map(([a, b, w, h]) => at(a, b, 1, form(`M${-w / 2} 0Q0 5 ${w / 2} 0Q${w / 2 + 9} ${17 * h} ${w / 2 + 1} ${32 * h}Q0 ${25 * h} ${-w / 2 - 1} ${32 * h}Q${-w / 2 + 6} ${16 * h} ${-w / 2} 0Z`, sail, `M${w * .12} -5H60V60H0Q${w * .4} 20 ${w * .12} -5Z`, shade, .16) + form(`M${-w / 2 - 3} ${35 * h}Q0 ${40 * h} ${w / 2 + 3} ${35 * h}Q${w / 2 + 12} ${50 * h} ${w / 2 + 3} ${66 * h}Q0 ${58 * h} ${-w / 2 - 3} ${66 * h}Q${-w / 2 + 6} ${50 * h} ${-w / 2 - 3} ${35 * h}Z`, sail, `M${w * .14} 20H60V90H0Q${w * .4} 50 ${w * .14} 20Z`, shade, .16))),
  p('M-34-104l-16-5 16-6ZM6-124l-20-6 20-7ZM42-96l-14-5 14-5Z', flag),
  form('M-66-40L-44-36V-24H36L48-34 70-32C64-12 58 0 48 4H-46C-58-4-64-22-66-40Z', hull, 'M-80-12H80V10H-80Z'), s('M-60-18H60', C.gold, 2.500), { flip });

// ---- crowns: centre x, base y, width w
export function crown(kind, x, y, w, { gold = C.gold, dark = C.goldDk, light = C.goldLt, cap = C.red, gem = C.red, gem2 = C.teal, rot = 0 } = {}) {
  const band = (h = 15) => form(`M-50 0Q0 9 50 0V${-h}Q0 ${-h + 9} -50 ${-h}Z`, gold, 'M18-60H60V20H18Z', dark, .55) + e(0, -h / 2 + 4.500, 6, 4.500, gem) + dots([[-24, 3 - h / 2], [24, 3 - h / 2]], gem2, 7) + dots([[-41, 1 - h / 2], [41, 1 - h / 2]], gem, 5.600);
  const fleur = (a, b, k) => at(a, b, k, p('M-4 0L-3-9C-14-4-17-16-9-18C-7-13-3-14-3-16C-8-24-2-30 0-34C2-30 8-24 3-16C3-14 7-13 9-18C17-16 14-4 3-9L4 0Z', gold));
  const cross = (a, b, k) => at(a, b, k, p('M-3 0L-4-10-12-7V-21L-4-18-7-28H7L4-18 12-21V-7L4-10 3 0Z', gold));
  const kinds = {
    saxon: () => form('M-50 0Q0 9 50 0L56-42 30-16 0-50-30-16-56-42Z', gold, 'M10-60H70V20H20Z', dark, .55) + c(-56, -44, 6, light) + c(0, -53, 7, light) + c(56, -44, 6, light) + s('M-46-7Q0 3 46-7', light, 4),
    fleur: () => fleur(-44, -10, .95) + fleur(0, -7, 1.250) + fleur(44, -10, .95) + cross(-22, -9, .7) + cross(22, -9, .7) + band(),
    arched: () => form('M-44-10C-60-62-20-70 0-58C20-70 60-62 44-10Z', cap, 'M8-80H70V0H20C34-30 28-54 8-80Z') + s('M-45-14C-62-64-18-74 0-58C18-74 62-64 45-14M0-56V-10', gold, 6.500) + dots([[-51, -34], [-44, -56], [0, -36], [44, -56], [51, -34]], C.paper, 6.400) + c(0, -65, 7, light) + cross(0, -70, .62) + cross(0, -8, .8) + cross(-46, -11, .62) + cross(46, -11, .62) + band(),
    small: () => p('M-46-6C-54-56-14-60 0-52C14-60 54-56 46-6Z', C.ink, 'opacity=".25"') + s('M-45-12C-52-60-12-64 0-52C12-64 52-60 45-12M0-52V-10', light, 8) + c(0, -62, 8, light) + s('M0-70V-86M-6-79H6', light, 5) + form('M-50 0Q0 9 50 0V-22L38-12 25-24 12-10 0-24-12-10-25-24-38-12-50-22Z', light, 'M18-60H60V20H18Z', dark, .4),
    coronet: () => range(5, i => s(`M${-44 + i * 22} -12V-22`, gold, 4) + c(-44 + i * 22, -27, 7, C.paper)) + band(14),
    circlet: () => band(13),
  };
  return at(x, y, w / 100, kinds[kind](), { rot });
}

// ---- people
/** Front-facing head, about 90 tall, centred on 0,0. Plain poster face: one shadow falling from brow and nose.
 *  hair: short bob long periwig powdered parted swept none; beard: full square pointed moustache; hat: flat tall wide french bonnet; eyes: open down shut none */
export function head({ skin = C.skin, dk = C.skinDk, hair = 'short', hairC = C.brown, hairLt, beard, beardC = hairC, hat, hatC = C.ink, trim = C.gold, eyes = 'open', turn = 0, long = 1, old, lips = '#a9483f', neck = true } = {}) {
  const F = 'M-31-14C-33-54 33-54 31-14L29 8C27 30 12 47 0 47C-12 47-27 30-29 8Z', t = turn * 7, hl = hairLt ?? mix(hairC, '#ffffff', .2), hd = mix(hairC, '#101820', .35);
  const back = {
    bob: () => form('M-36 34C-52 10-48-54 0-54C48-54 52 10 36 34C28 40 20 38 16 34H-16C-20 38-28 40-36 34Z', hairC, 'M10-60H70V60H10Z', hd, .6),
    long: () => form(`M-34-20C-34-64 34-64 34-20C40 10 34 ${40 * long} 50 ${84 * long}C30 ${96 * long} 10 ${84 * long} 0 ${84 * long}C-10 ${84 * long}-30 ${96 * long}-50 ${84 * long}C-34 ${40 * long}-40 10-34-20Z`, hairC, `M14-70H80V120H20Z`, hd, .6),
    periwig: () => { const o = [[0, -58, 20], [-24, -52, 20], [24, -52, 20], [-42, -30, 19], [42, -30, 19], [-49, -4, 18], [49, -4, 18], [-52, 22, 19], [52, 22, 19], [-54, 48, 20], [54, 48, 20], [-50, 76, 20], [50, 76, 20], [-34, 94, 16], [34, 94, 16]];
      return p('M-44-40H44L56 80 30 96 14 60H-14L-30 96-56 80Z', hairC) + o.map(([x, y, r]) => c(x, y, r, x > 0 ? mix(hairC, '#101820', .22) : hairC)).join('') + s(o.map(([x, y, r]) => `M${x - r * .55} ${y - r * .1}a${r * .5} ${r * .5} 0 0 1 ${r} 0`).join(''), hl, 3.500, 'opacity=".75"'); },
    powdered: () => p('M-34-10C-46-66 46-66 34-10L42 26H-42Z', hairC) + range(3, i => e(-40, -14 + i * 17, 13, 8.500, i % 2 ? hairC : hl) + e(40, -14 + i * 17, 13, 8.500, hd)).join(''),
    parted: () => form('M-33 8C-44-62 44-62 33 8Z', hairC, 'M8-60H60V20H16Z', hd, .5),
    swept: () => form('M-38-12C-62-52-34-78 0-64C34-78 62-52 38-12Z', hairC, 'M8-90H80V20H14Z', hd, .5),
  }[hair];
  const front = {
    short: () => p('M-34-2C-42-62 42-62 34-2L29-8C28-26 20-32 0-32C-20-32-28-26-29-8Z', hairC),
    bob: () => p('M-34 6C-38-58 38-58 34 6L28-12C24-28 12-34 0-34C-12-34-24-28-28-12Z', hairC),
    long: () => p('M-34 14C-42-60 42-60 34 14L28-6C24-28 6-32 0-42C-6-32-24-28-28-6Z', hairC),
    periwig: () => p('M-36 10C-42-54-8-62 0-46C8-62 42-54 36 10L28-6C26-28 10-34 0-40C-10-34-26-28-28-6Z', hairC),
    powdered: () => p('M-33-8C-36-54 36-54 33-8L28-16C24-34-24-34-28-16Z', hl),
    parted: () => p('M0-47C-34-46-36-16-32 12C-26-4-24-22 0-36C24-22 26-4 32 12C36-16 34-46 0-47Z', hairC),
    swept: () => p('M-32-10C-32-42-14-36 0-30C14-36 32-42 32-10C36-60-36-60-32-10Z', hairC),
  }[hair];
  const beards = {
    full: 'M-30 0C-24 14-16 14 0 12C16 14 24 14 30 0C34 40 18 64 0 66C-18 64-34 40-30 0Z',
    square: 'M-31-6C-25 12-14 13 0 11C14 13 25 12 31-6C34 26 32 46 22 54H-22C-32 46-34 26-31-6Z',
    pointed: 'M-15 14C-8 9-4 10 0 12C4 10 8 9 15 14C16 34 8 44 0 68C-8 44-16 34-15 14Z',
    moustache: 'M0 12C-8 6-16 14-25 10C-20 22-8 22 0 17C8 22 20 22 25 10C16 14 8 6 0 12Z',
  };
  const eye = x => eyes === 'none' ? '' : eyes === 'open' ? e(x + t, -5, 3.200, 3.800, C.ink) + s(`M${x + t - 8} ${-13}Q${x + t} -18 ${x + t + 8} -13`, hair === 'powdered' || old ? C.stoneDk : mix(hairC, '#101820', .4), 2.800) : s(`M${x + t - 7} -5Q${x + t} ${eyes === 'down' ? 0 : -1} ${x + t + 7} -5`, C.ink, 2.800) + s(`M${x + t - 8} -14Q${x + t} -18 ${x + t + 8} -14`, mix(hairC, '#101820', .4), 2.500);
  const hats = {
    flat: () => p('M-50-30C-60-52-30-62 0-62C34-62 60-52 50-30C30-38-30-38-50-30Z', hatC) + s('M-46-33C-26-41 26-41 46-33', trim, 4) + range(5, i => c(-32 + i * 16, -38 - (2 - Math.abs(i - 2)) * 1.500, 2.600, C.paper)),
    tall: () => form('M-32-30L-27-92C-10-100 10-100 27-92L32-30Z', hatC, 'M8-110H50V0H14Z') + p('M-54-26C-30-38 30-38 54-26C30-16-30-16-54-26Z', hatC) + s('M-31-39Q0-46 31-39', trim, 5),
    wide: () => p('M-30-36C-32-74 32-78 32-36Z', hatC) + p('M-72-36C-40-20 30-22 74-50C62-22 30-14 0-16C-36-16-62-22-72-36Z', hatC) + s('M-31-35Q0-28 32-37', trim, 4),
    french: () => p('M-40 16C-54-50-24-66 0-66C24-66 54-50 40 16L31 14C36-30 18-46 0-46C-18-46-36-30-31 14Z', hatC) + s('M-33 14C-38-34-18-48 0-48C18-48 38-34 33 14', trim, 5) + range(9, i => { const a = Math.PI * (1.08 + i * .105) ; return c(39 * Math.cos(a), -16 + 40 * Math.sin(a), 2.600, C.paper); }),
    bonnet: () => p('M-40 14C-52-58 52-58 40 14L31 6C32-40-32-40-31 6Z', hatC),
  };
  return flat([back?.(), neck && p('M-14 30H14V66H-14Z', dk), F && form(F, skin, [`M${2 + t}-60L${1 + t}-14 ${10 + t} 10 ${1 + t} 14 ${4 + t} 22 ${1 + t} 30 ${t} 60H60V-60Z`], dk, .75),
    old && s('M-20 14Q-14 20-15 28M20 14Q14 20 15 28M-20 3Q-14 6-8 4M20 3Q14 6 8 4', dk, 2), eye(-13), eye(13),
    beard && form(beards[beard], beardC, 'M3 0H60V80H3Z', '#101820', .22), beard && beard !== 'pointed' && beard !== 'moustache' && s('M-14 14Q0 8 14 14', mix(beardC, '#101820', .3), 5), beard === 'pointed' && s('M-17 14Q-8 11 0 14Q8 11 17 14', beardC, 5),
    beard ? s(`M-6 22H6`, lips, 3.500) : s(`M${-7 + t} 24Q${t} 27 ${7 + t} 24`, lips, 3.200), front?.(), hat && hats[hat]()]);
}
/** Head in profile, facing right, same size as head(). Paint hair or hat over it. */
export const profile = ({ skin = C.skin, dk = C.skinDk, lips = '#a9483f', eye = true } = {}) => form('M-10-47C10-48 21-38 22-24L21-13 34 7C35 11 27 11 25 13L28 19 25 22 27 27 23 31C27 39 22 46 12 47C4 47-4 43-10 38L-8 66H-38L-36 10C-46-20-36-46-10-47Z', skin, 'M-60 70V-60H-14C-10-20-22 10 6 24C18 30 20 40 14 50L10 70Z', dk, .6) + (eye ? e(13, -8, 2.800, 3.800, C.ink) + s('M8-17Q15-21 20-16', C.brownDk, 2.800) : '') + s('M18 22.500H25', lips, 3);
/** Hands, wrist at 0,0, fingers to the right. pose: open (reaching, thumb up) palm (flat, stop!) fist grip */
export function hand(pose = 'open', { skin = C.skin, dk = C.skinDk } = {}) {
  const f = (d, w) => s(d, skin, w), line = d => s(d, dk, 2);
  return {
    open: () => f('M28-8Q36-24 46-26', 9) + p('M-6-11H24C34-12 36 8 28 13H-6Z', skin) + f('M26-6Q42-10 60-3', 8.500) + f('M27 2Q42 1 58 8', 8.500) + f('M26 8Q38 9 50 16', 8) + f('M22 11Q30 14 40 21', 7) + line('M31-1.500Q42-3 52 1.500M31 5.500Q40 6 48 10M28 11Q34 13 40 16'),
    palm: () => p('M-4-12H22C32-14 34 14 26 17H4C-2 14-4 6-4-2Z', skin) + f('M26-10L52-14M29-2L58-3M29 6L55 8M25 13L46 18', 8) + f('M8 14Q14 26 24 28', 9) + line('M31-6L48-8M32 2H50M30 10L46 13'),
    fist: () => p('M-6-11H20C34-12 34 14 20 14H-6Z', skin) + line('M14-5H28M14 2H29M14 8H27') + f('M8-10Q20-14 24-6', 7),
    grip: () => p('M-6-10H8C22-16 28 12 14 14H-6Z', skin) + f('M12-10Q26-10 22-2M14-2Q27-1 22 5M13 5Q24 6 18 11', 6.500) + line('M14-5.500Q20-6 23-4M15 2Q20 1.500 23 3'),
  }[pose]();
}
/** Little full-length figure: x, y = feet, h = height. dress: cloak gown tunic coat suit; hat: any crown kind, or tall wide tricorn hood wig cap. arms: lists of points in units of h/100, y up is negative. long: shoulder-length hair; back: seen from behind. */
export function person(x, y, h, { dress = 'cloak', c: col = C.navy, c2 = C.paper, legs = C.ink, skin = C.skin, hair = C.brown, hat, hatC = C.ink, arms = [], armC = col, flip, back, long } = {}) {
  const body = {
    cloak: () => form('M-9-83Q0-87 9-83C16-78 18-60 23 0Q0 5-23 0C-18-60-16-78-9-83Z', col, 'M4-90H40V10H8Z') + (back ? '' : p('M-3-82H3L5 2H-5Z', c2)),
    gown: () => form('M-8-82H8L11-58 7-52 26 0Q0 6-26 0L-7-52-11-58Z', col, 'M3-90H40V10H10Z') + (back ? '' : p('M-2-52H2L8 2H-8Z', c2)),
    tunic: () => p('M-9-30H-1V0H-11ZM1-30H9L11 0H1Z', legs) + form('M-10-82H10L13-60 14-26H-14L-13-60Z', col, 'M4-90H40V10H4Z') + p('M-13-54H13V-49H-13Z', c2),
    coat: () => p('M-8-32H-1V0H-10ZM1-32H8L10 0H1Z', legs) + form('M-9-83H9L14-58 17-24H-17L-14-58Z', col, 'M4-90H40V10H4Z') + p('M-3-83H3L4-30H-4Z', c2),
    suit: () => p('M-10-48H10L9 0H1L0-36-1 0H-9Z', legs) + form('M-11-82H11L13-56 11-42H-11L-13-56Z', col, 'M4-90H40V10H4Z') + p('M-4-83H4L0-62Z', c2),
  }[dress]();
  const hats = {
    tall: () => p('M-13-96H13V-93H-13ZM-7-96L-6-112H6L7-96Z', hatC), wide: () => p('M-16-97Q0-90 16-99Q0-94-16-97ZM-8-96C-8-108 8-109 8-97Z', hatC),
    tricorn: () => p('M-14-98Q0-112 14-98Q0-92-14-98Z', hatC), hood: () => p('M-10-80C-14-106 14-106 10-80L6-82C8-100-8-100-6-82Z', hatC),
    wig: () => p('M-9-78C-16-108 16-108 9-78L5-84C7-98-7-98-5-84Z', hatC), cap: () => p('M-9-95Q0-108 9-95Z', hatC),
  };
  return at(x, y, h / 100, long && p('M-8-94C-12-84-13-76-12-70C-6-66 6-66 12-70C13-76 12-84 8-94Z', hair), arms.map(a => s('M' + a.map(q => q.join(' ')).join('L'), armC, 7) + c(a.at(-1)[0], a.at(-1)[1], 4, skin)), body,
    p('M-3-88H3V-81H-3Z', skin), e(0, -92, 6.300, 7.500, back ? hair : skin), !back && p('M-7-90C-8-104 8-104 7-90L5-95H-5Z', hair),
    hat && (hats[hat] ? hats[hat]() : crown(hat, 0, -96, 16)), { flip });
}
/** Lace or ruff collar: a scalloped disc seen from the front. */
export const ruff = (x, y, rx, ry, n = 18, fill = C.white, dark = C.stone) => p(range(n, i => { const q = (j, k) => { const a = Math.PI * j / n; return `${x + rx * k * Math.cos(a)} ${y + ry * k * Math.sin(a)}`; }; return (i ? '' : `M${q(0, .92)}`) + `Q${q(2 * i + 1, 1.12)} ${q(2 * i + 2, .92)}`; }).join('') + 'Z', fill) + s(range(n, i => { const a = Math.PI * 2 * i / n; return `M${x + rx * .35 * Math.cos(a)} ${y + ry * .35 * Math.sin(a)}L${x + rx * .88 * Math.cos(a)} ${y + ry * .88 * Math.sin(a)}`; }).join(''), dark, 1.200, 'opacity=".7"');

// ---- props
export const ring = (x, y, r, gem = C.red) => c(x, y, r, 'none', `stroke="${C.gold}" stroke-width="${r * .34}"`) + s(`M${x - r * .7} ${y - r * .72}A${r} ${r} 0 0 0 ${x - r * .95} ${y + r * .3}`, C.goldLt, r * .16) + (gem ? p(`M${x} ${y + r * .72}l${r * .5} ${r * .42}-${r * .5} ${r * .62}-${r * .5}-${r * .62}Z`, gem) : '');
/** Many stacks for little file size: [[x, base y, height in threes of coins], ...]. */
export const hoard = (stacks, w = 28, h = 7) => repeat(stacks.flatMap(([x, y, n]) => range(n, i => [x, y - i * 3 * h])), coins(0, 0, 3, w, h));
export const coins = (x, y, n, w = 26, h = 6) => [[C.gold, w, 0], [C.goldDk, w, 1], [C.goldLt, w * .3, 2]].map(([col, ww, k]) => p(range(n).filter(i => k === 2 || i % 2 === k).map(i => `M${Math.round(x - w / 2) + (i % 3 - 1)} ${y - i * h - h}h${ww}v${h - 1}h${-ww}Z`).join(''), col)).join('') + e(x + ((n - 1) % 3 - 1), y - n * h, w / 2, h * .55, C.goldLt);
export const candle = (x, y, h, { w = 10, wax = C.paper, lit = true, stick = C.goldDk } = {}) => p(`M${x - w} ${y}h${2 * w}l${-w * .5} -6h${-w}Z`, stick) + form(`M${x - w / 2} ${y - 6}v${-h}h${w}v${h}Z`, wax, `M${x + 1} 0H400V300H${x + 1}Z`) + s(`M${x} ${y - 6 - h}v-4`, C.ink, 1.600) + (lit ? p(`M${x} ${y - h - 30}C${x + 10} ${y - h - 16} ${x + 5} ${y - h - 8} ${x} ${y - h - 8}C${x - 5} ${y - h - 8} ${x - 9} ${y - h - 16} ${x} ${y - h - 30}Z`, C.goldLt) + p(`M${x} ${y - h - 20}C${x + 4} ${y - h - 13} ${x + 2} ${y - h - 9} ${x} ${y - h - 9}C${x - 3} ${y - h - 9} ${x - 4} ${y - h - 13} ${x} ${y - h - 20}Z`, C.orange) : '');
export const sword = (x, y, len, rot = 0) => at(x, y, 1, form(`M-4 0H4V${len - 12}L0 ${len}-4 ${len - 12}Z`, C.snow, `M0 0H9V${len}H0Z`), p('M-17-4H17V2H-17Z', C.gold), p('M-3-22H3V-4H-3Z', C.brownDk), c(0, -25, 5, C.gold), { rot });
export const cross = (x, y, h, fill) => p(`M${x - h * .07} ${y}v${-h * .62}h${-h * .23}v${-h * .14}h${h * .23}v${-h * .24}h${h * .14}v${h * .24}h${h * .23}v${h * .14}h${-h * .23}v${h * .62}Z`, fill);
export const rose = (x, y, r, fill = C.red, leaf = C.green) => range(5, i => p(`M${x} ${y}L${x + r * 1.350 * Math.cos((i * 72 - 54) * Math.PI / 180)} ${y + r * 1.350 * Math.sin((i * 72 - 54) * Math.PI / 180)}`, 'none', `stroke="${leaf}" stroke-width="${r * .3}"`)).join('') + range(5, i => c(x + r * .55 * Math.cos((i * 72 - 90) * Math.PI / 180), y + r * .55 * Math.sin((i * 72 - 90) * Math.PI / 180), r * .5, fill)).join('') + c(x, y, r * .5, mix(fill, '#ffffff', .25)) + c(x, y, r * .24, C.gold);
export const thistle = (x, y, k, { stem = 60, leaf = C.green, flower = C.purple } = {}) => at(x, y, k, s(`M0 0Q4 ${-stem / 2} 0 ${-stem}`, leaf, 4), p(`M0-14C-10-26-22-22-28-34C-18-34-10-34 0-22ZM2-26C10-38 20-34 26-46C16-46 8-46 2-34Z`, leaf), p(`M-13 ${-stem - 14}L-20 ${-stem - 40}-10 ${-stem - 32}-6 ${-stem - 46} 0 ${-stem - 34} 6 ${-stem - 46} 10 ${-stem - 32} 20 ${-stem - 40} 13 ${-stem - 14}Z`, flower), form(`M-12 ${-stem - 16}H12C18 ${-stem} 10 ${-stem + 6} 0 ${-stem + 6}C-10 ${-stem + 6}-18 ${-stem}-12 ${-stem - 16}Z`, leaf, `M2-200H30V0H2Z`));
/** Low, long dog facing right, about 60 wide. */
export const corgi = (x, y, k, coat = '#d98a3d', white = C.white) => at(x, y, k, p('M-24-12H-15V0H-23ZM-12-10H-5V0H-12ZM8-10H15V0H8ZM17-12H24V0H17Z', white), form('M-27-10C-32-26-16-30 2-28L16-34 26-14C24-6 16-6 8-6H-20C-24-6-26-6-27-10Z', coat, 'M-40-12H30V0H-40Z'), p('M10-28C8-14 14-6 24-8L27-26Z', white), p('M13-40L11-58 21-47 27-48 34-58 34-40C46-32 48-28 40-26C34-22 20-22 14-28Z', coat), p('M26-40C32-34 46-34 46-29C44-25 32-22 24-26Z', white), c(30, -38, 1.900, C.ink), c(46, -31, 2.200, C.ink));
export const bubble = (x, y, w, h, tail, fill = C.paper) => p(`M${x} ${y - h / 2}C${x + w * .66} ${y - h / 2} ${x + w * .66} ${y + h / 2} ${x} ${y + h / 2}C${x - w * .66} ${y + h / 2} ${x - w * .66} ${y - h / 2} ${x} ${y - h / 2}Z`, fill) + p(`M${x - 12} ${y + h * .3}L${tail[0]} ${tail[1]} ${x + 12} ${y + h * .3}Z`, fill);
export const picture = body => {
  const tidy = (v, k) => String(Math.round(v * k) / k);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">${flat(body)}</svg>\n`
    .replace(/ d="([^"]*)"/g, (_, d) => ` d="${d.replace(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g, (v, i, a) => { const o = tidy(v, 10); return (/[\d.]/.test(a[i - 1] ?? '') && o[0] !== '-' ? ' ' : '') + o; })}"`)
    .replace(/((?:cx|cy|r|rx|ry|stroke-width|opacity|transform)="[^"]*)"/g, m => m.replace(/-?\d+\.\d+/g, v => tidy(v, 100)));
};
