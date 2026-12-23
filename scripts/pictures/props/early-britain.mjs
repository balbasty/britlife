// Props for early Britain, the Middle Ages, Tudors and Stuarts. Same conventions as ../kit.mjs.
import * as K from '../kit.mjs';
const { C, p, s, c, e, box, at, form, range, repeat, dots, mix } = K;

/** Ear of wheat on a stem: foot at x, y, h tall. */
export const wheat = (x, y, h, { col = C.gold, dk = C.goldDk, lt = C.goldLt, rot = 0 } = {}) => at(x, y, h / 200, s('M0 0Q6-60 0-110', dk, 6), p('M1-34C24-44 34-66 34-88C16-78 4-60 1-34Z', dk),
  s('M-14-140L-30-206M14-140L30-206M0-180V-222M-8-168L-14-216M8-168L14-216', lt, 2.5),
  p(range(5, i => `M-1 ${-96 - i * 18}C-22 ${-98 - i * 18}-26 ${-116 - i * 18}-18 ${-126 - i * 18}C-6 ${-122 - i * 18} 0 ${-110 - i * 18}-1 ${-96 - i * 18}Z`).join('') + 'M0-176C-9-184-8-198 0-206C8-198 9-184 0-176Z', col),
  p(range(5, i => `M1 ${-96 - i * 18}C22 ${-98 - i * 18} 26 ${-116 - i * 18} 18 ${-126 - i * 18}C6 ${-122 - i * 18} 0 ${-110 - i * 18} 1 ${-96 - i * 18}Z`).join(''), mix(col, dk, .55)), { rot });
/** Hooded monk walking right, feet at x, y, h tall. */
export const monk = (x, y, h, col = '#5b3f2e', { flip, staff, skin = C.skin } = {}) => at(x, y, h / 100, staff && s('M22 0V-96', C.brownDk, 4), p('M-10-4H-1V2H-10ZM4-4H15V2H4Z', C.brownDk),
  form('M-6-84C-20-74-22-30-22-2Q0 4 20-2C18-30 14-70 6-84Z', col, 'M4-90H30V6H10Z'), s('M-20-42L16-40', C.cream, 3), s('M0-72L10-56 20-58', mix(col, '#101820', .2), 9), c(21, -58, 4, skin),
  c(3, -90, 8, skin), p('M-10-78C-16-108 8-112 12-96L4-96C-2-94 0-84 4-80Z', col), { flip });
/** Rabbit facing left, about 50 wide. */
export const rabbit = (x, y, k, col = '#a9805a', o = {}) => at(x, y, k, c(24, -12, 6, C.white), form('M-14-2C-18-20 2-32 16-24C28-18 28-4 22 0H-14Z', col, 'M8-40H40V4H12Z'), p('M-12-34L-16-54C-8-56-4-46-6-36ZM-6-34L-2-54C6-52 4-42 0-34Z', col), e(-12, -26, 11, 9.5, col), c(-16, -28, 1.8, C.ink), o);
/** Hen facing left, about 50 wide. */
export const hen = (x, y, k, col = '#c4552f', o = {}) => at(x, y, k, s('M-2-8V0M6-8V0', C.gold, 3), form('M-22-34C-14-36-10-28-4-24C6-22 14-28 18-42C32-36 30-6 4-6C-14-6-20-18-22-34Z', col, 'M4-50H40V0H6Z'), c(-18, -36, 8, col), p('M-25-36L-34-33-25-31Z', C.gold), s('M-20-45l3-5 3 5 3-4', C.red, 4), c(-20, -38, 1.7, C.ink), o);
/** Pig facing right, about 60 wide. */
export const pig = (x, y, k, col = '#d99a86', o = {}) => at(x, y, k, p('M-22-10H-14V0H-22ZM12-10H20V0H12Z', mix(col, '#101820', .25)), s('M-28-24C-36-28-34-18-30-20', col, 3), form('M-28-20C-28-36 14-36 20-30L30-28 36-20 32-14 22-10H-20C-26-10-28-14-28-20Z', col, 'M-40-16H40V0H-40Z'), p('M14-32L18-42 24-30Z', mix(col, '#101820', .2)), c(24, -24, 1.7, C.ink), o);
/** Ox or cow facing right, about 110 wide, 80 tall. patch: colour of the patches. */
export const cow = (x, y, k, { col = '#8c5230', patch, horn = C.cream, shag, flip } = {}) => at(x, y, k, p('M-42-24H-32L-34 0H-42ZM18-24H27V0H19Z', mix(col, '#101820', .35)), s('M-48-58C-58-46-54-34-56-22', col, 4), c(-56, -20, 4, mix(col, '#101820', .4)),
  form('M-50-54C-48-64-20-64 0-62L30-70 40-46 28-22H-40C-50-30-52-42-50-54Z', col, 'M-60-36H60V0H-60Z'), patch && p('M-30-63C-6-62-2-46-18-40C-32-36-38-52-30-63ZM8-62L26-66 24-44C12-42 6-52 8-62Z', patch), p('M-36-26H-24V0H-34ZM10-26H20V0H12Z', col),
  s('M34-74C30-86 36-92 42-94M48-74C54-84 62-84 66-90', horn, 5), form('M28-74C34-82 50-80 54-72L66-54C66-46 56-44 50-46L36-50C28-56 24-66 28-74Z', col, 'M28-58L70-62V-40H28Z'), p('M30-74L16-76C16-68 24-64 32-66Z', mix(col, '#101820', .25)), shag && p('M30-80C40-88 54-82 54-68L48-72 44-62 38-70 34-62Z', shag), c(46, -66, 2.2, C.ink), c(61, -51, 1.8, C.ink), { flip });
/** Sheet of parchment w by h, centre top at x, y, with lines of writing and an optional hanging seal. */
export const sheet = (x, y, w, h, { fill = C.paper, line = C.tan, rows = 6, seal, rot = 0, lw = 3 } = {}) => at(x, y, 1, form(`M${-w / 2} 0H${w / 2}V${h}H${-w / 2}Z`, fill, `M${w * .3} -9H${w}V${h + 9}H${w * .16}Z`, C.tan, .4), s(range(rows, i => `M${-w * .38} ${h * (i + .8) / (rows + .8)}H${w * (i % 3 === 2 ? .2 : .38)}`).join(''), line, lw), seal && wax(0, h, w * .13, seal), { rot });
/** Wax seal with a plain ring, hanging on two tails. */
export const wax = (x, y, r, col = C.red) => p(`M${x - r * .5} ${y - r}h${r}l${r * .3} ${r * 2.6}h${-r * 1.6}Z`, mix(col, '#101820', .35)) + c(x, y, r, col) + c(x, y, r * .66, 'none', `stroke="${mix(col, '#101820', .35)}" stroke-width="${r * .16}"`) + s(`M${x - r * .78} ${y - r * .2}A${r * .8} ${r * .8} 0 0 1 ${x - r * .1} ${y - r * .78}`, mix(col, '#ffffff', .45), r * .14);
/** Tudor French hood on its own (nobody in it), front view, about 90 wide, on a little stand. */
export const emptyHood = (x, y, k, col = '#231827', veil = col, stand = C.goldDk) => at(x, y, k, s('M0 58V-4M-20 60H20', stand, 6), form('M-36 24C-50-34-26-54 0-54C26-54 50-34 36 24C44 40 42 58 46 70H-46C-42 58-44 40-36 24Z', veil, 'M8-60H60V80H20Z', '#000000', .35), p('M-28 24C-34-22-16-36 0-36C16-36 34-22 28 24C24 40 26 54 28 62H-28C-26 54-24 40-28 24Z', '#0d1420', 'opacity=".55"'), s('M-31 22C-38-28-18-42 0-42C18-42 38-28 31 22', C.gold, 7), dots(range(11, i => { const a = Math.PI * (1 + i * .1); return [40 * Math.cos(a), 2 + 52 * Math.sin(a)]; }), C.paper, 7));
/** Pearl necklace lying in a loop. */
export const pearls = (x, y, rx, ry, n = 20, w = 7) => dots(range(n, i => { const a = Math.PI * 2 * i / n; return [x + rx * Math.cos(a), y + ry * Math.sin(a)]; }), C.paper, w);
/** Gable hood (English, 1520s-40s) for head(): paint over it, same units. */
export const gable = (col = '#1d1a26', trim = C.gold, veil = col) => p('M-34-12L-48-34 0-66 48-34 34-12 40 44H54L58-30 0-76-58-30-54 44H-40Z', veil) + s('M-40 44L-37-14-42-30 0-58 42-30 37-14 40 44', trim, 9) + dots([[-39, 30], [-38, 12], [-37, -6], [-34, -34], [-20, -44], [0, -58], [20, -44], [34, -34], [37, -6], [38, 12], [39, 30]], C.paper, 5) + p('M-32-14L-34-28 0-50 34-28 32-14C24-28 14-34 0-36C-14-34-24-28-32-14Z', col);
/** Rail with Henry VIII's six rings: 'broken' divorced, 'black' beheaded or died, 'gold' survived. on: numbers (1 to 6) of the wives in this picture. */
export const wifeRail = (on, { y = 20, rail = C.goldDk, dim = '#ffffff', state = ['broken', 'black', 'black', 'broken', 'black', 'gold'] } = {}) => s(`M0 ${y - 13}H400`, rail, 6) + range(6, i => { const x = 50 + i * 60, lit = on.includes(i + 1), k = lit ? 1 : .62;
  if (!lit) return c(x, y + 6, 10, 'none', `stroke="${dim}" stroke-width="4" opacity=".4"`);
  return state[i] === 'broken' ? s(`M${x - 5} ${y - 7}A17 17 0 0 0 ${x - 6} ${y + 26}`, C.goldLt, 7) + s(`M${x + 9} ${y - 5}A17 17 0 0 1 ${x + 8} ${y + 28}`, C.gold, 7) + s(`M${x + 1} ${y - 14}l-3 9 7 5M${x + 1} ${y + 38}l4-8-6-5`, C.white, 2.5)
    : state[i] === 'black' ? c(x, y + 9, 17, 'none', `stroke="#14121c" stroke-width="8"`) + s(`M${x - 12} ${y}A16 16 0 0 1 ${x - 2} ${y - 7}`, '#8b8798', 3)
    : c(x, y + 9, 25, C.goldLt, 'opacity=".45"') + c(x, y + 9, 17, 'none', `stroke="${C.gold}" stroke-width="8"`) + s(`M${x - 12} ${y}A16 16 0 0 1 ${x - 2} ${y - 7}`, C.white, 3); }).join('');
/** Broad black hat of the 1640s-50s seen from the front, brim 100 wide, brim line at y 0. */
export const puritanHat = (x, y, k, col = '#16181f', band = '#5b6069', o = {}) => at(x, y, k, form('M-25 0L-19-50Q0-56 19-50L25 0Z', col, 'M6-60H30V4H8Z', '#000000', .4), p('M-50 4Q0-12 50 4Q0 14-50 4Z', col), s('M-24-6Q0-1 24-6', band, 6), o);
/** Cobbled or slabbed breach-edged stone wall outline etc. are drawn in place; this is a small timber-framed house, foot at x, y, w wide. */
export const timber = (x, y, w, { wall = C.paper, beam = '#4a2d1f', roof = '#8a4a2c', lit = C.goldLt } = {}) => at(x, y, w / 60, form('M-28 0V-40H28V0Z', wall, 'M8-44H30V0H8Z'), s('M-27 0V-40H27V0M-27-20H27M0-40V-20M-27-20L-14-40M27-20L14-40', beam, 3.5), p('M-36-38L0-72 36-38Z', roof), p('M0-72L36-38H14Z', C.ink, 'opacity=".22"'), box(-6, -17, 12, 17, beam), p('M-22-14h9v8h-9ZM13-14h9v8h-9Z', lit));
/** Small heraldic lion walking left, one colour, about 60 wide. */
export const lion = (x, y, k, col = C.gold, o = {}) => at(x, y, k, s('M22-8C36-10 38-26 28-32', col, 4) + p('M-22-14C-32-16-32-30-22-34C-12-36-6-30-4-22L16-20C26-18 26-6 22 0L26 12H16L10-4-4-4-6 12H-15L-14-6-24-2-32-6-30-11-22-12Z', col), o);
/** Royal banner of England (three gold lions on red), hanging from a pole top at x, y; w wide. */
export const lionFlag = (x, y, w, { flip, col = '#b3262c' } = {}) => at(x, y, w / 100, form('M0 0Q25-14 50 0T100 0V84Q75 98 50 84T0 84Z', col, 'M56-20H84V110H56Z'), repeat([[48, 26, .8], [48, 52, .8], [48, 78, .8]], lion(0, 0, 1)), { flip });
/** Drawstring purse, neck at x, y, hanging down, about 40 wide. */
export const purse = (x, y, k, col = '#8a5430') => at(x, y, k, form('M-8 0C-26 14-28 44-14 50H14C28 44 26 14 8 0L14-12H-14Z', col, 'M4-20H40V60H6C18 30 12 10 4-20Z'), s('M-10 0H10', C.goldLt, 4));
