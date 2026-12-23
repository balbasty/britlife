/* Sport props: jointed athletes, racing chairs, bikes, boats, medals. Used by sets/sports-people.mjs.
 *   athlete({ head: [x, y], face: 'r', neck: [x, y], hip: [x, y], armN: [shoulder, elbow, wrist], armF, legN: [hip, knee, ankle], legF, ... })
 * N is the near limb (painted on top), F the far one. Coordinates are canvas ones for a figure about 200 tall; u scales the limb thickness.
 */
import * as K from '../kit.mjs';
const { C, p, s, c, e, box, at, form, range, mix } = K;
const deg = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Tapered limb from a (radius r) to b (radius q), bulging a little, shaded on the side away from the light. */
export function limb(a, b, r, q, fill, dark = C.ink, { bulge = 1.18, shade = .2 } = {}) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; let nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; if (nx + ny * .6 < 0) { nx = -nx; ny = -ny; }
  const m = lerp(a, b, .4), w = (r + (q - r) * .4) * bulge * 1.12, f = (o, k) => `${Math.round(o[0] + nx * k)} ${Math.round(o[1] + ny * k)}`, sw = nx * (b[1] - a[1]) - ny * (b[0] - a[0]) > 0 ? 0 : 1;
  return p(`M${f(a, -r)}Q${f(m, -w)} ${f(b, -q)}A${q} ${q} 0 0 ${sw} ${f(b, q)}Q${f(m, w)} ${f(a, r)}A${r} ${r} 0 0 ${sw} ${f(a, -r)}Z`, fill)
    + (shade ? p(`M${f(a, r * .15)}L${f(b, q * .15)} ${f(b, q)}Q${f(m, w)} ${f(a, r)}Z`, dark, `opacity="${shade}"`) : '');
}
/** Hair for the side-on head (K.profile), same units. */
export const sideHair = {
  short: h => p('M-36 12C-52-18-40-54-8-54C14-54 26-44 23-32C14-36 6-34 0-28C-2-18-4-12-8-6L-14-8C-20-2-18 8-22 16Z', h),
  crop: h => p('M-34 8C-46-18-36-51-9-51C10-51 22-42 22-30C12-34 4-32-2-26L-6-10-14-8C-20-2-20 4-24 12Z', h),
  bun: h => c(-42, -30, 15, h) + p('M-30 6C-48-18-38-53-8-53C14-53 24-42 22-28C12-34 2-30-4-18L-12-6-24 6Z', h),
  tail: h => p('M-34-30C-60-40-84-28-98-6C-84-14-78-12-90 14C-66 10-46-6-34-14Z', h) + p('M-28 8C-48-18-38-53-8-53C14-53 24-42 22-28C12-34 2-30-4-18L-12-6-24 8Z', h),
};
export function athlete(o) {
  const { u = 1, skin = C.skin, dk = C.skinDk, vest = C.white, trim, shorts = C.navy, cut = .5, sleeve = 0, legs = skin, legCut = 0, legC = C.navy, shoe = C.white, hair = 'short', hairC = C.brown, face = 'r', tilt = 0, hk = .37, chest = 20, waist = 14, hips = 15, neck, hip, head, armN, armF, legN, legF, footN = 0, footF = 0, toe, handN = 'fist', handF = 'fist', over, eyes, bare, midriff, glove } = o;
  const far = x => mix(x, '#101820', .16), fl = face === 'l' ? -1 : 1;
  const arm = (a, isFar, pose) => { if (!a) return ''; const sk = isFar ? far(skin) : skin, vs = isFar ? far(vest) : vest, [x, y, z] = a, ang = deg(y, z), lf = Math.cos(ang * Math.PI / 180) < 0;
    return (pose ? at(z[0], z[1], .27 * u, K.hand(pose, { skin: glove || sk, dk: glove ? C.ink : dk }), lf ? { flip: true, rot: ang - 180 } : { rot: ang }) : c(z[0], z[1], 6 * u, sk))
      + limb(y, z, 6.8 * u, 4.6 * u, sleeve > 1 ? vs : sk, sleeve > 1 ? C.ink : dk, { shade: sleeve > 1 ? .2 : .45 }) + limb(x, y, 8.8 * u, 6.8 * u, sleeve >= 1 ? vs : sk, sleeve >= 1 ? C.ink : dk, { shade: sleeve >= 1 ? .2 : .45 }) + (sleeve > 0 && sleeve < 1 ? limb(x, lerp(x, y, sleeve), 10 * u, 9.4 * u, vs, C.ink, { bulge: 1 }) : ''); };
  const leg = (a, isFar, rot) => { if (!a) return ''; const sk = isFar ? far(legs) : legs, sh = isFar ? far(shorts) : shorts, [x, y, z] = a, d = toe ?? fl;
    return (shoe ? at(z[0], z[1], u, p('M-6-6C-9 0-9 6-8 9H19C20 4 12 1 6-6Z', isFar ? far(shoe) : shoe), p('M-8 7H19V10H-8Z', C.ink, 'opacity=".35"'), d < 0 ? { flip: true, rot: -rot } : { rot }) : at(z[0], z[1], u, p('M-5-6C-8 0-7 6-6 8H17C18 4 10 1 5-6Z', sk), d < 0 ? { flip: true, rot: -rot } : { rot }))
      + limb(y, z, 9 * u, 5 * u, legCut > 1 ? (isFar ? far(legC) : legC) : sk, legCut > 1 ? C.ink : dk, { shade: legCut > 1 ? .2 : .45, bulge: 1.3 }) + limb(x, y, 13.5 * u, 9 * u, sk, dk, { shade: .45 }) + (cut ? limb(x, lerp(x, y, cut), 15 * u, (15 - 5 * cut) * u, sh, C.ink, { bulge: 1 }) : ''); };
  const l = Math.hypot(hip[0] - neck[0], hip[1] - neck[1]), dx = (hip[0] - neck[0]) / l, dy = (hip[1] - neck[1]) / l, q = (t, w) => `${neck[0] + dx * l * t - dy * w * u} ${neck[1] + dy * l * t + dx * w * u}`;
  const body = `M${q(-.02, -chest * .45)}C${q(.03, -chest)} ${q(.16, -chest * 1.1)} ${q(.3, -chest)}Q${q(.6, -waist)} ${q(1, -hips)}L${q(1.08, 0)} ${q(1, hips)}Q${q(.6, waist)} ${q(.3, chest)}C${q(.16, chest * 1.1)} ${q(.03, chest)} ${q(-.02, chest * .45)}Z`;
  const right = -dy > 0 ? 1 : -1, shadow = `M${q(-.2, right * 2)}Q${q(.4, right * 6)} ${q(1.2, right * 1)}L${q(1.2, right * 60)} ${q(-.2, right * 60)}Z`;
  const H = at(head[0], head[1], hk * u, face === 'f' ? K.head({ skin, dk, hairC, hair, neck: false, eyes: eyes || 'open' }) : [K.profile({ skin, dk, eye: eyes !== 'none' }), hair && sideHair[hair](hairC)], over, face === 'l' ? { flip: true, rot: -tilt } : { rot: tilt });
  return [arm(armF, true, handF), leg(legF, true, footF), limb(neck, lerp(neck, head, .6), 6.5 * u, 6 * u, dk, dk, { shade: 0 }), leg(legN, false, footN),
    form(body, midriff ? skin : vest, shadow), midriff && p(`M${q(-.02, -chest * .45)}C${q(.03, -chest)} ${q(.16, -chest * 1.1)} ${q(.3, -chest)}L${q(.42, -chest * .9)} ${q(.42, chest * .9)} ${q(.3, chest)}C${q(.16, chest * 1.1)} ${q(.03, chest)} ${q(-.02, chest * .45)}Z`, vest),
    trim && p(`M${q(.36, -chest * .96)}L${q(.36, chest * .96)} ${q(.5, chest * .86)} ${q(.5, -chest * .86)}Z`, trim), cut ? p(`M${q(.86, -hips * .96)}L${q(.86, hips * .96)} ${q(1, hips)} ${q(1.1, 0)} ${q(1, -hips)}Z`, shorts) : '', H, arm(armN, false, handN)];
}

/** Medal on a ribbon hanging from x, y; r is the disc. */
export const medal = (x, y, r, { col = C.gold, light = C.goldLt, dark = C.goldDk, ribbon = C.red, ribbon2 = C.navy, len = r * 1.6 } = {}) => p(`M${x - r * .8} ${y}H${x - r * .1}L${x + r * .3} ${y + len}H${x - r * .3}Z`, ribbon) + p(`M${x + r * .8} ${y}H${x + r * .1}L${x - r * .3} ${y + len}H${x + r * .3}Z`, ribbon2) + disc(x, y + len + r * .8, r, { col, light, dark });
export const disc = (x, y, r, { col = C.gold, light = C.goldLt, dark = C.goldDk } = {}) => c(x, y, r, dark) + c(x, y, r * .86, col) + s(`M${x - r * .58} ${y + r * .1}A${r * .6} ${r * .6} 0 0 1 ${x + r * .1} ${y - r * .58}`, light, r * .2);
export const SILVER = { col: '#c9d3d8', light: '#ffffff', dark: '#8a979e' }, BRONZE = { col: '#c07a44', light: '#e6ae7c', dark: '#874f27' };
/** Two-handled cup standing at x, y (base), h tall. */
export const cup = (x, y, h, { col = C.gold, light = C.goldLt, dark = C.goldDk } = {}) => at(x, y, h / 100, s('M-26-88C-52-92-50-54-18-48M26-88C52-92 50-54 18-48', dark, 7), p('M-24 0V-10H24V0ZM-16-10L-6-22V-38H6V-22L16-10Z', dark), form('M-32-98H32C32-62 22-38 0-36C-22-38-32-62-32-98Z', col, 'M6-110H50V0H0Q14-60 6-110Z', dark, .6), e(0, -98, 32, 5, light), s('M-20-86Q-20-64-10-52', light, 5));
/** Spoked wheel. disc: solid disc wheel. */
export const wheel = (x, y, r, { rim = C.ink, spokes = 10, fill = 'none', w = 5, spoke = C.stone } = {}) => c(x, y, r, fill, `stroke="${rim}" stroke-width="${w}"`) + (spokes ? s(range(spokes, i => { const a = Math.PI * 2 * i / spokes; return `M${x} ${y}L${x + (r - w / 2) * Math.cos(a)} ${y + (r - w / 2) * Math.sin(a)}`; }).join(''), spoke, 1.4) : '') + c(x, y, r * .12, rim);
/** Racing wheelchair facing right: big tilted rear wheels, one small wheel far out in front. x, y = rear hub. */
export const racer = (x, y, k, { frame = C.gold, far } = {}) => at(x, y, k, far ? c(10, -5, 46, 'none', `stroke="${C.ink}" stroke-width="5" opacity=".55"`) : [s('M-14-20L4 2 150 22M14-16L92 12', frame, 7), wheel(150, 30, 20, { spokes: 8, w: 5 }), s('M134 14H156V30', frame, 6)]);
export const racerWheel = (x, y, k, { fill = '#24333c', rim = C.ink, ring = C.white } = {}) => at(x, y, k, c(0, 0, 49, fill, `stroke="${rim}" stroke-width="6"`), p('M0 0L46-16A49 49 0 0 1 16 46Z', '#000000', 'opacity=".22"'), c(0, 0, 34, 'none', `stroke="${ring}" stroke-width="4"`), c(0, 0, 7, ring));
/** Low teardrop helmet for a side-on head, head() units. */
export const aero = (col, stripe = C.white) => p('M24-22C22-52-4-64-30-56C-56-48-74-26-96-8C-70 2-44 2-26 0L-10-14Z', col) + p('M12-48C-14-52-46-34-74-10L-60-8C-38-24-12-36 18-36Z', stripe) + s('M-18-6L4 38', C.ink, 3.5);
/** Indian Ocean side of the globe, orthographic, radius 100 round 0,0 (from Natural Earth 1:110m, public domain). lands: all land; empire: the main parts of the Victorian British Empire on this side. */
export const GLOBE = {
  lands: 'M-43-73-38-73-37-81-41-81-41-77ZM-79-61-77-57-75-60-64-62-58-69-65-68-64-71-54-76-48-78-51-80-54-80-60-74-66-71-66-75-55-83-40-91-31-95-23-97-9-99 4-100 20-98 34-94 45-89 56-80 58-76 55-73 60-68 58-67 52-75 48-76 45-74 51-72 50-70 56-62 54-56 51-54 45-53 42-53 38-50 44-44 45-38 39-33 39-36 30-42 29-36 31-32 36-28 37-21 33-24 30-32 28-34 28-39 25-48 20-47 20-50 15-57 8-55-3-47-4-38-8-34-9-36-14-47-15-55-19-54-24-60-32-59-37-59-45-62-46-64-48-64-46-56-39-58-35-55-39-50-53-40-61-37-61-44-63-50-64-59-67-56-66-45-65-41-61-37-60-34-50-38-53-29-58-22-66-11-68-5-65 3-64 10-65 14-69 20-66 27-68 30-67 35-68 43-73 48-81 38-89 24-91 11-96-4-95-12-97-15-99-10-97-25-91-42-86-51ZM89-3 91 7 88 4 86 6 83 1 83-2 75-12 79-11 79-8 83-9ZM57-29 60-26 58-22 59-18 56-10 47-13 46-21 51-23ZM68-16 62-17 66-6 62-11 62-7 60-12 63-18ZM48-7 55-3 53-2 39-7 41-9ZM41-14 40-9 35-12 29-23 23-29 27-29 32-23 37-19ZM-50 9-52 26-56 27-58 20-57 18-58 12-56 10-53 3ZM59 40 55 42 48 42 45 41 47 38 47 27 49 20 59 18 63 13 67 10 70 11 76 6 80 9 78 13 81 19 83 15 86 8 86 17 85 23 86 26 85 37 81 45 74 53 70 55 67 52 68 49 67 42 65 40ZM0-33-1-32-3-31-4-34-3-37ZM70-27 68-24 66-29 64-29 69-30ZM62-44 62-40 61-39 60-43 59-46ZM67-70 70-65 67-64 66-66 66-67Z',
  empire: 'M-78-19-81-20-84-26-85-31-82-37-80-44-79-44-76-53-72-60-64-62-67-56-66-50-66-45-70-37-73-32-74-27-71-22-66-20-66-14-68-7-74-12-79-10ZM-82 19-83 17-84 12-83 11-83 8-79 8-79 2-74 2-72 9-69 13-73 10-76 13-72 15-71 21-72 25-67 35-68 43-73 48-80 39-78 38-82 27-83 21ZM-98-14-95-28-91-30-90-28-93-19-97-12ZM8-55-3-47-4-38-8-34-9-36-14-47-15-55-19-54-24-60-32-59-29-62-29-65-23-66-19-68-14-75-9-75-4-72-5-69-1-67-3-65 5-62 16-62 19-65 24-64 28-55 31-54 25-50 28-46 27-45 30-40 28-39 25-48 20-47 20-50 15-57 13-55ZM59 40 55 42 51 41 48 42 45 41 47 38 47 27 49 20 59 18 63 13 67 10 70 11 76 6 80 9 78 13 81 19 83 15 86 8 86 17 85 23 86 26 85 37 81 45 74 53 70 55 67 52 68 49 66 46 67 42 65 40ZM0-33-1-32-3-31-4-34-3-37ZM34-30 36-28 37-21 33-24 31-29ZM59-24 56-25 54-20 48-20 53-25 55-25 57-29 60-26ZM-53-36-54-33-56-31-61-32-62-34Z',
};
