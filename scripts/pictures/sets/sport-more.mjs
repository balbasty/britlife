// The rest of "Sport": the Olympics in London, the games Britain gave the world, and where they are played. No cue, no quiz.
import * as K from '../kit.mjs';
import * as G from '../props/government.mjs';
import * as F from '../props/festivals.mjs';
import * as L from '../props/landmarks.mjs';
import * as S from '../props/sports.mjs';
import { emblem, beads, rockCastle, football, rugby, racket, bat, kangaroo, shirt, posts } from '../props/uk-today.mjs';
const { C, p, s, c, e, box, at, form, curve, range, repeat, clip, mix } = K;
const T = 'sport.';

export default [
  { id: T + 'olympics-host',
    alt: 'Three giant torches burn beside a river at dusk, with a cathedral dome behind them. The first is old brass, the second plain and simple, the third a tall modern gold one. Rows of glowing beads lie between them, a short stretch and then a longer one.',
    look: 'London lit the flame three times: 1908, then 40 beads on to 1948, then 64 beads on to 2012.',
    draw: () => [K.sky('#4a1f4f', '#ef7a45', { steps: 5, to: 220 }), L.stPauls(270, 214, .62, '#7a3550', '#93445a', '#5a2545'), p('M0 214V186H26V170H44V192H70V214ZM110 214V180H128V160H140V190H160V214ZM344 214V176H366V150L374 134 382 150V190H400V214Z', '#7a3550'), box(0, 212, 400, 88, '#3b2050'),
      [[48, 60], [186, 56], [372, 40]].map(([x, y]) => [c(x, y + 4, 50, '#ffd76a', 'opacity=".22"'), c(x, y + 8, 32, '#ffd76a', 'opacity=".35"')]),
      form('M34 104H62L54 176 60 284H36L42 176Z', '#c08a3a', 'M50 100H70V290H50Z', '#5a3210', .5), p('M26 90H70L62 108H34Z', '#e0ad58'), s('M40 176H56M39 232H57', '#e0ad58', 5), F.flame(48, 92, 74),
      form('M174 98H198L193 284H179Z', '#c3cdd2', 'M188 90H204V290H187Z', '#3b4a55', .5), p('M168 84H204V100H168Z', '#e8eef0'), F.flame(186, 86, 70),
      form('M356 78Q372 70 388 78L378 284H366Z', '#f0b838', 'M374 70H394V290H372Z', '#8a4f10', .5), K.dots(range(24, i => [365 + (i % 3) * 7 - (i / 3 | 0) * 0, 92 + (i / 3 | 0) * 14]).filter((_, i) => i < 18), '#a8651a', 4.500), F.flame(372, 78, 74),
      beads(range(4, i => [76, 240 + i * 13, 10]), 9.6, '#ffd76a', 7), beads(range(4, i => [207, 240 + i * 13, 16]), 9.6, '#ffd76a', 7)] },

  { id: T + 'london-2012',
    alt: 'A giant bronze medal hangs on a ribbon over a city. Inside it, instead of a head, is a white stadium with a flame. Rusty chimneys and a gasholder stand in the shadows on the left. A wheelchair racer speeds past below.',
    look: 'Old industry in Stratford turned into a stadium, a bronze medal for third place, and a racer for the Paralympics.',
    draw: () => [K.sky('#1f8a9a', '#c9ecdf', { steps: 5, to: 250 }), p('M146 0H190L224 48H176ZM254 0H210L176 48H224Z', C.navy), p('M160 0H172L206 48H194ZM240 0H228L194 48H206Z', C.red),
      p('M0 252V176H20V96H36V176H52V120H66V176H84V252Z', '#35575e'), p('M18 96H38V88H18ZM50 120H68V113H50Z', '#24424a'), K.cloud(48, 74, .5, '#6fa0a4'), s('M330 252V166M352 252V160M374 252V160M396 252V166M330 170Q364 152 400 170M330 208H400M330 252L352 208 374 252 396 208M330 208L352 166 374 208 396 166', '#35575e', 4),
      c(200, 148, 112, '#874f27'), c(200, 148, 104, '#c98049'), c(200, 148, 94, '#e3a670'), s('M112 118A94 94 0 0 1 168 58', '#ffd9b0', 9),
      clip('M106 148a94 94 0 0 1 188 0a94 94 0 0 1-188 0Z', box(100, 176, 200, 70, '#7a4322'), form('M122 144C122 108 278 108 278 144L268 194H132Z', '#fff6e6', 'M218 90H290V200H214Z', '#7a4322', .3), e(200, 144, 78, 24, '#7a4322'), e(200, 148, 62, 16, '#5f9f49'), s('M160 148a40 9 0 0 0 80 0', C.white, 2.500), s('M128 158L144 190 156 164 172 194 186 168 200 196 214 168 228 194 244 164 256 190 272 158', '#c98049', 3.500), s(range(9, i => `M${128 + i * 18} ${134 - Math.sin(i / 8 * Math.PI) * 17}l${(i - 4) * 1.5}-16`).join(''), '#fff6e6', 3.500), F.flame(200, 116, 34, '#e8522b')),
      box(0, 252, 400, 48, '#b5452f'), s('M0 264H400M0 296H400', C.white, 2.500, 'opacity=".7"'),
      at(150, 260, .62, S.racer(0, 0, 1, { frame: C.goldLt }), S.athlete({ u: 1.35, neck: [56, -78], hip: [0, -26], head: [84, -98], vest: C.white, trim: C.red, shorts: C.navy, legN: [[2, -24], [54, -44], [46, 4]], shoe: C.ink, cut: 1, armN: [[50, -66], [26, -30], [44, 6]], armF: [[56, -68], [60, -30], [58, 2]], hair: null, tilt: 10, over: S.aero('#e5a52f', C.red) }), S.racerWheel(8, 4, .98))] },

  { id: T + 'guttmann',
    alt: 'On a hospital lawn two archers in old-fashioned wheelchairs draw their bows, watched by a doctor in a white coat. The target they aim at is a stadium seen from above, its outer ring filled with spectators.',
    look: 'Dr Guttmann’s patients at Stoke Mandeville aim at a target that is already a stadium: the start of the Paralympics.',
    draw: () => { const archer = [S.wheel(4, 34, 40, { spokes: 14, w: 5, spoke: '#c3cdd2' }), S.wheel(70, 60, 14, { spokes: 6, w: 4 }), s('M-28-54L-20 12H46L64 60H84M-20 12L-30 24', '#5a3a26', 6),
        s('M118-96Q146-56 118-14', '#7a4a2b', 6), s('M118-96L36-58 118-14', C.white, 1.800), s('M30-58H136', '#5a3420', 3), p('M134-64L148-58 134-52Z', C.ink),
        S.athlete({ u: 1.1, hairC: '#8a4a22', vest: '#2f6db0', shorts: '#4a5a6b', sleeve: .7, cut: 1, legCut: 2, legC: '#4a5a6b', shoe: C.ink, neck: [2, -72], hip: [-4, 0], head: [12, -96], armF: [[8, -58], [60, -58], [116, -56]], armN: [[-2, -60], [-34, -62], [28, -58]], legN: [[-2, 0], [50, 4], [58, 50]], legF: [[2, -4], [56, 0], [68, 50]] })]; return [
      K.sky('#bfe6ee', '#eaf6e0', { to: 130 }), form('M0 126V70H196V126Z', '#b5573f', 'M150 60H200V130H150Z'), p('M-6 72L10 48H186L202 72Z', '#5a4a52'), repeat(range(6, i => [18 + i * 30, 84]), box(-8, 0, 16, 24, C.white) + box(-5.500, 3, 11, 18, '#7fb8cc')), box(0, 122, 400, 178, '#69b052'), p('M0 160H400V196H0ZM0 236H400V276H0Z', '#7cc060'),
      e(318, 128, 80, 82, '#3f7a3a', 'opacity=".45"'), c(312, 118, 80, '#e8dcc0'), c(312, 118, 70, '#c8a878'), [[74, 48, '#24476b'], [66, 44, '#c8362e']].map(([r, n, col], j) => K.dots(range(n, i => { const a = Math.PI * 2 * (i + j * .5) / n; return [312 + r * Math.cos(a), 118 + r * Math.sin(a)]; }), col, 6.500)), c(312, 118, 60, C.white), c(312, 118, 52, '#d3553c'), c(312, 118, 40, C.white), c(312, 118, 30, '#3f9a52'), c(312, 118, 17, '#ffd23f'), s('M262 88L306 114', '#5a3420', 3.500), p('M250 88L264 82 262 96ZM260 78L264 90 252 82Z', '#c8362e'),
      s('M300 198L286 250M324 198L338 250', '#7a4a2b', 7), K.person(28, 230, 124, { dress: 'coat', c: C.white, c2: '#7fa8c0', legs: '#3a4550', hair: '#5a4a42', arms: [[[8, -76], [22, -88], [34, -98]]] }),
      e(212, 234, 60, 6, '#3f7a3a', 'opacity=".5"'), e(130, 292, 84, 7, '#3f7a3a', 'opacity=".5"'), repeat([[196, 196, .55], [112, 226, .88]], archer)]; } },

  { id: T + 'famous-exports',
    alt: 'An open sea trunk on a quay, its lid lined with the Union Flag. Out of it stick a cricket bat, a wooden tennis racket, a golf club, a football and a rugby ball. A steamship waits behind.',
    look: 'Britain packed a trunk for the world: cricket, tennis, golf, football and rugby.',
    draw: () => [K.sky('#f08a35', '#fbd58a', { steps: 5, to: 200 }), c(330, 70, 34, '#fff0b8'), box(0, 176, 400, 60, '#2f8a94'), K.foam([[10, 196, 40], [340, 200, 44], [30, 214, 30]], '#a6dedb', 3),
      form('M-10 140H92L78 184H-10Z', '#24344f', 'M-10 168H100V190H-10Z'), box(-6, 118, 74, 24, C.white), form('M10 84H28V120H10ZM40 84H58V120H40Z', '#c8362e', 'M20 80H28V122H20ZM50 80H58V122H50Z'), K.dots([[8, 130], [24, 130], [40, 130], [56, 130]], '#24344f', 6),
      box(0, 228, 400, 72, '#8a6a4a'), s('M0 250H400M0 276H400M60 228V250M180 250V276M320 228V250M100 276V300M280 276V300', '#6b4f36', 3), e(212, 286, 150, 10, '#3a2618', 'opacity=".45"'),
      // lid with flag
      form('M84 160L70 48Q70 34 84 34H336Q350 34 350 48L336 160Z', '#6b3a20', 'M240 30H360V170H240Z'), clip('M96 154L84 54Q84 46 92 46H328Q336 46 336 54L324 154Z', F.unionFlag(84, 42, 252)),
      bat(150, 96, 1.25, 158), racket(256, 82, 1.1, { rot: 16 }), s('M206 186L196 54', '#aab6bc', 6), s('M197 72L195 44', '#2a1c14', 9), 
      at(212, 176, 1, ''), form('M284 150L300 62 306 62 296 156Z', '#aab6bc', 'M298 60H310V160H292Z'), p('M298 66C296 46 316 38 334 46C338 54 322 66 306 68Z', '#5a6b76'), football(190, 142, 1.05, { rot: 10 }), rugby(262, 152, .98, { rot: -14 }),
      form('M84 162H336V284H84Z', '#9a5a30', 'M250 160H340V290H250Z'), box(80, 158, 260, 14, '#6b3a20'), s('M120 172V284M300 172V284', '#5a2f1a', 14), repeat([[84, 162], [336, 162], [84, 284], [336, 284]], c(0, 0, 11, C.gold)), form('M190 164H230V194H190Z', C.gold, 'M214 160H234V198H214Z', C.goldDk, .7), c(210, 180, 5, C.ink), K.at(210, 232, 1, e(0, 0, 40, 26, '#f3e3bd') + s('M-40 0H40M0-26V26M0-26Q-26 0 0 26M0-26Q26 0 0 26', '#2f8a94', 3))] },

  { id: T + 'cricket',
    alt: 'Two cricketers in white shake hands in the middle of the pitch. Behind them the sky is cut into five upright strips: sun, sun, cloud, rain and sun. Five cups of tea stand along the front.',
    look: 'Five strips and five teas for five days, then a friendly handshake and no winner: a draw, and fair play.',
    draw: () => { const man = S.athlete({ u: 1.15, hair: 'crop', hairC: '#5a3018', vest: '#fffaf0', trim: '#24476b', sleeve: 2, shorts: '#fffaf0', cut: 1, legCut: 2, legC: '#fffaf0', shoe: '#e8eef0', neck: [-52, -132], hip: [-58, -70], head: [-44, -160], armN: [[-52, -118], [-34, -92], [-6, -98]], armF: [[-50, -120], [-34, -98], [-10, -100]], handN: 'open', legN: [[-62, -66], [-66, -34], [-76, -4]], legF: [[-54, -66], [-44, -34], [-40, -4]] }); return [
      ['#f8c94a', '#f5a94a', '#b9c9cf', '#71889a', '#8fd0e6'].map((col, i) => box(i * 80, 0, 81, 190, col)), c(40, 44, 22, '#fff3b8'), K.rays(40, 44, 12, '#fff3b8', { r: 38, opacity: 1, w: .4 }), c(120, 58, 26, '#e8522b'), K.cloud(200, 50, .56, C.white), K.cloud(280, 44, .56, '#3f5468'), s(range(12, i => `M${254 + (i % 4) * 18} ${70 + (i / 4 | 0) * 34}l-6 16`).join(''), '#d6ecf5', 3.500), c(360, 40, 20, '#ffe57a'), s('M80 0V190M160 0V190M240 0V190M320 0V190', C.white, 4),
      box(0, 186, 400, 114, '#5fa047'), p('M0 206H400V226H0Z', '#6fb053'), p('M110 186H290L340 300H60Z', '#dcc88c'),
      e(140, 262, 40, 6, C.ink, 'opacity=".25"'), e(262, 262, 40, 6, C.ink, 'opacity=".25"'), repeat([[202, 260, 1.12], [202, 260, 1.12, ' scale(-1 1)']], man), [[1, '#7a2433'], [-1, '#1f3158']].map(([d, col]) => at(202 - d * 49, 80, d > 0 ? .46 : .46, p('M-36-14C-44-62 26-66 26-24L44-18 20-14Z', col), d > 0 ? {} : { flip: true })),
      bat(108, 196, .8, 24), bat(294, 196, .8, -24),
      box(0, 278, 400, 22, C.white), box(0, 278, 400, 4, '#c9cfc4'), repeat(range(5, i => [40 + i * 80, 280]), [e(0, 0, 24, 5, '#d3342c'), s('M12-14q12-2 10 6t-12 4', C.white, 4), p('M-16-20H16C16-4 10-1 0-1S-16-4-16-20Z', C.white), e(0, -20, 16, 4, '#a85a26'), s('M-6-28q-5-5 0-10M5-28q-5-5 0-10', C.white, 2.500, 'opacity=".9"')])]; } },

  { id: T + 'ashes',
    alt: 'A picture that reads the same way up both ways, like a playing card. A small brown urn sits in the middle. In the blue upper half stands a batsman in a navy cap beside a rose; in the golden lower half, upside down, one in a baggy green cap beside a kangaroo.',
    look: 'One tiny urn between two sides of the planet: England above, Australia down under.',
    draw: () => { const half = (bg, ray, cap, h, side) => [p('M0 0H400V130C300 130 260 170 200 150S100 170 0 170Z', bg), clip('M0 0H400V130C300 130 260 170 200 150S100 170 0 170Z', K.rays(290, 60, 18, ray, { opacity: .5, r: 400 }), F.bust(96, 108, .92, { c: '#fffaf0', down: 90, h: { hair: 'short', ...h }, collar: '#e3dccb' }), at(96, 54, .92, p('M-34-20C-40-60 40-60 34-20Z', cap) + p('M-36-22C-20-32 20-32 36-22C44-10 20-16 0-16S-44-10-36-22Z', mix(cap, '#000000', .3)) + c(0, -38, 6, C.goldLt)), bat(30, 96, 1, 196), side)]; return [
      half('#4a9fd6', '#a5d8f2', '#1f3158', { hairC: '#c2702f' }, [emblem.rose(312, 58, 42)]), at(400, 300, 1, half('#f0b235', '#ffe08a', '#1f5f3a', { hairC: '#5a3018', skin: C.skin, turn: 0 }, [kangaroo(300, 126, .98, '#9a4a1f')]), { rot: 180 }),
      s('M0 170C100 170 140 130 200 150S300 130 400 130', C.white, 6), c(200, 150, 62, C.white), c(200, 150, 56, '#7a2433'), form('M178 192H222L216 182H208V172C226 164 230 140 220 126L212 120H188L180 126C170 140 174 164 192 172V182H184Z', '#a8602c', 'M206 100H240V200H204Z', '#4a1f0c', .45), p('M184 122H216V114H184ZM190 114C190 106 210 106 210 114ZM196 106H204V99H196Z', '#c98444'), form('M184 136H218V156H184Z', '#fbeed0', 'M206 130H224V160H206Z'), s('M190 143H212M190 149H206', '#a8602c', 2)]; } },

  { id: T + 'football',
    alt: 'Four football shirts dry on a washing line over smoky Victorian rooftops: a white one with a rose, a navy one with a thistle, a red one with a daffodil and a green one with a shamrock. One enormous old football rests between the chimneys below.',
    look: 'One ball, four shirts: England, Scotland, Wales and Northern Ireland each have their own team. The first professional clubs are as old as the chimneys.',
    draw: () => [K.sky('#f7cf6a', '#fbeebf', { steps: 4, to: 240 }), K.cloud(60, 170, .7, '#e0b95e'), K.cloud(350, 160, .8, '#e0b95e'), p('M0 220V176H30V138H44V176H86V220ZM300 220V170H336V128H350V170H400V220Z', '#c98a4a'), 
      football(200, 224, 1.95, { rot: 8 }),
      form('M-4 300V244L40 214 84 244 116 266V300Z', '#8c3f2f', 'M84 200H120V300H84Z'), form('M404 300V244L360 214 316 244 284 266V300Z', '#8c3f2f', 'M284 200H404V230H380L340 250V300H284Z'), s('M-6 248L40 214 84 244 120 268M406 248L360 214 316 244 280 268', '#4a2a2a', 9), box(58, 200, 20, 36, '#6b2f26'), box(322, 200, 20, 36, '#6b2f26'), s('M56 200H80M320 200H344', '#4a2a2a', 6), p('M18 258h16v20h-16ZM52 258h16v20h-16ZM332 258h16v20h-16ZM366 258h16v20h-16Z', C.goldLt),
      s('M-4 26C100 46 300 46 404 26', '#5a4a42', 3),
      shirt(50, 38, 1.06, C.white, emblem.rose(0, 40, 17), '#d3342c', { rot: 3 }), shirt(150, 42, 1.06, '#1f3563', emblem.thistle(0, 40, 21, '#c98be0', '#7fc48a'), C.white, { rot: -3 }), shirt(250, 42, 1.06, '#cf2f2b', G.daffodil(0, 42, 19), C.white, { rot: 3 }), shirt(350, 38, 1.06, '#2f9150', emblem.shamrock(0, 42, 19, '#d9f2c9'), C.white, { rot: -3 }),
      s([20, 80, 120, 180, 220, 280, 320, 380].map((x, i) => `M${x} ${[32, 38, 42, 45, 45, 42, 38, 32][i]}v14`).join(''), '#8a5a2c', 5)] },

  { id: T + 'premier-league',
    alt: 'Three rooms side by side: a warm bar with a palm tree outside, a café with paper lanterns, and a flat with rain on the window. In each one a screen shows the very same moment of the same match, a ball flying into the net, and people throw up their arms.',
    look: 'A pub in Lagos, a café in Bangkok, a flat in Leeds: the same goal at the same second, all over the world.',
    draw: () => { const fan = (x, y, k, col, skin, hair, up) => at(x, y, k, up && s('M-20-30L-34-58-28-84M20-30L34-58 28-84', col, 11) + K.dots([[-28, -88], [28, -88]], skin, 12), p('M-30 0C-30-30-18-38 0-38S30-30 30 0Z', col), p('M-5-46H5V-34H-5Z', skin), e(0, -56, 14, 16, hair)); const X = [68, 200, 332]; return [
      box(0, 0, 400, 300, C.ink), box(6, 6, 122, 288, '#e8742b'), box(139, 6, 122, 288, '#1f9a94'), box(272, 6, 122, 288, '#5a63a8'),
      // outside
      p('M6 6H128V60H6Z', '#7a2a5a'), s('M20 60Q30 36 26 18', '#3a1a2a', 6), s('M26 18Q12 10 8 24M26 18Q40 6 50 20M26 18Q24 4 36 4M26 18Q14 2 8 8', '#2f8f5a', 5), c(100, 28, 11, '#ffd76a'),
      s('M139 20Q200 44 261 20', '#0f5a58', 2.500), repeat([[162, 34], [200, 40], [238, 34]], [e(0, 6, 13, 15, '#f2453a'), s('M-8-7H8M-8 19H8', C.goldLt, 4), s('M0 21V29', C.goldLt, 2.500)]), p('M272 6H394V60H272Z', '#2b335f'), s(range(15, i => `M${284 + (i % 8) * 14 + (i > 7 ? 7 : 0)} ${14 + (i / 8 | 0) * 22}l-5 14`).join(''), '#a9b8e6', 3), s('M333 6V60', C.white, 4), s('M272 60H394', C.white, 5),
      // the same match three times
      repeat(X.map(x => [x, 112]), [box(-52, -38, 104, 80, '#14181d'), box(-46, -32, 92, 68, '#4fae4a'), p('M-46-32H46V-14H-46Z', '#8fd0e6'), p('M-46 4H46V18H-46Z', '#62c05a'), s('M4-2V-26H40V-2', C.white, 3.500), s('M10-26V-2M16-26V-2M22-26V-2M28-26V-2M34-26V-2M4-20H40M4-14H40M4-8H40', C.white, 1), s('M-28 16Q-12-12 14-16', '#ffe57a', 2.500, 'stroke-dasharray="3 5"'), c(20, -16, 6.500, C.white), c(20, -16, 2.500, C.ink), s('M-34 6L-36 16-42 28M-36 16L-24 20M-34 6L-46 2M-34 6L-24-2', '#d3342c', 5), c(-33, -3, 5, C.skin2), K.rose(-36, -24, 5, C.red, C.greenDk)]),
      clip('M6 160H128V294H6ZM139 160H261V294H139ZM272 160H394V294H272Z', fan(40, 262, .95, '#f2c53d', C.skin3, '#1c1512', 1), fan(98, 262, .95, '#2f8f5a', C.skin3, '#1c1512', 1), fan(68, 304, 1.1, C.white, C.skin3, '#1c1512'), 
        fan(172, 262, .95, '#e85a8a', C.skin2, '#1c1512', 1), fan(230, 262, .95, '#f7e3b0', C.skin2, '#1c1512', 1), fan(200, 304, 1.1, '#f08a35', C.skin2, '#1c1512'), 
        fan(304, 262, .95, C.white, C.skin, '#b5652a', 1), fan(362, 262, .95, '#d3342c', C.skin, '#5a3018', 1), form('M276 300V268Q276 258 288 258H378Q390 258 390 268V300Z', '#8a3a4a', 'M340 250H400V310H340Z')), box(6, 288, 122, 6, '#8a3a14'), box(139, 288, 122, 6, '#0f5a58')]; } },

  { id: T + 'rugby',
    alt: 'Two red-headed brothers who look exactly alike, one in a green shirt and one in a purple one, lean back and tug at one huge egg-shaped ball between them. In front of each lies his own open rule book, one with curly lines and one with zigzags. Rugby posts stand behind.',
    look: 'Two brothers, one egg-shaped ball, two rule books: rugby union and rugby league.',
    draw: () => { const bro = (vest, trim) => S.athlete({ u: 1.25, vest, trim, hairC: '#c9562a', hair: 'short', sleeve: 1, shorts: C.white, cut: .7, legCut: 0, shoe: C.ink, neck: [-104, -128], hip: [-108, -62], head: [-100, -160], tilt: -8, armN: [[-102, -112], [-74, -88], [-42, -104]], armF: [[-98, -114], [-76, -112], [-44, -122]], legN: [[-112, -60], [-94, -32], [-72, -4]], legF: [[-104, -60], [-112, -30], [-122, -4]], handN: null, handF: null }), book = col => [p('M-34 0L0 6 34 0V-20L0-14-34-20Z', col), p('M-31-4Q-14-8 0 1Q14-8 31-4V-25Q14-30 0-20Q-14-30-31-25Z', C.white), s('M0-20V1', C.stone, 2)]; return [
      K.sky('#f2a23a', '#fbdc9a', { steps: 4, to: 200 }), K.land([[0, 170], [100, 156], [260, 166], [400, 152]], '#c96a2a'), posts(200, 200, 116, 180, C.white, 8), box(0, 196, 400, 104, '#6f8f3a'), p('M0 220H400V240H0ZM0 264H400V284H0Z', '#7f9f46'), repeat([[60, 278], [150, 212], [336, 276], [250, 214], [200, 290]], e(0, 0, 22, 4, '#7a5a34')),
      e(88, 262, 60, 7, C.ink, 'opacity=".25"'), e(312, 262, 60, 7, C.ink, 'opacity=".25"'), at(200, 258, 1.08, bro('#2f8f55', C.white)), at(200, 258, 1.08, bro('#7a3f9a', C.goldLt), { flip: true }),
      rugby(200, 134, 1.42, { col: '#a8522a' }), at(158, 140, .36, K.hand('grip')), at(242, 140, .36, K.hand('grip'), { flip: true }), p('M200 82L192 102 204 118 194 140 206 158 198 186 202 186 212 158 200 140 210 118 198 102 204 82Z', '#fff0c8'),
      at(150, 284, 1, book('#2f8f55'), s('M-24-14q6-8 10 0t10 0M7-12q5-8 9 0t9-2', '#2f8f55', 3.500)), at(250, 284, 1, book('#7a3f9a'), s('M-25-12l5-6 5 6 5-6 5 6M6-10l5-6 5 6 5-6 5 5', '#7a3f9a', 3.500))]; } },

  { id: T + 'six-nations',
    alt: 'Six coloured strips, each with a set of tall rugby posts. A ball bounces through them all in one long dotted line. The first four carry a rose, a shamrock, a thistle and a daffodil; then comes a strip of sea; the last two show the Eiffel Tower and the Leaning Tower of Pisa.',
    look: 'Four home teams, England, Ireland, Scotland and Wales, then a hop over the Channel to France and on to Italy.',
    draw: () => { const X = [31, 93, 155, 217, 307, 369], cols = ['#f3efe4', '#3fa35a', '#1f3563', '#d3342c', '#3a6fd0', '#7fc4ea']; return [X.map((x, i) => box(x - 31, 0, 62, 300, cols[i])), box(248, 0, 28, 300, '#1c8a96'), s(range(9, i => `M250 ${20 + i * 32}q6-8 12 0t12 0`).join(''), C.white, 3), 
      X.map((x, i) => box(x - 31, 236, 62, 64, i % 2 ? '#5fa047' : '#4b8a3a')), X.map((x, i) => posts(x, 262, 46, 170, i ? C.white : '#8b979c', 5)),
      emblem.rose(31, 212, 17), emblem.shamrock(93, 212, 17, '#e2f5d3'), emblem.thistle(155, 212, 19, '#cf95e6', '#7fc48a'), G.daffodil(217, 212, 18), 
      at(307, 236, 1.35, p('M0-64L4-36 15 0H6Q0-14-6 0H-15L-4-36ZM-9-22H9V-18H-9Z', '#f7e3b0')), at(367, 236, 1.3, p('M-10 0V-52H10V0Z', C.white), p('M-7-52V-60H7V-52Z', C.white), s('M-10-10H10M-10-20H10M-10-30H10M-10-40H10M-10-50H10', '#8b979c', 2.500), s('M-5 0V-50M0 0V-50M5 0V-50', '#c3cdd2', 1.500), { rot: 8 }),
      s('M4 122Q31-20 62 122Q93 0 124 122Q155 0 186 122Q217 0 240 122Q270-30 338 122Q360 60 372 60', C.ink, 7, 'opacity=".25"'), s('M4 122Q31-20 62 122Q93 0 124 122Q155 0 186 122Q217 0 240 122Q270-30 338 122Q360 60 372 60', '#ffd23f', 5, 'stroke-dasharray="1 9"'), rugby(364, 60, .74, { rot: -24, col: '#b5622f' }),
      repeat(X.map(x => [x, 286]), K.dots([[-20, 0], [0, 0], [20, 0]], '#e9b99a', 13) + K.dots([[-10, 10], [10, 10], [-30, 10], [30, 10]], '#8a5738', 13))]; } },

  { id: T + 'newmarket',
    alt: 'A grand crimson museum gallery with a red rope. An elderly grey racehorse with spectacles and a white beard leans right out of its gold picture frame. Beside it hang two jockeys’ jackets in a glass case, and a horseshoe and a cup stand on a plinth.',
    look: 'New market, old horses: the national horse racing museum is in Newmarket, Suffolk.',
    draw: () => [box(0, 0, 400, 300, '#8c1f38'), range(10, i => box(i * 40, 0, 20, 226, '#9c2a44')), box(0, 222, 400, 10, '#e8c98a'), box(0, 232, 400, 68, '#b5793f'), s('M0 254H400M0 280H400M80 232V254M240 254V280M330 232V254M140 280V300', '#96602e', 3),
      box(20, 14, 214, 200, C.goldDk), box(24, 18, 206, 192, C.gold), box(38, 32, 178, 164, '#7fc0cc'), p('M38 150Q90 130 140 146T216 140V196H38Z', '#5fa047'), s('M38 158H216M60 146V196M120 146V196M180 146V196', C.white, 4), s('M27 21H227V207', '#f7d374', 3),
      // the old horse
      form('M38 196V132C60 120 70 84 100 60L104 34 118 54 128 38 134 62C160 70 196 104 250 124C270 134 268 158 252 164C230 170 206 156 178 150C168 176 172 190 186 214H60Q46 214 38 196Z', '#b9c3c8', 'M30 220V170C80 180 120 150 140 118C170 140 220 150 270 146V180L190 220Z', '#46535c', .3), p('M104 48C82 56 56 92 44 130L40 164C58 160 60 140 72 134C70 116 84 112 88 100C92 84 104 74 112 60Z', C.white), e(250, 136, 4, 6, '#46535c'), s('M222 156Q240 158 256 152', '#46535c', 3.500), p('M196 158C206 160 226 166 244 164C240 184 226 204 210 208C214 190 200 178 196 158Z', C.white), 
      s('M150 92H176M134 84L112 72', C.goldDk, 4.500), c(144, 94, 16, '#e8f6f8', `stroke="${C.goldDk}" stroke-width="4.500"`), c(182, 108, 13, '#e8f6f8', `stroke="${C.goldDk}" stroke-width="4.500"`), c(147, 96, 5.500, C.ink), c(184, 110, 4.500, C.ink), s('M130 76Q142 66 156 74', C.white, 5),
      // case with silks
      box(266, 26, 118, 118, '#4a2a1c'), box(273, 33, 104, 104, '#f3e6c8'), at(300, 48, .58, shirt(0, 0, 1, '#f2c53d', p('M-6-2H6V88H-6Z', '#24476b'))), at(350, 48, .58, shirt(0, 0, 1, '#2f8f55', K.dots([[-12, 26], [12, 26], [0, 46], [-14, 64], [14, 64]], C.white, 14))), p('M286 122C286 106 314 106 314 122L324 124H286ZM336 122C336 106 364 106 364 122L374 124H336Z', '#24476b'),
      form('M288 278V204H362V278Z', '#f3e6c8', 'M336 200H370V280H336Z'), box(280, 196, 90, 12, C.white), box(280, 272, 90, 12, C.white), S.cup(342, 196, 46), s('M296 192C284 168 324 168 312 192', '#6b7678', 8),
      s('M60 296V246M200 296V246', C.goldDk, 7), c(60, 242, 7, C.gold), c(200, 242, 7, C.gold), s('M60 252Q130 292 200 252', '#e8522b', 7), s('M60 252Q30 280-6 276M200 252Q250 292 270 300', '#e8522b', 7)] },

  { id: T + 'golf',
    alt: 'A shepherd in medieval hood and tunic swings his crook at a pebble on a grassy cliff by a cold sea. The pebble flies towards a rabbit hole marked with a blue flag with a white diagonal cross. Sheep nibble the turf, and ruined cathedral towers stand behind.',
    look: 'Sheep-cropped grass, a stick and a pebble: Scotland in the 1400s. The ruins and St Andrew’s flag mark St Andrews, the home of golf.',
    draw: () => [K.sky('#a9c3cc', '#eef0dc', { steps: 4, to: 150 }), box(0, 130, 400, 60, '#5f93a5'), K.foam([[20, 146, 50], [130, 152, 40], [300, 144, 60], [230, 162, 34]], '#d3e6e8', 3),
      K.land([[0, 176], [70, 160], [180, 172], [290, 150], [400, 158]], '#7fa95a'), at(-56, 4, 1, form('M288 158V74L296 58 304 74V92Q318 100 332 92V74L340 58 348 74V160H334V128Q318 100 304 128V158Z', '#a59a8c', 'M298 50H304V160H298ZM342 50H352V162H342Z'), form('M362 160V120L372 112 380 126V160Z', '#a59a8c', 'M372 100H384V164H372Z'), p('M294 78h4v12h-4ZM338 78h4v12h-4Z', '#4a4a52')),
      K.land([[0, 214], [110, 196], [230, 214], [330, 196], [400, 202]], '#93bf62'), K.land([[0, 262], [140, 246], [280, 262], [400, 246]], '#7fae52'),
      F.sheep(180, 208, .32), F.sheep(232, 216, .36), F.sheep(30, 222, .38, { flip: true }),
      e(344, 236, 34, 11, '#5f8f42'), e(344, 234, 24, 7, '#2a2018'), s('M344 234V138', C.white, 5), F.saltire(344, 136, 52), at(384, 228, .7, p('M-14 0C-18-14-6-22 4-18C6-26 4-36 8-38C12-36 10-28 11-20C20-18 20-8 14-4V0Z', '#8a6a4a') + c(12, -13, 1.800, C.ink)),
      e(112, 284, 70, 8, C.ink, 'opacity=".25"'),
      S.athlete({ u: 1.35, neck: [104, 124], hip: [106, 196], head: [116, 96], vest: '#b5472f', sleeve: 2, shorts: '#b5472f', cut: .55, legCut: 2, legC: '#5a4a3a', shoe: '#3a2618', armF: [[106, 140], [142, 160], [150, 184]], armN: [[102, 140], [128, 166], [150, 190]], legN: [[102, 196], [82, 236], [80, 276]], legF: [[112, 196], [138, 234], [146, 274]], over: p('M-36 26C-54-20-44-58-8-58C16-58 24-46 22-34L6-34C-8-26-12 0-6 38C-4 52-30 54-44 48L-62 40Z', '#4a6b3f') }), form('M88 180L126 184L150 230Q112 242 68 226Z', '#b5472f', 'M112 176H160V250H124Z'), s('M87 184L127 187', '#5a3420', 7),
      s('M148 176L196 262Q202 274 214 270Q224 264 216 254', '#6b4027', 7), s('M232 262Q276 160 334 222', C.white, 4, 'stroke-dasharray="1 10"'), form('M286 188C292 180 304 182 306 190C306 200 290 202 286 188Z', '#e8eef0', 'M298 178H310V204H296Z'), s('M222 276l12 6M228 266l14 0', '#d9e8b4', 3)] },

  { id: T + 'open',
    alt: 'A small vintage car tows a caravan along a British cliff-top road, but the caravan is a whole golf green with a hole and a yellow flag, and a silver jug on the front. Far across the sea three more golf flags stay put beside a green statue with a torch.',
    look: 'Three majors stay in America. The fourth, the Open, travels round the coast to a different course each year.',
    draw: () => [K.sky('#2f7fd0', '#bfe3f5', { steps: 5, to: 150 }), K.cloud(250, 40, .8, C.white), c(350, 44, 20, '#ffe57a'), box(0, 134, 400, 80, '#1f5fa8'), K.foam([[150, 152, 50], [240, 168, 50], [330, 150, 50], [30, 176, 40]], '#a9d0f2', 3),
      p('M0 140Q60 122 134 142V146H0Z', '#7fa95a'), at(20, 134, .62, p('M-14 0L-12-34H12L14 0Z', '#5f7d78'), p('M-9-34C-10-56-8-70-5-80H6C9-66 10-50 9-34Z', '#4f9a8a'), c(0, -88, 7, '#4f9a8a'), p('M-9-94L-10-102-4-97 0-105 4-97 10-102 9-94Z', '#4f9a8a'), s('M6-78L16-104', '#4f9a8a', 6), F.flame(17, -108, 18)), s('M44 132V96M64 132V96M84 134V96', C.white, 3), p('M44 94L60 100 44 106ZM64 94L80 100 64 106ZM84 94L100 100 84 106Z', '#ff4a35'),
      p('M0 206C60 190 110 206 170 196S320 186 400 206V300H0Z', '#f3efe0'), p('M0 200C60 184 110 200 170 190S320 180 400 200V214C320 194 230 204 170 204S60 198 0 214Z', '#6cb04e'), s('M40 214L46 250M110 212L104 244M200 210L206 240M330 206L322 240M376 212L384 250', '#cfc9b4', 5), box(0, 262, 400, 38, '#4a5560'), s('M10 290H400', C.white, 3.500, 'stroke-dasharray="22 16"'),
      // trailer with the green
      form('M34 214H232L222 256H48Z', '#f3e3bd', 'M34 238H232V260H34Z'), box(34, 222, 198, 7, '#2f8f55'), form('M26 216C40 184 90 176 132 180C176 174 224 186 240 216Z', '#4fae4a', 'M150 160H250V220H140Z'), e(108, 200, 18, 5, '#1d2f38'), s('M108 200V96', C.white, 5), form('M110 94L164 110 110 128Z', '#ffd23f', 'M136 90H170V130H136Z'), c(158, 204, 7, C.white), s('M232 248H262', '#6b7678', 6), S.wheel(134, 262, 22, { spokes: 8, fill: '#e8eef0', w: 9 }),
      // jug on the front
      at(204, 190, .52, form('M-20 0H20L14-10C30-22 30-44 14-56L16-86H-16L-14-56C-30-44-30-22-14-10Z', '#dbe5ea', 'M4-90H40V4H4Z', '#5d7080', .5), p('M-16-86L-26-96-14-94H16V-86Z', '#aab9c2'), s('M14-80C36-84 38-50 20-44', '#aab9c2', 6)),
      // car
      form('M256 258V224Q258 214 272 214H288L302 186H346L358 214H380Q394 218 394 234V258Z', '#d3342c', 'M250 240H400V262H250Z'), p('M296 214L306 193H322V214ZM328 193H342L351 214H328Z', '#cfeaf5'), c(318, 206, 7, C.skin), p('M309 203Q318 190 327 203Z', '#5a4a2a'), c(390, 228, 5, '#ffe57a'), S.wheel(284, 262, 17, { spokes: 0, fill: '#e8eef0', w: 9 }), S.wheel(366, 262, 17, { spokes: 0, fill: '#e8eef0', w: 9 })] },

  { id: T + 'tennis-origin',
    alt: 'A Victorian lady in a high-collared plum dress and a little flowered hat puts down a glass of spa water with one hand and lifts a wooden tennis racket with the other. A white ball flies past; behind her a fountain plays in front of the pillars of a spa.',
    look: 'At Leamington Spa the visitors put down the water glass and picked up a racket: the first tennis club, 1872.',
    draw: () => [K.sky('#9fdcc4', '#eaf7e2', { steps: 4 }), box(0, 84, 400, 130, '#fbeed8'), box(0, 70, 400, 18, '#f3d9b8'), box(0, 88, 400, 5, '#d9b88c'), repeat(range(7, i => [20 + i * 62, 92]), form('M-10 0H10L8 122H-8Z', C.white, 'M2-4H14V130H2Z', '#a8743c') + box(-14, 0, 28, 7, C.white)), box(0, 212, 400, 88, '#5fb06a'), p('M0 240H400V262H0Z', '#70c07a'),
      s('M330 196Q306 140 296 188M330 196Q354 140 364 188M330 196V136', '#7fc4e0', 6), p('M288 192H372L352 216H308Z', '#dfe8ea'), p('M322 214H338L346 244H314Z', '#b9c6ca'), 
      s('M218 184L270 150', '#6b2450', 32), 
      F.bust(170, 156, 1.04, { c: '#8a2f66', down: 150, wide: 56, h: { hair: 'bob', hairC: '#8a4a22' } }), p('M150 144H190V166Q170 176 150 166Z', C.white), c(170, 172, 7, C.gold), s('M170 190V290', '#5f1c44', 4), K.dots(range(6, i => [170, 196 + i * 18]), C.goldLt, 7), c(170, 36, 19, '#8a4a22'), p('M118 62Q170 26 222 62Q170 50 118 62Z', '#f7e3b0'), p('M140 54C140 26 200 26 200 54Q170 44 140 54Z', '#f7e3b0'), repeat([[146, 46], [160, 41], [174, 40]], c(0, 0, 7, '#e85a8a') + c(0, 0, 2.500, C.goldLt)),
      racket(284, 42, 1.05, { rot: 14 }), F.arm([[218, 184], [270, 150], [266, 122]], '#6b2450', { w: 32, k: .85, pose: 'fist', cuff: C.white }),  c(340, 34, 13, C.white), s('M332 26Q340 34 336 45', '#c9cfc4', 2.500), s('M362 46l22 12M366 32l24 2', C.white, 4),
      box(0, 262, 118, 38, '#e3d3b0'), box(0, 256, 124, 11, C.white), form('M34 200H66L61 256H39Z', '#d6f1f7', 'M52 196H70V260H52Z'), p('M36 218H64L61 253H39Z', '#5fb6d6'), K.dots([[46, 232], [54, 240], [48, 246]], C.white, 4), e(50, 200, 16, 4, '#f3fbfd'), F.arm([[124, 186], [94, 232], [74, 234]], '#a34280', { w: 32, k: .8, pose: 'grip', cuff: C.white })] },

  { id: T + 'skiing',
    alt: 'A skier races down the back of a gigantic scrubbing brush whose stiff white bristles make the slope. A castle on a rock rises behind it, and in the distance stand five snowy mountains, each with its own little ski lift hut.',
    look: 'Skiing without snow: a long bristly brush of a slope outside Edinburgh. The five snowy peaks are Scotland’s five ski centres.',
    draw: () => { const y = x => 104 + x * .4; return [K.sky('#6a5fc0', '#f3c3d8', { steps: 5, to: 230 }), 
      repeat([[238, 180, .8], [274, 172, .95], [309, 184, .8], [343, 176, .95], [377, 188, .8]], [form('M-46 60L0-60 46 60Z', '#8f86cf', 'M0-60L50 60H8Z', '#3a2f7a', .35), p('M-15-20L0-60 15-20 8-28 1-16-7-27Z', C.white), p('M-6 8H6V0L0-6-6 0Z', '#e8522b')]), p('M0 210H400V300H0Z', '#5f9a5a'),
      rockCastle(66, 124, 1.15, { rock: '#3f3560', wall: '#f3dcc0', roof: '#6b5f8f' }), p('M0 122H138L176 220H0Z', '#3f3560'),
      // the brush
      s(range(46, i => { const x = -8 + i * 9; return `M${x} ${y(x) + 34}l4-34`; }).join(''), '#cfe6ee', 7), s(range(46, i => { const x = -4 + i * 9; return `M${x} ${y(x) + 34}l-2-34`; }).join(''), C.white, 5),
      form(`M-10 ${y(-10) + 28}L410 ${y(410) + 28}V${y(410) + 66}L-10 ${y(-10) + 66}Z`, '#d98a35', `M-10 ${y(-10) + 50}L410 ${y(410) + 50}V400H-10Z`, '#7a3a10', .4), box(0, 0, 0, 0, 'none'), p('M-10 166L410 334V300H-10Z', '#2f7a4a'), s(range(8, i => `M${20 + i * 40} ${y(20 + i * 40) + 41}h.1`).join(''), '#8a4a1c', 7),
      // skier
      at(160, y(160), 1, s('M-52-12L58 30Q66 34 70 26', '#24333c', 6), s('M-42-24L68 20Q76 22 78 14', '#3a4a55', 5), S.athlete({ u: 1.2, neck: [16, -92], hip: [-22, -52], head: [38, -108], tilt: 6, vest: '#e8322b', trim: '#ffd23f', sleeve: 2, shorts: '#24476b', cut: 1, legCut: 2, legC: '#24476b', shoe: '#ffd23f', footN: 20, footF: 20, legN: [[-22, -48], [18, -34], [-6, -4]], legF: [[-18, -50], [26, -30], [8, 0]], armN: [[14, -80], [26, -48], [54, -52]], armF: [[18, -82], [44, -62], [70, -66]], hair: null, glove: C.ink, over: p('M-34 10C-48-20-36-54-8-54C18-54 26-40 23-24L8-18C-8-14-12 4-14 16Z', '#ffd23f') + p('M4-18L24-20 26-4 8-2Z', '#24333c') }), s('M56-52L6-34M72-66L20-50', '#c3cdd2', 3.500), s('M-60-40H-92M-54-62H-80M-58-20H-84', C.white, 4))]; } },

  { id: T + 'boat-race',
    alt: 'Looking straight down on a green river. Two long narrow boats race side by side, each with eight rowers, eight oars and someone steering. One crew is in dark blue, the other in light blue. A stone bridge crowded with cheering people crosses at one side.',
    look: 'Dark blue against light blue, eight oars each: Oxford and Cambridge on the River Thames, seen from above a bridge.',
    draw: () => { const crew = (y, col, lt) => at(0, y, 1, p('M44-16C150-6 280-4 384 0C280 4 150 6 44 16Q30 0 44-16Z', '#1f6a5a', 'opacity=".5" transform="translate(4 10)"'), range(8, i => { const x = 108 + i * 29, d = i % 2 ? 1 : -1; return s(`M${x + 6} ${d * 4}L${x - 12} ${d * 56}`, '#e8d3a0', 3.500) + p(`M${x - 8} ${d * 46}L${x - 15} ${d * 44} ${x - 21} ${d * 64} ${x - 12} ${d * 66}Z`, col); }).join(''), form('M40 0C70-13 300-12 392 0C300 12 70 13 40 0Z', '#f3dcae', 'M30 2H400V20H30Z'),
        repeat(range(8, i => [108 + i * 29, 0]), [p('M-8-13Q2-15 6-9V9Q2 15-8 13Q-12 0-8-13Z', col), s('M2-10L12-3M2 10L12 3', C.skin, 5), c(-3, 0, 6.500, '#7a4a2b')]), p('M64-10Q76-12 78 0Q76 12 64 10Z', lt), c(72, 0, 7, col), K.foam([[346, -30, 30], [350, 28, 24]], '#d3f0e2', 3)); return [
      box(0, 0, 400, 300, '#2f9a80'), p('M0 40C80 30 160 56 240 42S360 30 400 40V72C320 62 240 88 160 74S60 64 0 76ZM0 230C80 220 160 246 240 232S360 220 400 230V262C320 252 240 278 160 264S60 254 0 266Z', '#45ae92'), p('M0 0H400V16C300 26 120 6 0 20Z', '#8fc25a'), p('M0 300H400V282C280 274 140 294 0 280Z', '#8fc25a'), repeat([[110, 6], [180, 4], [262, 8], [340, 4], [140, 296], [230, 298], [310, 294], [380, 298]], c(0, 0, 15, '#4f8f45') + c(-3, -3, 8, '#6fae58')),
      K.foam([[90, 150, 60], [190, 146, 50], [300, 152, 60]], '#8fd6bd', 3), crew(94, '#14306b', '#ffd23f'), crew(206, '#8fd8ec', '#ffd23f'),
      box(54, 0, 12, 300, '#1f6a5a', 'opacity=".5"'), form('M0 0H56V300H0Z', '#cbb893', 'M46 0H60V300H46Z'), s('M0 0V300M50 0V300', '#a8926a', 7), s(range(8, i => `M8 ${i * 40 + 12}H42`).join(''), '#b8a47c', 2),
      [['#d3342c', C.skin], ['#14306b', C.skin2], ['#8fd8ec', '#5a3018'], ['#ffd23f', C.skin3]].map(([col, h], k) => repeat(range(9, i => i).filter(i => i % 4 === k).map(i => [32, 18 + i * 33]), [s('M4-8L18-13M4 8L18 13', col, 5), e(0, 0, 8, 13, col), c(1, 0, 7, h)])),
      repeat(range(4, i => [12, 36 + i * 72]), [e(0, 0, 7, 12, '#7a4b9a'), c(1, 0, 6, '#3a2218')])]; } },
];
