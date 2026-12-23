/* Props for leisure, film, television and the wider world. Used by sets/leisure-places-more.mjs and sets/world-role-more.mjs. */
import * as K from '../kit.mjs';
const { C, p, s, c, e, box, at, form, range, mix } = K;

/** Old television, centre of the screen at 0,0, screen 120 x 90. screen: what is painted on it (clip it yourself to TV_SCREEN). */
export const TV_SCREEN = 'M-60-38Q-60-46-52-46Q0-50 52-46Q60-46 60-38Q63 0 60 38Q60 46 52 46Q0 50-52 46Q-60 46-60 38Q-63 0-60-38Z';
export const tv = (x, y, k, { wood = '#8a5230', glass = '#8fd8dc', screen = '', legs = true, aerial = true, rot = 0 } = {}) => at(x, y, k,
  aerial && s('M10-60L-24-104M14-60L44-108', C.ink, 3.5) + c(-24, -104, 4, C.gold) + c(44, -108, 4, C.gold), legs && s('M-52 62L-64 92M82 62L94 92', C.brownDk, 8),
  form('M-76-62H104Q112-62 112-54V58Q112 66 104 66H-76Q-84 66-84 58V-54Q-84-62-76-62Z', wood, 'M66-70H120V70H66Z'), p('M-70-54H70V56H-70Z', '#2b1c18'), p(TV_SCREEN, glass), screen,
  c(90, -36, 11, C.cream) + c(90, -6, 11, C.cream) + s('M90-36V-44M90-6L96-12M80 18H100M80 28H100M80 38H100', C.ink, 3), { rot });
/** Gold prize figure of our own: a plain little person with arms raised to a star, on a round foot; foot at x, y, h tall. */
export const prize = (x, y, h, { col = C.gold, dk = C.goldDk, lt = C.goldLt } = {}) => at(x, y, h / 100, p('M-20 0V-9H20V0ZM-14-9V-18H14V-9Z', '#2b2430'),
  form('M-7-18L-9-44-13-66C-13-74 13-74 13-66L9-44 7-18Z', col, 'M2-80H20V0H2Z', dk, .7), c(0, -80, 7.5, col), p('M1-87.500A7.500 7.500 0 0 1 1-72.500Z', dk, 'opacity=".7"'), s('M-10-67L-18-84-6-97M10-67L18-84 6-97', col, 5), c(0, -99, 7, lt));
/** Small round plate-like bowl for a pet. */
export const petBowl = (x, y, k, col = C.red) => at(x, y, k, form('M-40-22H40L52 0H-52Z', col, 'M14-30H60V4H20Z'), e(0, -22, 40, 9, mix(col, '#ffffff', .35)), e(0, -21, 33, 6, mix(col, '#101820', .45)));
/** Bone sign on a bowl or tag. */
export const bone = (x, y, k, col = C.white, rot = 0) => at(x, y, k, s('M-12 0H12', col, 7), K.dots([[-14, -4], [-14, 4], [14, -4], [14, 4]], col, 9), { rot });
/** Beer glass standing at x, y, h tall. */
export const pint = (x, y, h, beer = '#d98a23') => at(x, y, h / 100, form('M-26-100H26L20 0H-20Z', beer, 'M6-104H30V4H4Z', '#7a3f10', .35), p('M-29-104C-30-116-18-118-12-114C-6-122 8-120 12-114C20-118 31-114 28-102L26-84Q18-78 12-84T-4-82T-26-86Z', C.white), s('M-16-74L-13-16', '#ffe0a0', 4), K.dots([[-2, -30], [6, -52], [-6, -60], [3, -14]], '#ffe0a0', 3.5));
/** People seen from straight above: shoulders and hair. rot 0 faces up. */
export const fromAbove = (x, y, k, rot, coat, hair) => at(x, y, k, e(0, 0, 26, 13, coat), e(0, 0, 26, 13, C.ink, 'opacity=".0"'), c(0, -2, 11, hair), p('M2-13A11 11 0 0 1 2 9Z', C.ink, 'opacity=".2"'), { rot });
/** Steam curls. */
export const steam = (list, col = C.white, w = 6, opacity = .75) => s(list.map(([x, y, h = 40]) => `M${x} ${y}c${-h * .3} ${-h * .3} ${h * .3} ${-h * .5} 0 ${-h * .85}`).join(''), col, w, `opacity="${opacity}"`);
/** Slanting rain. */
export const rain = (list, col = C.white, len = 16, w = 3, opacity = .7) => s(list.map(([x, y]) => `M${x} ${y}l${-len * .4} ${len}`).join(''), col, w, `opacity="${opacity}"`);
