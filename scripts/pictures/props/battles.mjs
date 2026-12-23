// Props for battles, wars and reformers. Same conventions as ../kit.mjs: functions return SVG strings, light from the left.
import * as K from '../kit.mjs';
const { C, p, s, c, e, box, at, form, curve, range, mix, clip } = K;

/** Whole numbers only: keeps the many curves of a horse or limb small. */
const int = t => t.replace(/ d="([^"]*)"/g, (_, d) => ` d="${d.replace(/-?\d+\.\d+/g, v => ' ' + Math.round(v)).replace(/ +/g, ' ')}"`);
/** Tapered limb through [x, y, width] points: arms, legs, tails, sleeves. */
export function limb(pts, fill, shadow = 0) {
  const n = pts.length, L = [], R = [];
  pts.forEach(([x, y, w], i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d * w / 2, ny = (b[0] - a[0]) / d * w / 2;
    L.push([x + nx, y + ny]); R.unshift([x - nx, y - ny]);
  });
  const d = curve(L) + 'L' + curve(R).slice(1) + 'Z';
  return int(p(d, fill) + (shadow ? p(curve(L) + 'L' + pts.map(q => `${q[0]} ${q[1]}`).reverse().join('L') + 'Z', C.ink, `opacity="${shadow}"`) : ''));
}

const LEGS = {
  gallop: [[[[-50, 0, 34], [-74, 22, 18], [-92, 30, 10], [-112, 50, 7]], 1], [[[44, 0, 26], [76, 14, 15], [98, 12, 9], [116, 26, 7]], 1], [[[-44, 2, 36], [-58, 30, 19], [-82, 44, 10], [-98, 66, 8]], 0], [[[40, 4, 28], [66, 28, 15], [92, 34, 9], [108, 52, 8]], 0]],
  walk: [[[[-50, 2, 34], [-60, 30, 17], [-68, 48, 10], [-78, 76, 8]], 1], [[[46, 2, 26], [60, 28, 14], [76, 40, 9], [70, 62, 7]], 1], [[[-44, 4, 36], [-40, 30, 18], [-46, 50, 10], [-42, 78, 9]], 0], [[[40, 6, 28], [38, 34, 14], [38, 52, 9], [38, 78, 9]], 0]],
  rear: [[[[-52, 2, 34], [-54, 34, 18], [-78, 50, 10], [-90, 78, 8]], 1], [[[46, -4, 26], [80, -8, 14], [98, 10, 9], [92, 28, 7]], 1], [[[-46, 4, 36], [-36, 38, 19], [-62, 60, 11], [-70, 90, 9]], 0], [[[44, 2, 28], [74, 14, 14], [92, 34, 9], [82, 50, 8]], 0]],
};
/** Horse facing right, about 220 wide, middle of the barrel at 0,0; hooves near y 78 (walk). o.over paints on the body (saddle cloth, rider's leg). */
export function horse(x, y, k, { pose = 'walk', coat = C.brown, mane = C.brownDk, far = mix(coat, '#101820', .3), hoof = C.ink, rot = 0, flip, over = '', bridle = C.redDk } = {}) {
  const leg = ([pts, back]) => limb(pts, back ? far : coat) + at(...pts.at(-1).slice(0, 2), 1, p('M-5-2H5L8 8H-7Z', hoof), { rot: pose === 'gallop' ? -40 : 0 });
  const [a, b, c1, d] = LEGS[pose];
  return at(x, y, k, limb([[-60, -14, 14], [-84, -20, 20], [-104, 2, 18], [-112, 34, 3]], mane), leg(a), leg(b), leg(c1), leg(d),
    int(form(curve([[-66, 0], [-58, -26], [-34, -33], [-4, -27], [22, -36], [40, -60], [54, -84], [70, -92], [82, -80], [98, -58], [101, -48], [93, -42], [80, -50], [68, -50], [62, -30], [62, -4], [46, 18], [6, 22], [-28, 16], [-54, 18]], true, .95), coat, 'M-80 4C-40 14 20 10 50-20C56-40 62-56 74-54L110-30V60H-90Z', C.ink, .2)),
    p('M62-88L63-104 73-90Z', coat), p('M68-94C52-100 40-84 34-68C26-50 18-44 14-32C26-30 38-38 44-52C50-66 54-78 68-94Z', mane), p('M66-92C76-94 80-84 78-74C74-80 70-84 64-84Z', mane), c(79, -72, 3, C.ink), e(96, -53, 2, 2.6, C.ink),
    s('M84-58L80-50M70-86L88-64 90-46M70-86L74-56', bridle, 3), over, { rot, flip });
}

/** Flags, w wide, from the staff at 0,0 (top left). Waving. kind: union (after 1801) union1 (1606-1801) saltire george france spain dutch usa argentina ... or a list of horizontal stripes. */
export function flag(kind, x, y, w, { h = w * .62, wave = h * .12, flip } = {}) {
  const O = `M0 0Q${w * .25} ${-wave * 2} ${w * .5} 0T${w} 0V${h}Q${w * .75} ${h + wave * 2} ${w * .5} ${h}T0 ${h}Z`, r = (a, b, q, t, col) => box(a - 1, b - (b ? 0 : wave * 2), q + 2, t + (b ? wave * 2 : wave * 2) + 1, col);
  const X = (col, wd) => s(`M${-w * .1} ${-h * .1}L${w * 1.1} ${h * 1.1}M${w * 1.1} ${-h * .1}L${-w * .1} ${h * 1.1}`, col, wd), P = (col, wd) => s(`M${w / 2} ${-h}V${h * 2}M${-w} ${h / 2}H${w * 2}`, col, wd);
  const bands = l => l.map((q, i) => r(0, i * h / l.length, w, h / l.length, q)).join(''), bars = l => l.map((q, i) => box(i * w / l.length, -h, w / l.length + 1, h * 3, q)).join('');
  const art = Array.isArray(kind) ? bands(kind) : {
    union: () => box(0, -h, w, h * 3, '#24407a') + X(C.white, h * .24) + X(C.red, h * .08) + P(C.white, h * .36) + P(C.red, h * .2),
    union1: () => box(0, -h, w, h * 3, '#2d5b94') + X(C.white, h * .18) + P(C.white, h * .34) + P(C.red, h * .2),
    saltire: () => box(0, -h, w, h * 3, '#2b69a8') + X(C.white, h * .2),
    george: () => box(0, -h, w, h * 3, C.white) + P(C.red, h * .22),
    france: () => bars(['#2b4f94', C.white, C.red]), austria: () => bands([C.red, C.white, C.red]), spain: () => bands([C.red, C.gold, C.gold, C.red]),
    japan: () => box(0, -h, w, h * 3, C.white) + c(w / 2, h / 2, h * .3, C.red), ottoman: () => box(0, -h, w, h * 3, '#b9262c') + c(w * .45, h / 2, h * .3, C.white) + c(w * .53, h / 2, h * .24, '#b9262c') + star(w * .68, h / 2, h * .13, C.white),
  }[kind]();
  return at(x, y, 1, clip(O, art, p(`M${w * .5} ${-h}H${w * .8}V${h * 2}H${w * .5}Z`, C.ink, 'opacity=".12"')), { flip });
}
export const star = (x, y, r, fill, n = 5, inner = .42) => p(range(2 * n, i => { const a = Math.PI * (i / n - .5), q = i % 2 ? r * inner : r; return `${i ? '' : 'M'}${x + q * Math.cos(a)} ${y + q * Math.sin(a)}`; }).join('L') + 'Z', fill);
export const pole = (x, y, h, col = C.brownDk, w = 4) => s(`M${x} ${y}V${y - h}`, col, w);

/** Fire, base at x, y, about 60 wide and 100 tall. */
export const fire = (x, y, k, { a = '#e2562a', b = '#f3a13a', d = C.goldLt } = {}) => at(x, y, k, p('M-30 0C-46-26-24-40-28-66C-14-58-10-46-10-38C-2-58-12-76 4-104C8-78 26-66 22-40C30-46 32-54 32-62C44-38 42-14 28 0Z', a), p('M-20 0C-30-18-16-28-16-42C-6-34-4-28-4-22C2-36-2-50 6-66C10-46 20-40 16-22C22-26 24-30 24-36C30-20 28-8 18 0Z', b), p('M-10 0C-16-10-6-18-4-28C2-18 4-20 6-34C12-20 16-10 8 0Z', d));
export const smoke = (x, y, k, fill, extra = '') => at(x, y, k, p('M-6 0C-20-20 4-34-12-58C-30-70-28-96-8-98C-14-124 16-138 30-122C48-134 70-118 62-100C78-88 66-66 48-70C40-60 28-62 24-66C10-48 24-26 10 0Z', fill, extra));
export const palm = (x, y, k, { leaf = '#2f6b52', trunk = '#6b4027', flip } = {}) => at(x, y, k, s('M0 0C6-30 4-60 16-92', trunk, 7), p('M16-92C-4-112-30-106-40-84C-22-94-2-92 16-92C0-84-14-68-14-48C-2-66 10-76 16-92C28-76 32-62 28-44C42-58 38-80 16-92C36-96 52-88 60-70C62-96 38-110 16-92C24-114 44-118 56-112C40-128 16-120 16-92Z', leaf), { flip });
/** Little poppy, r = 10. */
export const poppy = (x, y, k = 1, col = '#cf2f2a') => at(x, y, k, p('M0 2C-14 6-16-8-7-10C-6-16 8-16 8-9C17-7 14 7 0 2Z', col), p('M0 2C-6 8-10 4-9-1C-4 2 4 2 9-2C11 5 6 8 0 2Z', mix(col, '#101820', .25)), c(0, -2, 3, C.ink));
/** Steel helmet (British Brodie shape), 60 wide, rim at y 0. */
export const brodie = (x, y, k, col = '#6c7550', o = {}) => at(x, y, k, form('M-20-3C-20-26 20-26 20-3Z', col, 'M4-40H40V20H8Z'), form('M-30 0C-24-8 24-8 30 0C20 6-20 6-30 0Z', col, 'M0-10H40V20H0Z'), o);
/** Rifle, muzzle right, 120 long, held near 0,0. */
export const rifle = (x, y, k, rot = 0, bayonet = true, wood = '#7a4a2b') => at(x, y, k, p('M-50-4L-20-5 60-4V2L-14 4-20 8-26 4-50 12Z', wood), s('M-16-6H72', '#3b464e', 3.5), bayonet ? p('M70-8L104-5 70-3Z', C.snow) : '', { rot });
/** Pair of figures' helmets etc. are drawn on person(); head centre there is 0,-92 with r 7 (h = 100). Hats at that spot: */
export const hat = {
  brodie: col => p('M-14-94C-8-98 8-98 14-94C8-91-8-91-14-94ZM-9-95C-9-107 9-107 9-95Z', col),
  bicorne: (col = C.ink, k = 1) => p('M-16-94C-12-108-4-112 0-112C4-112 12-108 16-94C6-99-6-99-16-94Z', col),
  bearskin: (col = C.ink) => p('M-9-90C-12-120 12-120 9-90Z', col),
  pith: (col = '#e6d6ab') => p('M-14-93C-8-97 8-97 14-93C8-90-8-90-14-93ZM-9-94C-9-109 9-109 9-94ZM-1.500-111h3v5h-3Z', col),
  pickel: (col = '#3a4450') => p('M-10-93C-10-108 10-108 10-93L12-91H-12ZM-1.500-117L0-120 1.500-117V-105H-1.500Z', col) + p('M-3-101h6v5h-6Z', C.gold),
  fez: () => p('M-8-94L-6-109H6L8-94Z', '#b9262c') + s('M0-109Q9-110 10-101', C.ink, 1.800),
  shako: (col = '#7b8d9c') => p('M-9-94L-8-107H8L9-94L13-92H-9Z', col) + p('M-9-98h18v2h-18Z', C.gold),
  fur: (col = '#7a6148') => p('M-11-92C-13-108 13-108 11-92Z', col),
  kepi: (col = '#3a5a94') => p('M-8-95L-7-107H7L8-95L13-93H-8Z', col) + p('M-8-99h16v3h-16Z', C.red),
  peaked: (col = '#7c7d50') => p('M-12-103C-8-109 8-109 12-103L8-97H-8ZM-8-97H8L12-94H-8Z', col),
  slouch: (col = '#8a6a43') => p('M-17-97Q0-91 17-98Q8-94 0-94T-17-97ZM-9-96C-9-109 9-109 9-96Z', col),
  bowler: (col = C.ink) => p('M-14-95Q0-91 14-95Q0-97-14-95ZM-8-96C-8-108 8-108 8-96Z', col),
  flat: (col = '#5d5140') => p('M-9-96C-9-106 8-106 13-97L13-94H-9Z', col),
  lobster: (col = '#9fadb4') => p('M-9-90C-11-107 11-107 9-90L6-96H-6ZM-9-90L-13-82H-6L-7-92Z', col) + s('M-3-97V-85M3-97V-85', col, 1.200),
};
/** person() with one of the hats above. */
export const soldier = (x, y, h, kind, hatC, o = {}, flip) => at(x, y, h / 100, K.person(0, 0, 100, o), hat[kind]?.(hatC) ?? '', { flip });
/** Spitfire in plan view seen at an angle, nose to the right, about 200 wide. */
export const spitfire = (x, y, k, { rot = 0, flip } = {}) => at(x, y, k,
  p('M14-6C10-40-6-78-20-92C-30-88-32-60-26-8Z', '#5f7a4e'), p('M2-60C-4-78-14-88-20-92C-30-88-31-72-30-56Z', '#8a6a43'),
  p('M-80-4L-98-30-86-32-66-6Z', '#5f7a4e'),
  form('M104 0C100-9 82-12 60-12L20-14C0-15-40-10-88-3C-94 0-92 4-86 5C-40 12 20 14 60 12C84 11 100 8 104 0Z', '#5f7a4e', 'M-100 3C-20 8 60 6 110 1V30H-100Z', C.ink, .3), p('M60-12L20-14 0-13C10-6 40-6 62-4ZM-30-9L-62-6C-52 0-40 2-26 0Z', '#8a6a43'),
  form('M20 4C18 40 2 84-16 100C-28 96-36 66-30 4Z', '#5f7a4e', 'M6 0H40V110H-14Z'), p('M20 4C19 22 14 42 8 58L-34 46C-34 32-32 16-30 4Z', '#8a6a43', 'opacity=".9"'),
  p('M-86-3L-106-34C-98-40-90-36-84-28L-68-6Z', '#8a6a43'), s('M-76-12L-86-26', C.white, 5), s('M-72-11L-82-26', C.red, 3),
  p('M36-13C30-24 12-26-2-13Z', '#cfe9ea'), s('M18-23V-13', '#5f7a4e', 2), [[-14, 74, 11], [-24, -72, 9]].map(([a, b, r]) => c(a, b, r, '#24407a') + c(a, b, r * .45, C.red)).join(''), c(-44, 1, 8, C.goldLt) + c(-44, 1, 6.500, '#24407a') + c(-44, 1, 4, C.white) + c(-44, 1, 2.200, C.red),
  p('M104-5L112 0 104 5Z', '#c33a2c'), e(107, 0, 3, 34, '#ffffff', 'opacity=".45"'), { rot, flip });
/** Tiny galloping horse for the distance, facing right, one shape. */
export const pony = (x, y, k, coat, flip, over = '') => at(x, y, k, s('M-40 6L-66 22-78 40M-34 8L-52 30-66 46M34 6L62 16 82 10M30 8L54 28 74 34', coat, 9), p('M-52-10C-56-24-30-28 0-22C20-24 30-40 44-58L48-66 54-58C66-52 74-40 78-32C72-24 62-34 54-34C48-18 48 4 34 12C10 18-20 16-40 12C-50 8-50-2-52-10ZM-50-16C-70-26-90-16-98 8C-84-6-70-6-54 0Z', coat), over, { flip });
