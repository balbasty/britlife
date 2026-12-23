/* Props for uk-today-more and sport-more. Same conventions as ../kit.mjs. */
import * as K from '../kit.mjs';
import * as F from './festivals.mjs';
const { C, p, s, c, e, box, at, form, range } = K;

/** National emblem, about 2r across: rose (England), thistle (Scotland), daffodil (Wales), shamrock (Northern Ireland, Ireland). */
export const emblem = {
  rose: (x, y, r) => K.rose(x, y, r * .85, '#d2353b', C.greenDk),
  thistle: (x, y, r, flower = '#a766c0', leaf = '#5fa06a') => at(x, y + r, r / 34, K.thistle(0, 0, 1, { stem: 22, flower, leaf })),
  daffodil: (x, y, r) => F.daffodil(x, y, r / 52),
  shamrock: (x, y, r, leaf = '#4fae5c') => F.shamrock(x, y - r * .2, r * .72, { leaf }),
};
/** Side-on head and shoulders speaking to the right. hair: a sideHair string. */
export const talker = (x, y, k, col, hair, o = {}, h = {}) => at(x, y, k, form('M-46 60C-50 40-20 40-10 48C20 50 44 70 50 140H-90C-90 100-80 70-46 60Z', col, 'M0 40H80V150H6C14 100 10 70 0 40Z'), K.profile(h), hair, o);
/** Bun, bap, barm or cob: x, y is the base centre, about 150 wide. */
export const roll = (x, y, k) => at(x, y, k, form('M-72 0C-84-10-82-26-72-32C-66-74-30-90 0-90C30-90 66-74 72-32C82-26 84-10 72 0Z', '#d98c3a', 'M20-100H100V10H-60C10-6 40-40 20-100Z', '#8a4a1c', .35), p('M-60-36C-54-68-26-80 0-80C14-80 24-77 32-72C8-72-34-66-60-36Z', '#f0b565'), p('M-72-2Q0 10 72-2L70 6Q0 16-70 6Z', '#b56a28'), p('M-34-52l9-5M-10-64l10-3M16-60l10 1M-22-38l8-4M4-46l10-1M32-46l8 4M-44-34l7-5M24-32l9 2', 'none', `stroke="${C.white}" stroke-width="4" stroke-linecap="round"`));
/** Low plinth or display block: base centre x, y; top is h up. */
export const plinth = (x, y, w, h, col = '#e9e2d0', dark = C.ink) => form(`M${x - w / 2} ${y - h}h${w}v10h-6v${h - 20}h6v10h${-w}v-10h6v${20 - h}h-6Z`, col, `M${x + w * .14} ${y - h}h${w}v${h}h${-w}Z`, dark, .22);
/** Small English parish church, 100 wide with a tower; base centre x, y. */
export const church = (x, y, k, { wall = '#e6dcc4', roof = '#6d5a6a', win = C.goldLt, cross = true } = {}) => at(x, y, k, form('M-14 0V-36H50V0Z', wall, 'M-14-10H50V0H-14Z'), p('M-18-34L-6-56H44L56-34Z', roof), form('M-44 0V-70H-12V0Z', wall, 'M-24-80H0V0H-24Z'), p('M-47-68L-28-112-9-68Z', roof), cross && K.cross(-28, -108, 22, C.gold), p('M-33-44v-9a5 5 0 0 1 10 0v9ZM0-10v-12a5 5 0 0 1 10 0v12ZM18-10v-12a5 5 0 0 1 10 0v12ZM35-10v-12a5 5 0 0 1 10 0v12Z', win), p('M-35 0v-14a7 7 0 0 1 14 0V0Z', C.brownDk));
/** Kitchen or church chair from the front, seat at -36. */
export const spiral = (x, y, r, col, w) => range(3, i => at(x, y, r / 40, s('M0 0C4-14 20-20 26-32C30-46 10-54 2-44C-4-36 6-26 13-34', col, w * 40 / r), { rot: i * 120 })).join('');
/** Rows of round dots in one very short path: [[x of the first, y, how many], ...], step apart, w across. down: strokes of that length instead of dots. */
export const beads = (rows, step, col, w, down) => s(rows.map(([x, y, n]) => `M${x} ${y}` + (down ? `v${down}` : 'h0') + `m${step} ${down ? -down : 0}${down ? `v${down}` : 'h0'}`.repeat(n - 1)).join(''), col, w);
/** Edinburgh Castle on its rock in a few strokes, about 100 wide; the foot of the rock is at x, y. */
export const rockCastle = (x, y, k, { rock = '#26303f', wall = '#e8dcc0', roof = '#5b6f85' } = {}) => at(x, y, k, form('M-60 0L-46-34-30-46H34L46-30 60 0Z', rock, 'M6-50L20-20 10 0H70V-50Z', '#000000', .35), form('M-46-42V-54H-40V-49H-34V-54H-28V-66H-8V-78H14V-66H28V-84H38V-66H40V-42Z', wall, 'M2-90H14V-42H2ZM32-90H50V-42H32Z'), p('M-31-65L-24-76H-12L-6-65ZM-11-77L-4-88H10L17-77ZM26-83L33-96 40-83Z', roof), p('M-23-60h5v8h-5ZM-4-70h5v8h-5ZM6-70h5v8h-5ZM-4-56h5v8h-5ZM6-56h5v8h-5ZM22-58h5v8h-5Z', rock));

// ---- sport
/** Old leather-and-panel football, 38 in radius, centred on x, y. */
export const football = (x, y, k, { col = C.white, rot = 0 } = {}) => at(x, y, k, form('M38 0A38 38 0 1 1-38 0A38 38 0 1 1 38 0Z', col, 'M14-40H50V50H-24C10 40 34 10 14-40Z'), p('M0-16l14 10-5 16H-9l-5-16ZM0-38l10 5L0-26-10-33ZM36-12l1 12-10-5 1-9ZM-36-12l-1 12 10-5-1-9ZM20 32l-9 4 0-11 9-2ZM-20 32l9 4 0-11-9-2Z', C.ink), s('M0-16V-26M14-6L27-11M9 10L15 22M-9 10L-15 22M-14-6L-27-11', C.ink, 2.2), { rot });
/** Rugby ball lying level, 100 long, 60 high, centred on x, y. */
export const rugby = (x, y, k, { col = '#b5622f', band = C.white, rot = 0 } = {}) => at(x, y, k, form('M-50 0C-40-24-18-31 0-31S40-24 50 0C40 24 18 31 0 31S-40 24-50 0Z', col, 'M-60 8C-20 26 30 20 60-14V40H-60Z'), p('M-35-19C-30-8-30 8-35 19L-27 23C-22 10-22-10-27-23ZM35-19C30-8 30 8 35 19L27 23C22 10 22-10 27-23Z', band), s('M-17-20H17M-11-25V-15M-4-26V-14M4-26V-14M11-25V-15', band, 2.6), { rot });
/** Racket: middle of the head at x, y, handle hanging down, about 110 long. */
export const racket = (x, y, k, { rim = '#8a4a26', string = C.white, rot = 0 } = {}) => at(x, y, k, s('M-20-10H20M-23 0H23M-20 10H20M-14-20H14M-14 20H14M-10-26V26M0-31V31M10-26V26', string, 1.6), e(0, 0, 25, 32, 'none', `stroke="${rim}" stroke-width="6"`), s('M-12 28L0 44 12 28', rim, 4.500), s('M0 42V82', rim, 7), s('M0 58V82', '#3a2218', 9), { rot });
/** Cricket bat: shoulder at x, y, blade hanging down 90. */
export const bat = (x, y, k, rot = 0) => at(x, y, k, form('M-6-4H6L14 8V84Q0 92-14 84V8Z', '#e8c07c', 'M3-10H20V100H3Z', '#8a5a2c', .4), s('M0-4V-42', C.redDk, 8), s('M-4-14H4M-4-24H4M-4-34H4', C.white, 2), { rot });
/** Kangaroo sitting up, facing left, about 90 tall, feet at 0, 0. */
export const kangaroo = (x, y, k, col = '#a85a2a', o = {}) => at(x, y, k, form('M12-36C30-14 48-8 78-8C82-4 80 0 74 0C44 3 20-4 4-14Z', col, 'M10-8Q40 0 84-6V6H10Z'), p('M-20-100L-28-124C-18-124-12-112-12-102ZM-12-98L-8-122C2-116 0-104-6-96Z', col), form('M-12-100C-6-86-2-74 8-62C24-50 34-30 26-14C20-2 6-2-2-8C-12-18-14-30-16-42C-24-54-26-68-24-82C-32-80-42-80-48-84C-52-88-48-93-42-94C-34-104-20-108-12-100Z', col, 'M0-110H40V6H8C28-16 14-46-4-66Z'), s('M4-34C-6-26-6-12 8-8L-28-3', col, 11), s('M2-34C-8-26-8-12 4-11', C.ink, 2, 'opacity=".45"'), s('M-16-62L-32-52-38-40', col, 6), c(-30, -93, 2.6, C.white), c(-30.500, -93, 1.6, C.ink), c(-48, -88, 2.2, C.ink), o);
/** T-shirt on a line, 84 wide, 86 tall; x, y = middle of the collar. */
export const shirt = (x, y, k, col, badge, trim = C.white, o = {}) => at(x, y, k, form('M-14 0Q0 10 14 0L42 12 34 38 24 34 26 84Q0 90-26 84L-24 34-34 38-42 12Z', col, 'M8-4H50V94H6Q16 50 8-4Z'), s('M-14 0Q0 12 14 0', trim, 4), badge, o);
/** H-shaped rugby posts, base centre x, y. */
export const posts = (x, y, w, h, col = C.white, t = 5) => s(`M${x - w / 2} ${y}V${y - h}M${x + w / 2} ${y}V${y - h}M${x - w / 2} ${y - h * .42}H${x + w / 2}`, col, t);
