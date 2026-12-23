// Buildings, animals and scenery for the landmark sets. Same conventions as ../kit.mjs: x, y is the foot of the thing, k its scale.
import { C, p, s, c, e, box, at, form, curve, range, mix, repeat, dots } from '../kit.mjs';

export const pointed = (x, y, w, h) => `M${x} ${y + h}V${y + w * .8}Q${x + w * .04} ${y + w * .25} ${x + w / 2} ${y}Q${x + w * .96} ${y + w * .25} ${x + w} ${y + w * .8}V${y + h}Z`;
export const crenel = (x, y, w, n, h, fill) => p(range(n, i => `M${x + w * (i + .1) / n} ${y}v${-h}h${w / n * .62}v${h}Z`).join(''), fill);
/** Round or square tower with battlements; x is its centre. */
export const tower = (x, y, w, h, fill, { n = 4, lip = 4, dark = C.ink, slit = true, tone = .25 } = {}) => form(`M${x - w / 2} ${y}V${y - h}H${x + w / 2}V${y}Z`, fill, `M${x + w * .08} ${y - h - 5}H${x + w}V${y}H${x + w * .08}Z`, dark, tone) + form(`M${x - w / 2 - lip} ${y - h}h${w + 2 * lip}v8h${-w - 2 * lip}Z`, fill, `M${x + w * .08} ${y - h - 5}H${x + w}V${y}H${x + w * .08}Z`, dark, tone) + crenel(x - w / 2 - lip, y - h + .5, w + 2 * lip, n, 7, fill) + (slit ? p(`M${x - 5} ${y - h * .7}h4v11h-4ZM${x - 5} ${y - h * .38}h4v11h-4Z`, dark) : '');
export const cone = (x, y, w, h, wall, roof, rh = w) => form(`M${x - w / 2} ${y}V${y - h}H${x + w / 2}V${y}Z`, wall, `M${x + w * .1} 0H400V300H${x + w * .1}Z`) + form(`M${x - w / 2 - 3} ${y - h}L${x} ${y - h - rh} ${x + w / 2 + 3} ${y - h}Z`, roof, `M${x + w * .05} 0H400V300H${x + w * .05}Z`);
export const pine = (x, y, k, fill = C.greenDk) => at(x, y, k, p('M-3 0V-14H-22L-9-32H-17L-6-50H-12L0-76 12-50H6L17-32H9L22-14H3V0Z', fill));
export const bush = (x, y, k, fill = C.green) => at(x, y, k, form('M-30 0C-42-14-30-30-18-28C-14-44 12-46 16-30C32-34 42-12 30 0Z', fill, 'M8-50H50V4H-4C10-10 14-30 8-50Z'));
export const sheep = (x, y, k, { wool = C.white, face = C.ink, flip } = {}) => at(x, y, k, s('M-8-6V0M8-6V0', face, 3), p('M-14-5C-22-10-16-20-9-18C-6-24 4-23 6-19C15-21 20-10 13-5Z', wool), p('M12-17C18-20 24-15 22-9C18-7 13-9 12-17Z', face), { flip });
export const flame = (x, y, k, a = C.orange, b = C.goldLt) => at(x, y, k, p('M0 0C-20-2-24-22-14-36C-12-28-8-26-6-30C-10-46 0-56 8-66C6-50 18-44 18-30C20-32 22-36 21-40C30-24 22-2 0 0Z', a), p('M1-2C-9-4-10-16-3-24C-1-18 4-22 4-30C12-20 14-6 1-2Z', b));

/** Horse facing right, about 130 wide, hooves near y. pose: leap gallop stand trot */
export const horse = (x, y, k, { pose = 'gallop', coat = '#7a4526', mane = '#2b1a14', flip, rot = 0, rider = '' } = {}) => {
  const [far, near] = {
    leap: [['M34-46L58-46 56-26', 'M-38-44L-60-34-84-36'], ['M30-42L52-34 46-16', 'M-40-40L-58-22-82-20']],
    gallop: [['M34-46L58-42 80-34', 'M-36-42L-44-22-66-14'], ['M30-42L46-26 34-10', 'M-40-40L-30-20-12-8']],
    stand: [['M34-46L35-24 34-3', 'M-34-44L-32-24-36-3'], ['M27-42L26-22 26 0', 'M-42-44L-46-24-44 0']],
    trot: [['M34-46L52-32 46-14', 'M-34-42L-28-22-36-4'], ['M28-42L24-20 16-2', 'M-42-42L-52-22-62-8']],
  }[pose], dk = mix(coat, '#101010', .3), leg = (d, col) => d.map(q => { const v = q.match(/-?\d+/g).map(Number), [a, b, g] = [[v[0], v[1]], [v[2], v[3]], [v[4], v[5]]]; return s(`M${a.join(' ')}L${b.join(' ')}`, col, 11) + s(`M${b.join(' ')}L${g.join(' ')}`, col, 6) + s(`M${g.join(' ')}h2`, mane, 7); }).join('');
  return at(x, y, k, s('M-48-56C-62-64-68-46-78-50C-74-40-64-42-54-44', mane, 8), leg(far, dk),
    form('M-48-54C-40-66-20-66-6-63C8-60 18-68 26-80C32-90 40-98 46-104L49-111 52-102C58-94 66-84 72-74C74-68 68-64 63-67C58-72 54-72 50-72C46-64 46-54 40-44C32-34 14-32-2-33C-16-34-26-30-38-32C-52-34-54-46-48-54Z', coat, 'M-60-44C-30-36 20-34 44-58L80-60V-20H-60Z', C.ink, .2),
    p('M6-62C16-74 24-92 44-106L50-104C42-96 38-80 30-70C24-62 14-58 6-62Z', mane), c(57, -89, 2, C.ink), leg(near, coat), rider, { flip, rot });
};
/** Jockey for horse({ rider }). */
export const jockey = (silk, cap = silk) => s('M-2-64L14-52 6-38', C.white, 8) + s('M6-38h6', C.ink, 6) + form('M-14-68C-12-84 6-92 20-88L24-78C16-74 8-66 2-60Z', silk, 'M-20-70L30-76V-50H-20Z') + s('M16-82L28-68 40-72', silk, 6) + c(27, -94, 6.5, C.skin) + p('M18-94C18-108 36-108 36-95L42-93 36-92Z', cap);

/** The White Tower: Norman keep with four capped turrets. */
export const whiteTower = (x, y, k, wall = '#f0e6cf', dark = C.ink) => at(x, y, k,
  form('M-70 0V-84H70V0Z', wall, 'M20-90H80V0H20Z', dark, .2), crenel(-70, -83, 140, 9, 7, wall), s('M-44 0V-82M-18 0V-82M8 0V-82M34 0V-82', mix(wall, dark, .25), 4),
  [[-70, 22], [54, 18], [-22, 16], [22, 16]].map(([a, w], i) => i > 1 ? '' : [form(`M${a - 4} 0V-104h${w + 6}V0Z`, wall, `M${a + w * .4} -120h40V0h-40Z`, dark, .22)]),
  box(-35, -92, 18, 16, wall), box(19, -92, 18, 16, wall), repeat([[-61, -104], [66, -104], [-26, -92], [28, -92]], crenel(-13, 1, 26, 4, 5, wall) + p('M-11 0C-11-14-3-14 0-24C3-14 11-14 11 0Z', '#6f8f96') + s('M0-22v-10', C.gold, 2)),
  p([-34, -8, 18, 44].map(a => `M${a - 5} -46a5 5 0 0 1 10 0v12h-10ZM${a - 4} -72a4 4 0 0 1 8 0v8h-8ZM${a - 3} -20h6v9h-6Z`).join(''), dark));

/** Edinburgh Castle on its crag; about 300 wide, the crag foot at y. */
export const edinburgh = (x, y, k, { rock = '#3b3a44', wall = '#a79a86', roof = '#5b5f68', lit, dark = C.ink } = {}) => at(x, y, k,
  form('M-160 0C-140-20-134-46-112-62L-98-84-70-92-60-104 62-108 84-98 112-94 122-70 140-52 150-20 168 0Z', rock, ['M-60-104L-44-70-60-40-40 0H-86L-78-50ZM30-106L46-66 34-30 56 0H16L20-60ZM112-94L100-50 116 0H168L140-52Z'], '#000000', .3), s('M-98-80L-110-44M-10-96L-20-50-8-20M76-94L84-50 74-16', mix(rock, '#ffffff', .22), 4),
  box(-100, -108, 212, 24, mix(wall, dark, .18)), crenel(-100, -107, 212, 20, 5, mix(wall, dark, .18)),
  form('M-52-106V-146H-8V-106Z', wall, 'M-24-150H0V-100H-24Z'), p('M-56-146L-46-164H-14L-4-146Z', roof), form('M-6-106V-158H28V-106Z', wall, 'M14-160H40V-100H14Z'), p('M-10-158L-2-174H24L32-158Z', roof), form('M28-106V-150H72V-106Z', wall, 'M56-160H80V-100H56Z'), p('M24-150L34-166H66L76-150Z', roof),
  form('M72-104V-172H92V-104Z', wall, 'M84-180H100V-100H84Z'), crenel(69, -171, 26, 4, 5, wall), p('M76-176h12v-6l-6-8-6 8Z', roof),
  form('M-100-92C-104-124-62-124-60-92L-56-84H-104Z', wall, 'M-78-130H-50V-80H-78Z'), crenel(-101, -112, 42, 6, 6, wall), box(-101, -113, 42, 5, wall), 
  p('M-44-138h6v9h-6ZM-30-138h6v9h-6ZM-44-122h6v9h-6ZM-30-122h6v9h-6ZM2-148h6v9h-6ZM14-148h6v9h-6ZM2-130h6v9h-6ZM14-130h6v9h-6ZM36-140h6v9h-6ZM48-140h6v9h-6ZM60-140h5v9h-5ZM36-124h6v9h-6ZM48-124h6v9h-6ZM78-160h5v10h-5ZM78-136h5v10h-5Z', lit ?? dark), lit && p('M-92-100h5v8h-5ZM-76-100h5v8h-5Z', lit));

/** Windsor's Round Tower on its mound, with royal flag. */
export const windsor = (x, y, k, { wall = '#b9b2a4', green = C.green, lit, dark = C.ink } = {}) => at(x, y, k,
  tower(-92, 0, 30, 62, wall, { dark, slit: false }), tower(92, 0, 30, 58, wall, { dark, slit: false }), box(-80, -38, 160, 38, mix(wall, dark, .15)), crenel(-80, -37, 160, 14, 6, mix(wall, dark, .15)),
  form('M-66 0C-52-30-46-44-38-52H38C46-44 52-30 66 0Z', green, 'M6-60H80V0H20Z'), form('M-38-50V-104H38V-50Z', wall, 'M10-110H50V-40H10Z', dark, .25), box(-42, -108, 84, 8, wall), crenel(-42, -107, 84, 9, 7, wall), form('M-26-112V-130H26V-112Z', wall, 'M6-140H40V-100H6Z', dark, .25), crenel(-28, -129, 56, 6, 6, wall),
  p([-26, -10, 6, 22].map(a => `M${a - 3} -84h6v14h-6Z`).join('') + 'M-95-46h6v12h-6ZM89-42h6v12h-6ZM-62-26h6v10h-6ZM56-26h6v10h-6Z', lit ?? dark), s('M0-132V-172', dark, 2.500), p('M0-172H34V-152H0Z', C.red), p('M17-172H34V-162H17Z', C.gold), p('M0-162H17V-152H0Z', C.navy));

/** The Cenotaph: tapering stone pylon in steps, empty tomb and wreath on top. */
export const cenotaph = (x, y, k, stone = '#f3efe4', dark = '#8f949a') => at(x, y, k,
  form('M-52 0V-8H-44V-16H-36V-24H-32L-30-74H-26L-24-128H-20V-140H-23V-146H-17V-164H17V-146H23V-140H20V-128H24L26-74H30L32-24H36V-16H44V-8H52V0Z', stone, 'M8-170H60V0H12Z', dark, .55), s('M-30-74H30M-24-128H24M-23-140H23M-36-24H36M-44-16H44M-52-8H52', dark, 1.500, 'opacity=".7"'));
/** Poppy wreath seen from the front. */
export const wreath = (x, y, r, red = C.red) => s(`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, C.greenDk, r * .62) + dots(range(9, i => [x + r * Math.cos(i * .698), y + r * Math.sin(i * .698)]), red, r * .58) + dots(range(9, i => [x + r * Math.cos(i * .698), y + r * Math.sin(i * .698)]), C.ink, r * .18);

/** Wren's St Paul's: dome, lantern and two west towers. */
export const stPauls = (x, y, k, stone = '#e9dfc8', lead = '#7f99a3', dark = C.ink) => at(x, y, k,
  form('M-34-86C-36-128-14-146 0-148C14-146 36-128 34-86Z', lead, 'M8-150H50V-80H8Z', dark, .25), s('M-20-88C-20-120-10-138 0-146C10-138 20-120 20-88M0-146V-88', mix(lead, dark, .3), 1.800),
  form('M-7-146V-164H7V-146Z', stone, 'M1-170H10V-140H1Z'), p('M-7-164C-7-172 7-172 7-164Z', lead), c(0, -174, 3, C.gold), s('M0-176V-188M-4-183H4', C.gold, 2.200),
  form('M-38-60V-86H38V-60Z', stone, 'M10-90H50V-50H10Z'), s(range(10, i => `M${-34 + i * 7.5} -62V-82`).join(''), mix(stone, dark, .45), 2), box(-41, -89, 82, 4, stone),
  form('M-78 0V-58H78V0Z', stone, 'M22-60H80V0H22Z'), [-62, 62].map(a => [form(`M${a - 12} -56V-84H${a + 12}V-56Z`, stone, `M${a + 2} -90h20V-50h-20Z`), form(`M${a - 8} -84V-102H${a + 8}V-84Z`, stone, `M${a + 2} -110h20V-80h-20Z`), p(`M${a - 9} -102C${a - 8} -112 ${a - 2} -112 ${a} -122C${a + 2} -112 ${a + 8} -112 ${a + 9} -102Z`, lead), c(a, -70, 5, dark)]),
  p('M-34-56L0-74 34-56Z', stone), s('M-34-56L0-74 34-56Z', mix(stone, dark, .4), 2), s('M-28-6V-28M-17-6V-28M-6-6V-28M6-6V-28M17-6V-28M28-6V-28M-24-36V-52M-12-36V-52M12-36V-52M24-36V-52', mix(stone, dark, .4), 3), box(-78, -33, 156, 3, mix(stone, dark, .3)), p('M-4 0V-20h8V0ZM-66 0V-20h8V0ZM58 0V-20h8V0Z', dark), box(-40, -4, 80, 4, stone));

/** Top of the Elizabeth Tower (clock stage, belfry, spire), about 100 wide and 250 tall. hour and minute hands in degrees from 12. */
export const clockTower = (x, y, k, { stone = '#d9a94e', dark = '#5e3c1c', roof = '#2b4a4a', face = '#fff6d8', belfry = '#fbd774', hour = 0, minute = 0, bell = true } = {}) => at(x, y, k,
  form('M-46 0V-104H46V0Z', stone, 'M16-110H60V0H16Z', dark, .4), s('M-46-6H46M-38-104V0M38-104V0', dark, 2.500), form('M-52-104H52V-114H-52Z', stone, 'M16-120H60V-100H16Z', dark, .4),
  c(0, -54, 38, dark), c(0, -54, 35, C.gold), c(0, -54, 31, face), s(range(12, i => { const a = i * Math.PI / 6; return `M${25 * Math.cos(a)} ${-54 + 25 * Math.sin(a)}L${29 * Math.cos(a)} ${-54 + 29 * Math.sin(a)}`; }).join(''), dark, 2.500), at(0, -54, 1, s('M0 4V-15', C.ink, 4.500), { rot: hour }), at(0, -54, 1, s('M0 5V-26', C.ink, 3), { rot: minute }), c(0, -54, 3.500, C.ink),
  box(-42, -156, 84, 42, belfry), bell && [p('M-15-122C-10-126-11-136-10-142C-8-152 8-152 10-142C11-136 10-126 15-122Z', dark), p('M-17-122H17V-118H-17Z', dark), c(0, -116, 3.500, dark)], p(range(8, i => `M${-44 + i * 12} -114v-44h4v44Z`).join(''), stone), box(-46, -162, 92, 8, stone), p(range(7, i => `M${-42 + i * 12} -154q6-9 12 0v-2h-12Z`).join(''), stone),
  form('M-48-162L-28-196H28L48-162Z', roof, 'M8-200H60V-160H14Z'), box(-24, -210, 48, 16, stone), p(range(4, i => `M${-19 + i * 11} -197v-10h6v10Z`).join(''), dark), form('M-28-210L0-262 28-210Z', roof, 'M0-262H40V-210H8Z'), s('M0-260V-278', C.gold, 3), c(0, -272, 3, C.gold), [-46, 46].map(a => p(`M${a - 5} -114L${a} -136 ${a + 5} -114Z`, stone)));

/** Roman soldier from the front: rectangular shield, crested helmet. h about 110 units. */
export const roman = (x, y, k, { crest = C.red, shield = '#b3312a', cloak, spear = true, back } = {}) => at(x, y, k, spear && s('M26 0V-128', C.brownDk, 3.500), spear && p('M26-146L31-126H21Z', C.snow),
  p('M-12-26H-2V-4H-12ZM3-26H13V-4H3Z', C.skinDk), s('M-13-3H-3M3-3H13', C.brownDk, 6), cloak && p('M-20-84C-26-50-30-30-28-12H28C30-30 26-50 20-84Z', cloak), !back && form('M-18-84H18L20-34H-20Z', '#a9b4b9', 'M4-90H30V-30H4Z'), !back && s('M-19-74H19M-19-64H19M-19-54H19', '#6b7678', 3), !back && p('M-20-40H20L22-22H-22Z', shield),
  back && form('M-20-86H20C28-60 30-30 28-14H-28C-30-30-28-60-20-86Z', cloak ?? shield, 'M4-90H40V0H8Z'), p('M-6-94H6V-82H-6Z', C.skinDk), !back && e(0, -99, 9, 11, C.skin), back ? form('M-12-96C-15-122 15-122 12-96Z', '#a9b4b9', 'M3-130H30V-80H3Z') + p('M-13-99H13L19-88Q0-80-19-88Z', '#7b868c') + s('M-13-98H13', C.gold, 2.5) : p('M-13-90C-16-122 16-122 13-90H8V-104H-8V-90Z', '#c9a24a'), p('M-18-112C-14-130 14-130 18-112C8-120-8-120-18-112Z', crest),
  !back && shield && form('M-34-78Q-14-86 6-78V-22Q-14-14-34-22Z', shield, 'M-12-90H20V0H-12Z'), !back && shield && s('M-14-76V-24M-30-50H2', C.goldLt, 2.500), !back && shield && c(-14, -50, 6, C.goldLt));

/** A modern yacht with mainsail and jib, bow right. */
export const yacht = (x, y, k, { sail = C.white, jib = sail, hull = C.navy, flip } = {}) => at(x, y, k, s('M0-6V-104', C.stoneDk, 2.500), form('M-3-100C-18-66-28-36-34-14H-3Z', sail, 'M-14-110H0V0H-10Z', '#5f7f94', .22), p('M4-98C22-64 32-38 42-10C28-14 16-14 4-12Z', jib), form('M-40-8H50C44 4 36 8 28 8H-30C-36 6-38 0-40-8Z', hull, 'M-50 1H60V20H-50Z'), { flip });
/** Yew or box clipped into shapes: egg, cone, ball. */
export const topiary = (x, y, k, kind = 'egg', fill = '#2f5b3f') => at(x, y, k, form({ egg: 'M-22 0C-34-24-26-62 0-72C26-62 34-24 22 0Z', cone: 'M-20 0L0-76 20 0Z', ball: 'M-4 0V-20C-26-26-26-62 0-62C26-62 26-26 4-20V0Z' }[kind], fill, 'M6-80H40V4H-2C10-20 12-50 6-80Z', C.ink, .3));
/** Curved terrace, wave of fields etc.: ribbon between two smooth lines of points. */
export const ribbon = (top, bottom, fill) => p(curve(top) + 'L' + curve([...bottom].reverse()).slice(1) + 'Z', fill);
