/* Props for the festival, saint, flower and age pictures. Same conventions as ../kit.mjs: strings of SVG, light from the left. */
import * as K from '../kit.mjs';
const { C, p, s, c, e, box, at, form, range, clip, mix } = K;
const rad = a => a * Math.PI / 180, xy = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];

// ---- people
/** Head, neck and shoulders seen from the front. x, y = base of the neck; k = 1 gives a head 90 tall and shoulders 124 wide. h: head() options. */
export const bust = (x, y, k, { c: col = C.navy, down = 170, wide = 62, h = {}, collar, dark = C.ink, front } = {}) => at(x, y, k,
  form(`M-15-4C-26 6-${wide - 6} 6-${wide} 34L-${wide + 4} ${down}H${wide + 4}L${wide} 34C${wide - 6} 6 26 6 15-4Q0 6-15-4Z`, col, `M6-20H120V${down}H18C26 90 20 40 6-20Z`, dark), front,
  at(0, -58, 1, K.head(h)), collar && p('M-17-4L0 24 17-4 26 6 6 40 0 30-6 40-26 6Z', collar));
/** Sleeve through points, hand at the end pointing the way the arm goes, thumb on top (under: thumb below). k = hand size. */
export function arm(pts, col, { w = 26, k = .7, pose = 'open', cuff, skin, dk, under, turn = 0 } = {}) {
  const [x, y] = pts.at(-1), [a, b] = pts.at(-2), len = Math.hypot(x - a, y - b), left = x < a, ang = Math.atan2(y - b, x - a) * 180 / Math.PI + turn;
  return s('M' + pts.map(q => q.join(' ')).join('L'), col, w) + (cuff ? s(`M${x - (x - a) / len * 4} ${y - (y - b) / len * 4}L${x} ${y}`, cuff, w * .92) : '')
    + `<g transform="translate(${x + (x - a) / len * w * .4} ${y + (y - b) / len * w * .4}) rotate(${left ? ang - 180 : ang}) scale(${left ? -k : k} ${under ? -k : k})">${K.hand(pose, { skin, dk })}</g>`;
}
export const halo = (x, y, r, fill = C.goldLt) => c(x, y, r, fill) + c(x, y, r * .86, 'none', `stroke="${C.gold}" stroke-width="${r * .06}"`);
export const mitre = (x, y, w, fill, trim = C.gold, dark = C.ink) => at(x, y, w / 60, form('M-30 0Q0 8 30 0L32-28Q20-52 0-70-20-52-32-28Z', fill, 'M4-80H40V10H4Z', dark), p('M-30 0Q0 8 30 0V-10Q0-2-30-10Z', trim), p('M-4 0V-66L0-70 4-66V2Z', trim));
export const crozier = (x, y, h, col = C.gold) => s(`M${x} ${y}V${y - h}c0-24 34-26 34-4c0 18-20 18-20 4`, col, 6) + c(x, y - h + 4, 5.5, C.goldDk);

// ---- light
export const flame = (x, y, h, out = C.orange, inn = C.goldLt) => p(`M${x} ${y - h}C${x + h * .42} ${y - h * .45} ${x + h * .3} ${y} ${x} ${y}C${x - h * .3} ${y} ${x - h * .38} ${y - h * .4} ${x} ${y - h}Z`, out) + p(`M${x} ${y - h * .62}C${x + h * .22} ${y - h * .28} ${x + h * .16} ${y - h * .04} ${x} ${y - h * .04}C${x - h * .16} ${y - h * .04} ${x - h * .2} ${y - h * .26} ${x} ${y - h * .62}Z`, inn);
/** Clay oil lamp, 60 wide, flame at its spout (right). */
export const diya = (x, y, k, { clay = '#b4532a', trim = C.goldLt, flip, glow = '#ffd97a' } = {}) => at(x, y, k, glow && c(26, -32, 30, glow, 'opacity=".28"') + c(26, -30, 18, glow, 'opacity=".4"'), form('M-32-14Q0-6 24-14L36-18C32 2 16 10 0 10C-16 10-30 4-32-14Z', clay, 'M4-20H50V20H-10Q10 6 4-20Z'), e(0, -13, 30, 5, mix(clay, '#1d2f38', .45)), K.dots([[-20, -2], [-8, 2], [5, 2], [18, -3]], trim, 5), flame(27, -13, 32), { flip });
export const firework = (x, y, r, col, n = 14, tip = C.white) => s(range(n, i => { const a = 360 * i / n + 7, [u, v] = xy(x, y, r * .3, a), [q, w] = xy(x, y, r * (i % 2 ? .8 : 1), a); return `M${u} ${v}L${q} ${w}`; }).join(''), col, Math.max(2, r * .06)) + K.dots(range(n, i => xy(x, y, r * (i % 2 ? .94 : 1.15), 360 * i / n + 7)), tip, r * .11);
/** Crescent opening to the right (rot turns it). */
export const crescent = (x, y, r, fill = C.goldLt, rot = 0) => at(x, y, r / 50, p('M22-45A50 50 0 1 0 22 45A40 40 0 1 1 22-45Z', fill), { rot });
export const star = (x, y, r, fill, n = 5, inner = .42, rot = -90) => p('M' + range(n * 2, i => xy(x, y, i % 2 ? r * inner : r, rot + 180 * i / n).join(' ')).join('L') + 'Z', fill);
export const flake = (x, y, r, col = C.white, w = 2.5) => s(range(6, i => { const a = i * 60, [q, v] = xy(x, y, r, a), [m, n] = xy(x, y, r * .6, a), [b, d] = xy(m, n, r * .32, a + 50), [f, g] = xy(m, n, r * .32, a - 50); return `M${x} ${y}L${q} ${v}M${b} ${d}L${m} ${n}L${f} ${g}`; }).join(''), col, w);
/** Clock face with twelve strokes; hands given in degrees clockwise from the top. */
export const dial = (x, y, r, hour = 0, minute = 0, { face = C.paper, rim = C.goldDk, ink = C.ink } = {}) => { const to = (a, k) => xy(x, y, r * k, a - 90).join(' '); return c(x, y, r, rim) + c(x, y, r * .9, face) + s(range(12, i => `M${to(i * 30, .8)}L${to(i * 30, i % 3 ? .72 : .64)}`).join(''), ink, r * .06) + s(`M${x} ${y}L${to(hour, .46)}`, ink, r * .1) + s(`M${x} ${y}L${to(minute, .68)}`, ink, r * .06) + c(x, y, r * .08, ink); };

// ---- flowers
/** Daffodil: six pale petals and a frilled orange trumpet, about 100 across. face: 0 = seen from the front, 1 = trumpet towards the right. */
export const daffodil = (x, y, k, { petal = '#f8d749', cup = '#ee8f25', rot = 0, side } = {}) => { const pet = 'M0-6C-20-20-20-42 0-54C20-42 20-20 0-6Z', dk = mix(petal, '#b5731f', .4);
  return at(x, y, k, range(6, i => at(0, 0, 1, form(pet, petal, i % 2 ? 'M0 0V-60H30V0Z' : 'M0 0V-60H-30V0Z', dk, .6), { rot: i * 60 })), side
    ? p('M-6-15C10-14 24-18 38-25Q46-22 43-14 50-8 45 0 50 8 43 14 46 22 38 25C24 18 10 14-6 15C-12 6-12-6-6-15Z', cup) + e(41, 0, 7, 21, mix(cup, '#842622', .5))
    : p('M' + range(24, i => xy(0, 0, i % 2 ? 20 : 24, i * 15).join(' ')).join('L') + 'Z', cup) + c(0, 0, 15, mix(cup, '#842622', .45)) + p(range(3, i => { const [a, b] = xy(0, 0, 9, i * 120 - 90); return `M0 0L${a} ${b}`; }).join(''), 'none', `stroke="${C.goldLt}" stroke-width="5" stroke-linecap="round"`) + c(0, 0, 4.5, C.goldLt), { rot }); };
/** Three-leaved shamrock, leaves about r long each; stem from the centre to the point given (in units of r). */
export const shamrock = (x, y, r, { leaf = C.green, vein = '#a9cf8f', stem = [.25, 1.7], dark = C.greenDk, rot = 0 } = {}) => at(x, y, r / 60, s(`M0 0Q${stem[0] * 10} ${stem[1] * 34} ${stem[0] * 60} ${stem[1] * 60}`, mix(leaf, dark, .4), 8), range(3, i => at(0, 0, 1, form('M0 2C-12-14-46-22-42-48C-39-68-10-70 0-52C10-70 39-68 42-48C46-22 12-14 0 2Z', leaf, 'M0 4V-80H60V4Z', dark, .4), s('M0-6V-44M0-20L-20-40M0-20L20-40', vein, 2.5), { rot: i * 120 })), { rot });
/** Heraldic Tudor rose: red outside, white inside, gold seeds, green barbs. */
export function tudorRose(x, y, r, { out = '#c42f32', inn = C.white, barb = '#4c8a4f' } = {}) {
  const ringOf = (R, fill, turn, line) => range(5, i => at(x, y, R / 100, form('M0-14C-30-22-64-56-52-80C-42-100-14-100 0-88C14-100 42-100 52-80C64-56 30-22 0-14Z', fill, 'M0 0V-110H70V0Z', line, .35), { rot: turn + i * 72 }));
  return range(5, i => at(x, y, r / 100, p('M-14-70Q-6-96 0-112Q6-96 14-70Z', barb), { rot: 36 + i * 72 })).join('') + ringOf(r, out, 0, '#6f1220').join('') + range(5, i => at(x, y, r / 180, p('M-14-70Q-6-96 0-108Q6-96 14-70Z', barb), { rot: 36 + i * 72 })).join('') + ringOf(r * .56, inn, 0, '#b9a58a').join('') + c(x, y, r * .17, C.gold) + K.dots(range(8, i => xy(x, y, r * .1, i * 45)), C.goldDk, r * .05);
}
/** Field poppy seen from the front, r = radius. */
export const poppy = (x, y, r, red = '#cf2a27') => at(x, y, r / 50, form('M-4 4C-40 18-60-14-44-36C-28-56 28-56 44-36C60-14 40 18 4 4Z', red, 'M4-60H70V20H4Z', '#5a0f18', .3), form('M0-8C-34-14-54 14-38 34C-24 52 24 52 38 34C54 14 34-14 0-8Z', mix(red, '#ff8a5a', .18), 'M6-20H70V60H-10C14 40 16 20 6-20Z', '#5a0f18', .3), c(0, 2, 13, '#1c1720'), K.dots(range(9, i => xy(0, 2, 18, i * 40)), '#1c1720', 4.5), c(0, 2, 5, '#6d7f4a'));

// ---- flags: left x, top y, width w, true proportions
export const unionFlag = (x, y, w) => at(x, y, w / 60, clip('M0 0H60V30H0Z', box(0, 0, 60, 30, '#012169'), s('M-6-3L66 33M66-3L-6 33', '#fff', 6), clip('M30 15H70V35ZM30 15V35H-10ZM30 15H-10V-5ZM30 15V-5H70Z', s('M-6-3L66 33M66-3L-6 33', '#c8102e', 4)), box(0, 10, 60, 10, '#fff') + box(25, 0, 10, 30, '#fff') + box(0, 12, 60, 6, '#c8102e') + box(27, 0, 6, 30, '#c8102e')));
export const saltire = (x, y, w, field = '#005eb8', x2 = '#ffffff', ratio = .6) => at(x, y, w / 100, clip(`M0 0H100V${100 * ratio}H0Z`, box(0, 0, 100, 100 * ratio, field), s(`M-20 ${-20 * ratio}L120 ${120 * ratio}M120 ${-20 * ratio}L-20 ${120 * ratio}`, x2, 20 * ratio)));
export const crossFlag = (x, y, w, field = '#ffffff', x2 = '#c8102e', ratio = .6) => at(x, y, w / 100, box(0, 0, 100, 100 * ratio, field), box(50 - 10 * ratio, 0, 20 * ratio, 100 * ratio, x2), box(0, 40 * ratio, 100, 20 * ratio, x2));

// ---- animals
/** Dragon standing, facing left, about 220 wide and 190 tall, feet at 0,0. */
export const dragon = (x, y, k, { col = '#c0302b', belly = '#efb765', wing = mix(col, '#1d2f38', .3), flip, rot, spikes = true } = {}) => at(x, y, k,
  p('M44-58C84-70 104-48 118-58C134-70 122-96 106-88C100-84 104-78 108-78C92-72 96-102 118-102C146-100 146-54 122-40C96-26 70-22 40-24Z', col), p('M104-104L116-122 126-98Z', col),
  p('M6-84C10-128 34-164 78-178C74-166 76-156 82-150C70-146 66-136 70-124C58-124 50-114 50-104C40-102 34-94 34-80Z', wing), s('M14-88C20-126 42-158 76-176M20-86C34-112 50-136 80-150M26-84C38-102 52-114 68-124', mix(wing, '#ffffff', .28), 3),
  p('M34-44C54-48 62-26 50-14L52-6 62-4V0H34L36-16 24-24Z', mix(col, '#1d2f38', .28)), 
  form('M-66-128C-58-140-40-134-38-118C-36-100-26-90-4-88C24-88 56-80 56-50C56-28 30-20 4-22C-28-22-50-40-54-72C-58-92-72-108-66-128Z', col, 'M-60-50C-20-60 20-40 60-70V0H-60Z', '#1d2f38', .25),
  p('M-62-112C-58-92-50-88-46-68C-42-44-26-28 4-22C-28-20-50-38-55-72C-58-92-66-100-66-114Z', belly),
  p('M-34-40C-20-44-10-34-14-20L-10-6-2-4V0H-28L-26-16-38-28Z', col), p('M-44-66C-56-64-66-54-78-60L-88-66-90-60-82-54-88-48-80-48-78-42-72-48C-62-44-46-48-38-54Z', col),
  p('M-46-146L-34-168-30-142ZM-56-146L-52-170-42-146Z', C.cream), form('M-32-128C-34-148-54-152-68-146L-98-140C-108-138-110-128-104-124L-78-120-98-116C-104-114-102-106-96-106L-66-106C-50-106-32-112-32-128Z', col, 'M-110-122L-70-122-60-100H-110Z', '#1d2f38', .2), c(-64, -136, 4.500, C.white), c(-65, -136, 2.200, C.ink), c(-99, -133, 2, C.ink), p('M-92-122L-88-114-84-121ZM-80-120L-77-113-73-120Z', C.white),
  spikes && p('M-32-116L-20-116-28-104ZM-24-100L-12-104-14-90ZM-6-90L4-100 8-87Z', belly), { flip, rot });
const horseD = 'M-62-88C-40-98 0-94 28-98C44-108 54-128 70-142L74-154 82-144C94-140 102-126 112-114C114-106 106-100 98-104L86-110C80-100 74-84 62-70C58-60 50-54 42-52L-40-50C-60-46-78-66-62-88Z';
/** Horse facing right, about 180 long and 155 tall, feet at 0,0. gait: walk or rear (front legs up, body tilted by the caller's rot). */
export const horse = (x, y, k, { col = C.white, dark = '#a9b4ba', mane = '#d9dfe2', hoof = C.ink, gait = 'walk', flip, rot, face = true } = {}) => at(x, y, k,
  p('M-62-88C-86-92-96-66-92-36C-84-42-78-56-70-66Z', mane),
  gait === 'walk' ? p('M-46-64L-30-60-34-34-42-2H-52L-46-34ZM20-60L36-62 24-32 14-2H4L14-34Z', dark) : p('M-34-64L-16-60-26-34-20-4H-32L-40-34ZM38-66L54-58 76-52 74-30 64-32 64-44 40-46Z', dark),
  form(horseD, col, 'M-80-70C-40-54 20-66 60-80L90-104 112-104V-40H-80Z', dark, .55),
  gait === 'walk' ? p('M-66-74L-44-58-56-34-64-2H-76L-68-36-72-60ZM36-72L58-72 52-36 58-2H46L40-36Z', col) : p('M-68-76L-40-58-58-34-48-4H-62L-74-34ZM36-76L60-74 90-76 96-54 86-50 80-64 44-54Z', col),
  p('M72-148C54-140 40-118 22-98C36-96 48-104 56-116C64-124 72-134 78-138Z', mane), face && c(86, -128, 2.800, C.ink), face && c(107, -109, 1.800, dark), { flip, rot });
/** Sheep or ram facing left, about 150 long and 130 tall, feet at 0,0. */
export const sheep = (x, y, k, { wool = '#f6efdc', skin = '#4a3a34', horns, flip } = {}) => at(x, y, k, p('M-40-40H-28L-30 0H-40ZM-18-36H-8V0H-18ZM28-36H38V0H28ZM44-40H56L54 0H44Z', skin),
  form('M-52-92C-66-86-70-66-60-54C-66-40-48-28-36-34C-26-22-8-22 0-30C10-20 30-22 36-32C52-26 68-40 62-54C74-66 68-86 54-88C50-102 32-106 22-98C12-108-8-108-14-98C-28-108-48-104-52-92Z', wool, 'M-70-50C-20-40 30-50 40-110H90V0H-70Z', '#8c7a5c', .35), s('M-30-80a9 9 0 0 1 16 0M4-76a9 9 0 0 1 16 0M-14-56a9 9 0 0 1 16 0M28-60a9 9 0 0 1 16 0', '#cbbd9c', 3.500),
  p('M-46-110C-62-116-76-106-82-92L-98-72C-100-62-90-58-82-62L-62-68C-48-72-38-84-38-98Z', skin), p('M-44-108C-60-126-32-128-34-104Z', wool), c(-73, -90, 3.200, C.white), c(-74, -90, 1.800, C.ink), 
  horns ? s('M-54-108C-30-134 2-108-14-84C-26-66-54-72-52-88C-50-98-36-98-36-90', '#7d5a34', 15) + s('M-54-108C-30-134 2-108-14-84C-26-66-54-72-52-88C-50-98-36-98-36-90', '#d9b06c', 9) + s('M-46-118l3 7M-32-120l0 7M-19-114l-4 6M-11-102l-7 3M-12-88l-7-2M-22-77l-4-6M-36-73l0-7', '#7d5a34', 2.500) : p('M-42-100L-20-104-24-92-40-90Z', skin), { flip });

// ---- things
export const gift = (x, y, w, h, col, rib, lid = true) => form(`M${x} ${y}V${y - h}H${x + w}V${y}Z`, col, `M${x + w * .62} ${y - h - 9}H${x + w + 9}V${y + 1}H${x + w * .62}Z`) + box(x + w * .42, y - h, w * .16, h, rib) + (lid ? form(`M${x - 4} ${y - h - 9}H${x + w + 4}V${y - h + 5}H${x - 4}Z`, col, `M${x + w * .62} 0H${x + w + 9}V${y}H${x + w * .62}Z`) + box(x + w * .42, y - h - 9, w * .16, 14, rib) + s(`M${x + w / 2} ${y - h - 9}c-24-22-34 2 0 0c34 2 24-22 0 0`, rib, 5) : '');
export const tent = (x, y, k, col, inside = C.ink) => at(x, y, k, form('M-60 0L0-78 60 0Z', col, 'M0-78L60 0H18Z'), p('M-18 0L0-60 18 0Z', inside), p('M0-60L18 0H26Z', mix(col, '#ffffff', .4)), s('M-60 0l-10 5M60 0l10 5M0-78v-6', C.brownDk, 3));
/** Bush of leaves and round blooms. */
export const pillbox = (x, y, k = 1) => at(x, y, k, form('M-16 0V-66C-16-80 16-80 16-66V0Z', '#d3302c', 'M4-90H30V10H4Z'), p('M-20-66C-20-86 20-86 20-66Z', '#b02420'), box(-10, -54, 20, 5, C.ink), box(-8, -44, 16, 12, C.paper), box(-20, -5, 40, 6, C.ink));
export const cane = (x, y, h, lean = 0, col = C.white) => s(`M${x} ${y}L${x + lean} ${y - h}`, C.stoneDk, 7) + s(`M${x} ${y}L${x + lean} ${y - h}`, col, 5);
/** Bottle: base centre x, y, height h. */
export const bottle = (x, y, h, col = '#2f6b3f', label = C.cream) => at(x, y, h / 100, form('M-15 0C-17-2-17-4-17-8V-52C-17-64-6-66-6-76V-96H6V-76C6-66 17-64 17-52V-8C17-4 17-2 15 0Z', col, 'M5-100H20V4H5Z'), box(-7.500, -100, 15, 8, C.gold), form('M-17-44H17V-16H-17Z', label, 'M5-50H20V0H5Z', C.ink, .15), s('M-11-50V-54C-11-60-3-64-2-72', '#ffffff', 2.500, 'opacity=".5"'));
/** Candles standing along a list of [x, y], all alike: small, for counting. */
export const candles = (list, h = 16, w = 5, wax = C.paper) => s(list.map(([x, y]) => `M${x} ${y}v${-h}`).join(''), wax, w) + K.repeat(list.map(([x, y]) => [x, y - h - 2]), flame(0, 0, h * .8));
