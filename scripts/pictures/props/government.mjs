// Props for parliaments, courts, votes and Prime Ministers. Buildings stand on their origin (base centre).
import { C, p, s, c, e, box, at, form, repeat, range, dots, hand, clip, mix } from '../kit.mjs';

/** Arm ending in a cuff and a hand that follows the last segment. up: thumb on the other side. */
export function arm(pts, col, w, { pose = 'open', k = w / 30, up, cuff = C.white, skin, dk, turn = 0, cuffW = .86, behind = '' } = {}) {
  const [a, b] = pts.slice(-2), t = Math.atan2(b[1] - a[1], b[0] - a[0]), dx = Math.cos(t), dy = Math.sin(t), deg = t * 180 / Math.PI + turn;
  return s('M' + pts.map(q => q.join(' ')).join('L'), col, w) + behind + at(b[0] + dx * w * .55, b[1] + dy * w * .55, k, hand(pose, { skin, dk }), up ? { rot: deg + 180, flip: true } : { rot: deg })
    + s(`M${b[0] + dx * w * .3} ${b[1] + dy * w * .3}l${dx * w * .22} ${dy * w * .22}`, cuff, w * cuffW, 'style=""').replace(' style=""', '').replaceAll('stroke-linecap="round"', 'stroke-linecap="butt"');
}
/** Shoulders and chest seen from the front, chin at the origin, 150 deep. neck shows between lapels. */
export const bust = (x, y, k, { c: col = C.navy, dark = C.ink, shirt = C.white, tie, v = 60 } = {}) => at(x, y, k,
  form('M0 2C-40 6-68 20-76 58L-86 150H86L76 58C68 20 40 6 0 2Z', col, 'M8-10H100V160H22Z', dark, .28), p(`M-22 4L0 ${v} 22 4 14-2H-14Z`, shirt), tie && p(`M-6 14H6L4 24 9 ${v + 20} 0 ${v + 32}-9 ${v + 20}-4 24Z`, tie), tie && s(`M-22 6L0 ${v + 6} 22 6`, mix(col, '#000000', .25), 4));
/** White tabs worn by judges and barristers. */
export const bands = (x, y, k) => at(x, y, k, p('M-10 0H10L16 34H3L0 8-3 34H-16Z', C.white), s('M0 6V30', C.stone, 1.500));

// ---- buildings
export const bigBen = (x, y, k, { stone = '#d9b777', dark = '#8a6234', roof = '#3b4f57', face = C.white, hands = C.ink } = {}) => at(x, y, k,
  form('M-14 0V-122H14V0Z', stone, 'M4-130H20V0H4Z', dark, .45), s('M-7-6V-116M0-6V-116M7-6V-116', dark, 1.600, 'opacity=".6"'), form('M-17-120H17V-158H-17Z', stone, 'M6-160H20V-118H6Z', dark, .45), box(-19, -122, 38, 4, dark), box(-19, -160, 38, 4, dark),
  c(0, -139, 13.500, dark), c(0, -139, 11.500, face), s('M0-139V-148M0-139L6-135', hands, 2.200), p('M-15-160L-10-180H10L15-160Z', roof), box(-9, -190, 18, 11, stone), s('M-4-189V-180M4-189V-180', dark, 2.500), p('M-11-190L0-222 11-190Z', roof), s('M0-220V-232', C.gold, 2.500), dots([[-16, -164], [16, -164]], C.gold, 4));
/** Palace of Westminster from the river, about 230 wide. */
export const westminster = (x, y, k, o = {}) => { const { stone = '#d9b777', dark = '#8a6234', roof = '#3b4f57', lit = C.goldLt } = o; return at(x, y, k,
  p('M-6-44L0-112 6-44Z', dark), form('M-92 0V-40H86V0Z', stone, 'M-92-12H86V0H-92Z', dark, .4), p('M-92-40L-86-52H80L86-40Z', roof),
  repeat(range(9, i => [-66 + i * 18, 0]), [s('M0 0V-54', dark, 3.500), p('M-3.500-52L0-64 3.500-52Z', dark), p('M5-32h8v10h-8ZM5-17h8v11h-8Z', lit)]),
  form('M-118 0V-104H-84V0Z', stone, 'M-98-110H-80V0H-98Z', dark, .45), p('M-122-100V-116l4-10 4 10V-108H-88V-116l4-10 4 10V-100Z', dark), p('M-112-88h8v32h-8ZM-98-88h8v32h-8ZM-112-46h8v14h-8ZM-98-46h8v14h-8Z', lit), s('M-101-108V-142', dark, 2),
  bigBen(100, 0, .86, o)); };
/** Holyrood: roofs like upturned boats. About 220 wide. */
export const holyrood = (x, y, k, { wall = '#e6dcc4', roof = '#6f8790', dark = '#2d4753', wood = '#b5814a' } = {}) => at(x, y, k,
  [[-78, 52, 50], [70, 58, 56], [-4, 66, 74]].map(([a, w, h]) => [form(`M${a - w / 2} 0V${-h}H${a + w / 2}V0Z`, wall, `M${a + w * .15}-100H${a + w}V0H${a + w * .15}Z`, dark, .22),
    p(range(3, i => range(Math.floor(h / 24), j => `M${Math.round(a - w / 2 + 7 + i * (w - 6) / 3)} ${-h + 12 + j * 22}l9-3v15h-12Z`).join('')).join(''), dark),
    form(`M${a - w * .74} ${-h + 5}C${a - w * .5} ${-h - w * .42} ${a + w * .3} ${-h - w * .62} ${a + w * .8} ${-h - 4}C${a + w * .3} ${-h + 5} ${a - w * .3} ${-h + 9} ${a - w * .74} ${-h + 5}Z`, roof, `M${a - w} ${-h + 12}C${a - w * .3} ${-h - 4} ${a + w * .3} ${-h - 8} ${a + w} ${-h - 6}V${-h + 20}H${a - w}Z`, dark, .5), s(`M${a - w * .4} ${-h + 1}Q${a - w * .3} ${-h - w * .2} ${a - w * .1} ${-h - w * .34}M${a} ${-h + 1}Q${a + w * .1} ${-h - w * .2} ${a + w * .08} ${-h - w * .37}M${a + w * .4} ${-h - 1}Q${a + w * .45} ${-h - w * .14} ${a + w * .32} ${-h - w * .3}`, wall, 2, 'opacity=".7"')]),
  form('M-112 0V-20H112V0Z', wall, 'M-112-7H112V0H-112Z', dark, .25), s(range(21, i => `M${-104 + i * 10.4} 0l${i % 2 ? 4 : -3}-24`).join(''), wood, 2.600));
/** The Senedd: glass hall, floating wavy timber roof, wooden funnel and wind cowl. About 240 wide. */
export const senedd = (x, y, k, { glass = '#a9dde0', wood = '#c4793a', woodDk = '#8a4d23', slate = '#4d5a68', post = '#f4f6f4', funnel = true } = {}) => at(x, y, k,
  p('M-120 0L-112-14H112L120 0Z', slate), s('M-116-7H116', '#6f7d8a', 2), box(-94, -74, 188, 60, glass), p('M-94-14L-60-74H-34L-68-14ZM20-14L54-74H66L32-14Z', '#ffffff', 'opacity=".45"'), 
  funnel && form('M-26-78C-20-60-14-48-13-26H13C14-48 20-60 26-78Z', wood, 'M4-90H40V0H2Z', woodDk, .6), funnel && s('M-19-62H19M-15-46H15', woodDk, 2),
  funnel && [form('M-20-86C-16-104-10-108-9-122H9C10-108 16-104 20-86Z', wood, 'M3-130H30V-80H3Z', woodDk, .6), p('M-12-122C-14-138 6-142 20-134L14-120Z', post)],
  s(range(9, i => `M${-88 + i * 22}-14V-74`).join(''), post, 2.500),
  form('M-134-74C-116-92-100-92-82-80C-66-70-52-94-32-90C-14-86-12-78 0-78C12-78 14-86 32-90C52-94 66-70 82-80C100-92 116-92 134-74L132-68C112-80 100-80 84-70C66-60 52-82 32-78C16-74 12-68 0-68C-12-68-16-74-32-78C-52-82-66-60-84-70C-100-80-112-80-132-68Z', wood, 'M-140-74C-100-92-84-62-66-68C-50-86-30-86 0-72C30-86 50-86 66-68C84-62 100-92 140-74V-50H-140Z', woodDk, .55),
  s('M-134-75C-116-93-100-93-82-81C-66-71-52-95-32-91C-14-87-12-79 0-79C12-79 14-87 32-91C52-95 66-71 82-81C100-93 116-93 134-75', post, 3.500));
/** Parliament Buildings, Stormont: long white block, six columns and a pediment. About 230 wide. */
export const stormont = (x, y, k, { wall = '#f3efe2', dark = '#5d6b7a', win = '#46586a', steps = '#cfd0c8', door = win } = {}) => at(x, y, k,
  form('M-112 0V-56H112V0Z', wall, ['M-112-6H112V0H-112Z', 'M-46-56H-36V0H-46Z', 'M96-60H112V0H96Z'], dark, .3), box(-115, -60, 230, 5, dark, 'opacity=".55"'), box(-112, -64, 224, 5, wall),
  p([-104, -91, -78, -65, -52, 44, 57, 70, 83, 96].map(a => `M${a}-49h7v9h-7ZM${a}-34h7v13h-7ZM${a}-15h7v8h-7Z`).join(''), win),
  form('M-38-60V-90H38V-60Z', wall, 'M16-92H40V-60H16Z', dark, .3), box(-41, -93, 82, 4, dark, 'opacity=".5"'), p('M-14-93L-9-104H9L14-93Z', wall), p('M-28-84h7v11h-7ZM-10-84h7v11h-7ZM4-84h7v11h-7ZM21-84h7v11h-7Z', win),
  box(-36, -54, 72, 54, dark), box(-7, -26, 14, 26, door), repeat(range(6, i => [-31 + i * 12.4, 0]), p('M-4 0V-3H-3V-50H-4V-54H4V-50H3V-3H4V0Z', wall)), form('M-42-54L0-74 42-54Z', wall, 'M-36-55.500L0-70 36-55.500Z', dark, .4), box(-42, -55, 84, 4, wall),
  p('M-44 0H44L50 6H-50ZM-52 6H52L58 12H-58Z', steps), s('M-50 6H50', dark, 1.500, 'opacity=".4"'));
/** Little classical courthouse, 100 wide, 96 high. */
export const court = (x, y, k, { wall = C.paper, roof = C.red, dark = C.ink, door = dark } = {}) => at(x, y, k,
  form('M-44-8V-62H44V-8Z', wall, ['M16-62H50V-8H16Z', 'M-44-62H44V-54H-44Z'], dark, .2), p('M-10-8V-34a10 10 0 0 1 20 0V-8Z', door), repeat([[-38, 0], [-20, 0], [20, 0], [38, 0]], p('M-5-8V-12H-4V-56H-6V-62H6V-56H4V-12H5V-8Z', C.white)), form('M-54-62L0-96 54-62Z', roof, 'M4-100L60-62H4Z', dark, .25), p('M-50-8H50V-4H54V0H-54V-4H-50Z', wall), s('M-50-4H50', dark, 1.500, 'opacity=".4"'));
/** The black front door with fanlight, lion-ish knocker left out: about 100 wide, 190 high. */
export const blackDoor = (x, y, k, { frame = C.white } = {}) => at(x, y, k,
  p('M-52 0V-130A52 52 0 0 1 52-130V0Z', frame), p('M-38 0V-132A38 38 0 0 1 38-132V0Z', '#14181d'), p('M-32-136A32 32 0 0 1 32-136Z', C.goldLt), s('M0-136V-168M0-136L-23-159M0-136L23-159', '#14181d', 3), box(-38, -136, 76, 7, frame),
  s('M-27-118H-6V-78H-27ZM6-118H27V-78H6ZM-27-64H-6V-38H-27ZM6-64H27V-38H6ZM-27-28H-6V-8H-27ZM6-28H27V-8H6Z', '#434c56', 2.500), c(0, -96, 5, C.goldLt), box(-9, -60, 18, 5, C.gold), c(29, -58, 3.500, C.gold));

// ---- things
export const ballotBox = (x, y, k, { c: col = C.ink, lid = mix(col, '#ffffff', .18), paper = true, mark = true } = {}) => at(x, y, k,
  paper && at(2, -66, 1, p('M-22-34H18V22H-22Z', C.paper), mark && s('M-10-20L6-4M6-20L-10-4', C.ink, 4.500), { rot: 6 }), p('M-44-62L-34-76H34L44-62Z', lid), box(-26, -71, 52, 5, C.ink), paper && at(2, -66, 1, box(-22, -8, 40, 6, C.paper), { rot: 6 }), form('M-46-62H46L42 0H-42Z', col, 'M14-64H50V0H10Z', C.ink, .3), box(-48, -64, 96, 7, lid));
/** Umbrella: handle foot at the origin, about 120 wide, 130 high. */
export const umbrella = (x, y, k, col, { ribs = mix(col, '#101820', .3), stick = C.brownDk } = {}) => at(x, y, k,
  s('M0-118V-10Q0 0-8 0Q-15 0-15-8', stick, 5), form('M-62-62C-60-104-30-120 0-120C30-120 60-104 62-62Q52-72 41-62Q31-72 20-62Q10-72 0-62Q-10-72-20-62Q-31-72-41-62Q-52-72-62-62Z', col, 'M8-130H70V-50H20Q26-90 8-130Z', C.ink, .22), s('M0-120Q-20-96-20-62M0-120Q20-96 20-62M0-120Q-40-104-41-62M0-120Q40-104 41-62', ribs, 2), s('M0-120V-130', stick, 5));
/** Old key, bow at the origin, bit pointing down, about 90 long. */
export const key = (x, y, k, col = C.gold, { rot = 0, dk = C.goldDk } = {}) => at(x, y, k, c(0, 0, 15, 'none', `stroke="${col}" stroke-width="8"`), s('M0 18V78', col, 8), p('M3 54H22V62H14V68H22V78H3Z', col), s('M-7 24H7', dk, 4), { rot });
/** Balance: origin at the foot, height 150. tilt in units at the pan. */
export const scales = (x, y, k, { col = C.gold, dk = C.goldDk, tilt = 0, span = 62 } = {}) => at(x, y, k, p('M-26 0V-6H-8L-4-14H4L8-6H26V0Z', dk), form('M-4-12L-3-134H3L4-12Z', col, 'M0-140H8V0H0Z', dk, .8), c(0, -140, 7, col), s(`M${-span} ${-128 + tilt}Q0 -142 ${span} ${-128 - tilt}`, col, 6),
  [[-span, tilt], [span, -tilt]].map(([a, t]) => [s(`M${a} ${-126 + t}L${a - 22} ${-74 + t}M${a} ${-126 + t}L${a + 22} ${-74 + t}`, dk, 2), p(`M${a - 27} ${-75 + t}H${a + 27}Q${a + 20} ${-58 + t} ${a} ${-58 + t}Q${a - 20} ${-58 + t} ${a - 27} ${-75 + t}Z`, col)]));
export const daffodil = (x, y, r, petal = '#ffd84a', cup = C.orange) => at(x, y, r / 20, range(6, i => at(0, 0, 1, p('M0 0C-9-6-8-16 0-22C8-16 9-6 0 0Z', petal), { rot: i * 60 })), c(0, 0, 8.500, cup), c(0, 0, 5, '#b9541c'));
export const shamrock = (x, y, r, col = C.green) => at(x, y, r / 20, s('M0 0Q2 12-5 22', col, 4), [0, 120, 240].map(a => at(0, 0, 1, p('M0 0C-14-4-15-18-6-19Q-1-19 0-14Q1-19 6-19C15-18 14-4 0 0Z', col), { rot: a })));
/** Dove flying right, about 130 wide. */
export const dove = (x, y, k, { fill = C.white, shade = '#b9ccd2', sprig = C.green, flip, rot = 0 } = {}) => at(x, y, k,
  p('M-14 2C-24-26-20-56 2-78C6-50 18-30 26-14Z', shade), form('M-70 18L-62 6-40 4C-20-8 6-18 28-18C36-30 56-28 58-14L70-9 58-4C52 20 22 32-4 28C-22 26-40 18-52 22Z', fill, 'M-80 12C-30 12 20 26 60 0V40H-80Z', shade, .75), form('M-6 4C-34-10-48-40-42-74C-24-56-6-60 8-36C16-24 20-10 22 0C14 10 4 10-6 4Z', fill, 'M-6 4C-10-20-20-40-42-74L-60-40-20 20Z', shade, .5), c(48, -16, 2.600, C.ink), p('M58-14L70-9 58-7Z', C.gold), sprig && [s('M66-9Q78-2 82 12', sprig, 3), p('M72-5q12-8 18-1q-10 7-18 1ZM78 4q12-3 15 6q-12 1-15-6ZM75 0q-10 4-8 14q9-4 8-14Z', sprig)], { flip, rot });
export const cog = (x, y, r, col, hole) => p(range(8, i => { const f = (a, q) => `${x + q * Math.cos(a)} ${y + q * Math.sin(a)}`, a = i * Math.PI / 4; return `${i ? 'L' : 'M'}${f(a - .24, r)}L${f(a + .24, r)}L${f(a + .3, r * .78)}L${f(a + .5, r * .78)}`; }).join('') + 'Z', col) + c(x, y, r * .32, hole);
export { clip };
/** Welsh dragon sitting upright, facing right, about 170 tall from the seat at the origin. */
export const dragon = (x, y, k, { col = '#d1332c', dk = '#8c1c20', belly = '#f2b36b', flip, arm: raised = true } = {}) => at(x, y, k,
  s('M-20-12C-56-2-84-16-80-44C-78-60-64-62-60-50', col, 11), p('M-60-54L-76-42-50-24-46-52Z', col),
  form('M-8-88C-30-104-40-136-78-150C-74-138-78-128-90-124C-78-118-76-106-84-96C-70-96-62-88-64-74C-52-80-42-76-38-64L-14-58Z', dk, 'M0 0Z'), s('M-14-78L-76-148M-16-74L-88-124M-18-70L-82-97M-20-66L-63-76', col, 4),
  form('M-36 0C-46-40-34-78-10-94C-20-120-12-146 14-150L6-172 26-154 32-170 36-150C50-146 56-138 76-137C88-134 88-120 78-116L46-112C34-108 26-100 26-90C40-62 42-28 38 0Z', col, 'M-50 10C-30-20-34-60-14-90L-16-130-60-120V10Z', dk, .5),
  p('M4-88C-4-56-2-24 6 0H34C38-28 36-62 20-90Z', belly), s('M4-72H26M2-54H32M2-36H35M4-18H36', '#c9783a', 2.500),
  p('M-14-92l-14-4 12-10-12-8 14-8-8-12 16-2Z', dk), c(42, -136, 5, C.white), c(43.500, -136, 2.600, C.ink), s('M34-144L48-141', dk, 3), c(76, -131, 2.200, dk), s('M80-121L52-120', dk, 2.500), p('M58-119l4 7 4-8Z', C.white),
  p('M-34 0C-40-28-10-40 6-24C14-14 12-4 8 0Z', col), s('M-24-22Q-6-34 6-20', dk, 2.500), form('M2-6H40Q50-4 48 6H2Z', col, 'M0 2H60V10H0Z', dk),
  raised && [s('M-2-70L28-64 50-84', dk, 14), s('M-2-70L28-64 50-84', col, 11), s('M50-84L48-98M52-85L60-97M53-83L67-90', col, 6)], { flip });
/** Points in degrees (lon, lat) to picture points. */
const map = (pts, x0, y0, k) => pts.map(([a, b]) => [Math.round(x0 + a * k * .59), Math.round(y0 - (b - 54) * k)]);
export const britain = (x0, y0, k) => map([[-5, 58.6], [-3, 58.6], [-4, 57.7], [-2, 57.7], [-1.8, 57.4], [-2.7, 56.3], [-3.3, 56], [-2, 55.8], [-1.5, 55], [-1.1, 54.6], [-.1, 54], [.2, 53.4], [.3, 52.9], [1.3, 52.9], [1.7, 52.6], [1.4, 51.9], [.5, 51.5], [1.4, 51.3], [1, 50.9], [0, 50.75], [-1.3, 50.75], [-2, 50.6], [-3, 50.7], [-3.6, 50.25], [-4.2, 50.35], [-5.6, 50], [-4.9, 50.6], [-4.2, 51.1], [-3, 51.2], [-2.7, 51.6], [-3.2, 51.4], [-4.2, 51.6], [-5.2, 51.8], [-4.1, 52.4], [-4.5, 52.85], [-4.4, 53.4], [-3.1, 53.35], [-3, 53.8], [-2.8, 54.1], [-3.6, 54.5], [-3.1, 54.95], [-4.9, 54.7], [-4.7, 55.5], [-5.6, 55.4], [-5.5, 56.2], [-6.2, 56.7], [-5.6, 57.4], [-5.7, 57.9]], x0, y0, k);
export const ireland = (x0, y0, k) => map([[-7.3, 55.35], [-6.1, 55.2], [-5.5, 54.5], [-6.1, 53.9], [-6.1, 53.3], [-6.3, 52.3], [-8, 51.9], [-9.8, 51.5], [-10.3, 52.1], [-9.3, 52.6], [-9.4, 53.1], [-10, 53.5], [-9.9, 54.2], [-8.6, 54.3], [-8.5, 54.8]], x0, y0, k);
export const harp = (x, y, k, col = C.gold, bg = C.green) => at(x, y, k, form('M-16 26C-22 4-20-18-10-30C0-20 12-26 20-24C24-16 14-12 12 0C10 14 0 26-16 26Z', col, 'M0 0Z'), p('M-10 18C-14 4-12-8-7-18C0-12 8-15 10-12C4-2 4 12-10 18Z', bg), s('M-8-16V16M-3-14V13M2-13V7', col, 2));
export const mitre = (x, y, k, col = C.white, dk = C.gold) => at(x, y, k, form('M-22 0C-30-24-18-46 0-60C18-46 30-24 22 0Q0 6-22 0Z', col, 'M4-70H40V10H4Z'), s('M0-54V0', dk, 5), s('M-23-6Q0 0 23-6', dk, 7));
