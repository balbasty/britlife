/* Props for the law and customs pictures: police, vehicles, phones, labels. Same conventions as ../kit.mjs. */
import * as K from '../kit.mjs';
import * as F from './festivals.mjs';
const { C, p, s, c, e, box, at, form, range, mix, dots } = K;

// ---- people (hats are in head() units: centre of the head at 0,0)
/** Tall English police helmet with a silver star. */
export const helmet = () => form('M-37-20C-40-62-24-94 0-96C24-94 40-62 37-20Z', '#1b2436', 'M8-100H50V-10H16Z', '#000', .4) + p('M-6-96H6V-104H-6Z', '#c9d3d8') + s('M-36-28Q0-38 36-28', '#c9d3d8', 3) + F.star(0, -56, 17, '#dfe7ea', 8, .62) + c(0, -56, 6, '#2f5fb0') + p('M-46-14C-34-34 34-34 46-14C30-22-30-22-46-14Z', '#10161f');
/** Flat peaked cap. band: 'check' (police), or a plain colour; braid: silver on the peak (senior). */
export const cap = ({ band = 'check', braid, col = '#1b2436', badge = '#dfe7ea' } = {}) => form('M-52-46C-50-70-24-78 0-78C24-78 50-70 52-46C40-38-40-38-52-46Z', col, 'M8-90H60V-30H16Z', '#000', .4)
  + p('M-37-44Q0-36 37-44L35-24Q0-34-35-24Z', band === 'check' ? '#f4f6f4' : band) + (band === 'check' ? s('M-32-38H-24M-14-36H-6M6-36H14M24-38H32M-24-30H-15M-5-32H5M15-30H24', '#10161f', 6).replaceAll('round', 'butt') : '')
  + p('M-36-26Q0-38 36-26C38-14 26-10 0-16C-26-10-38-14-36-26Z', '#10161f') + (braid ? s('M-30-20Q0-30 30-20', '#dfe7ea', 5) : '') + F.star(0, -56, 11, badge, 8, .6);
/** Shirt front and tie for F.bust({ front }). */
export const shirt = (tie, col = C.white) => p('M-17-4L0 48 17-4 0 8Z', col) + (tie ? p('M-6 8H6L4 18 8 58 0 68-8 58-4 18Z', tie) : '');
/** Yellow high-visibility waistcoat for F.bust({ front }), wide = 62. */
export const vest = (col = '#e6ee3c') => form('M-20-2L-46 8-52 170H52L46 8 20-2 0 44Z', col, 'M8-10H70V180H8Z') + p('M-52 78H52V94H-52Z', '#dfe7ea') + s('M0 44V170', '#7f8a1e', 3);
/** Officer, head and shoulders. x, y = base of the neck. */
export const officer = (x, y, k, { hat = helmet(), h = {}, front = shirt('#10161f'), c: col = '#24304a', ...o } = {}) => F.bust(x, y, k, { c: col, front: front + s('M-52 12L-34 5M52 12L34 5', '#dfe7ea', 5), h, ...o }) + at(x, y - 58 * k, k, hat);

// ---- vehicles, facing right, standing on y = 0
const tyre = (x, r) => c(x, -r, r, '#181d24') + c(x, -r, r * .52, '#c9d3d8') + c(x, -r, r * .2, '#59626b');
/** Car about 180 long and 76 tall. */
export const car = (x, y, k, col, { flip, over = '', people = '', light, rot } = {}) => at(x, y, k, form('M-88-14C-92-34-80-42-58-44L-36-68C-32-72 20-74 28-68L52-44C78-42 90-36 88-14Z', col, 'M-100-24H100V0H-100Z'), p('M-50-44L-31-63H-5V-44ZM2-44V-63H23L43-44Z', '#cfe9f0'), people, s('M-2-44V-16M-88-28H88', mix(col, '#101820', .35), 2.5), over, c(82, -30, 5, '#ffe9a0'), c(-85, -31, 4, '#d8262c'), light ? box(-14, -80, 24, 9, '#2f8cff') + box(-18, -72, 32, 4, C.ink) : '', tyre(-50, 15), tyre(50, 15), { flip, rot });
export const policeCar = (x, y, k, o = {}) => car(x, y, k, '#f4f6f4', { light: true, over: p(range(8, i => `M${-80 + i * 20} ${i % 2 ? -31 : -41}h20v10h-20Z`).join(''), '#2458b8') + p(range(8, i => `M${-80 + i * 20} ${i % 2 ? -41 : -31}h20v10h-20Z`).join(''), '#f2e03a'), ...o });
/** Car from the back, 130 wide, 110 tall, on y = 0. plate: drawn round 0,0 on the boot lid. */
export const carBack = (x, y, k, col, { plate = '', window = '#cfe9f0' } = {}) => at(x, y, k, p('M-58-22H-34V0H-58ZM34-22H58V0H34Z', '#181d24'), form('M-66-16V-56C-66-66-58-70-50-72L-38-104C-34-112 34-112 38-104L50-72C58-70 66-66 66-56V-16Z', col, 'M20-120H80V0H26Z'), p('M-38-74L-29-98C-27-102 27-102 29-98L38-74Z', window), box(-64, -28, 128, 12, mix(col, '#101820', .4)), p('M-62-60H-42V-44H-62ZM42-60H62V-44H42Z', '#ff5a44'), at(0, -50, 1, plate));

// ---- things
/** Telephone receiver, 120 long, curved like an arch (hollow side down). */
export const receiver = (x, y, k, col = '#b3262c', o = {}) => at(x, y, k, form('M-60 10C-64-34-30-44 0-44C30-44 64-34 60 10C60 18 24 18 24 10C24-4 24-14 0-14C-24-14-24-4-24 10C-24 18-60 18-60 10Z', col, 'M10-60H80V30H30Q34-10 10-24Z'), s('M-44-20Q-30-36 0-36', '#ffffff', 4, 'opacity=".5"'), o);
/** Luggage label with a hole; the picture on it is drawn round 0,0. */
export const tag = (x, y, k, col, art, rot = 0) => at(x, y, k, form('M-24-22L-12-34H12L24-22V30H-24Z', col, 'M8-40H30V40H8Z', C.ink, .12), c(0, -26, 4, C.ink), art, { rot });
/** Sheet of paper with grey lines, w x h, centred. */
export const paper = (x, y, w, h, { lines = 4, rot = 0, art = '', col = C.white, ink = '#a7aeb0' } = {}) => at(x, y, 1, form(`M${-w / 2} ${-h / 2}H${w / 2}V${h / 2}H${-w / 2}Z`, col, `M${w * .2} ${-h}H${w}V${h}H${-w * .1}Z`, C.ink, .08), lines && s(range(lines, i => `M${-w * .36} ${-h * .32 + i * h * .62 / Math.max(1, lines - 1)}h${w * (i === lines - 1 ? .4 : .72)}`).join(''), ink, Math.max(2, h * .035)), art, { rot });
export const seal = (x, y, r, col = '#b3262c') => p(`M${x - r * .7} ${y}L${x - r * .9} ${y + r * 2} ${x - r * .2} ${y + r * 1.5} ${x + r * .5} ${y + r * 2.1} ${x + r * .7} ${y}Z`, mix(col, '#101820', .25)) + F.star(x, y, r * 1.1, col, 12, .86) + c(x, y, r * .62, mix(col, '#ffffff', .18));
/** Tortoise walking right, about 80 wide. */
export const tortoise = (x, y, k, { shell = C.orange, skin = shell, line = C.white, flip } = {}) => at(x, y, k, p('M-26-10H-14L-16 4H-30ZM12-10H24L28 4H14ZM30-14C30-30 52-32 52-18C52-10 40-8 26-8ZM-32-10L-44-4-30-4Z', skin), p('M-34-8C-32-46 32-46 34-8Z', shell), s('M-12-10L-16-28M12-10L16-28M-16-28H16M-10-36L-16-28M10-36L16-28', line, 2.6), c(44, -21, 2, line), { flip });
export const twelveStars = (x, y, R, r, col = '#ffd23f') => range(12, i => F.star(x + R * Math.sin(i * Math.PI / 6), y - R * Math.cos(i * Math.PI / 6), r, col)).join('');
export const brokenChain = (col = '#aab4ba') => s('M0 0a6 9 0 1 0 .1 0M0 20a6 9 0 1 0 .1 0', col, 5);
/** Piggy bank facing right (flip for left), about 170 wide and 130 tall, feet at 0,0. face: extra art in the pig's own units (eye at 52,-72). */
export const piggy = (x, y, k, col, { flip, over = '', eye = 'open' } = {}) => { const dk = mix(col, '#5a1f3a', .3); return at(x, y, k, s('M-76-70q-22-4-18-20q10-8 14 4q0 10-12 6', dk, 5), p('M-52-26H-28V0H-50ZM24-26H48L46 0H26Z', dk), p('M34-104L62-126 64-92Z', dk),
  form('M-78-62C-78-104-40-116-4-116C34-116 64-104 72-82L88-78V-48L72-44C60-22 32-14-4-14C-46-14-78-28-78-62Z', col, 'M-90-40C-40-24 40-24 96-60V0H-90Z', '#5a1f3a', .28), p('M4-108L28-130 38-94Z', col), box(-24, -118, 34, 6, C.ink), p('M80-79H90V-47H80Z', dk), s('M85-69V-66M85-59V-56', C.ink, 4), eye === 'open' ? c(54, -76, 4.5, C.ink) : s('M46-76Q53-70 60-76', C.ink, 3.5), s('M58-46Q66-42 72-48', dk, 3.5), over, { flip }); };
/** Passenger aeroplane from the side, flying right, about 200 long. */
export const plane = (x, y, k, { body = C.white, fin = '#2f7f86', rot = 0, flip } = {}) => at(x, y, k, p('M-84-8L-104-52H-84L-56-10Z', fin), form('M-96-6C-90-20-60-20-40-20H60C86-20 100-8 100 2C100 10 84 14 60 14H-50C-76 14-92 6-96-6Z', body, 'M-110 4H110V30H-110Z', C.ink, .16), p('M10 4L-34 50H-12L46 6Z', '#a9b9c2'), p('M10-19L-10-44H4L36-19Z', '#c9d5da'), dots(range(9, i => [-44 + i * 12, -6]), '#3f6f8f', 6), p('M74-14H88L94-6H74Z', '#3f6f8f'), { rot, flip });
/** Driving licence card, 96 x 62, centred. */
export const licence = (x, y, k, col, { rot = 0, art = '', skin = C.skin, hair = C.brown } = {}) => at(x, y, k, form('M-42-31H42Q48-31 48-25V25Q48 31 42 31H-42Q-48 31-48 25V-25Q-48-31-42-31Z', col, 'M20-40H60V40H4Z', C.ink, .1), box(-42, -14, 32, 38, '#eef4f4'), clip('M-42-14H-10V24H-42Z', p('M-40 26C-40 8-12 8-12 26Z', '#4a5a78'), e(-26, 2, 8, 10, skin), p('M-35 2C-37-12-15-12-17 2L-20-4H-32Z', hair)), s('M-2-4H38M-2 6H30M-2 16H36', mix(col, '#1d2f38', .45), 3.5), art, { rot });
const { clip } = K;
