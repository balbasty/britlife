/* Props for the values, community and countries pictures. Same conventions as ../kit.mjs: strings of SVG, light from the left. */
import * as K from '../kit.mjs';
import * as G from './government.mjs';
const { C, p, s, c, e, box, at, form, curve, range, mix, clip } = K;

export const SK = [{}, { skin: C.skin2, dk: C.skin2Dk }, { skin: C.skin3, dk: C.skin3Dk }];
/** Two hands clasped, centre at 0,0, sleeves running out to both sides (len from the centre). a: left hand (in front), b: right hand; [skin object, sleeve colour, cuff]. */
export const shake = (x, y, k, [a, ca, fa = C.white] = [{}, C.navy], [b, cb, fb = C.white] = [SK[2], C.red], { len = 120, rot = 0 } = {}) => {
  const A = a.skin ?? C.skin, Ad = a.dk ?? C.skinDk, B = b.skin ?? C.skin, Bd = b.dk ?? C.skinDk;
  return at(x, y, k, p(`M50-17H${len}V19H50Z`, cb), box(44, -16, 9, 34, fb), p('M46-13H16C2-14-10-6-12 4C-10 16 2 20 16 17H46Z', B),
    p(`M-50-17H-${len}V19H-50Z`, ca), box(-53, -16, 9, 34, fa), p('M-46-12H-12C2-14 8-6 8 4C6 14-4 18-16 17H-46Z', A),
    s('M0-5L27-3M2 3L30 5M0 10L26 13M-6 15L18 20', A, 9), s('M8 .5L30 1M8 8L28 9M4 14.500L22 17', Ad, 2),
    s('M26-13Q14-20-6-13', Bd, 12), s('M28-13Q14-19-6-13', B, 9), { rot });
};
/** Judge's hammer with its block, about 80 wide. */
export const gavel = (x, y, k, wood = '#8a4f2b', o = {}) => at(x, y, k, form('M-30 26H30V34H-30Z', wood, 'M0 26H40V40H0Z'), at(0, 0, 1, s('M8 4L48-14', mix(wood, '#ffffff', .15), 7), p('M-14-18H12V18H-14Z', wood), p('M-17-20H15V-12H-17ZM-17 12H15V20H-17Z', C.gold), { rot: -20 }), o);
/** Ballot paper with a cross, centred. */
export const ballot = (x, y, k, rot = 0, ink = C.ink) => at(x, y, k, box(-20, -26, 40, 52, C.white), s('M-13-17H13M-13-9H7', C.stone, 3), s('M-9 0L9 18M9 0L-9 18', ink, 5), { rot });
/** Little speech bubble: centre, width, height, tail tip relative to the centre. */
export const say = (x, y, w, h, tail, fill = C.white) => K.bubble(x, y, w, h, [x + tail[0], y + tail[1]], fill);
export const mug = (x, y, k, col = C.white, tea = '#a5602c') => at(x, y, k, s('M20-30C40-34 40-8 18-10', col, 7), form('M-22-40H22L18 0H-18Z', col, 'M6-44H30V4H4Z'), e(0, -40, 22, 5, tea));
/** Round potted cake on a plate, 80 wide. */
export const cake = (x, y, k, ic = '#f3a6b4', body = '#e9b76a') => at(x, y, k, e(0, 0, 46, 7, C.white), form('M-34-2V-30H34V-2Z', body, 'M8-34H40V2H8Z'), p('M-36-30C-36-44 36-44 36-30V-22Q30-12 24-22 18-14 12-22 6-10 0-22-6-14-12-22-18-10-24-22-30-14-36-22Z', ic), c(0, -45, 6, C.red));
/** String of flags from a to b, hanging by sag. */
export function bunting(a, b, sag, n, cols, size = 14) {
  const q = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + sag * 4 * t * (1 - t)];
  return s(`M${a}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag * 2} ${b}`, C.white, 2) + cols.map((col, j) => p(range(n, i => i).filter(i => i % cols.length === j).map(i => { const [x, y] = q((i + .5) / n); return `M${x - size * .5} ${y}h${size}l${-size * .5} ${size * 1.15}Z`; }).join(''), col)).join('');
}
/** Lion's face with mane, about 150 wide, centred. */
export const lion = (x, y, k, o = {}) => at(x, y, k, p(range(16, i => { const a = i * Math.PI / 8, b = a + Math.PI / 16, d = a + Math.PI / 8; return `${i ? '' : `M${62 * Math.cos(a)} ${62 * Math.sin(a)}`}Q${88 * Math.cos(b)} ${88 * Math.sin(b)} ${62 * Math.cos(d)} ${62 * Math.sin(d)}`; }).join('') + 'Z', '#a8561f'), c(0, 0, 56, '#c8702a'),
  c(-36, -40, 13, '#e9a742'), c(36, -40, 13, '#e9a742'), form('M-40-14C-42-52 42-52 40-14C42 14 28 46 0 46C-28 46-42 14-40-14Z', '#f0b64e', 'M6-60H60V60H4C14 30 2 0 6-60Z', '#b5731f', .4), p('M-9-34H9L12 12H-12Z', '#f7ce7c'),
  e(-16, 24, 17, 14, '#fbe6c0'), e(16, 24, 17, 14, '#fbe6c0'), p('M-12 8H12L0 21Z', '#5a2a1a'), s('M0 20V28Q-6 34-13 31M0 28Q6 34 13 31', '#5a2a1a', 3), c(-19, -8, 4.500, C.ink), c(19, -8, 4.500, C.ink), s('M-27-19Q-19-24-12-19M12-19Q19-24 27-19', '#a8561f', 3.500), o);
/** Unicorn's head and neck facing left, about 100 wide and 190 tall with its horn; neck foot at 0,0. */
export const unicorn = (x, y, k, o = {}) => at(x, y, k, p('M-30-132L-52-196-18-140Z', C.gold), s('M-36-146l12-5M-41-160l11-5M-46-174l8-4', C.goldDk, 3),
  p('M-8-138L2-164 12-130Z', '#dfe5ee'), form('M-34 0C-32-40-28-52-30-66C-40-58-54-52-64-54C-76-56-78-70-70-78C-56-94-52-128-24-138C10-146 34-110 38-60L42 0Z', C.white, 'M-10-60C10-80 0-120 6-150H60V10H0C10-20 0-40-10-60Z', '#8fa2bd', .45),
  p('M-14-140C8-160 44-128 44-96C58-80 54-60 50-50C62-34 58-14 52 0H30C40-20 34-30 28-40C36-56 30-66 22-76C26-96 14-116-14-124Z', '#b79ad6'), c(-34, -104, 4.200, C.ink), s('M-43-113Q-36-119-28-114', '#8fa2bd', 3), c(-68, -70, 2.600, '#8fa2bd'), s('M-66-60L-54-64', '#8fa2bd', 3), o);
/** Headset on a head whose centre is 0,0 and half-width w. */
export const headset = (x, y, w, col = C.ink) => s(`M${x - w} ${y}C${x - w} ${y - w * 1.4} ${x + w} ${y - w * 1.4} ${x + w} ${y}`, col, 6) + form(`M${x - w - 7} ${y - 12}h12v26h-12Z`, col, 'M0 0Z') + box(x + w - 5, y - 12, 12, 26, col) + s(`M${x - w} ${y + 14}Q${x - w} ${y + w * .95} ${x - w * .45} ${y + w * .95}`, col, 4) + c(x - w * .42, y + w * .95, 5, col);
/** Wing armchair seen from the front, 150 wide, 160 tall, floor at 0. */
export const armchair = (x, y, k, col = '#7a4a94') => { const d = mix(col, '#101820', .3), l = mix(col, '#ffffff', .18); return at(x, y, k, p('M-58 0h10v-14h-10ZM48 0h10v-14h-10Z', C.brownDk), form('M-54-30C-62-90-58-152-34-158C-14-164 14-164 34-158C58-152 62-90 54-30Z', col, 'M14-170H80V0H22Z', C.ink, .22), p('M-38-72C-44-120-36-146 0-146C36-146 44-120 38-72Z', l), s('M-16-122v.1M16-122v.1M0-104v.1M-20-90v.1M20-90v.1', d, 6), p('M-44-70H44V-34H-44Z', l), s('M-28-70Q0-50 28-70', d, 5), form('M-52-40H52V-10H-52Z', d, 'M0 0Z'), form('M-78-10V-72C-78-94-42-94-42-72V-10ZM42-10V-72C42-94 78-94 78-72V-10Z', col, 'M62-100H90V0H62ZM-54-100H-42V0H-54Z')); };
/** Britain and Ireland as one drawing. fills: gb, ir (null = leave out), ni. Same x0, y0, k as G.britain: 5.5 degrees west and 54 north sit near the middle. */
const NI = [[-7.3, 55.35], [-6.1, 55.2], [-5.5, 54.5], [-6, 54.05], [-6.7, 54.1], [-7.3, 54.15], [-8.1, 54.45], [-7.8, 54.7], [-7.4, 55]];
export const ni = (x0, y0, k) => NI.map(([a, b]) => [Math.round(x0 + a * k * .59), Math.round(y0 - (b - 54) * k)]);
export const spot = (x0, y0, k) => (lon, lat) => [Math.round(x0 + lon * k * .59), Math.round(y0 - (lat - 54) * k)];
/** Fox walking to the right, about 230 long and 130 tall, feet at 0,0. mouth: something held in the jaws, drawn round 0,0. */
export const fox = (x, y, k, { coat = '#e4702a', sock = '#2b1d22', mouth = '', flip } = {}) => at(x, y, k, s('M-50-46L-66-26-60-4M44-52L58-28 50-4', mix(sock, coat, .25), 11),
  form('M-54-62C-84-70-100-52-124-54C-146-56-150-84-138-96C-128-74-108-92-88-92C-68-92-54-84-46-72Z', coat, 'M-160-66H-40V-40H-160Z'), p('M-124-54C-146-56-150-84-138-96C-132-82-126-84-118-86L-112-56Z', C.white),
  form('M-62-54C-62-82-20-84 16-80C34-84 48-96 60-100L84-66C76-46 56-36 32-38C4-34-20-36-40-34C-56-36-62-44-62-54Z', coat, 'M-70-52C-20-40 20-56 60-44V-20H-70Z'), p('M44-84C50-60 62-48 78-52L82-72Z', C.white),
  s('M-46-44L-38-24-44-3M36-46L30-24 36-3', sock, 12), p('M-46-6h18v7h-18ZM34-6h18v7h-18Z', sock), at(82, -92, 1, form('M-28-14L-26-54-4-32 12-32 28-54 32-14C46-6 62 4 74 12C72 20 62 22 50 22C30 30 4 26-10 16C-22 8-28-2-28-14Z', coat, 'M-40 8H20L80 0V40H-40Z'), p('M-22-24L-22-42-10-30ZM18-30L26-42 27-22Z', sock), p('M-12 14C2 4 18 10 30 4C44 6 60 8 72 14C66 24 30 30 4 24Z', C.white), c(74, 11, 5, sock), c(22, -8, 4.5, sock), mouth && at(48, 24, 1, mouth)), { flip });
/** Little car facing right, 60 wide. */
export const car = (col, driver = C.ink) => p('M-30-6V-18Q-28-22-18-23L-10-36H12L22-22Q30-20 30-14V-6Z', col) + p('M-12-24L-7-33H1V-24ZM4-33H10L17-24H4Z', '#d9eef5') + c(-2, -25, 4.5, driver) + c(-16, -5, 6.5, C.ink) + c(16, -5, 6.5, C.ink);
/** Badge ribbon of pleats: rosette with two tails, r = outer radius. */
export const rosette = (x, y, r, a, b, mid = C.white) => at(x, y, r / 50, p('M-20 30L-34 104-18 94-6 106 2 36ZM20 30L34 104 18 94 6 106-2 36Z', a), p('M-10 34L-20 98-12 96-2 36ZM10 34L20 98 12 96 2 36Z', b), K.ruff(0, 0, 50, 50, 14, a, b), K.ruff(0, 0, 34, 34, 12, b, a), c(0, 0, 20, mid), c(0, 0, 20, 'none', `stroke="${a}" stroke-width="3"`));
/** Kidney, about 50 tall. */
export const kidney = (x, y, k, col = '#e8566a', o = {}) => at(x, y, k, form('M-4-24C14-32 26-12 22 8C18 28-2 32-10 20C-14 12-4 8-4 0C-4-8-18-14-4-24Z', col, 'M10-40H40V40H0C14 20 16-10 10-40Z', C.ink, .2), s('M4-16Q14-10 14 2', mix(col, '#ffffff', .5), 4), o);
