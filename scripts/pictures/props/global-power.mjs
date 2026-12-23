// Props for the history and arts pictures: global-power-more, world-wars-more, since-1945-more, arts-more. Same conventions as ../kit.mjs.
import * as K from '../kit.mjs';
const { C, p, s, c, e, box, at, form, range, clip, mix } = K;

/** Cloth or wall clipped to d with a tartan sett: cell size q. */
export const tartan = (d, { bg = '#23603f', dark = '#1a2c52', line = '#c8382f', thin = '#f0c64f', q = 40, w = 400, h = 300 } = {}) => clip(d, box(0, 0, w, h, bg),
  s(range(Math.ceil(w / q) + 1, i => `M${i * q} 0V${h}`).join('') + range(Math.ceil(h / q) + 1, i => `M0 ${i * q}H${w}`).join(''), dark, q * .42, 'opacity=".7"'),
  s(range(Math.ceil(w / q), i => `M${i * q + q / 2} 0V${h}`).join('') + range(Math.ceil(h / q), i => `M0 ${i * q + q / 2}H${w}`).join(''), line, q * .1), s(range(Math.ceil(w / q), i => `M${i * q + q * .66} 0V${h}`).join('') + range(Math.ceil(h / q), i => `M0 ${i * q + q * .66}H${w}`).join(''), thin, q * .04));
/** Lines standing for print, never letters: rows from x, y. */
export const print = (x, y, w, rows, gap, col = '#8d8674', width = 3) => s(range(rows, i => `M${x} ${y + i * gap}h${i === rows - 1 ? w * .6 : w}`).join(''), col, width);
/** Plain Scottish kirk, 80 wide, foot at x, y. */
export const kirk = (x, y, k, { wall = '#f3ead2', roof = '#4b5b6b', dark = C.ink } = {}) => at(x, y, k, form('M-14 0V-62H52V0Z', wall, 'M-14-20H52V0H-14Z', dark, .15), p('M-18-60L-8-88H46L56-60Z', roof), form('M-40 0V-92H-10V0Z', wall, 'M-22-100H0V0H-22Z', dark, .22), form('M-44-90L-25-138-6-90Z', roof, 'M-25-138L-6-90H-22Z', dark, .3), c(-25, -145, 3.5, C.gold), p('M-31-68a6 6 0 0 1 12 0v14h-12Z', dark), p('M-32 0V-22a7 7 0 0 1 14 0V0Z', C.redDk), p('M0-14V-38a5 5 0 0 1 10 0v24ZM18-14V-38a5 5 0 0 1 10 0v24ZM36-14V-38a5 5 0 0 1 10 0v24Z', '#7fa9c4'));
/** Flat luggage label on a string. */
export const label = (x, y, k, rot, ...kids) => at(x, y, k, s('M0-26Q-10-44 4-52', C.brownDk, 2.5), form('M-20-18L-10-30H10L20-18V34H-20Z', C.paper, 'M6-40H30V40H10Z', '#8a6a3a', .2), c(0, -22, 3.5, C.brownDk), ...kids, { rot });
/** Teapot, 90 wide, spout to the right. */
export const teapot = (x, y, k, col = C.white, trim = C.navy) => at(x, y, k, s('M-30-44C-58-50-58-12-28-14', col, 8), p('M26-20C44-20 40-48 56-56L62-50C54-36 52-8 26-8Z', col), form('M-20-52H20C42-44 42-8 18 0H-18C-42-8-42-44-20-52Z', col, 'M8-60H60V10H0C22-14 22-40 8-60Z', C.ink, .16), p('M-22-52C-14-64 14-64 22-52Z', col), c(0, -65, 5, trim), s('M-32-30Q0-22 32-30', trim, 3), box(-18, -1, 36, 4, trim));
/** Theatre masks on ribbons. sad turns the mouth. */
export const mask = (x, y, k, { col = C.goldLt, dark = C.goldDk, sad, rot = 0 } = {}) => at(x, y, k, form('M-34-34Q0-22 34-34C40 8 24 42 0 46C-24 42-40 8-34-34Z', col, 'M4-40H50V50H0Q14 10 4-40Z', dark, .45), p(sad ? 'M-24-4Q-14-18-6-6Q-14-8-24-4ZM24-4Q14-18 6-6Q14-8 24-4Z' : 'M-26-6Q-16-20-6-8Q-16-10-26-6ZM26-6Q16-20 6-8Q16-10 26-6Z', C.ink), p(sad ? 'M-18 32Q0 6 18 32Q0 20-18 32Z' : 'M-20 12Q0 20 20 12Q12 36 0 36Q-12 36-20 12Z', C.ink), { rot });
/** Slim pair of open scissors, blades up, pivot at x, y, about 150 long. */
export const scissors = (x, y, k, rot = 0, { blade = '#dfe7ea', handle = C.red, open = 16 } = {}) => at(x, y, k, [-1, 1].map(d => at(0, 0, 1, form('M-6 6L-3-84Q4-60 7 6Z', blade, 'M1-90H20V10H1Z', C.ink, .25), s('M0 6L0 24', handle, 8), e(d * 5, 42, 13, 18, 'none', `stroke="${handle}" stroke-width="8"`), { rot: d * open })), c(0, 2, 4, C.ink), { rot });
/** Winged print: a sheet flying like a bird. */
export const sheetBird = (x, y, k, rot = 0) => at(x, y, k, p('M0 0C-14-20-34-22-48-14C-34-10-20 0-4 14Z', C.white), p('M0 0C12-22 32-26 48-18C32-12 18 0-4 14Z', '#e9dfc6'), s('M-34-13Q-20-8-6 6M34-17Q18-10 2 6', '#9a927e', 2), { rot });
/** Hanging bulbs along points. */
export const bulbs = (pts, col = '#ffe9a0', w = 7) => K.dots(pts, col, w);
/** Old round-shouldered family car facing right, about 120 wide, wheels on y. */
export const oldCar = (x, y, k, col = C.teal, { flip, roof = mix(col, '#101820', .35) } = {}) => at(x, y, k, form('M-58-16C-60-30-50-36-38-37L-28-62C-26-66-22-68-18-68H12C17-68 20-66 22-62L30-38L50-35C58-34 60-26 60-14L54-10H-56Z', col, 'M-70-24H70V0H-70Z', C.ink, .25), p('M-24-40L-18-60H-3V-40ZM2-40V-60H12L21-40Z', '#d9eef0'), p('M-31-60C-28-68-24-71-18-71H12C18-71 22-68 25-62Z', roof), p('M-60-14C-58-38-22-38-18-14ZM20-14C24-38 58-38 62-14Z', roof), box(-20, -14, 42, 5, roof), c(58, -30, 5, C.goldLt), [-38, 41].map(a => c(a, -12, 13, C.ink) + c(a, -12, 6, '#d5d9d6')), { flip });
/** Plain dining chair from the front, seat at y -46. */
export const chairBack = (x, y, k, back, wood = C.brown) => at(x, y, k, s('M-20-44V0M20-44V0', mix(wood, '#101820', .3), 6), form('M-24-52H24V-40H-24Z', wood, 'M4-60H30V-30H4Z'), s('M-20-50V-104M20-50V-104', wood, 6), back);
