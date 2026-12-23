// Props shared by the makers' sets: authors, poets, inventors, scientists. Same conventions as ../kit.mjs.
import * as K from '../kit.mjs';
const { C, p, s, c, e, at, form, range, mix } = K;

/** Sheep facing right, feet at x, y, about 100 wide and 80 tall. */
export const sheep = (x, y, k, { wool = C.white, face = '#3a3230', flip, shade = '#8e8a7c' } = {}) => at(x, y, k,
  p('M-28-24H-20V0H-27ZM-14-22H-7V0H-13ZM12-22H19V0H13ZM24-24H32V0H26Z', face),
  form('M-38-22C-52-26-52-42-42-46C-44-60-28-68-18-62C-10-72 8-72 14-64C26-70 40-60 38-48C48-42 44-26 34-24C28-14 14-14 8-20C0-12-14-12-18-20C-26-14-34-16-38-22Z', wool, 'M-60-32C-30-22 10-24 50-46V0H-60Z', shade, .45),
  p('M34-66C40-74 52-72 56-64L66-50C68-42 60-38 54-42L38-50C32-54 30-60 34-66Z', face), p('M36-62L22-60C20-54 28-50 36-54Z', face), p('M30-68C34-78 46-78 50-70C44-66 36-62 30-60Z', wool), c(52, -59, 2.2, C.white), { flip });

/** Feather pen: nib at x, y, feather going straight up, len long. */
export const quill = (x, y, len, rot = 0, fill = C.white, { shade = C.stone, nib = C.ink, flip } = {}) => at(x, y, len / 100,
  form('M0-22C-14-34-20-60-8-84C-4-92 4-98 12-102C20-80 18-44 2-22Z', fill, 'M1-20L7-104H40V-20Z', shade, .55), s('M-15-58L-6-52M-14-72L-5-66M15-52L7-46M16-66L8-60', shade, 1.6), s('M0-6Q2-60 9-94', mix(shade, '#ffffff', .3), 2), p('M-2-22H3L1-6 0 0-2-6Z', nib), { rot, flip });

/** Open book seen from the front, centre bottom of the spine at x, y; w wide. ruled: grey lines for writing. */
export const openBook = (x, y, w, { page = C.paper, cover = C.redDk, ruled = true, shade = C.tan, rot, flip } = {}) => at(x, y, w / 200,
  p('M-104-88H104V8H-104Z', cover), form('M0-84C-30-100-70-98-98-92V-2C-70-8-30-10 0 4C30-10 70-8 98-2V-92C70-98 30-100 0-84Z', page, 'M0-90C10-94 20-96 26-96V-4L0 6Z', shade, .45), s('M0-84V4', shade, 2.5),
  ruled && s(range(5, i => `M-84 ${-76 + i * 14}Q-50 ${-82 + i * 14}-16 ${-70 + i * 14}M18 ${-70 + i * 14}Q50 ${-82 + i * 14} ${i === 4 ? 56 : 84} ${-76 + i * 14}`).join(''), C.stone, 3), { rot, flip });

/** Magnifying glass: lens centre x, y, radius r, handle pointing down then turned by rot. inside is painted under the glass. */
export const lens = (x, y, r, rot = 0, { rim = C.gold, handle = C.brownDk, glass = '#dff1f2', opacity = .35, inside } = {}) => [inside, at(x, y, 1,
  p(`M-${r * .1} ${r}H${r * .1}V${r * 1.3}H-${r * .1}Z`, rim), form(`M-${r * .13} ${r * 1.28}H${r * .13}L${r * .17} ${r * 2.2}Q0 ${r * 2.34}-${r * .17} ${r * 2.2}Z`, handle, `M0 0H${r}V${r * 3}H0Z`), c(0, 0, r, glass, `opacity="${opacity}"`), c(0, 0, r, 'none', `stroke="${rim}" stroke-width="${r * .16}"`), { rot }),
  s(`M${x - r * .66} ${y - r * .1}A${r * .68} ${r * .68} 0 0 1 ${x - r * .1} ${y - r * .66}`, C.white, r * .1, 'opacity=".9"')];

/** Tiger's face from the front, about 120 wide, centred on 0, 0. */
export const tigerFace = ({ coat = '#e8842b', dark = '#26150f', pale = '#fbe6c2', eye = '#f7d046' } = {}) => [
  c(-44, -42, 18, coat), c(44, -42, 18, mix(coat, dark, .25)), c(-44, -42, 9, dark), c(44, -42, 9, dark),
  form('M0-58C40-58 60-34 58-4C66 14 56 34 38 38C28 56 14 62 0 62C-14 62-28 56-38 38C-56 34-66 14-58-4C-60-34-40-58 0-58Z', coat, 'M6-70H90V80H14C24 40 20 0 6-70Z', '#8c3a12', .35),
  p('M-50 14C-40 6-22 6-8 14H8C22 6 40 6 50 14C52 30 40 34 32 34C24 54 10 58 0 58C-10 58-24 54-32 34C-40 34-52 30-50 14Z', pale), p('M-40-18C-34-30-18-28-12-16ZM40-18C34-30 18-28 12-16Z', pale),
  p('M-38-14C-32-26-18-22-12-8C-20-2-34-4-38-14ZM38-14C32-26 18-22 12-8C20-2 34-4 38-14Z', eye), e(-24, -13, 4, 7, C.ink), e(24, -13, 4, 7, C.ink),
  p('M-13 12H13C12 22 4 26 0 28C-4 26-12 22-13 12Z', '#c4574a'), s('M0 28V36M0 36Q-12 46-22 38M0 36Q12 46 22 38', dark, 3.5),
  p('M0-30L-5-56H5ZM-14-34L-24-55-12-57ZM14-34L24-55 12-57ZM-58-8L-40-2-59 4ZM-58 12L-42 12-54 24ZM58-8L40-2 59 4ZM58 12L42 12 54 24ZM-52-28L-38-26-46-38ZM52-28L38-26 46-38Z', dark)];

/** Broad jungle leaf, stem at x, y, len long, pointing up. */
export const leaf = (x, y, len, rot, fill, vein) => at(x, y, len / 100, p('M0 0C-34-20-38-64 0-100C38-64 34-20 0 0Z', fill), vein && s('M0 0V-88M0-22L-19-40M0-22L19-40M0-46L-18-62M0-46L18-62', vein, 2.5), { rot });

/** Little coloured dashes at [[x, y], ...]. */
export const confetti = (list, colours, w = 6) => colours.map((col, j) => s(list.filter((_, i) => i % colours.length === j).map(([x, y], i) => `M${x} ${y}l${i % 2 ? 4 : -3} ${i % 3 ? 5 : -4}`).join(''), col, w)).join('');

/** Wheel with n spokes. */
export const wheel = (x, y, r, n = 8, fill = C.ink, hub = C.gold, w = .16) => c(x, y, r * (1 - w / 2), 'none', `stroke="${fill}" stroke-width="${r * w}"`) + s(range(n, i => { const a = Math.PI * 2 * i / n; return `M${x} ${y}L${x + r * .9 * Math.cos(a)} ${y + r * .9 * Math.sin(a)}`; }).join(''), fill, r * .09) + c(x, y, r * .2, hub);

/** Toothed wheel outline path. */
export const cog = (x, y, r, n = 10) => { const q = (a, k) => `${x + r * k * Math.cos(a)} ${y + r * k * Math.sin(a)}`, t = Math.PI * 2 / n; return 'M' + range(n, i => [[-.3, .82], [-.2, 1], [.2, 1], [.3, .82]].map(([d, k]) => q(t * (i + d), k)).join('L')).join('L') + 'Z'; };

/** Cotton-wool steam or smoke: list of [x, y, r]. */
export const puffs = (list, fill, shade, lift = .3) => (shade ? p(list.map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`).join(''), shade) : '') + p(list.map(([x, y, r]) => { const q = shade ? r * (1 - lift / 2) : r, d = shade ? r * lift * .4 : 0; return `M${x - q - d} ${y - d}a${q} ${q} 0 1 0 ${2 * q} 0a${q} ${q} 0 1 0 ${-2 * q} 0Z`; }).join(''), fill);

/** Horse trotting to the right, feet at x, y, about 130 wide and 130 tall. */
export const horse = (x, y, k, { coat = C.brown, mane = C.brownDk, hoof = C.ink, flip } = {}) => at(x, y, k,
  s('M-30-46L-24-26-34-6M20-46L22-26 12-8', mix(coat, '#101820', .3), 9), s('M-34-3L-39-1M12-5L7-3', hoof, 8),
  p('M-48-66C-68-66-74-40-64-20C-58-34-54-44-44-52Z', mane), s('M-42-52L-50-28-44-4M32-52L46-32 40-10', coat, 11), s('M-44-3H-39M40-8L45-6', hoof, 9),
  form('M-52-60C-48-78-30-78-14-74C4-70 16-74 26-86L42-110C46-118 50-121 56-122L58-132L66-120C74-112 84-98 86-90C86-82 78-80 72-84L62-90C58-78 52-62 44-52C38-40 28-36 14-37H-30C-44-36-56-46-52-60Z', coat, 'M-60-50C-20-44 30-46 50-76V-30H-60Z'),
  p('M18-78C20-98 32-114 44-124L58-128 52-116C44-110 38-96 30-84Z', mane), c(63, -106, 2.4, C.ink), { flip });

/** Daffodil flower facing us, r is about its radius. */
export const daffodil = (x, y, r, rot = 0, { petal = '#ffd94a', cup = '#f08a24' } = {}) => at(x, y, r / 40,
  p(range(6, i => { const a = Math.PI * i / 3, q = (d, l) => `${l * Math.cos(a + d)} ${l * Math.sin(a + d)}`; return `M0 0C${q(-.75, 26)} ${q(-.35, 38)} ${q(0, 42)}C${q(.35, 38)} ${q(.75, 26)} 0 0Z`; }).join(''), petal), s(range(6, i => { const a = Math.PI * i / 3; return `M0 0L${32 * Math.cos(a)} ${32 * Math.sin(a)}`; }).join(''), mix(petal, cup, .4), 2), c(0, 0, 17, cup), c(0, 0, 17, 'none', `stroke="${mix(cup, '#ffffff', .25)}" stroke-width="5" stroke-dasharray="4 3"`), c(0, 1, 8.5, mix(cup, '#5a1a00', .45)), { rot });

/** Bee seen from the side, flying right, about 70 wide. */
export const bee = (x, y, k, { flip, rot } = {}) => at(x, y, k, e(-8, -22, 13, 20, C.white, 'transform="rotate(-24 -8 -22)"'), e(10, -24, 13, 20, '#dcebf0', 'transform="rotate(16 10 -24)"'), p('M-32 2L-42 4-32 9Z', C.ink), e(0, 4, 32, 19, C.gold), p('M-20-11C-14-15-8-15-6-15V23C-10 23-16 21-20 19ZM6-15C12-14 16-13 19-11V19C16 21 12 22 6 23Z', C.ink), c(30, 0, 13, C.ink), c(34, -3, 3.4, C.white), s('M32-12Q34-24 42-26M38-9Q44-18 50-18', C.ink, 3), { flip, rot });
