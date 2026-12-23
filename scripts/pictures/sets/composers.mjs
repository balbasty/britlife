// Composers (contrast "composers"): each picture is a famous piece turned into a scene.
import * as K from '../kit.mjs';
import { limb } from '../props/sports.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const A = 'arts.', flagBlue = '#1f3f7d';
/** Quaver at 0,0 (note head). */
const note = (x, y, k, col, two) => at(x, y, k, two ? [e(-10, 0, 8, 6, col), e(18, -4, 8, 6, col), s('M-4-1V-34L24-38V-5', col, 4), p('M-6-36L26-41V-31L-6-26Z', col)] : [e(0, 0, 8, 6, col), s('M6-1V-34C10-24 20-24 18-12', col, 4)]);
const burst = (x, y, r, n, a, b) => range(n, i => { const t = Math.PI * 2 * i / n, u = [Math.cos(t), Math.sin(t)]; return `M${x + r * .28 * u[0]} ${y + r * .28 * u[1]}L${x + r * (i % 2 ? .72 : .95) * u[0]} ${y + r * (i % 2 ? .72 : .95) * u[1]}`; }).join('');

export default [
  { id: A + 'purcell', cue: 'Westminster Abbey organ', quiz: true,
    alt: 'A tiny organist in a long wig sits at the keys below a wall of towering gold organ pipes. Stone ribs fan out across the high church ceiling above.',
    look: 'Purcell’s pipes: a giant gold organ filling the stone roof of Westminster Abbey.',
    draw: () => { const pipe = (x, w, top, bot) => form(`M${x} ${top}H${x + w}V${bot - 14}L${x + w / 2} ${bot} ${x} ${bot - 14}Z`, C.gold, `M${x + w * .6} 0H${x + w}V300H${x + w * .6}Z`, C.goldDk, .8) + p(`M${x + w * .25} ${bot - 30}Q${x + w / 2} ${bot - 44} ${x + w * .75} ${bot - 30}L${x + w * .7} ${bot - 24}H${x + w * .3}Z`, C.brownDk) + s(`M${x + w * .22} ${top + 6}V${bot - 50}`, C.goldLt, 2.500);
      return [box(0, 0, 400, 300, '#7d8f9c'), p('M0 0H400V120C340 20 260 6 200 4 140 6 60 20 0 120Z', '#5f7180'), s('M200 0C140 10 60 40 0 130M200 0C170 14 130 40 110 90M200 0C230 14 270 40 290 90M200 0C260 10 340 40 400 130M200 0C120 0 40 10 0 40M200 0C280 0 360 10 400 40M200 0V40', '#c3ced4', 6), c(200, 4, 13, C.gold),
        [0, 340].map(x => [box(x, 100, 60, 200, '#93a4af'), p(K.arch(x + 12, 124, 36, 120), '#2f5f8f'), p(K.arch(x + 12, 124, 36, 60), '#c8405a'), s(`M${x + 30} 128V240M${x + 12} 184H${x + 48}`, '#4c5d6a', 4)]),
        form('M64 262V96H84V84H128V62H164V44H236V62H272V84H316V96H336V262Z', '#5a3322', 'M210 30H350V270H230Z'), 
        [[70, 16, 104, 206], [88, 17, 92, 200], [107, 18, 82, 194]].map(q => [pipe(...q), pipe(400 - q[0] - q[1], q[1], q[2], q[3])]), [[131, 19, 66, 200], [152, 20, 44, 208], [174, 24, 24, 214]].map(q => [pipe(...q), pipe(400 - q[0] - q[1], q[1], q[2], q[3])]),
        p('M64 206H336V218H64Z', C.gold), box(64, 218, 272, 50, '#6b4027'), p('M136 220H264L276 250H124Z', '#3a2014'), p('M146 224H254L258 232H142ZM140 236H260L264 245H136Z', C.white), s(range(14, i => `M${150 + i * 7.700} 225v5M${146 + i * 8.300} 237v5`).join(''), C.ink, 2.500),
        box(0, 262, 400, 38, '#4c5d6a'), p('M0 262H400V268H0Z', '#93a4af'), form('M160 276H240V286H160Z', '#3a2014', 'M200 270H250V290H200Z'), s('M168 286V300M232 286V300', '#3a2014', 6),
        limb([184, 230], [160, 246], 9, 6, '#a93527'), limb([216, 230], [240, 246], 9, 6, '#a93527'), form('M200 212C178 214 174 236 174 278H226C226 236 222 214 200 212Z', '#a93527', 'M204 200H240V290H208Z'), p('M200 176C180 176 178 194 180 206C174 216 178 232 186 234H214C222 232 226 216 220 206C222 194 220 176 200 176Z', '#4a2e20'), s('M188 190q6-6 12 0t12 0M184 206q8-6 16 0t16 0M186 222q7-6 14 0t14 0', '#7a5236', 3),
        note(92, 34, .8, C.goldLt), note(300, 30, .8, C.goldLt, true), note(36, 78, .7, C.goldLt, true), note(364, 82, .8, C.goldLt)]; } },

  { id: A + 'handel', cue: 'Water and fireworks', quiz: true,
    alt: 'Night on the Thames. One crowned king floats on a gold barge among blue waves with musicians beside him; above him two enormous orange and pink fireworks burst in the dark.',
    look: 'One king afloat, two fireworks above: Water Music for George the First, Fireworks for George the Second.',
    draw: () => [K.sky('#101738', '#2f3568', { to: 200 }), s(burst(120, 82, 82, 20), '#f7913a', 6), s(burst(120, 82, 50, 14), C.goldLt, 5), s(burst(290, 76, 78, 20), '#f0608c', 6), s(burst(290, 76, 46, 14), '#ffd0dc', 5), c(120, 82, 9, C.white), c(290, 76, 9, C.white), K.dots(range(6, i => { const a = i * Math.PI / 3 + .3; return [120 + 88 * Math.cos(a), 82 + 78 * Math.sin(a)]; }), C.goldLt, 7), K.dots(range(6, i => { const a = i * Math.PI / 3 + .3; return [290 + 84 * Math.cos(a), 76 + 74 * Math.sin(a)]; }), '#f7a8bf', 7),
      s('M120 172Q126 130 120 92M290 172Q284 130 290 86', '#ffe7b0', 2.500, 'stroke-dasharray="2 7"'),
      p('M0 190H30V170H50V184H90V176H120V190H180V150C184 136 206 136 210 150V190H260V178H300V186H340V168H356V190H400V220H0Z', '#1a1f40'), p('M195 122h3v20h-3Z', '#1a1f40'),
      box(0, 204, 400, 96, '#1f4f86'), p('M60 204H180L150 240 170 260H70L96 236Z', '#f7913a', 'opacity=".35"'), p('M236 204H350L322 236 344 260H240L266 236Z', '#f0608c', 'opacity=".35"'),
      // barge
      form('M52 226C44 214 40 200 48 190C58 188 62 200 72 214H320C334 212 344 196 358 188C364 204 354 236 330 258H92C74 252 60 240 52 226Z', C.gold, 'M40 236H370V262H40Z', C.goldDk, .8), s('M74 226H326', C.red, 6), K.dots(range(9, i => [92 + i * 27, 243]), C.redDk, 10),
      // canopy and king
      p('M150 214V152H156V214ZM246 214V152H252V214Z', C.goldLt), form('M138 154C150 128 180 122 201 118C222 122 252 128 264 154L250 162 238 154 226 162 214 154 201 162 188 154 176 162 164 154 152 162Z', C.red, 'M206 110H270V170H206Z'), c(201, 116, 6, C.goldLt),
      form('M201 184C180 184 172 196 170 218H232C230 196 222 184 201 184Z', '#6d2f7a', 'M206 180H240V220H206Z'), p('M192 184H210L206 218H196Z', C.white), at(201, 172, .3, K.head({ hair: 'periwig', hairC: '#efe9da', neck: false })), K.crown('arched', 201, 160, 26),
      // players
      K.person(94, 222, 60, { dress: 'coat', c: '#2f7f86', hat: 'wig', hatC: C.white, arms: [[[8, -74], [22, -76]]] }), s('M88 176L124 166', '#c9803a', 5), K.person(126, 222, 58, { dress: 'coat', c: '#2f7f86', hat: 'wig', hatC: C.white }), e(128, 200, 9, 13, '#c9803a'), s('M128 186V172', '#5a3322', 3),
      K.person(280, 222, 58, { dress: 'coat', c: '#2f7f86', hat: 'wig', hatC: C.white, arms: [[[8, -74], [16, -82]]] }), s('M286 172L312 166', C.goldLt, 4), p('M308 158L322 156 320 174 310 172Z', C.goldLt),
      p('M0 252C24 236 44 236 60 252S100 268 120 252 164 236 184 252 224 268 246 252 290 236 310 252 350 268 372 252 394 244 400 246V300H0Z', '#3f8fd0'), p('M0 274C24 258 44 258 60 274S100 290 120 274 164 258 184 274 224 290 246 274 290 258 310 274 350 290 372 274 394 266 400 268V300H0Z', '#7cc4ea'), s('M10 244q14-10 28 0M130 246q20-12 40 0M260 246q18-12 36 0M352 256q14 6 26-6', C.white, 4)] },

  { id: A + 'holst', cue: 'Belt of planets', quiz: true,
    alt: 'A conductor in black tails, seen from the chest down against starry space, wears a wide leather belt hung with seven coloured planets. A huge striped one is the buckle and one has rings.',
    look: 'Holst holsters The Planets round his waist: seven pieces, with big stripy Jupiter for a buckle.',
    draw: () => { const ball = (x, y, r, col, dk, ...x2) => [form(`M${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}Z`, col, `M${x + r * .2} ${y - r}H${x + r}V${y + r}H${x - r * .5}Q${x + r * .8} ${y + r * .3} ${x + r * .2} ${y - r}Z`, dk, .7), x2];
      return [box(0, 0, 400, 300, '#2a1650'), c(200, 170, 230, '#3b2069'), c(200, 170, 160, '#54308a'), K.dots([[30, 40], [70, 90], [20, 150], [54, 200], [350, 50], [380, 110], [330, 140], [372, 190], [24, 260], [380, 266], [60, 22], [316, 20]], C.white, 4), K.dots([[46, 120], [360, 80], [340, 230], [90, 40]], C.goldLt, 6),
        // tails, shirt
        limb([116, 60], [66, 110], 30, 22, '#16151f'), limb([66, 110], [52, 40], 20, 15, '#16151f'), s('M52 36L53 26', C.white, 24), at(54, 18, .72, K.hand('grip'), { rot: -80 }), s('M60 -8L98-40', C.white, 5), s('M58 6L110 -20', C.white, 4),
        limb([284, 60], [338, 116], 30, 22, '#16151f'), limb([338, 116], [312, 164], 20, 15, '#16151f'), s('M312 162L308 170', C.white, 24), at(306, 172, .8, K.hand('fist'), { flip: true, rot: -40 }),
        form('M200 0H120C106 40 108 120 116 190L98 300H302L284 190C292 120 294 40 280 0Z', '#16151f', 'M250 0H310V300H262Z', '#000000', .5), p('M156 0H244L224 160H176Z', C.white), p('M200 0H244L224 160H200Z', '#d9dfe4'), p('M176 120H224L236 178H164Z', C.white), K.dots([[200, 40], [200, 74], [200, 108]], C.gold, 8), p('M170 0L200 12 230 0V22L200 14 170 22Z', C.white), p('M156 0L176 160 140 60ZM244 0L224 160 260 60Z', '#3a3650'),
        p('M176 210H224L214 300H186Z', '#26233a'),
        // belt
        form('M94 178Q200 214 306 178V212Q200 250 94 212Z', '#a8632c', 'M80 206Q200 240 320 206V260H80Z'), s('M96 185Q200 221 304 185M96 206Q200 243 304 206', C.goldLt, 2.500, 'stroke-dasharray="5 6"'),
        // the planets
        ball(200, 218, 44, '#e8b878', '#8a4a22'), clip('M244 218A44 44 0 1 1 156 218A44 44 0 1 1 244 218Z', s('M150 196Q200 206 250 196M150 230Q200 240 250 230', '#b86a34', 9), s('M150 212Q200 222 250 212M156 248Q200 256 250 248', '#f7e2b8', 6), e(222, 232, 11, 7, '#c0432a')),
        s('M112 206V216M144 214V226M256 214V226M288 206V216M88 200V206M314 200V206', '#5a3218', 6),
        ball(136, 240, 21, '#d9482e', '#6b1a16'), ball(98, 234, 17, '#f2d79a', '#a8763a'), ball(68, 208, 12, '#a8a4a0', '#55525a'), ball(266, 240, 20, '#e0b04c', '#8a5a1c'), s('M236 250Q270 252 298 226', '#f7e2b8', 6), ball(306, 236, 17, '#7fd8dc', '#2f7f86'), ball(338, 210, 15, '#3f6fe0', '#1c2f7a')]; } },

  { id: A + 'elgar', cue: 'Last Night flags', quiz: true,
    alt: 'A gentleman with a colossal curling moustache conducts above a sea of waving red, white and blue flags in a round red concert hall.',
    look: 'A big moustache and a thousand flags swaying: ElGar, Land of Hope and Glory at the Last Night of the Proms.',
    draw: () => { const flags = [[24, 214, -8], [82, 226, 6], [142, 236, -6], [258, 236, 8], [318, 226, -8], [376, 214, 6], [50, 262, 6], [114, 272, -8], [180, 276, 5], [236, 276, -6], [292, 272, 8], [350, 262, -6]];
      return [box(0, 0, 400, 300, '#a32430'), p('M0 0H400V40C300 80 100 80 0 40Z', '#7a1626'), s('M0 40C100 80 300 80 400 40', C.gold, 6), range(9, i => { const x = 6 + i * 45, y = 84 + Math.sin((i + .5) / 9 * Math.PI) * 26; return i > 2 && i < 6 ? '' : [p(K.arch(x, y, 34, 56), '#5f0f1c'), p(`M${x - 3} ${y + 46}H${x + 37}V${y + 58}H${x - 3}Z`, C.gold), K.dots([[x + 10, y + 38], [x + 24, y + 38]], '#e9b99a', 11)]; }),
        c(200, 110, 104, '#e5a52f', 'opacity=".25"'),
        // the composer
        limb([134, 220], [88, 190], 26, 19, '#1b1d2b'), limb([88, 190], [84, 120], 18, 13, '#1b1d2b'), s('M84 118V108', C.white, 20), at(84, 104, .62, K.hand('grip'), { rot: -90 }), s('M76 90L46 30', C.white, 5),
        limb([266, 220], [312, 190], 26, 19, '#1b1d2b'), limb([312, 190], [318, 130], 18, 13, '#1b1d2b'), s('M318 128V118', C.white, 20), at(318, 114, .7, K.hand('open'), { rot: -86 }),
        form('M200 176C140 178 118 200 112 300H288C282 200 260 178 200 176Z', '#1b1d2b', 'M210 170H300V300H222Z', '#000000', .4), p('M172 176H228L212 250H188Z', C.white), p('M178 186L200 194 222 186V208L200 198 178 208Z', C.white, 'stroke="#c3ced4" stroke-width="2"'),
        at(200, 110, 1.400, K.head({ hair: 'short', hairC: '#6b6058', eyes: 'open', old: false, neck: true })), form('M200 128C184 112 164 122 148 134C134 144 118 138 112 124C104 148 122 168 148 164C170 162 188 156 200 146C212 156 230 162 252 164C278 168 296 148 288 124C282 138 266 144 252 134C236 122 216 112 200 128Z', '#5a4a3e', 'M200 100H300V180H200Z'), s('M190 132C176 128 164 134 152 144M210 132C224 128 236 134 248 144', '#8a7562', 4),
        // flags
        K.repeat(flags.map(([x, y, r]) => [x, y, 1, ` rotate(${r})`]), [s('M-24-22V52', '#f0dfb8', 4), form('M-22-22C-8-30 6-14 26-22V12C6 20-8 4-22 12Z', flagBlue, 'M4-40H40V30H4Z', C.ink, .15), s('M-21-21L25 11M25-20L-21 11', C.white, 6), s('M2-24V12M-22-5C-8-13 6 3 26-5', C.white, 11), s('M2-22V9M-20-5C-8-13 6 3 25-5', C.red, 5.500)])]; } },

  { id: A + 'vaughan-williams', cue: 'Folk songs, wild flowers', quiz: true,
    alt: 'A big upturned black top hat stands in a sunny meadow, brimming with wild flowers. Black musical notes and a singing lark rise out of it into the pale sky. An old countryman sings by a gate.',
    look: 'Country songs gathered like wild flowers in a concert-goer’s hat, with a lark going up.',
    draw: () => [K.sky('#a9dcec', '#f3f6da', { to: 200 }), K.cloud(66, 50, .9, C.white), K.cloud(350, 92, .8, C.white), p('M0 190C80 160 160 180 240 166C310 154 360 166 400 158V300H0Z', '#a9cf6a'), p('M0 224C100 204 260 222 400 206V300H0Z', '#7fb44f'), K.oak(376, 176, .5, '#5c8f45'), K.oak(340, 172, .36, '#5c8f45'),
      s('M12 246V188M78 242V186M12 200L78 196M12 214L78 210M12 228L78 224M14 230L76 196', '#8a5a33', 6),
      K.person(104, 254, 92, { dress: 'coat', c: '#b5723a', c2: '#e9d8b0', legs: '#5a4a3a', hair: '#d9d4c6', hat: 'wide', hatC: '#c9a24e', arms: [[[8, -74], [26, -80], [40, -96]], [[-8, -74], [-18, -54], [-8, -44]]] }), 
      e(256, 284, 90, 10, '#3f6b2f'),
      // flowers behind the brim
      s('M206 176L190 122M228 172L222 104M256 172V92M284 172L292 108M306 176L324 128M240 172L238 130M274 172L276 130', '#3f7a35', 5), p('M206 172C190 170 180 160 178 148C194 150 206 160 206 172ZM310 172C326 170 336 160 338 148C322 150 310 160 310 172Z', '#3f7a35'),
      at(256, 86, 1, K.repeat(range(8, i => [0, 0, 1, ` rotate(${i * 45})`]), e(0, -15, 6, 12, C.white)), c(0, 0, 9, C.gold)), at(324, 124, .85, K.repeat(range(8, i => [0, 0, 1, ` rotate(${i * 45})`]), e(0, -15, 6, 12, C.white)), c(0, 0, 9, C.gold)),
      K.repeat([[190, 116], [276, 132, .85]], [p('M-20-4C-22-24-4-26 0-14C4-26 22-24 20-4C18 14 6 18 0 18C-6 18-18 14-20-4Z', '#e0402f'), c(0, 0, 6, C.ink)]), K.repeat([[222, 100], [292, 102, 1.100], [240, 132, .8]], [K.repeat(range(6, i => [0, 0, 1, ` rotate(${i * 60})`]), p('M-6-6L-8-20-3-16 0-22 3-16 8-20 6-6Z', '#4f6fd8')), c(0, 0, 6, '#2c3f8f')]),
      s('M340 172C352 150 350 134 344 118', '#3f7a35', 4), K.dots([[344, 116], [350, 124], [340, 126], [352, 134], [343, 136], [352, 145]], '#c87fd0', 9),
      // the hat, upside down
      form('M200 184H312C308 214 304 250 308 280C290 288 222 288 204 280C208 250 204 214 200 184Z', '#1d1f2b', 'M268 170H330V300H262Z', '#000000', .5), p('M202 196Q256 210 310 196L308 218Q256 232 204 218Z', '#a93527'), form('M172 170C190 188 322 188 340 170C352 184 330 200 256 200C182 200 160 184 172 170Z', '#2c2f40', 'M262 160H360V210H262Z', '#000000', .4),
      // notes and lark
      note(178, 74, .8, C.ink), note(214, 52, .9, C.ink, true), note(300, 58, .9, C.ink), note(268, 34, .8, C.ink, true), note(346, 80, .7, C.ink, true),
      at(340, 34, 1.200, p('M-24 2C-14-8 0-8 10-6C14-14 24-14 26-6L34-3 26 0C22 10 8 14-4 10L-22 14-18 6Z', '#9a6a3a'), p('M-6-4C-14-20-10-34 2-40C6-26 10-16 8-4Z', '#7a4a2b'), p('M2 8C10 10 20 6 24-1C14 0 6 2 2 8Z', '#f3e4c4'), c(22, -7, 1.800, C.ink)),
      s('M20 284l3-14 4 14M60 292l3-14 4 14M150 290l3-14 4 14M360 288l3-14 4 14M386 270l3-12 3 12', '#4f8a3a', 3), K.dots([[40, 274], [128, 282], [376, 250], [16, 262], [352, 266]], '#e0402f', 9)] },

  { id: A + 'walton', cue: 'Belshazzar’s royal feast', quiz: true,
    alt: 'At a dark banquet table a startled king in a turban and gold robe spills his cup and turns to a glowing hand that writes musical notes on the wall. Two royal crowns sit among the golden dishes.',
    look: 'Rembrandt’s Belshazzar’s Feast, but the hand writes music. Two crowns for his two coronation marches.',
    draw: () => [box(0, 0, 400, 300, '#2b1a14'), c(300, 74, 150, '#4a2f1a'), c(300, 74, 112, '#7a5522'), c(300, 74, 78, '#c99a3a'), 
      s('M232 36H372M232 50H372M232 64H372M232 78H372M232 92H372', '#8a5f22', 2), note(232, 62, .72, C.white, true), note(268, 90, .72, C.white), note(292, 66, .72, C.white, true),
      K.cloud(400, 128, .8, '#6b4c2c'), limb([412, 124], [378, 98], 24, 16, C.white, '#b79ac0'), at(374, 95, 1, K.hand('grip', { skin: '#fbe3bd', dk: '#d9a45c' }), { flip: true, rot: 24 }), s('M352 76L334 60', C.goldLt, 6), 
      // king
      form('M150 134C104 134 74 164 62 226L56 262H244L240 214C234 164 200 134 150 134Z', '#c9973a', 'M50 200C100 190 140 240 170 270H50ZM178 120H260V270H200Z', '#4a2a12', .45), p('M108 146C120 180 160 196 206 160L214 176C170 214 116 204 92 156Z', C.gold), K.dots([[104, 164], [122, 180], [146, 190], [170, 187], [192, 176], [208, 166]], C.red, 9), s('M150 200V256M126 206L118 256M176 206L186 256', '#f0cf7a', 4),
      limb([206, 164], [262, 150], 25, 19, '#d9a745', '#4a2a12', { shade: .4 }), limb([262, 150], [290, 124], 17, 11, C.white, '#9c8a5a'), at(290, 122, .7, K.hand('palm'), { rot: -20 }),
      limb([94, 168], [56, 214], 24, 18, '#b5832f', '#4a2a12', { shade: .4 }), limb([56, 214], [96, 240], 15, 11, C.white, '#9c8a5a'),
      at(164, 104, .86, K.profile(), p('M-30 12C-36 26-26 56 0 62C18 60 28 44 24 30C20 22 8 30 0 22C-8 14-12 4-16-8Z', '#6b5038'), s('M10 24Q20 18 27 24', '#6b5038', 5), c(14, -9, 6, C.white), c(16, -8, 3, C.ink)),
      form('M118 88C104 62 126 40 160 42C194 40 212 60 200 84C180 72 142 74 118 88Z', '#f1ead6', 'M168 30H220V94H178Z', '#6a5a4a', .3), s('M120 78C140 62 178 58 202 72M126 62C146 50 176 48 198 58', '#c9b98a', 4), K.crown('saxon', 158, 48, 44), p('M194 48C204 24 218 22 226 30C216 36 208 46 200 58Z', '#b9d3e2'),
      // table
      p('M0 244H400V300H0Z', '#5f1d26'), p('M0 244H400V254H0Z', '#93323a'), p('M40 254L80 300H120L70 254ZM250 254L270 300H310L290 254Z', '#7a2832'),
      at(104, 222, 1, form('M-14-16H18L10 4H-6Z', C.gold, 'M4-20H30V10H4Z', C.goldDk, .6), s('M2 4V14', C.goldDk, 5), { rot: 62 }), p('M118 226C140 232 134 246 152 250C168 254 160 262 176 266L120 262Z', '#c8203a'), c(98, 236, 7, C.skin),
      p('M8 244H92L80 262H20Z', C.gold), p('M50 244H92L80 262H50Z', C.goldDk), [[26, 236, '#8a2f5f'], [42, 232, '#6f9a3a'], [58, 236, '#8a2f5f'], [72, 237, '#d9743a'], [50, 222, '#8a2f5f'], [36, 222, '#d9743a']].map(([x, y, f]) => c(x, y, 9.500, f)),
      p('M186 266H392L380 276H198Z', C.gold), K.crown('arched', 238, 262, 74, { cap: '#5c3f7c' }), K.crown('arched', 334, 262, 74, { cap: C.red, gem: C.teal })] },

  { id: A + 'britten', cue: 'Operas of the sea', quiz: true,
    alt: 'A giant violin floats like a boat on a cold grey-green sea, its bow for an oar. An old fisherman in yellow oilskins and a young sailor in blue and white stand in it and sing. Fishermen’s huts line the shingle beach.',
    look: 'Peter the fisherman and Billy the sailor singing in a violin boat, off the beach at Aldeburgh.',
    draw: () => [K.sky('#8fa9ae', '#dfe4d6', { to: 180 }), K.cloud(90, 44, 1.100, '#c9d3d0'), K.cloud(320, 62, 1.300, '#c9d3d0'), box(0, 150, 400, 150, '#4f7f86'),
      p('M214 156C280 144 350 146 400 140V166H214Z', '#c9a878'), [[270, 22, '#2b3236'], [300, 20, '#a8432f'], [330, 24, '#2b3236'], [364, 20, '#3f6b7a']].map(([x, h, f]) => [box(x, 148 - h, 20, h, f), p(`M${x - 3} ${148 - h}L${x + 10} ${134 - h} ${x + 23} ${148 - h}Z`, '#1d2226'), box(x + 7, 136, 7, 12, '#e8c878')]),
      s('M40 96q10-12 20 0q10-12 20 0M150 70q8-10 16 0q8-10 16 0M330 104q8-10 16 0q8-10 16 0M230 40q8-10 16 0q8-10 16 0', C.white, 5),
      p('M0 182C40 166 70 190 110 180S190 166 230 182 320 170 400 184V300H0Z', '#3a6870'), K.foam([[10, 168, 50], [140, 164, 40], [330, 176, 60]], '#cfe0dc', 3),
      // violin boat, scroll to the right
      e(170, 262, 160, 12, '#1f4249', 'opacity=".7"'),
      s('M300 214L372 178', '#2a1a14', 15), s('M368 180C384 170 394 182 386 192C380 198 372 192 376 186', '#6b3218', 8), s('M350 178L342 164M362 174L354 160M356 196L364 208M368 190L376 202', '#2a1a14', 5),
      form('M28 224C24 196 60 184 96 192C120 198 136 212 160 206C182 194 214 178 250 184C286 190 310 208 306 230C300 262 262 276 224 268C198 264 182 250 162 252C140 256 118 272 86 268C54 264 32 250 28 224Z', '#c4682a', 'M20 232C100 250 220 250 320 220V290H20Z', '#4a1f10', .5), s('M36 224C34 202 62 192 94 199C118 206 138 220 162 213C184 202 214 186 248 192C278 198 300 212 298 226', '#f0a85a', 4), s('M112 222C104 214 96 220 102 228S96 244 88 236M214 212C206 204 198 210 204 218S198 234 190 226', '#2a1a14', 4.500), p('M52 212L300 206 302 220 54 230Z', '#2a1a14', 'opacity=".0"'), s('M46 230L150 226 310 212 372 180', '#f3ead6', 2), s('M46 238L150 233 310 218', '#f3ead6', 2), p('M36 222H62L58 246H40Z', '#2a1a14'),
      // Peter
      form('M96 116C74 118 66 138 64 164L58 218H140L132 164C130 138 120 118 96 116Z', '#e8b52c', 'M102 110H150V220H108Z', '#7a4a10', .4), s('M96 130V214', '#a87414', 3), at(96, 92, .58, K.head({ hair: 'short', hairC: '#c9c4b8', beard: 'full', neck: false }), e(2, 28, 7, 7, '#5a1a1a'), p('M-52-14C-40-26-34-60 0-60C34-60 40-26 52-14C36-10 20-26 0-26C-20-26-36-10-52-14Z', '#e8b52c'), p('M4-60C34-60 40-26 52-14C36-10 20-26 4-26Z', '#a87414')),
      limb([72, 140], [40, 158], 12, 9, '#e8b52c'), limb([40, 158], [26, 128], 9, 7, '#e8b52c'), at(26, 126, .42, K.hand('open'), { rot: -100 }), limb([120, 140], [142, 176], 12, 9, '#cf9a1e'), limb([142, 176], [170, 164], 9, 7, '#cf9a1e'),
      // the bow as oar
      s('M176 128L128 296', '#5a3218', 6), s('M186 132L138 296', '#f3ead6', 2.500), c(171, 163, 7, C.skin),
      // Billy
      form('M238 128C218 130 212 146 212 166L208 210H268L264 166C264 146 258 130 238 128Z', C.white, 'M242 120H280V214H246Z', C.navy, .22), p('M214 128L238 160 262 128 252 122H224Z', C.navy), p('M224 122L238 142 252 122Z', C.skin), s('M218 178H258M216 192H260', C.navy, 4),
      at(238, 102, .56, K.head({ hair: 'short', hairC: '#e0b55a', neck: false }), e(0, 27, 7, 8, '#5a1a1a'), p('M-36-28C-46-52-20-62 0-62C22-62 46-52 36-28C20-36-20-36-36-28Z', C.white), p('M-37-24C-20-36 20-36 37-24L35-34C20-44-20-44-35-34Z', C.navy)),
      limb([258, 146], [288, 136], 10, 8, C.white, C.navy), limb([288, 136], [306, 108], 7, 5, C.skin, C.skinDk), at(306, 106, .42, K.hand('open'), { rot: -66 }), limb([218, 146], [200, 170], 10, 8, C.white, C.navy), limb([200, 170], [180, 158], 7, 5, C.skin, C.skinDk),
      note(144, 60, .7, C.navy, true), note(196, 44, .7, C.navy), note(282, 62, .7, C.navy, true),
      p('M0 268C40 250 70 276 110 264S190 250 230 268 320 256 400 270V300H0Z', '#6f9fa2'), p('M0 284C40 268 70 292 110 280S190 268 230 284 320 272 400 286V300H0Z', '#8fbcbc')] },

  { id: A + 'gilbert-sullivan', cue: 'Comic ships to Japan', quiz: true,
    alt: 'A tubby navy ship with a frilly white apron for a sail is chased by a pirate ship with a skull and crossbones, both heading for a snow-topped mountain under a big red sun.',
    look: 'HMS Pinafore with a pinafore for a sail, the Pirates of Penzance behind it, and the Mikado’s Japan ahead.',
    draw: () => [K.sky('#f7a8a0', '#fde6cf', { to: 220 }), c(306, 62, 46, '#d92f2f'), p('M190 206C262 180 300 116 322 90H358C376 112 388 130 400 142V210Z', '#4f6fa3'), p('M312 90H348C356 100 364 114 370 124L358 118 350 132 338 116 328 134 316 118 302 130 292 124C300 112 306 100 312 90Z', C.white, 'transform="translate(10 0)"'), s('M210 70H270M190 82H250M376 118H400', C.white, 5, 'opacity=".8"'),
      box(0, 202, 400, 98, '#2f8f9f'), 
      // pirates behind
      at(66, 220, .84, s('M0-20V-160M-40-20V-116', '#2a1a14', 6), p('M-34-146Q0-136 38-146Q46-100 36-66Q0-76-36-66Q-26-104-34-146Z', '#26222c'), c(0, -114, 14, C.white), p('M-8-106H8V-94H-8Z', C.white), c(-5, -114, 4, '#26222c'), c(5, -114, 4, '#26222c'), s('M-22-90L22-78M22-90L-22-78', C.white, 5), p('M-64-112Q-40-104-20-112L-24-56Q-42-62-62-56Z', '#8c2a24'), p('M0-160L30-152 0-142Z', '#26222c'),
        form('M-88-48L-58-42V-28H44L60-40 86-38C78-12 66 4 54 8H-58C-76-2-88-22-88-48Z', '#6b3a22', 'M-100-14H100V12H-100Z'), s('M-78-26H72', C.gold, 3.500), K.dots([[-50, -14], [-24, -14], [2, -14], [28, -14]], '#26222c', 12)),
      K.person(104, 202, 46, { dress: 'coat', c: '#8c2a24', c2: C.white, hat: 'tricorn', arms: [[[8, -74], [24, -90]]] }), s('M115 160L128 134', C.snow, 4), 
      // HMS Pinafore
      at(212, 244, 1, s('M0-20V-186', '#5a3322', 7), s('M-46-168H46', '#5a3322', 5),
        form('M-22-160C-22-146-10-138 0-138C10-138 22-146 22-160L30-160 28-126 50-52C30-42-30-42-50-52L-28-126-30-160Z', C.white, 'M4-170H60V-30H4Z', '#3f6fa3', .2), s('M-28-128H28', '#e0608c', 9), s('M-49-53q6 12 12.500 0t12.500 0 12.500 0 12.500 0 12.500 0 12.500 0 12.500 0 12.500 0', '#e0608c', 5), p('M-24-104H24L20-78Q0-70-20-78Z', '#f7c3d3'), p('M28-130C46-140 56-128 46-120 60-116 52-104 40-110L28-124Z', '#e0608c'), s('M-28-162Q-36-150-29-134M28-162Q36-150 29-134', '#e0608c', 5),
        p('M0-186h34v20H0Z', C.navy), s('M2-185L32-167M32-185L2-167M17-186V-166M0-176H34', C.white, 3.500),
        form('M-98-58C-98-40-94-36-76-36H72C90-38 96-52 112-58C112-18 88 14 52 18H-56C-88 12-100-20-98-58Z', C.navy, 'M-110-8H120V22H-110Z', '#000000', .35), p('M-94-30H98L92-16H-90Z', C.white), K.dots(range(7, i => [-72 + i * 25, -23]), C.navy, 9), s('M-96-56H-66', C.gold, 6)),
      // captain on deck
      K.person(276, 210, 66, { dress: 'coat', c: '#2f4f9f', c2: C.white, legs: C.white, hat: 'tricorn', hatC: C.ink, arms: [[[8, -74], [22, -70], [16, -90]]] }), s('M286 152L306 146', C.gold, 6), K.person(142, 208, 50, { dress: 'suit', c: C.white, c2: C.navy, legs: C.navy, hat: 'cap', hatC: C.white, arms: [[[8, -76], [22, -92]], [[-8, -76], [-22, -92]]] }),
      // print-like waves
      p('M0 250C16 226 40 226 48 244C40 238 32 242 32 250C60 262 76 226 100 230C116 232 118 246 110 250C106 242 98 244 98 250C130 268 150 234 176 238C190 240 192 252 184 258C200 274 236 244 262 248C276 250 276 262 268 266C290 276 316 244 342 248C358 250 358 264 350 268C370 272 388 254 400 250V300H0Z', '#1c5f7a'), s('M0 250C16 226 40 226 48 244M100 230C116 232 118 246 110 250M66 246C80 232 90 229 100 230M176 238C190 240 192 252 184 258M142 254C156 240 164 237 176 238M262 248C276 250 276 262 268 266M228 262C244 250 252 247 262 248M342 248C358 250 358 264 350 268M306 264C322 250 332 247 342 248', C.white, 6), s('M20 280q16-10 32 0t32 0M150 284q16-10 32 0t32 0M290 286q16-10 32 0t32 0', '#7fc4cf', 4)] },

  { id: A + 'lloyd-webber', cue: 'Web of hit musicals', quiz: true,
    alt: 'A silver spider’s web stretches across a dark stage between green curtains. Caught in it are a black cat with yellow eyes, a white half-mask with a red rose, and a bright gold star.',
    look: 'Lloyd Webber’s web has caught a cat, a phantom’s mask and a superstar: Cats, Phantom, Jesus Christ Superstar.',
    draw: () => { const cx = 200, cy = 140, n = 12, pt = (i, r) => { const a = i * Math.PI * 2 / n + .13; return [cx + r * 1.250 * Math.cos(a), cy + r * Math.sin(a)]; };
      return [box(0, 0, 400, 300, '#0f1720'), c(200, 140, 170, '#1b2c36'), c(200, 140, 120, '#29424c'), box(0, 262, 400, 38, '#5a3322'), p('M0 262H400V268H0Z', '#8a5430'), s('M60 268L20 300M140 268L120 300M260 268L280 300M340 268L380 300', '#3a2014', 2.500),
        K.curtain(0, 0, 58, 270, '#0f6b52', 4), K.curtain(342, 0, 58, 270, '#0f6b52', 4), p('M0 0H400V26Q367 46 334 26 300 46 267 26 234 46 200 26 167 46 134 26 100 46 67 26 34 46 0 26Z', '#0c5642'), s('M0 26Q34 46 67 26 100 46 134 26 167 46 200 26 234 46 267 26 300 46 334 26 367 46 400 26', C.gold, 4),
        s(range(n, i => { const [x, y] = pt(i, 172); return `M${cx} ${cy}L${x} ${y}`; }).join('') + [24, 48, 74, 102, 132].map(r => range(n, i => { const a = pt(i, r), b = pt(i + 1, r), m = pt(i + .5, r * .84); return (i ? '' : `M${a.join(' ')}`) + `Q${m.join(' ')} ${b.join(' ')}`; }).join('')).join(''), '#dfe9ec', 2.500),
        // cat
        at(116, 158, 1.050, s('M-22 40C-52 36-52 6-36-4', '#0a0a10', 9), form('M-26 46C-32 10-18-10-4-14H8C24-8 34 14 28 46Z', '#0a0a10', 'M10-20H50V50H10Z', '#3a3a50', .8), form('M-26-20L-28-56-10-44H12L30-56 28-20C24-2-22-2-26-20Z', '#0a0a10', 'M10-60H50V10H10Z', '#3a3a50', .8), e(-10, -26, 7.500, 6, '#f7e23a'), e(13, -26, 7.500, 6, '#f7e23a'), s('M-10-30V-22M13-30V-22', '#0a0a10', 3.500), p('M-2-16H5L1.500-12Z', C.rose), s('M-14-13L-32-10M-14-17L-33-19M17-13L35-10M17-17L36-19', '#dfe9ec', 1.800), p('M-14 40h12v8h-14ZM6 40h12l2 8H6Z', '#26263a')),
        // half mask
        at(286, 150, 1.100, form('M-26-50C0-58 28-46 30-14C32 14 20 38 4 52C-2 40 2 28-2 18C-10 18-16 10-14 0C-10-16-28-20-26-50Z', C.white, 'M8-60H40V60H4C18 20 20-20 8-60Z', '#5f7f8c', .4), p('M-6-14C2-24 16-24 22-14C16-6 2-6-6-14Z', '#0f1720'), s('M-8-32Q8-42 22-28', '#9fb4bc', 3), at(-20, 44, 1, s('M0 0C10 14 24 20 40 20', C.green, 4), p('M18 14l12-10 2 14Z', C.green), c(0, 0, 14, '#c8203a'), s('M-7 0A7 7 0 1 1 4 6M-3 1A3 3 0 1 1 2 3', '#f0808c', 2.500))),
        // star
        at(204, 82, 1.150, form('M0-44L12-14 44-12 19 8 28 40 0 22-28 40-19 8-44-12-12-14Z', C.gold, 'M0-50L0 50 50 50 50-50Z', C.goldDk, .6), p('M0-26L7-8 0 4-7-8Z', C.goldLt)), s('M150 40l-10-8M258 40l10-8M204 24V16', C.goldLt, 4),
        s('M200 172V214', '#dfe9ec', 2), at(200, 226, 1, s('M-8-4L-22-14-26-4M-9 1L-26 2-30 12M-7 6L-18 16-18 26M8-4L22-14 26-4M9 1L26 2 30 12M7 6L18 16 18 26', '#c8203a', 3), e(0, 2, 11, 13, '#c8203a'), c(0, -10, 7, '#e0485c'), note(0, 8, .28, C.white))]; } },
];
