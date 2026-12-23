// Props for the democracy pictures. Same conventions as ../kit.mjs: strings of SVG, light from the left.
import * as K from '../kit.mjs';
const { C, p, s, c, e, box, at, form, range, mix } = K;

/** Counting figure: head and shoulders, 26 wide and 40 tall, base at y 14. back: seen from behind. */
export const pip = (coat, hair, skin = C.skin, { back, shirt = C.white } = {}) => [p('M-14 14C-14-2-8-6 0-6C8-6 14-2 14 14Z', coat), back ? '' : p('M-3-6H3L0 5Z', shirt), e(0, -14, 7, 8.5, skin), back ? e(0, -15.5, 8, 8.5, hair) : p('M-8-13C-9-27 9-27 8-13L5-18H-5Z', hair)];
/** Loudhailer: mouthpiece at 0,0, bell to the right, about 80 long. */
export const megaphone = (x, y, k, col, o = {}) => at(x, y, k, s('M16 6V24H28V8', C.ink, 5), form('M0-7H20L70-34V34L20 7H0Z', col, 'M0 2L80 8V50H0Z'), e(70, 0, 9, 35, mix(col, '#101820', .45)), e(70, 0, 5, 26, mix(col, '#101820', .65)), box(-6, -8, 9, 16, C.ink), o);
/** Drawstring purse, about 100 wide, neck at the top, tipped by rot. */
export const purse = (x, y, k, col, o = {}) => at(x, y, k, p('M-22-50C-40-66-20-74-12-64C-6-76 6-76 12-64C20-74 40-66 22-50Z', mix(col, '#ffffff', .12)), form('M-20-50C-56-24-60 34-26 42H26C60 34 56-24 20-50Z', col, 'M12-60H70V50H0C34 30 34-20 12-60Z'), s('M-22-50H22', C.goldLt, 6), o);
export const coin = (x, y, r = 9) => c(x, y, r, C.goldDk) + c(x - r * .12, y - r * .12, r * .82, C.gold) + s(`M${x - r * .4} ${y + r * .1}A${r * .45} ${r * .45} 0 0 1 ${x + r * .1} ${y - r * .42}`, C.goldLt, r * .24);
/** Wellington boots, a pair seen from the side, toes right, 100 tall. */
export const wellies = (x, y, k, col, extra = '') => at(x, y, k, ...[[-20, -5, mix(col, '#101820', .35)], [0, 0, col]].map(([a, b, f]) => at(a, b, 1, form('M-20-100H18V-34C22-26 46-28 50-10V-4H-20Z', f, 'M6-110H60V-26C30-30 14-40 6-60Z'), box(-23, -100, 44, 9, mix(f, '#ffffff', .25)), p('M-22-6H52V2H-22Z', mix(f, '#101820', .5)))), extra);
/** Open mouth for head(), painted over its lips. */
export const mouth = (w = 7, h = 9) => e(0, 25, w, h, '#5a1a1a') + e(0, 25 + h * .55, w * .6, h * .35, '#c9605a');
/** Rosette, radius r, with two tails. */
export const rosette = (x, y, r, col, mid = C.paper, inside = '') => at(x, y, r / 40, p('M-20 20L-30 92-16 82-6 94 2 24ZM20 20L30 92 16 82 6 94-2 24Z', mix(col, '#101820', .22)), K.ruff(0, 0, 40, 40, 16, col, mix(col, '#101820', .3)), c(0, 0, 20, mid), inside);
/** Highland cow's head from the front, about 170 wide between the horn tips, chin at y 70. */
export const highlandCow = ({ coat = '#c8692b', dk = '#8f431c', pale = '#eab07a' } = {}) => [s('M-34-30C-70-26-92-44-90-78', C.cream, 13), s('M34-30C70-26 92-44 90-78', '#d8c08c', 13), s('M-90-72L-90-80M90-72L90-80', C.brownDk, 9),
  p('M-36-18C-62-20-74-4-70 10C-56 16-44 6-36-4ZM36-18C62-20 74-4 70 10C56 16 44 6 36-4Z', dk), form('M-42-24C-42-58 42-58 42-24C46 10 34 40 30 58C22 78-22 78-30 58C-34 40-46 10-42-24Z', coat, 'M8-70H70V90H12Z', dk, .5),
  form('M-30 44C-32 26 32 26 30 44C34 72 18 78 0 78C-18 78-34 72-30 44Z', pale, 'M8 20H50V90H8Z', dk, .3), e(-12, 50, 4.5, 6, dk), e(12, 50, 4.5, 6, dk), s('M-14 66Q0 72 14 66', dk, 3), c(-24, 10, 4.5, C.ink), c(24, 10, 4.5, C.ink)];
