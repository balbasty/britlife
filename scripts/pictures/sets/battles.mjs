// Battles (contrast "battles"). Told apart by terrain, weapon, colour and who won, never by generic soldiers; see ../kit.mjs and ../props/battles.mjs.
import * as K from '../kit.mjs';
import * as B from '../props/battles.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const { limb, horse, flag, pole, fire, smoke, poppy, brodie, soldier } = B;
const hatB = () => p('M-20-94C-14-110-4-116 0-116C4-116 14-110 20-94C8-100-8-100-20-94Z', '#1b1e28');
const house2 = (x, y) => [box(x, y - 26, 64, 28, '#f0e2c0'), p(`M${x - 5} ${y - 25}L${x + 8} ${y - 48}H${x + 56}L${x + 69} ${y - 25}Z`, '#a8452f'), p(`M${x + 8} ${y - 18}h8v9h-8ZM${x + 46} ${y - 18}h8v9h-8ZM${x + 26} ${y - 16}h12v18h-12Z`, '#5a3a24')];
const M = 'middle-ages.', T = 'tudors-stuarts.', G = 'global-power.', W = 'world-wars.';

export default [
  { id: 'early-britain.hastings', cue: 'Norman conquest', quiz: true,
    alt: 'An embroidered strip of linen with patterned borders. A knight on a blue horse charges with a lance and a long pointed shield; before him a moustached king stands with an arrow at his eye and his crown falling. A comet hangs above.',
    look: 'Stitched like the Bayeux Tapestry: the Norman rider charges, and Harold loses the crown. The arrow in his eye is the famous story, not certain.',
    draw: () => { const wool = '#7a3b22', gn = '#3f6b4f', bl = '#2f5f7c', yl = '#c9942f', ln = '#ecdcb8';
      return [box(0, 0, 400, 300, ln), s(range(14, i => `M0 ${i * 22 + 5}H400`).join(''), '#d9c496', 1.2),
        s('M0 40H400M0 260H400', wool, 4), s('M0 47H400M0 253H400', gn, 2, 'stroke-dasharray="7 4"'),
        [0, 1].map(j => [range(9, i => s(`M${i * 50 + 2} ${j * 260 + 2}l14 36`, [gn, wool, bl][i % 3], 4)), K.repeat(range(8, i => [36 + i * 50, 22 + j * 260, .9, i % 2 ? ' scale(-1 1)' : '']), [p('M-14 8C-14-6-2-8 6-6L10-14 16-10 12-4C10 8 0 10-14 8Z', yl), s('M-6 8v7M4 7v7M-14 6l-8-8', wool, 2.5)])]),
        // comet
        B.star(196, 74, 14, yl, 8, .5), s('M208 71l44-8M208 79l44 8', wool, 3.5),
        // ground
        s('M0 246Q30 236 60 246T120 246 180 246 240 246 300 246 360 246 420 246', gn, 5),
        // horse and knight
        horse(118, 178, .92, { pose: 'gallop', coat: bl, mane: yl, far: wool, bridle: yl, over: [p('M-22-34H24L26-10H-18Z', yl)] }),
        limb([[116, 146, 22], [130, 176, 15], [126, 202, 10]], '#8f8a7a'), p('M120 200h20l4 7h-24Z', wool),
        form('M100 86C116 80 132 84 136 92L140 146C126 154 110 154 100 148Z', '#a39d8a', 'M122 70H150V160H124Z'), s('M108 96h22M108 110h22M108 124h22', '#6e6857', 4, 'stroke-dasharray=".1 9"'),
        c(124, 72, 13, C.skin), p('M108 74L122 40 138 72 134 76H132V88H127V74Z', '#8f8a7a'), 
        s('M66 106L262 122', wool, 5), p('M258 112L292 125 257 131Z', '#6e6857'), p('M226 119l-2-22 24 9-6 4 8 5Z', '#b93a2c'), c(142, 113, 6, C.skin),
        form('M126 98C142 88 160 94 162 106C160 134 150 152 138 166C128 148 120 124 126 98Z', '#b93a2c', 'M146 80H170V170H140Z'), s('M132 102C142 96 152 98 156 106C154 128 148 142 139 154C132 140 127 122 132 102Z', yl, 3), K.cross(143, 134, 28, yl),
        // Harold
        at(326, 248, 1.62, K.person(0, 0, 100, { dress: 'tunic', c: '#c9942f', c2: gn, legs: '#7a3b22', hair: '#a8602e', armC: '#c9942f', arms: [[[9, -74], [24, -62], [28, -46]], [[-9, -74], [-24, -80], [-14, -92]]], flip: false }), p('M-7-88C-3-91-1-88 0-88C1-88 3-91 7-88C5-84 1-86 0-86C-1-86-5-84-7-88Z', '#7a3b22')),
        s('M294 48L324 98', C.brownDk, 4), p('M288 36L302 44 298 52 290 54Z', C.white), p('M293 38l-8-6 2 14ZM299 48l2-13 8 8Z', C.white), c(306, 97, 6, C.skin),
        K.crown('saxon', 362, 118, 34, { rot: 34 }), s('M362 84l6-10M376 92l10-6', wool, 2.5),
        s('M372 180V244', wool, 5), p('M372 184C386 176 394 182 396 192C396 204 384 210 372 204Z', '#8f8a7a'),
        // woven thread over everything
        s(range(17, i => `M${i * 40 - 280} 250l200-200`).join(''), ln, 1.4, 'opacity=".5" stroke-dasharray="7 5"')]; } },

  { id: M + 'bannockburn', cue: 'Bruce beats the English', quiz: true,
    alt: 'A crowned warrior in a yellow tunic lifts his axe in front of a hedgehog of long spears and a blue flag with a white diagonal cross. In the stream at his feet a red banner with gold lions and a knight’s helmet are floating away.',
    look: 'Bruce with his axe, a hedgehog of Scottish spears, and the English lions washed away down the burn.',
    draw: () => [K.sky('#2f78b5', '#a9d4e6', { to: 200 }), p('M0 196L70 150 130 182 210 140 300 178 360 150 400 170V300H0Z', '#3c6e7a'),
      // spears
      [1, 0].map(m => { const d = range(15, i => { const a = Math.PI * (1.03 + i * .067), u = Math.cos(a), v = Math.sin(a) * .85, X = 200 + 246 * u, Y = 214 + 230 * v; return m ? `M${200 + 60 * u | 0} 206L${X | 0} ${Y | 0}` : `M${X - 7 * v | 0} ${Y + 7 * u | 0}L${X + 21 * u | 0} ${Y + 21 * v | 0} ${X + 7 * v | 0} ${Y - 7 * u | 0}Z`; }).join(''); return m ? s(d, '#5a3a24', 5) : p(d, C.snow); }),
      flag('saltire', 14, 30, 104, { h: 66 }), pole(14, 220, 194), 
      K.repeat([40, 80, 120, 160, 240, 280, 320, 360].map((x, i) => [x, 214 + Math.abs(i - 3.5) * 3]), [p('M-24 24C-24-14 24-14 24 24Z', '#8a5630'), c(0, -20, 13, C.skin), p('M-15-18C-14-44 14-44 15-18L9-24H-9Z', '#8795a0')]),
      p('M0 228C90 212 300 212 400 230V300H0Z', '#4f8a4a'),
      // Bruce
      form('M172 128C158 160 152 210 150 246C180 256 226 256 250 246C248 206 242 160 230 128Z', '#2b5a94', 'M206 120H260V260H210Z'),
      p('M178 206H198L196 252H176ZM204 206H224L226 252H206Z', '#6b7680'), form('M176 122H226L236 168 238 218H164L168 168Z', '#f0b92f', 'M206 116H250V226H212Z', C.goldDk, .55), box(166, 168, 71, 8, '#5a3a24'),
      limb([[222, 132, 24], [262, 116, 20], [270, 78, 14]], '#8795a0', .15), limb([[178, 132, 24], [152, 160, 20], [160, 192, 14]], '#a9b5bc'), at(158, 190, .5, K.hand('fist'), { rot: 80 }),
      s('M274 116L262 8', '#5a3a24', 7), form('M262 12L268 48C286 54 300 50 310 58C312 34 306 12 294-4C286 6 276 12 262 12Z', C.snow, 'M284-10H320V70H290Z', '#5d6b75', .5), at(270, 78, .56, K.hand('fist'), { rot: -96 }),
      at(202, 92, .66, K.head({ hair: 'long', long: .3, hairC: '#a8502a', beard: 'full' })), K.crown('fleur', 202, 68, 48),
      // the burn, with what is left of the English army
      p('M0 262C70 244 130 262 200 258C280 252 330 262 400 248V300H0Z', '#3d8fb5'), p('M0 262C70 244 130 262 200 258C280 252 330 262 400 248V256C330 268 280 260 200 266C130 270 70 252 0 270Z', '#d5ecf2'),
      at(262, 252, 1.05, form('M0 4C24-6 44 12 70 0C90-6 104 2 118 0L112 34C92 40 76 26 56 36C34 44 18 30-2 38Z', '#c5302a', 'M56-10H130V50H60Z'), [22, 56, 90].map((x, i) => p(`M${x - 11} ${14 + i % 2 * 2}h14l4-5 4 6-4 5-2 8h-4l-1-5h-6l-2 5h-4Z`, C.goldLt)), s('M-12 10L132-8', '#5a3a24', 4)),
      at(96, 270, 1.15, form('M-22 12L-20-14C-10-24 10-24 20-14L22 12Z', '#c3ccd2', 'M4-30H30V20H6Z', '#5d6b75', .5), p('M-18-8H18V-3H-18ZM-2-8H2V12H-2Z', C.ink), { rot: -24 }), p('M0 284C80 276 130 292 210 288C290 284 340 292 400 286V300H0Z', '#2f7aa3'), K.foam([[30, 292, 50], [170, 294, 60]], '#a9d4e6')] },

  { id: M + 'agincourt', cue: 'Longbows in the mud', quiz: true,
    alt: 'Rain. In front, an archer with a giant bow, behind sharpened stakes, sends five arrows across a sea of brown mud. A big crowd of armoured knights under blue banners with gold lilies is sinking in up to the thighs.',
    look: 'Five arrows for Henry the Fifth. The small army has longbows; the big French one is stuck in the mud.',
    draw: () => [K.sky('#8d8f92', '#d9cdb4', { to: 170 }), K.cloud(90, 26, 1.5, '#77797d'), K.cloud(300, 18, 1.9, '#77797d'),
      p('M0 158C100 146 300 150 400 140V300H0Z', '#8a6236'), p('M0 190C120 176 260 206 400 180V300H0Z', '#6f4b29'),
      [[250, 30], [312, 18], [372, 34]].map(([x, y]) => [pole(x, 150, 150 - y, C.brownDk, 3.5), p(`M${x} ${y}h38l-9 15 9 15h-38Z`, '#2f5fa8'), [[10, 10], [24, 10], [16, 21]].map(([a, b]) => p(`M${x + a} ${y + b - 6}q4 5 0 9q-4-4 0-9ZM${x + a - 5} ${y + b - 2}q4-2 4 4h2q0-6 4-4q0 4-3 4h-4q-3 0-3-4ZM${x + a - 1.5} ${y + b + 2}h3v4h-3Z`, C.goldLt))]),
      // knights sinking
      K.repeat([[226, 158, .8], [264, 152, .8], [302, 150, .8], [340, 146, .8], [380, 144, .8], [246, 186, 1], [290, 182, 1], [336, 178, 1], [382, 174, 1], [272, 222, 1.25], [326, 216, 1.25], [380, 210, 1.25]], [
        s('M12 0L-12-60', '#5a3a24', 3), form('M-15 14L-17-14C-14-26 14-26 17-14L15 14Z', '#b9c3c9', 'M2-40H30V30H4Z', '#4c5a66', .45), p('M-9-20H9L11 6H-11Z', '#2f5fa8'), c(0, -8, 3.5, C.goldLt),
        form('M-11-22C-14-46 14-46 11-22Z', '#cfd7db', 'M2-60H30V0H4Z', '#4c5a66', .45), s('M-10-31H4', C.ink, 2.5), e(0, 15, 24, 6, '#5a3a20')]),
      s('M212 200q14-6 26 0M300 250q16-6 30 0M350 262q14-5 26 0M220 256q16-6 30 0', '#8a6236', 4),
      // arrows
      [[196, 100, -4], [222, 72, -14], [180, 66, -20], [232, 112, 6]].map(([x, y, r]) => at(x, y, 1, s('M-30 0H20', '#3a2a1c', 3.5), p('M18-6L34 0 18 6Z', '#3a444d'), p('M-34 0L-40-7H-28L-20 0-28 7H-40Z', C.white), { rot: r })),
      // archer, side on
      p('M0 262C60 244 150 252 220 276L240 300H0Z', '#4f7a3f'),
      limb([[62, 196, 40], [40, 236, 26], [24, 288, 16]], '#8c2f28', .15), limb([[74, 196, 38], [104, 236, 25], [104, 286, 16]], '#a93a30'), p('M94 280h18l14 12H94ZM14 280h18l12 12H12Z', '#33231a'),
      form('M52 112C76 104 96 110 100 126L98 172 104 212C80 222 58 220 40 212L46 170C42 140 42 122 52 112Z', C.paper, 'M36 100H64C60 150 62 190 60 226H30Z', '#8d8f92', .35), p('M66 120H78V148H94V158H78V206H66V158H48V148H66Z', C.red), p('M42 176H100L101 184H41Z', '#5a3a24'),
      s('M134 24C176 70 176 176 134 226', '#b5702a', 9), s('M134 24C170 70 170 176 134 226', '#e0a955', 3), s('M134 24L74 122 134 226', C.white, 1.8),
      s('M76 122H176', '#3a2a1c', 3.5), p('M172 116L190 122 172 128Z', '#3a444d'), limb([[92, 124, 26], [130, 128, 19], [162, 124, 13]], '#4f7a3f', .15), at(156, 124, .5, K.hand('fist'), { rot: 0 }),
      at(72, 78, .62, K.profile({ skin: C.skin }), p('M-40-10C-46-56 20-62 24-34C26-28 32-26 34-22C10-26-6-24-12-10L-14 16H-36Z', '#93a0a8')), limb([[64, 124, 28], [44, 130, 24], [18, 134, 18]], '#5f8f4c'), limb([[20, 136, 18], [42, 128, 17], [70, 120, 12]], '#6d9c56'), at(72, 119, .46, K.hand('fist')),
      [[140, 296, 196, 208], [178, 300, 236, 226], [102, 300, 150, 232]].map(([a, b, x, y]) => p(`M${a - 8} ${b}L${x} ${y} ${a + 10} ${b + 6}Z`, '#c99a62') + p(`M${a + 1} ${b}L${x} ${y} ${a + 10} ${b + 6}Z`, '#7a4a2b')),
      s(range(16, i => `M${i * 27 + 8} ${(i * 47) % 130}l-6 20`).join(''), '#e9eef0', 2, 'opacity=".55"')] },

  { id: M + 'bosworth', cue: 'Crown in a thorn bush', quiz: true,
    alt: 'Purple dusk. A gold crown hangs in a dark thorn bush, and a hand in armour with a red rose on the cuff reaches up to take it. In the distance a white horse gallops off with an empty saddle, and a white rose lies on the grass.',
    look: 'Richard’s horse runs off without him. The story says his crown was found in a thorn bush, and Henry Tudor put it on.',
    draw: () => [K.sky('#4d2f63', '#e58f7a', { steps: 5, to: 210 }), c(92, 168, 40, '#f7c987'), p('M0 196C80 176 180 190 260 184C320 180 370 190 400 184V300H0Z', '#8a5a52'), p('M0 214C110 198 240 214 400 204V300H0Z', '#5c3f52'),
      horse(104, 172, .62, { pose: 'gallop', coat: '#f6efe4', mane: '#cfc3bd', far: '#c9b8b8', flip: true, bridle: '#2b5a94', over: [p('M-26-36H24L30 14H-28Z', '#2b5a94'), p('M-20-38C-14-30 8-28 14-32L24-48 26-30C10-18-14-20-28-26L-32-46Z', '#5a2f22'), s('M0 14V38M-7 40H7', C.goldLt, 4), s('M78-62C60-30 40-26 18-34', '#2b5a94', 3.5)] }), s('M40 226h-26M60 236h-30M188 224h26M196 236h22', '#8a5a52', 4),
      // thorn bush
      p('M172 300C190 262 176 226 204 196C196 160 226 130 262 122C290 84 356 74 400 96V300Z', '#2c2236'), s('M232 300C240 250 216 210 250 170C276 140 330 130 392 108M296 300C286 250 330 220 316 170M392 220C350 214 300 230 262 206C236 196 220 210 200 224M392 264C360 258 330 280 300 262M264 150C250 130 244 118 250 100M340 128C346 106 340 90 330 78M204 226L186 214', '#5a4038', 7),
      p('M238 236l-14-8 14-2ZM232 200l-14 0 11-8ZM258 162l-14-6 14-4ZM300 140l-6-14 12 8ZM352 126l-4-16 11 11ZM318 200l14 2-13 6ZM304 250l-14-4 13-6ZM350 218l4-14 6 13ZM282 214l0-14 9 11ZM372 262l2-14 8 13ZM248 116l-14 0 13-7ZM336 100l12-6-5 11Z', '#5a4038'),
      [[214, 178], [238, 118], [386, 104], [372, 190], [228, 256], [340, 246], [386, 196], [268, 272], [376, 286]].map(([x, y], i) => p(`M${x} ${y}c-10-4-8-12-2-12c0-8 8-8 9-2c7-1 9 6 2 9c2 7-7 10-9 5Z`, i % 2 ? '#4f6b45' : '#6d8a4c')), 
      K.rays(300, 128, 16, C.goldLt, { r: 104, opacity: .3 }), K.crown('fleur', 302, 158, 124, { rot: -8, gold: '#f0b53a' }), s('M232 178C270 172 330 178 374 140', '#5a4038', 7), p('M262 174l-2-15 10 13ZM330 164l8 13-14-7Z', '#5a4038'),
      // Henry's hand
      at(-6, 12, 1, form('M206 300L238 250 286 270 276 300Z', '#c3302a', 'M250 240H300V310H240Z'), form('M230 262L248 226 288 242 282 276Z', '#c3ccd2', 'M264 220H300V280H258Z', '#4c5a66', .5), s('M240 246L284 262', '#6b7680', 3), at(268, 236, .98, K.hand('open', { skin: '#dbe2e6', dk: '#6b7680' }), { rot: -72 }), K.rose(246, 276, 15, '#e4463c', '#3f7a45')),
      // white rose on the ground
      K.rose(66, 272, 20, C.white, '#4f7f53'), p('M104 280q10-8 18 0q-10 6-18 0ZM26 288q10-6 16 2q-10 5-16-2ZM116 262q8-6 14 1q-8 4-14-1Z', C.white)] },

  { id: T + 'armada', cue: 'Spanish galleons burn', quiz: true,
    alt: 'Night at sea. Two fat, round galleons with red crosses on their sails stand one behind the other, wrapped in flames. A small line of ships with white flags and red crosses watches from the dark.',
    look: 'Two fat galleons, each as round as an 8, burning in the night: eighty-eight. The small English ships get away.',
    draw: () => { const gal = [ // stern view: round sail over round hull
        s('M0-60V-196', C.brownDk, 6), form('M-46-168C-20-178 20-178 46-168C70-140 66-104 44-88C20-98-20-98-44-88C-66-104-70-140-46-168Z', '#f6e3b8', 'M10-190C34-150 30-110 16-80H80V-190Z', '#a8432f', .4), s('M-32-160L32-100M32-160L-32-100', '#b3261e', 11),
        p('M0-196C20-208 30-192 50-200V-186C30-180 18-194 0-184Z', '#b3261e'),
        form('M-40-92H40L44-70C70-52 70-8 40 14H-40C-70-8-70-52-44-70Z', '#7a4222', 'M8-100H80V20H4C24-20 24-60 8-100Z', '#2a1210', .5), p('M-40-92H40V-84H-40ZM-46-68H46V-61H-46ZM-60-34H60V-28H-60Z', C.gold), p('M-30-81h14v11h-14ZM-7-81h14v11h-14ZM16-81h14v11h-14ZM-36-56h16v16h-16ZM-8-56h16v16h-16ZM20-56h16v16h-16Z', '#ffd873'), p('M-34-20h13v11h-13ZM21-20h13v11h-13Z', C.ink), box(-6, -26, 12, 40, '#5a2f1a')];
      return [K.sky('#101a36', '#4a2438', { steps: 5, to: 220 }), c(250, 200, 170, '#7a2d2c', 'opacity=".6"'), c(250, 206, 118, '#b84a28', 'opacity=".55"'), K.dots([[30, 30], [70, 60], [110, 24], [20, 90], [150, 50], [56, 110], [360, 20], [390, 60], [120, 90]], '#dfe6f2', 3.5),
        smoke(330, 100, 1.1, '#2a2238'), smoke(196, 60, .8, '#2a2238'),
        box(0, 214, 400, 86, '#14284a'), 
        K.repeat([[30, 218, .3], [78, 220, .32], [124, 217, .28]], [K.galleon(0, 0, 1, { hull: '#3a2a22', sail: '#a9b8cc' }), box(-6, -150, 44, 28, C.white), s('M16-150v28M-6-136h44', C.red, 7)]),
        fire(318, 214, 1.1), fire(372, 212, .8), at(322, 214, .8, gal), fire(280, 216, .62), fire(362, 214, .75), 
        fire(166, 260, .9), fire(256, 262, 1.05), at(208, 262, 1.1, gal), fire(168, 268, .55), fire(250, 270, .72), fire(210, 268, .5),
        p('M0 262C90 250 150 266 230 262C300 258 350 266 400 260V300H0Z', '#0f1f3c'), s('M150 274H270M170 284H252M284 270H366M190 293H236M300 280H350', '#e8742f', 4), s('M176 279H226M310 275H346', C.goldLt, 3), K.foam([[14, 240, 40], [70, 252, 40], [20, 280, 60]], '#5f7ba6')]; } },

  { id: T + 'marston-naseby', cue: 'Two knocks, king out', quiz: true,
    alt: 'A chessboard set out on a green moor. Two stout pawns wearing steel pot helmets and orange sashes have knocked over the tall crowned king, whose feathered hat is rolling away.',
    look: 'Two pawns in Parliament’s steel helmets for two battles, two knocks, and the king is off the board.',
    draw: () => [K.sky('#86b9a8', '#e6efcf', { to: 150 }), K.cloud(70, 40, .8, '#f4f7e6'), K.cloud(200, 26, .6, '#f4f7e6'), p('M0 130C60 96 130 104 190 122C260 92 340 98 400 126V200H0Z', '#5f8f63'), p('M0 146C120 126 280 150 400 136V300H0Z', '#3f7458'), K.repeat([[24, 136, .28], [58, 132, .22], [366, 128, .28], [330, 126, .22]], K.oak(0, 0, 1, '#2c5a48')),
      // board in perspective
      p('M70 156H330L420 292H-20Z', '#5a3322'), p('M-20 292H420V300H-20Z', '#3a2016'),
      range(5, r => range(7, i => { const y = [162, 178, 199, 226, 260, 292], X = (q, yy) => 200 + (q - 3.5) * (34 + (yy - 162) * .205); return (r + i) % 2 ? '' : p(`M${X(i, y[r])} ${y[r]}H${X(i + 1, y[r])}L${X(i + 1, y[r + 1])} ${y[r + 1]}H${X(i, y[r + 1])}Z`, '#ecd9a8'); })),
      e(290, 268, 104, 13, C.ink, 'opacity=".28"'),
      // the king falling
      at(222, 262, 1, form('M-38 0H38V-12L28-20C20-34 14-60 14-84H24V-94H16C30-104 32-124 24-138H-24C-32-124-30-104-16-94H-24V-84H-14C-14-60-20-34-28-20L-38-12Z', '#7c3f8c', 'M4-150H50V10H4Z'), p('M-24-84H24V-94H-24ZM-38 0H38V-8H-38Z', C.gold), K.crown('arched', 0, -136, 60, { cap: C.wine }), { rot: 62 }),
      // pawns
      K.repeat([[84, 250, 1], [168, 214, .74]], [e(0, 4, 48, 9, C.ink, 'opacity=".28"'), form('M-40 2H40V-12L30-20C22-40 20-56 20-72H-20C-20-56-22-40-30-20L-40-12Z', '#8a6a43', 'M4-80H50V10H6Z'), p('M-24-58L-20-70 30-28 32-16Z', '#ee7f1e'), p('M-40 2H40V-6H-40Z', '#5a3a24'), p('M-28-78H28V-68H-28Z', '#d8c08a'),
        c(0, -100, 27, C.skin), form('M-31-98C-34-146 34-146 31-98L38-74 22-78 20-98H-20L-22-78-38-74Z', '#aab7be', 'M4-150H50V-60H4Z', '#3a444d', .5), p('M-36-102C-20-112 20-112 36-102L32-96H-32Z', '#d3dce0'), s('M-10-134V-112M0-138V-112M10-134V-112', '#6b7680', 3), s('M-10-98V-80M0-98V-78M10-98V-80', '#5d6b75', 3), s('M-18-82Q0-74 18-82', '#5d6b75', 3)]),
      // knocks
      p('M206 150l8 16 17-6-6 17 14 10-17 5 2 18-14-11-12 13-1-18-17-3 14-10-8-16 17 5Z', '#fff3c4', 'opacity=".95"'), p('M130 176l6 11 12-4-4 12 10 7-12 3 1 13-10-8-8 9-1-12-12-2 10-8-6-11 12 4Z', '#fff3c4'),
      // hat with feather
      at(304, 92, .72, p('M-30-6C-32-44 32-48 32-6Z', C.ink), p('M-72-6C-40 10 30 8 74-20C62 8 30 16 0 14C-36 14-62 8-72-6Z', C.ink), s('M-31-5Q0 2 32-7', C.gold, 5), p('M-10-14C-20-60-70-60-66-28C-50-36-30-28-22-10Z', C.white), { rot: 24 }), s('M262 128l-10 12M282 136l-4 14', C.white, 4)] },

  { id: T + 'dunbar-worcester', cue: 'King hides in oak', quiz: true,
    alt: 'One gigantic oak fills the picture. High among its leaves a young king with long black curls peeps out of a gap. Two soldiers in steel helmets and orange sashes search the grass below, looking the wrong way.',
    look: 'Two soldiers for two lost battles, and Charles holding his breath in the oak right over their heads.',
    draw: () => [K.sky('#c7dc8c', '#eef0c2', { to: 220 }), p('M0 214C100 196 300 196 400 216V300H0Z', '#8fae4e'), p('M0 250C120 236 280 240 400 252V300H0Z', '#6f9440'),
      // trunk
      form('M164 268C176 220 172 190 150 150L176 140 192 160 198 120H222L224 162 246 134 268 148C240 184 236 220 250 268L276 276H236L206 270 176 278H138Z', '#5a3a24', 'M206 100H290V290H214C224 220 220 170 206 100Z'), s('M184 200Q190 230 184 258M206 180Q212 220 208 262', '#3a2418', 3.5),
      // crown of leaves
      form('M22 150C-8 126 6 86 40 82C30 44 70 18 106 32C124 0 180-10 208 14C240-12 300-4 316 28C356 18 388 50 372 84C404 98 404 140 372 152C356 186 310 186 292 166C262 190 226 184 210 168C186 188 146 184 128 164C98 190 44 186 22 150Z', '#2f6b3d', 'M400 60C360 130 250 160 20 130V220H410Z', '#143a2a', .45),
      [[70, 76, 34], [150, 40, 36], [262, 40, 36], [336, 84, 30], [96, 128, 26], [300, 128, 26]].map(([x, y, r]) => c(x, y, r, '#4a8a45')), [[60, 66, 18], [140, 28, 20], [250, 28, 20], [328, 74, 15]].map(([x, y, r]) => c(x, y, r, '#72a84f')),
      // the king in his gap
      p('M136 92C132 52 170 36 204 40C240 34 280 56 272 98C276 136 238 152 206 148C170 154 134 134 136 92Z', '#12281f'), clip('M136 92C132 52 170 36 204 40C240 34 280 56 272 98C276 136 238 152 206 148C170 154 134 134 136 92Z',
        form('M204 124C178 126 168 138 164 160H246C242 138 230 126 204 124Z', '#a93a30', 'M208 110H260V170H210Z'), at(204, 94, .66, K.head({ hair: 'periwig', hairC: '#1d171c', hairLt: '#5c4a55', eyes: 'open', neck: true }))), K.crown('fleur', 204, 72, 34),
      K.repeat([[142, 70, 1.1], [158, 140, 1.2], [252, 142, 1.2], [272, 74, 1.1], [136, 108, 1], [276, 110, 1]], p('M-14 0C-18-8-10-12-6-9C-8-18 2-18 3-11C10-16 16-8 11-3C18 0 14 10 6 7C4 14-6 13-6 6C-12 9-16 6-14 0Z', '#4a8a45')),
      K.repeat([[52, 160], [340, 148], [110, 160], [290, 160], [30, 110], [378, 118]], [p('M-5 0h10v7a5 6 0 0 1-10 0Z', '#e0b04c'), p('M-7 0C-7-7 7-7 7 0Z', '#6b4a2c')]),
      // soldiers
      [[86, 0], [316, 1]].map(([x, f]) => [e(x, 286, 38, 6, C.ink, 'opacity=".25"'), at(x, 286, 1.08, s('M22-56L38 0M22-56L18-104', '#5a3a24', 3), p('M18-122l5 18h-9Z', C.snow), K.person(0, 0, 100, { dress: 'coat', c: '#a3622f', c2: '#a3622f', legs: '#4a3a2c', armC: '#a3622f', arms: [[[9, -74], [18, -64], [22, -58]], [[-9, -76], [-20, -88], [-10, -95]]] }), p('M-13-74L-8-82 16-40 14-32Z', '#ee7f1e'), B.hat.lobster('#aab7be'), { flip: f })]), 
      s('M12 268l4-14M20 270l8-12M180 284l4-12M190 286l7-10M236 288l3-12M380 270l-4-14', '#4a7a35', 3.5)] },

  { id: T + 'boyne', cue: 'William beats James', quiz: true,
    alt: 'Under a huge orange sun a king in a long wig and an orange sash rides a rearing white horse through a river, sword held out. On the far bank another crowned rider gallops away, losing his crown.',
    look: 'William of Orange on his white horse, as on the old wall paintings, crosses the river; James is already riding away.',
    draw: () => [K.sky('#ee8a2c', '#fbd08a', { steps: 4, to: 180 }), c(196, 116, 104, '#f9b04e'), c(196, 116, 80, '#fcd384'),
      p('M0 176C60 150 110 158 170 170C240 152 330 150 400 168V220H0Z', '#5f8a4a'), p('M0 190C120 178 280 184 400 180V220H0Z', '#3f6b3f'),
      // James fleeing
      at(350, 168, .56, K.person(-4, 14, 84, { dress: 'coat', c: '#2f5fa8', c2: C.white, hair: '#2a1a16', long: true, arms: [[[9, -74], [32, -56]]] }), B.pony(0, 0, 1, '#4a3428')), K.crown('arched', 318, 116, 30, { rot: -30 }), s('M328 132l8 6M322 144l10 2', C.brownDk, 2),
      // river
      p('M0 204C100 194 260 210 400 196V300H0Z', '#2f8596'), p('M0 204C100 194 260 210 400 196V206C260 220 100 204 0 214Z', '#bfe3df'), K.foam([[20, 236, 60], [310, 230, 70], [30, 262, 40], [330, 262, 50]], '#8fcad0', 3),
      // horse
      horse(182, 186, 1.16, { pose: 'rear', rot: -26, coat: '#fbf6ea', mane: '#cfc6b4', far: '#d2c8b6', bridle: '#1f3158', over: [p('M-30-34C-10-26 16-28 28-36L34 4C14 14-14 14-32 6Z', '#1f3158'), s('M-31 2C-12 10 12 10 33 0', C.gold, 4)] }),
      // William
      limb([[172, 144, 34], [202, 168, 22], [196, 200, 15]], '#e8dcc0', .12), form('M184 182L206 188 200 222 222 234 180 232Z', '#2a1a1c', ''), 
      at(-16, 0, 1, form('M150 76C172 66 194 74 198 88L202 128C208 142 206 154 200 162L136 158C140 120 138 90 150 76Z', '#b3322a', 'M136 60H164C156 110 160 140 158 170H126Z'), p('M150 80L164 72 204 146 188 156Z', '#ee7f1e'), s('M157 78L196 152', C.goldLt, 2), s('M140 152Q170 164 203 154', C.goldDk, 5),
      limb([[186, 94, 26], [226, 92, 20], [240, 56, 14]], '#c9443a', .15), s('M239 60L241 52', C.white, 16), at(246, 34, 1, form('M-2-4L48-2 60 0 48 4H-2Z', C.snow, 'M0 0H100V10H0Z'), box(-4, -11, 5, 22, C.gold), { rot: -42 }), at(241, 48, .56, K.hand('fist'), { rot: -76 }),
      limb([[152, 92, 26], [140, 124, 20], [176, 134, 13]], '#93271f'), at(172, 134, .5, K.hand('fist')),
      at(176, 44, .62, K.head({ hair: 'long', long: .9, hairC: '#5a3420', neck: true })), p('M134 26C150 8 208 6 222 24C212 14 196 32 176 32C158 32 146 20 134 26ZM154 22C156-2 198-4 200 22Z', C.ink), s('M154 24Q176 32 200 23', C.gold, 3), p('M196 14C214-6 236 6 228 22C218 14 206 20 200 24Z', C.white), p('M164 72H190L180 90 174 90Z', C.white)),
      // splash
      p('M64 274C80 244 100 262 112 240C122 256 140 244 150 258C166 244 176 262 196 252C206 266 226 260 236 276C190 290 110 290 64 274Z', '#e9f6f4'), p('M0 284C100 272 280 290 400 278V300H0Z', '#226a7a'), K.dots([[92, 240], [130, 228], [166, 236], [214, 244], [72, 252]], '#e9f6f4', 7)] },

  { id: 'customs.ni-boyne', cue: 'July drums', quiz: true,
    alt: 'A colossal round drum, painted with an orange lily, fills the street under a blazing summer sun. The drummer behind it wears a bowler hat and an orange sash and swings two canes. Coloured bunting hangs across.',
    look: 'The biggest drum in Northern Ireland booms under the July sun: a day off to remember the Boyne.',
    draw: () => [K.sky('#35a3d6', '#c8ecf2', { to: 220 }), c(346, 52, 34, C.goldLt), K.rays(346, 52, 14, '#fff0b0', { r: 90, opacity: .8 }), c(346, 52, 30, '#ffe08a'),
      // terraces
      [[-20, '#c9654a'], [50, '#e3b36a'], [292, '#d98a6a'], [362, '#b8574a']].map(([x, col], i) => [box(x, 104, 70, 130, col), p(`M${x - 2} 104L${x + 6} 84H${x + 64}L${x + 72} 104Z`, '#4a4f5c'), box(x + 48, 70, 12, 20, col), p(`M${x + 10} 118h20v26h-20ZM${x + 42} 118h20v26h-20ZM${x + 10} 168h20v30h-20Z`, '#e8f4f4'), box(x + 42, 168, 20, 66, ['#24407a', C.greenDk, C.wine, '#24407a'][i])]),
      box(0, 230, 400, 70, '#8f979c'), p('M0 230H400V238H0Z', '#d3d8d6'),
      [[0, 24, 400, 40, 60]].map(() => { const q = t => [t * 400, 20 + 18 * t + 190 * t * (1 - t) * .62]; return [s(curve(range(9, i => q(i / 8))), C.white, 2.5), range(12, i => { const [x, y] = q((i + .5) / 12); return p(`M${x - 13} ${y}h26l-13 24Z`, [C.red, C.white, '#24407a', '#ee7f1e'][i % 4]); })]; }),
      // drummer
      limb([[176, 246, 26], [170, 292, 20]], '#23262e'), limb([[226, 246, 26], [232, 292, 20]], '#23262e'),
      form('M150 128C170 108 232 108 252 128L250 230H152Z', '#2f3340', 'M206 100H260V240H210Z'), p('M186 112L201 150 216 112Z', C.white), p('M156 122L176 112 201 164 226 112 246 122 206 196H196Z', '#ee7f1e'), s('M162 121L201 182 240 121', C.goldLt, 2.5),
      at(201, 82, .66, K.head({ hair: 'short', hairC: '#8a8a86', beard: 'moustache', beardC: '#8a8a86' })), p('M178 66C176 30 226 30 224 66Z', '#1a1c22'), p('M164 66C180 58 222 58 238 66C222 76 180 76 164 66Z', '#1a1c22'), s('M178 60Q201 54 224 60', '#4a4f5c', 4),
      limb([[156, 132, 30], [92, 128, 24], [74, 158, 16]], '#2f3340'), limb([[246, 132, 30], [310, 128, 24], [328, 158, 16]], '#23262e'),
      // the drum
      c(201, 214, 90, '#7a3f1d'), c(201, 214, 90, 'none', `stroke="${C.gold}" stroke-width="7"`), c(201, 214, 74, '#fbf0d2'), p('M253 162A74 74 0 0 1 201 288A74 74 0 0 0 253 162Z', '#d9c493'), range(16, i => { const a = i * Math.PI / 8; return s(`M${201 + 76 * Math.cos(a)} ${214 + 76 * Math.sin(a)}L${201 + 88 * Math.cos(a + .14)} ${214 + 88 * Math.sin(a + .14)}`, C.white, 3); }),
      s('M201 268V222', '#3f7a45', 5), p('M201 266C184 262 172 248 170 234C186 238 198 248 201 266ZM201 266C218 262 230 248 232 234C216 238 204 248 201 266Z', '#3f7a45'), p('M201 230C186 214 188 188 201 172C214 188 216 214 201 230Z', '#f7a24b'), p('M201 230C182 228 164 212 160 188C182 192 196 208 201 230ZM201 230C220 228 238 212 242 188C220 192 206 208 201 230Z', '#ee7f1e'), s('M201 226V196M196 224L184 206M206 224L218 206', '#b3541a', 2.5),
      // canes and hands
      s('M66 164L140 184', '#e0b04c', 6), s('M336 164L262 184', '#e0b04c', 6), at(74, 158, .6, K.hand('fist'), { rot: 100 }), at(328, 158, .6, K.hand('fist'), { rot: -100, flip: true }), s('M72 154L74 148M330 154L328 148', C.white, 17),
      s('M108 176q-8 8-8 20M96 166q-12 12-12 30M294 176q8 8 8 20M306 166q12 12 12 30', C.white, 4)] },

  { id: G + 'culloden', cue: 'Highland clans crushed', quiz: true,
    alt: 'A bleak purple moor in driving sleet. A blue bonnet with a white cockade, a tartan plaid, a round studded shield and a broken sword lie in the heather. Across the moor stretches one long unbroken line of red coats, and at the edge a small rowing boat slips away to sea.',
    look: 'The bonnet and tartan are left on the moor, the red line stands, and the bonnie prince slips off in a boat.',
    draw: () => [K.sky('#5d6379', '#b3adbb', { to: 170 }), K.cloud(120, 30, 2, '#4d5268'), K.cloud(330, 22, 2.2, '#4d5268'), p('M0 130L60 104 110 128 180 96 260 126 330 100 400 128V200H0Z', '#6a6780'),
      p('M0 152H110L70 196H0Z', '#8fa7b8'), at(38, 170, .5, p('M-40 0H44C38 16 28 20 16 20H-20C-32 18-38 10-40 0Z', C.brownDk), s('M0 4L-34 26M10 4L34 26', '#c9b48a', 3), K.person(-14, 30, 74, { c: '#6b3a4a', c2: '#6b3a4a', hair: '#d9b36a', back: true }), K.person(16, 26, 66, { c: '#39424e', back: true })),
      p('M82 160C180 146 300 150 400 156V300H0V196C40 190 66 176 82 160Z', '#6d5674'), p('M0 214C120 190 280 196 400 206V300H0Z', '#533f5e'),
      // red line
      K.repeat(range(11, i => [106 + i * 29, 190 - i * .6]), [s('M8-30L16-76', '#3a3038', 2.5), s('M16-76L19-92', C.snow, 2.5), p('M-7-20H-1V4H-8ZM1-20H7L8 4H1Z', '#d8d2c4'), form('M-10-52H10L12-16H-12Z', '#c3302a', 'M3-60H20V0H3Z'), s('M-8-50L7-22M8-50L-7-22', C.white, 2.5), c(0, -57, 5.5, C.skin), p('M-11-60Q0-74 11-60Q0-56-11-60Z', C.ink)]),
      // plaid
      clip('M16 270C60 232 130 246 190 236C250 226 320 224 392 254L400 300H10Z', box(0, 220, 400, 80, '#a32a2c'), s(range(11, i => `M${i * 44 - 30} 300L${i * 44 + 40} 220`).join(''), '#24503f', 15), s('M0 276Q200 226 400 278', '#24503f', 13), s(range(11, i => `M${i * 44 - 8} 300L${i * 44 + 62} 220`).join('') + 'M0 254Q200 206 400 256M0 298Q200 248 400 300', '#efc75a', 2.5)), s('M16 270C60 232 130 246 190 236C250 226 320 224 392 254', '#7d1f26', 5),
      // targe
      e(302, 250, 58, 40, '#5a3320'), e(300, 246, 56, 38, '#8a5430'), e(300, 246, 42, 28, 'none', `stroke="${C.gold}" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round"`), e(300, 246, 24, 16, 'none', `stroke="${C.gold}" stroke-width="3"`), e(300, 244, 10, 7, C.gold), s('M300 240L302 220', C.snow, 5),
      // broken sword
      at(212, 262, 1, box(0, -4, 74, 8, C.snow), box(0, 0, 74, 4, '#8fa0ab'), p('M74-4l8 3-5 3 6 2h-9Z', C.snow), p('M0-14C-26-16-32 14 0 14L-4 6C-14 4-14-6-4-6Z', C.goldDk), box(-34, -4, 34, 8, C.brownDk), { rot: 14 }), at(330, 288, 1, p('M0-4L-10 2-2 4H34L48 0 34-4Z', C.snow), { rot: -8 }),
      // bonnet
      at(104, 236, 1.2, e(4, 22, 66, 8, C.ink, 'opacity=".3"'), form('M-62 4C-70-26-30-38 4-36C44-36 74-20 62 6C40 20-40 22-62 4Z', '#2d5f9c', 'M10-50H80V30H0C20 10 24-20 10-50Z'), p('M-46 8C-20 20 24 20 48 8L44 20C20 28-20 28-42 20Z', '#1f3158'), c(4, -36, 8, '#c3302a'), K.repeat(range(5, i => [-34 + 10 * Math.cos(i * 1.257), -8 + 10 * Math.sin(i * 1.257)]), c(0, 0, 8, C.white)), c(-34, -8, 5, '#d8d2c4')),
      s('M20 298l4-14M34 300l2-12M370 236l4-14M384 240l3-14M224 232l3-12M12 236l4-12', '#b06aa8', 4),
      s(range(26, i => `M${(i * 67) % 400} ${(i * 41) % 210}l-16 12`).join(''), '#e8ecf0', 2.2, 'opacity=".75"')] },

  { id: G + 'trafalgar', cue: 'Nelson wins at sea', quiz: true,
    alt: 'A glowing golden sunset at sea. A great warship with yellow and black stripes has a tall stone column for its main mast, and an admiral in a cocked hat with one empty sleeve stands on top. A French and a Spanish ship lie broken on either side.',
    look: 'Nelson’s Column grows out of his ship, the Victory, under a sunset like Turner’s; the French and Spanish ships are done for.',
    draw: () => { const wreck = (col, f) => [p('M-60-26L52-20 60-34C62-8 48 6 36 8H-44C-56 0-62-14-60-26Z', '#4a3040'), s('M-52-12H50', col, 6), s('M-20-24L-26-70M-26-70L-2-52M20-22L44-60', '#4a3040', 5), p('M-26-68L-58-60-52-30-22-40Z', '#f3dcae', 'opacity=".9"'), flag(f, 22, -74, 40, { h: 26 }), pole(22, -20, 56, '#4a3040', 3.5)];
      return [K.sky('#e99a3c', '#fbe3a4', { steps: 5, to: 220 }), K.cloud(60, 40, 1.5, '#f3bd6a'), K.cloud(350, 60, 1.6, '#f3bd6a'), K.cloud(330, 120, 1, '#fbd894'), c(96, 178, 52, '#fce7a8'), c(96, 178, 34, '#fffbe2'), K.rays(96, 178, 18, '#fff3c4', { opacity: .4, r: 300 }),
        box(0, 208, 400, 92, '#b56d4a'), s('M50 216H150M60 226H136M74 236H122', '#fff0b8', 5),
        at(36, 226, .78, wreck('#c3302a', 'france'), { rot: -8 }), at(376, 222, .78, wreck('#e0b04c', 'spain'), { rot: 8, flip: true }), smoke(14, 196, .7, '#7a5a66', 'opacity=".6"'), smoke(384, 196, .8, '#7a5a66', 'opacity=".6"'),
        // Victory
        at(30, 46, .85, s('M124 206V74M276 206V84', '#4a2a1c', 6), s('M94 100H156M90 142H160M248 108H306M246 148H308', '#4a2a1c', 4),
        form('M94 102Q124 110 156 102Q168 122 158 140Q124 132 90 140Q100 122 94 102ZM88 144Q124 154 162 144Q174 170 162 192Q124 182 86 192Q98 170 88 144Z', '#fdf0d0', 'M130 90H190V200H124Q150 150 130 90Z', '#8a4a3a', .3), form('M248 110Q276 118 306 110Q318 128 308 146Q276 138 246 146Q256 128 248 110ZM244 150Q276 160 310 150Q322 174 310 194Q276 184 242 194Q254 174 244 150Z', '#fdf0d0', 'M282 90H340V200H276Q302 150 282 90Z', '#8a4a3a', .3),
        s('M312 206L364 172', '#4a2a1c', 6), s('M124 76L60 204M276 86L350 180', '#4a2a1c', 1.8),
        form('M58 196L96 204H308L334 194C334 224 322 250 304 262H98C74 248 62 224 58 196Z', '#2a2026', 'M210 190H340V270H200Z', '#000000', .3), p('M63 212L98 217H310L332 210 330 219 308 226H96L66 222ZM72 236L98 240H312L324 234 320 243 304 249H98L78 244Z', '#efb93f'), p(range(9, i => `M${108 + i * 22} 216h9v9h-9ZM${108 + i * 22} 239h9v9h-9Z`).join(''), '#2a2026'),
        // column
        box(180, 194, 40, 14, '#d9cfb8'), form('M188 40H212L215 196H185Z', '#f3ead6', 'M203 30H222V200H203Z', '#8a6a5a', .4), s('M194 44V192M206 44V192', '#c9b99a', 2.5), at(0, -18, 1, p('M176 50H224L216 66C208 60 192 60 184 66Z', '#f3ead6'), p('M174 44H226V51H174Z', '#d9cfb8'), s('M184 60q-6-2-6-8M216 60q6-2 6-8', '#c9b99a', 3),
        at(200, 45, .6, K.person(0, 0, 100, { dress: 'coat', c: '#22315c', c2: C.white, legs: C.white, hair: '#d8d2c4', arms: [[[-9, -74], [-20, -58], [-12, -46]]] }), p('M9-80L16-60 8-52 6-62Z', '#22315c'), s('M9-74L2-56', C.goldLt, 3), p('M-12-34H-2V0H-12ZM2-34H12V0H2Z', C.white), hatB(), p('M-4-78h5v5h-5Z', C.goldLt)))),
        p('M40 262C80 244 110 262 150 258C200 250 260 266 300 256C330 250 350 260 370 262L400 268V300H0V270Z', '#8a4a44'), s('M70 262Q100 252 140 262M240 262Q280 252 330 262', '#fbe3a4', 4), K.foam([[30, 282, 60], [140, 288, 90], [280, 280, 70]], '#f3bd6a', 3)]; } },

  { id: G + 'waterloo', cue: 'Wellington on land', quiz: true,
    alt: 'Two gigantic iron-grey boots with rows of rivets stand in the mud of a green battlefield, rain falling. Under one toe lies a squashed black cocked hat with a red, white and blue cockade; a tiny bareheaded man in a grey coat trudges away.',
    look: 'Wellington’s boots, in iron for the Iron Duke, planted on Napoleon’s hat. A land battle, ten years after the sea one.',
    draw: () => { const boot = [form('M-34-172C-20-180 24-180 38-170L34-96C32-74 40-58 56-46C78-36 96-24 98-2V8H-40V-6C-34-40-32-80-34-172Z', '#6f8088', ['M14-190H60V-60C70-50 100-30 110 20H10C24-30 8-80 14-190Z'], '#1d2f38', .42), s('M-24-160C-20-110-22-60-28-20', '#b9c8cd', 7), p('M-42 0H100V12C70 16-20 16-42 12Z', '#26343c'), p('M-34-172C-20-180 24-180 38-170L37-154C20-162-18-162-34-156Z', '#93a5ac'), s('M-28-164Q2-172 32-163M-26-60Q0-52 34-64M44-52Q28-30 44-2', '#dfe8ea', 5, 'stroke-dasharray="0.1 10"')];
      return [K.sky('#4f8f95', '#c4dccb', { to: 170 }), K.cloud(80, 30, 1.5, '#3f757c'), K.cloud(310, 26, 1.8, '#3f757c'), p('M0 146C100 122 260 126 400 142V300H0Z', '#7fa650'), p('M0 176C120 160 280 166 400 178V300H0Z', '#5f8a3f'),
        // farm and Napoleon walking off
        house2(40, 146), K.person(352, 176, 54, { dress: 'coat', c: '#8a949c', c2: '#8a949c', legs: C.white, hair: C.brownDk, back: true, arms: [[[-9, -74], [-14, -52]], [[9, -74], [12, -50]]] }), s('M334 184h6M322 196h8M308 208h9', '#3f6b30', 3.5),
        p('M0 236C80 214 160 232 230 226C300 222 350 226 400 240V300H0Z', '#6b4a2c'), p('M0 262C100 244 300 252 400 262V300H0Z', '#533821'),
        at(104, 246, .98, boot), 
        // the hat
        at(312, 262, 1.12, form('M-70 8C-66-26-30-50 0-48C34-50 66-24 72 8C40-6-40-6-70 8Z', '#1b1e28', 'M6-60H80V20H10Z', '#000000', .4), s('M-66 4C-40-10 40-10 68 4', '#4a5266', 3), c(4, -26, 13, C.red), c(4, -26, 9, C.white), c(4, -26, 4.5, '#3f6fc0'), { rot: 9 }),
        at(196, 262, 1.02, boot),
        e(130, 270, 86, 9, '#6b4a2c'), e(226, 284, 90, 9, '#6b4a2c'), p('M176 246q8-14 14-4q8-10 12 4ZM60 258q8-12 14-3q8-8 10 5ZM322 276q8-16 14-4q8-8 12 5Z', '#6b4a2c'), K.dots([[108, 216], [156, 226], [196, 226], [246, 240], [280, 248], [96, 236]], '#533821', 9),
        e(60, 288, 40, 5, '#9cc4c0'), e(372, 290, 34, 4, '#9cc4c0'),
        s(range(26, i => `M${(i * 67) % 400} ${(i * 41) % 190}l-6 15`).join(''), '#e6f1ee', 2.2, 'opacity=".65"')]; } },

  { id: W + 'somme', cue: 'Terrible first day', quiz: true,
    alt: 'Dawn over a huge, silent football stadium. Every one of the thousands of seats is empty. The whole pitch is a field of red poppies, with a single steel helmet resting on the centre spot.',
    look: 'Enough men to fill a great stadium were killed or hurt in one day. Every seat is empty, and poppies cover the pitch.',
    draw: () => [K.sky('#8c93ab', '#f3cdb0', { steps: 5, to: 110 }), c(200, 74, 26, '#fbe6c4'),
      // floodlights and stands
      s('M34 120V26M366 120V26', '#4b5368', 5), p('M16 14H54V32H16ZM346 14H384V32H346Z', '#4b5368'), K.dots([[24, 20], [35, 20], [46, 20], [354, 20], [365, 20], [376, 20], [24, 27], [46, 27], [354, 27], [376, 27]], '#c9cede', 5),
      p('M-60 60C60 104 340 104 460 60V210H-60Z', '#5a637a'), p('M-60 52C60 96 340 96 460 52V64C340 108 60 108-60 64Z', '#3e465a'),
      range(7, i => p(`M-60 ${78 + i * 12}C60 ${118 + i * 9} 340 ${118 + i * 9} 460 ${78 + i * 12}`, 'none', `stroke="${i % 2 ? '#a9b0c4' : '#8f97ae'}" stroke-width="7" stroke-dasharray="6 4"`)),
      s('M60 90L30 176M130 104L112 180M200 107V182M270 104L288 180M340 90L370 176', '#3e465a', 5), 
      // pitch
      p('M-20 190C100 172 300 172 420 190V300H-20Z', '#6b8a4c'), p('M-20 190C100 172 300 172 420 190V196C300 178 100 178-20 196Z', C.white),
      e(200, 236, 84, 24, 'none', 'stroke="#fffaf0" stroke-width="3.5"'), s('M200 180V212M200 262V300', C.white, 3.5),
      p('M14 206V178H50V200M350 200V178H386V206', 'none', 'stroke="#fffaf0" stroke-width="3.5"'),
      K.repeat(range(42, i => { const r = i / 7 | 0, y = 196 + r * 9 + r * r * 2.1, k = .46 + r * .16; return [((i % 7) * 62 + (r % 2) * 31 + ((i * 17) % 13)) - 4, y + (i * 7) % 5, k]; }).filter(([x, y]) => Math.hypot((x - 200) / 58, (y - 232) / 22) > 1), poppy(0, 0, 1)),
      e(200, 246, 42, 7, C.ink, 'opacity=".3"'), brodie(200, 242, 1.6, '#cdb980'),
      K.repeat([[30, 288, 2.3], [96, 296, 1.9], [310, 294, 2.1], [372, 284, 2.4]], [s('M0 4L2 20', '#3f6b30', 2), poppy(0, 0, 1, '#d93a2f')])] },

  { id: W + 'dunkirk', cue: 'Little boats rescue', quiz: true,
    alt: 'Black smoke rises over a long pale beach where queues of soldiers wade out into the sea. A crowd of small boats, a fishing boat, a launch and a yacht among them, comes in. In front, a man in a flat cap leans out of his rowing boat to pull a soldier in.',
    look: 'Fishermen and holiday sailors turn up in whatever floats, and one hand pulls a soldier aboard.',
    draw: () => { const qd = [[122, 164], [112, 158], [101, 153], [89, 149], [76, 146], [62, 143], [48, 141], [34, 139], [20, 138], [214, 158], [204, 151], [193, 145], [181, 141], [168, 137], [154, 134], [140, 131], [126, 129], [112, 127]];
      return [K.sky('#a9cfd2', '#e4ecd8', { to: 130 }), smoke(60, 128, 1.5, '#33363f'), smoke(24, 124, 1, '#454954'), smoke(112, 126, .7, '#454954'), p('M0 112h20v-14h16v10h18v-18l8-8 8 8v22h22v-10h16v14h16v18H0Z', '#5a5f68'),
        box(0, 128, 400, 172, '#5fa9ac'), p('M0 122H170C200 126 224 134 236 142C190 146 130 160 90 172C60 180 30 182 0 184Z', '#ecd7a0'), s('M236 142C190 146 130 160 90 172C60 180 30 182 0 184', '#eaf5ee', 5),
        K.repeat(qd.map(([x, y]) => [x, y]), [p('M-4-12H4L5 6H-5Z', '#5f6140'), c(0, -15, 3.4, C.skin), p('M-6-16Q0-24 6-16Z', '#7d8258')]),
        K.repeat([[136, 172], [150, 178], [226, 164], [238, 170]], [p('M-5-10H5L6 4H-6Z', '#5f6140'), c(0, -13, 3.8, C.skin), p('M-7-14Q0-23 7-14Z', '#7d8258'), s('M-10 4H10', '#eaf5ee', 2.5)]),
        // warship
        at(318, 134, 1, p('M-66-10H70L60 8H-58Z', '#7d8b95'), p('M-30-10V-24H-6V-36H12V-22H34V-10Z', '#93a1ab'), p('M-22-24h8v-20h-8ZM16-22h9v-18h-9Z', '#5d6b75'), s('M2-36V-60M-48-14l-16-4M50-14l16-4', '#5d6b75', 3)),
        // little ships
        at(300, 186, .95, s('M0-4V-66', C.brownDk, 4), form('M-4-64L-42-14H-4Z', '#b5462f', 'M-20-70H0V0H-14Z'), p('M4-58L34-14H4Z', '#cf6a3f'), form('M-44-10H46C42 6 32 12 22 12H-28C-38 8-42 0-44-10Z', '#2f5a7c', 'M-50 2H50V14H-50Z'), s('M-42-8H44', C.white, 2.5)),
        at(364, 224, .92, s('M-4-6V-60', C.brownDk, 3), p('M-8-58Q-40-30-36-12H-8ZM0-54Q26-30 24-12H0Z', C.white), form('M-40-8H42C38 8 28 12 18 12H-24C-34 8-38 2-40-8Z', '#d9a441', 'M-50 4H50V14H-50Z')),
        K.foam([[20, 206, 50], [90, 200, 40], [250, 244, 50], [330, 250, 50], [20, 236, 30]], '#c4e4de', 3), 
        p('M0 262C80 248 160 266 240 258C300 252 350 262 400 256V300H0Z', '#3f8c94'),
        // the rowing boat in front
        at(0, 0, 1, form('M54 262C54 224 64 206 86 204C108 206 116 226 116 262Z', '#7b7c50', 'M92 196H130V270H88Z'), limb([[98, 216, 24], [124, 214, 18], [148, 210, 12]], '#8a8b5c'), at(82, 180, .52, K.head({ hair: 'short', hairC: '#5a3a24' })), brodie(82, 168, .98, '#7d8258'), s('M66 210L98 256', '#c9b27a', 5)),
        limb([[222, 196, 32], [190, 214, 22], [160, 212, 13]], '#24406a', .12), 
        form('M210 180C234 170 262 178 272 200L282 262H214L212 214C204 204 204 188 210 180Z', '#2d4f80', 'M246 170H290V270H250Z'), at(216, 156, .56, K.head({ hair: 'short', hairC: '#8a8a86', beard: 'full', beardC: '#a8a59c' }), { rot: -12 }), at(212, 142, 1, p('M-28 0C-26-20 22-24 26-2L22 4H-24Z', '#6b5a44'), p('M-32 6C-20-4 0-6 10 0L-6 8Z', '#4a3c2c'), { rot: -10 }),
        limb([[258, 206, 28], [288, 224, 21], [282, 250, 13]], '#24406a'), at(166, 212, .6, K.hand('fist'), { flip: true }), at(146, 211, .56, K.hand('fist')),
        form('M150 244C200 254 300 254 382 236C376 272 350 294 316 298H206C176 292 156 270 150 244Z', '#a35a32', 'M140 276C220 284 320 280 390 262V310H140Z'), s('M150 246C200 256 300 256 382 238', '#e0b04c', 6), s('M166 268C220 276 310 276 368 260', '#7a3f22', 3),
        p('M0 284C40 276 60 286 100 280C140 276 170 292 220 290C280 294 340 288 400 284V300H0Z', '#2f757e'), s('M46 262Q84 254 124 262', '#eaf5ee', 5)]; } },

  { id: W + 'battle-of-britain', cue: 'Won in the air', quiz: true,
    alt: 'A brilliant blue summer sky scribbled over with looping white vapour trails. A green and brown fighter plane with round red, white and blue markings banks across it, two smaller ones behind, high above white cliffs and patchwork fields.',
    look: 'White trails scribbled on a blue sky, much as the war artist Paul Nash painted it, with a Spitfire in front.',
    draw: () => [K.sky('#1f6db5', '#9fd4ee', { steps: 5, to: 250 }), 
      s('M-10 70C70 10 150 30 130 80C112 120 60 90 90 50C130 0 240 0 300 60', C.white, 8, 'opacity=".85"'), s('M410 150C340 190 300 150 330 110C360 76 400 110 370 140C330 180 200 210 110 180', C.white, 6, 'opacity=".75"'), s('M-10 190C40 210 90 160 60 130C36 110 10 140 40 160C90 196 150 220 240 200', C.white, 5, 'opacity=".7"'), s('M250-10C240 40 290 40 280 10', C.white, 5, 'opacity=".7"'), s('M10 20L110-10', C.white, 4, 'opacity=".6"'),
      // land
      p('M0 262C100 250 260 256 400 244V300H0Z', '#3f8c98'), p('M0 246C60 236 130 236 176 250L200 300H0Z', C.white), s('M30 262V296M66 266V298M104 262V294M142 270V300M168 276V300', '#c9d3d0', 4), p('M0 226C60 212 150 222 180 252C130 262 60 258 0 264Z', '#6f9a45'), p('M0 236L44 230 60 259 0 264ZM92 226L128 229 150 256 112 260Z', '#d9b94c'), p('M44 230L92 226 112 260 60 259Z', '#4f7f3a'),
      B.spitfire(350, 216, .34, { rot: -14 }), B.spitfire(80, 128, .3, { rot: 12, flip: true }),
      s('M-10 230C30 222 80 204 122 180', C.white, 10, 'opacity=".9"'), B.spitfire(218, 142, 1.25, { rot: -24 })] },

  { id: W + 'pearl-harbor', cue: 'America enters the war', quiz: true,
    alt: 'A pink tropical morning. The mountains of an island are a giant lying asleep in a tall striped hat, and one big eye has just snapped open. Five planes marked with red discs fly over grey warships, one of them smoking, and a palm tree leans in.',
    look: 'The sleeping giant is America. Japan’s bombs on the ships wake him up.',
    draw: () => [K.sky('#e0588a', '#fbd0a0', { steps: 5, to: 210 }), c(330, 150, 44, '#fbe08a'), K.cloud(60, 90, .8, '#f3a3a8'), K.cloud(250, 40, .7, '#f3a3a8'),
      // the giant: hat, face, chest
      form('M22 214L4 118 62 104 82 210Z', C.white, 'M50 90H100V220H60Z'), clip('M22 214L4 118 62 104 82 210Z', s('M16 112L36 220M36 106L56 214M54 100L76 214', C.red, 9), p('M8 190L90 172 96 212 14 226Z', '#24407a'), B.star(38, 203, 8, C.white), B.star(62, 198, 8, C.white)), p('M4 222L104 200 106 212 8 234Z', C.white),
      form('M84 230C78 180 84 146 104 134C118 128 128 134 136 138C146 126 154 104 168 92C180 88 188 98 184 110C182 118 186 122 194 120C204 116 212 122 208 130L202 134C212 130 222 134 218 144C222 146 228 140 238 138C254 138 260 152 256 168C254 184 262 192 276 184C310 160 370 164 410 190V244H84Z', '#4f7f63', 'M84 206C150 214 200 190 224 160C236 150 250 150 260 140L420 130V250H84Z', '#1d3f4a', .38), s('M206 132C196 134 190 132 184 128M176 112q-5-3-3-9', '#24503f', 4), p('M84 230C82 214 92 208 108 210C112 198 126 196 134 206C150 198 166 206 170 216L176 240H84Z', '#2f5f4c'), s('M92 170q-4 12 2 22M266 200q30-14 60-12M300 214q30-10 60-4', '#7fab7a', 5),
      p('M112 168C122 150 148 148 160 164C150 184 124 186 112 168Z', C.white), c(140, 165, 9, C.ink), c(143, 162, 3, C.white), s('M112 168C122 150 148 148 160 164M112 146Q128 132 148 142', '#24503f', 5.5),
      // sea and ships
      box(0, 222, 400, 78, '#2fa3a8'), p('M0 222H400V230H0Z', '#8fdccb'), K.foam([[20, 246, 50], [180, 288, 70], [60, 290, 60]], '#8fdccb', 3),
      smoke(258, 226, 1.25, '#3b2f45'), 
      K.repeat([[104, 254, .86], [240, 250, .86], [340, 274, 1.1]], [p('M-66-10H70L58 10H-56Z', '#7d8b95'), p('M-66-10H70L68-6H-65Z', '#b9c5cc'), p('M-34-10V-22H-14V-40H-8V-48H8V-40H14V-22H34V-10Z', '#a3b0b9'), p('M-52-18h14v8h-14ZM38-18h14v8H38Z', '#5d6b75'), s('M-46-15l-18-4M46-15l18-4M0-48V-66M-8-58H8', '#5d6b75', 3)]), fire(250, 238, .42),
      // planes
      K.repeat([[150, 34, 1], [214, 66, 1], [92, 60, 1], [282, 88, 1], [30, 32, .9]], [p('M-34-4C-30-9 30-9 34-4C30 2 8 5 6 5L4 24H12V29H-12V24H-4L-6 5C-8 5-30 2-34-4Z', '#5a6a58'), p('M-4-18Q0-24 4-18L6 6H-6Z', '#43523f'), c(-22, -3, 5, '#d8302a'), c(22, -3, 5, '#d8302a'), s('M-10-20H10', C.ink, 1.5)]),
      B.palm(392, 304, 1.6, { flip: true, leaf: '#1f5a4c' })] },

  { id: W + 'd-day', cue: 'Landing in Normandy', quiz: true,
    alt: 'The view from straight above. Six square-nosed landing craft with long white wakes have run up on a yellow beach, ramps down, and lines of soldiers in round helmets fan out past crossed steel beams and barbed wire.',
    look: 'Seen from the air: six landing craft for the sixth of the sixth, ramps down on the sand of Normandy.',
    draw: () => { const men = [[38, 214], [52, 226], [30, 236], [104, 236], [118, 250], [96, 260], [166, 214], [182, 226], [160, 240], [232, 236], [248, 250], [224, 262], [296, 212], [312, 226], [290, 240], [362, 234], [376, 250], [352, 262], [66, 250], [196, 250], [328, 250], [140, 272], [270, 276], [50, 276]];
      return [box(0, 0, 400, 300, '#2f5f66'), range(7, i => s(`M${-20 + (i % 2) * 30} ${14 + i * 26}q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0`, '#3f757a', 4)),
        p('M0 186C40 176 70 192 110 200C150 206 170 182 210 190C250 198 280 206 320 186C350 178 380 190 400 188V300H0Z', '#8fbcb2'), p('M0 198C40 188 70 204 110 212C150 218 170 194 210 202C250 210 280 218 320 198C350 190 380 202 400 200V300H0Z', '#ecc977'), p('M0 278C90 268 160 288 240 280C300 274 350 284 400 276V300H0Z', '#7f9a4c'),
        // six craft
        K.repeat([[44, 146], [174, 142], [304, 142], [108, 162], [238, 164], [368, 160]], [p('M-14-40C-24-80-32-120-36-170H-22C-16-120-8-80-4-44H4C8-80 16-120 22-170H36C32-120 24-80 14-40Z', '#e9f3ee', 'opacity=".9"'), form('M-19-40Q0-52 19-40V34H-19Z', '#6b7a80', 'M6-60H30V40H6Z'), box(-13, -20, 26, 54, '#39454c'), box(-13, -40, 26, 16, '#93a1a8'), p('M-17 34H17L14 54H-14Z', '#b3a27a'), s('M-12 41H12M-12 48H12', '#7a6a4a', 2.5), K.dots([[-6, -12], [6, -12], [-6, 0], [6, 0], [-6, 12], [6, 12], [0, 26]], '#8a8f5c', 10)]),
        // hedgehogs
        K.repeat([[72, 222], [140, 232], [208, 224], [270, 230], [336, 216], [392, 226], [14, 256]], [s('M-9-7L9 8M9-8L-8 9M0-11V11', '#4a3428', 4)]),
        s('M0 288' + range(20, () => 'q5-12 10 0t10 0').join(''), '#3a3038', 2.2),
        K.repeat(men, [e(4, 5, 8, 5, C.ink, 'opacity=".3"'), s('M7-4L11 14', '#3a2a1c', 2.5), e(0, 0, 11, 5.5, '#5f6140'), box(-5, -10, 10, 8, '#a08a5c'), c(0, 1, 6.5, '#7d8258'), c(-2, -1, 2.5, '#b3b88a')])]; } },
];
