// Kings and queens (contrast "monarchs"). Each has its own colour, staging and pose; see ../kit.mjs.
import * as K from '../kit.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const T = 'tudors-stuarts.', wood = '#6b4027', woodDk = '#40241a';

export default [
  { id: 'early-britain.alfred', cue: 'Beat the Vikings', quiz: true,
    alt: 'A bearded king in a red cloak on a green clifftop, sword raised like a cross in front of a huge rising sun, while striped longships sail away.',
    look: 'Sword held high, like his statue in Winchester, and the longships turn for home.',
    draw: () => [K.sky('#f0b455', '#f9e3a8', { to: 200 }), K.rays(150, 120, 14, '#fff3c4', { opacity: .45 }), c(150, 118, 84, '#fbeec0'),
      box(0, 190, 400, 110, '#3d8580'), K.foam([[215, 206, 60], [300, 226, 70], [330, 199, 50], [230, 246, 50], [290, 270, 80]], '#a8d4c4'),
      K.longship(256, 200, .3), K.longship(364, 206, .44), K.longship(304, 258, .84),
      p('M0 214C40 200 70 206 110 214C160 212 200 222 226 246L214 262 232 280 222 300H0Z', '#efe6c8'), p('M226 246L206 250 212 268 200 300H222L232 280 214 262Z', '#c9bd99'),
      p('M0 210C40 196 70 202 110 210C160 208 200 218 228 246C170 236 120 236 0 246Z', '#4f7f4a'),
      // cloak, tunic, arms, shield
      form('M126 112C104 118 98 150 92 196C90 222 78 240 66 250C100 262 170 262 196 246C188 220 190 170 180 134C176 118 168 112 150 110Z', '#a93527', 'M158 100H220V270H150C164 210 160 150 158 100Z'),
      p('M128 114H160L172 236H118Z', '#e8d3a0'), p('M146 114H160L172 236H150Z', '#c7a96c'), p('M121 180H167L168 190H120Z', C.brownDk), p('M118 226H171L172 236H117Z', '#a93527'),
      s('M166 122L196 92 190 46', '#e8d3a0', 15), s('M166 122L196 92', '#c7a96c', 15),
      at(190, 66, 1, form('M-5 0H5V96L0 110-5 96Z', C.snow, 'M0 0H9V110H0Z')), p('M168 60H212V67H168Z', C.goldDk), c(190, 36, 6, C.goldDk), s('M190 58V40', C.brownDk, 6), s('M184 52H197M184 46H197', C.skin, 7),
      at(110, 186, 1, c(0, 0, 34, C.greenDk), c(0, 0, 34, 'none', `stroke="${C.gold}" stroke-width="5"`), p('M-3-31H3V31H-3ZM-31-3H31V3H-31Z', C.gold), c(0, 0, 9, C.goldLt)),
      at(144, 88, .52, K.head({ hair: 'long', long: .5, hairC: '#8a5a2c', beard: 'full' })), K.crown('saxon', 144, 68, 38)] },

  { id: 'early-britain.cnut', cue: 'Danish king, the tide', quiz: true,
    alt: 'A king on a wooden throne on the sand holds up his palm to one enormous curling wave. A small longship rides behind it.',
    look: 'The Danish king tells a wave to stop. It is shaped like the famous Japanese print, and it does not listen.',
    draw: () => [K.sky('#f3dfb4', '#f7ecd0', { steps: 3, to: 220 }), c(282, 52, 24, '#e39a5b'), box(0, 200, 400, 100, '#5b8fae'),
      K.longship(282, 196, .42, { sail: '#b0402f', flip: true }),
      p('M160 300C190 262 260 244 400 238V300Z', '#e2bf80'), p('M160 300C190 262 260 244 400 238V247C300 252 230 268 206 300Z', '#cfa562'),
      // the wave
      p('M0 60C40 14 110-2 168 20C214 38 238 74 232 116C222 92 200 78 176 82C144 88 130 122 142 160C154 202 186 232 246 262C250 272 236 282 214 284H0Z', '#1f4468'),
      p('M0 104C30 60 84 40 130 52C100 70 88 112 100 158C112 206 146 244 214 272L200 284H150C80 250 40 190 0 170Z', '#3a719b'),
      p('M0 160C30 130 40 120 56 122C48 170 78 230 140 284L150 300H0Z', '#8db9cc'), p('M0 214C20 230 50 262 96 284L120 300H0Z', '#5b8fae'),
      s('M20 72C60 34 120 26 168 44M8 128C24 104 44 88 70 80M0 236C20 254 34 268 50 284', '#8db9cc', 5),
      p('M0 60C40 14 110-2 168 20C214 38 238 74 232 116L222 100 220 116 209 92 203 110 194 86 184 100 178 80 164 92 164 72 148 78 156 58C120 44 60 48 0 88Z', C.white),
      c(236, 128, 5, C.white), c(222, 136, 4, C.white), c(206, 128, 3.5, C.white), c(248, 108, 3.5, C.white), c(190, 118, 4, C.white), c(246, 146, 3, C.white),
      // throne and king, facing the wave
      p('M356 118h14l6 158h-14Z', woodDk), p('M350 108h26v12h-26Z', C.gold), form('M290 204h76v14h-76ZM296 218h10v50h-10ZM352 218h12v52h-12Z', wood, 'M340 200h40v80h-40Z'),
      form('M322 128C346 122 362 136 362 160L360 208H322L300 204 294 262H270L278 196C280 184 292 182 312 184L310 152C308 140 312 132 322 128Z', '#c2452d', 'M342 120H380V214H330C346 190 346 150 342 120Z'),
      p('M271 252H295L294 264H269Z', C.gold), p('M294 264H258C256 256 266 254 272 256Z', C.brownDk), p('M322 128C334 122 352 124 360 136L352 142C342 134 330 134 322 136Z', '#f1e3c0'),
      s('M326 146L296 150 268 138', '#dc6040', 17), s('M274 141L267 138', C.gold, 18), at(264, 137, .62, K.hand('palm'), { flip: true, rot: 62 }),
      at(334, 104, .56, K.profile(), p('M-12-48C14-50 24-40 22-28C10-34 0-26-2-8C-4 10-10 26-18 40C-34 44-50 36-46 18C-52-14-44-46-12-48Z', '#d9a441'), p('M-10 18C2 26 12 10 26 14C28 20 24 24 28 30C28 48 18 60 4 64C-8 56-14 36-10 18Z', '#d9a441'), { flip: true }), K.crown('saxon', 338, 86, 36, { rot: 6 }),
      p('M96 288C150 276 180 288 214 280C250 268 290 262 330 270C300 276 280 288 270 300H90Z', C.white), p('M140 290C190 280 240 276 290 274C264 284 254 292 250 300H140Z', '#8db9cc')] },

  { id: 'early-britain.kenneth-macalpin', cue: 'United the north', quiz: true,
    alt: 'Purple mountains under a blue sky with a white X of cloud. Two lines of people, one in blue and one in yellow, climb from each side to meet one crowned king on the summit.',
    look: 'Two lines of northerners climb to one king, under a Scottish cross of cloud.',
    draw: () => { const step = [[24, 268, 74], [64, 240, 66], [100, 212, 58], [132, 186, 50]];
      return [K.sky('#2b6cab', '#6ba6cf', { to: 230 }), p('M-10-6L18-20 196 88 382-20 410-4 236 110 410 218V250L200 134-10 250V216L164 110Z', '#eef5f5', 'opacity=".93"'), p('M-10 236L200 126 410 236V250L200 134-10 250Z', '#c4dbe4', 'opacity=".8"'),
        p('M0 190L40 150 74 176 120 130 160 170H240L284 128 330 178 362 152 400 186V300H0Z', '#8c7fb4'),
        form('M0 262C50 232 110 180 160 148L186 138H216L244 150C290 180 340 228 400 262V300H0Z', '#5c3f7c', 'M206 130H400V300H250C240 240 214 200 206 130Z', C.plum, .5),
        p('M0 282C70 250 120 262 170 268C230 276 300 250 400 280V300H0Z', '#3a6a52'), p('M0 282L24 262 64 234 100 206 132 180 176 140H224L268 180 300 206 336 234 376 262 400 282 376 278 336 250 300 222 268 194 226 154H174L132 194 100 222 64 250 24 278Z', '#a893c4'), p('M200 154H226L268 194 300 222 336 250 376 278 400 282V292L330 262 262 206 222 168Z', C.plum, 'opacity=".5"'),
        s('M20 294l4-12M60 280l4-12M340 282l-4-12M376 296l-4-12M112 286l3-10M290 288l-3-10', '#c77bb0', 4),
        step.map(([x, y, h], i) => [s(`M${x + 14} ${y}V${y - h * 1.3}`, C.brownDk, 2.5), K.person(x, y, h, { dress: 'tunic', c: '#7fc0d8', c2: C.navy, hair: '#b5552b', legs: C.skin, arms: [[[8, -74], [22, -60]]] })]),
        step.map(([x, y, h]) => [s(`M${386 - x} ${y}V${y - h * 1.3}`, C.brownDk, 2.5), K.person(400 - x, y, h, { dress: 'tunic', c: '#efb63d', c2: C.redDk, hair: C.brownDk, legs: C.skin, arms: [[[8, -74], [22, -60]]], flip: true })]),
        K.person(200, 142, 116, { dress: 'cloak', c: '#b93a2c', c2: C.cream, hair: '#7a3f22', hat: 'saxon', arms: [[[-8, -76], [-24, -66], [-42, -72]], [[8, -76], [24, -66], [42, -72]]] })]; } },

  { id: T + 'henry-vii', cue: 'Saves the money', quiz: true,
    alt: 'A thin king in a black cap sits by candlelight behind a table crowded with tall stacks of gold coins, one hand on a ledger. Three little coronets are locked in an iron cage in front of him.',
    look: 'The first Tudor counts his savings; the nobles’ little coronets are locked in a cage.',
    draw: () => [box(0, 0, 400, 300, '#143a33'), K.brick(0, 0, 400, 216, 5, 6, '#1d4a40', 2.5), c(70, 142, 140, '#24513f'), c(70, 142, 92, '#4b7449'), c(70, 142, 50, '#8f964f'),
      form('M200 128C150 130 120 156 112 226H300C292 156 256 130 200 128Z', '#7c2430', 'M214 120H310V230H232Z'), p('M172 132L200 226 228 132 214 126H186Z', '#e9d8b0'), p('M182 130L200 190 218 130Z', C.ink), s('M168 140Q200 196 232 140', C.gold, 5), c(200, 170, 8, C.gold), c(200, 170, 4, C.red),
      at(200, 90, .78, K.head({ hair: 'bob', hairC: '#5b3a26', eyes: 'down', old: true })), p('M162 66C158 38 178 30 200 30C224 30 242 38 238 66C224 58 176 58 162 66Z', C.ink), s('M163 64Q200 54 237 64', '#39505a', 5), c(218, 52, 5, C.gold),
      p('M0 214H400V300H0Z', '#5a3322'), p('M0 214H400V226H0Z', '#8a5430'),
      s('M128 178L140 220 168 226', '#5f1a26', 24), s('M272 178L262 220 238 226', '#5f1a26', 24), s('M160 226L172 227M242 227L230 228', C.white, 15), 
      form('M156 232L200 226 244 232V252L200 246 156 252Z', C.paper, 'M200 220H250V260H200Z'), s('M166 236L192 232M166 243L192 239M210 233L234 237M210 240L234 244', C.stone, 2), at(180, 229, .36, K.hand('fist')), at(222, 230, .36, K.hand('fist'), { flip: true }),
      K.candle(70, 224, 62, { w: 12 }),
      K.hoard([[24, 232, 2], [112, 232, 2], [140, 232, 1], [268, 236, 2], [298, 236, 3], [328, 236, 5], [358, 236, 7], [388, 236, 8]]),
      K.hoard([[14, 276, 2], [44, 280, 3], [92, 278, 2], [122, 282, 1], [282, 282, 1], [314, 282, 2], [346, 282, 3], [378, 282, 5]]),
      
      p('M150 292V274Q200 232 250 274V292Z', '#2a1810'), K.repeat([[176, 288], [224, 288], [200, 270]], K.crown('coronet', 0, 0, 38)), s('M150 292V274Q200 232 250 274V292ZM175 292V260M200 292V253M225 292V260', '#93a3a8', 3.5), box(194, 284, 12, 11, C.gold)] },

  { id: T + 'henry-viii', cue: 'Six wives', quiz: true,
    alt: 'A very broad king stands square with feet wide apart and fists on hips, in jewelled gold and red. The green curtain behind him hangs from six huge gold rings; a torn letter with a red seal lies on the floor.',
    look: 'Holbein’s famous wide stance, six rings for six wives, and a torn-up letter from Rome.',
    draw: () => [box(0, 0, 400, 300, '#16423d'), box(0, 28, 400, 208, '#2c7a68'), range(9, i => p(`M${i * 46 + 8} 34q18 100 4 202h22q10-100-6-202Z`, '#1d5a50')), p('M0 28H400V40Q367 56 334 40 300 56 267 40 234 56 200 40 167 56 134 40 100 56 67 40 34 56 0 40Z', '#1d5a50'),
      box(0, 14, 400, 7, C.goldDk), K.repeat([24, 70, 116, 284, 330, 376].map(x => [x, 24]), [K.ring(0, 0, 17, null), p('M0 12l10 9-10 13-10-13Z', C.red), p('M0 12l10 9H-10Z', '#f08a7a')]),
      box(0, 234, 400, 66, '#a8432f'), range(7, i => p(`M${i * 66 - 20} 267l33-22 33 22-33 22Z`, '#d98a3d')), range(7, i => p(`M${i * 66 + 1} 267l12-8 12 8-12 8Z`, '#7b2a22')), e(200, 284, 110, 10, C.ink, 'opacity=".3"'),
      // legs apart
      form('M160 204H200L176 274H146ZM200 204H240L254 274H224Z', '#f4ead2', 'M182 200H202L178 280H164ZM226 200H244L262 280H242Z'), p('M150 238h36l-2 7h-36ZM216 238h36l3 7h-36Z', '#d9a441'), p('M130 282C130 270 148 268 178 270V284H130ZM270 282C270 270 252 268 222 270V284H270Z', '#2a1a1c'),
      // gown
      form('M158 86C110 88 84 108 82 148C81 168 92 178 106 180L112 222C140 230 150 226 156 222H244C252 226 262 230 288 222L294 180C308 178 319 168 318 148C316 108 290 88 242 86Z', '#8c2a24', 'M246 80H330V240H252Z'),
      range(4, i => [s(`M${92 + i * 11} ${120 + (3 - i) * 5}q-5 22 4 48`, C.gold, 3), s(`M${308 - i * 11} ${120 + (3 - i) * 5}q5 22-4 48`, C.goldDk, 3)]),
      // arms akimbo
      form('M96 166C92 190 106 206 128 202L160 190 154 172 128 178 124 158Z', '#e7b14a', 'M90 188L170 180V214H90Z'), form('M304 166C308 190 294 206 272 202L240 190 246 172 272 178 276 158Z', '#e7b14a', 'M240 188L312 184V214H240Z'),
      s('M108 186l8 10M124 184l5 12M138 180l5 12M292 186l-8 10M276 184l-5 12M262 180l-5 12', C.white, 5),
      // doublet and skirt
      form('M166 88H234L252 156 244 178H156L148 156Z', '#e7b14a', 'M206 80H260V186H212Z'), range(4, i => range(3, k => e(170 + i * 20, 112 + k * 22, 3.6, 7, C.white))), s('M180 96V174M200 96V174M220 96V174', '#b0402f', 2.5),
      form('M154 176H246L262 218C230 228 170 228 138 218Z', '#c4392b', 'M208 170H270V230H214Z'), s('M166 182L154 218M182 182L176 222M200 182V224M218 182L224 222M234 182L246 218', C.gold, 3), s('M154 177H246', C.gold, 5),
      p('M166 86C146 92 134 110 138 150L146 222H122L112 150C108 110 130 88 160 84ZM234 86C254 92 266 110 262 150L254 222H278L288 150C292 110 270 88 240 84Z', '#f0dcb0'), range(5, i => [s(`M${122 + (i > 3 ? 4 : 0)} ${120 + i * 22}l5 6M${278 - (i > 3 ? 4 : 0)} ${120 + i * 22}l-5 6`, C.brownDk, 3)]),
      s('M156 96Q200 134 244 96', C.gold, 7), range(5, i => c(168 + i * 16, 106 + [0, 6, 8, 6, 0][i], 3.6, C.red)), at(152, 184, .42, K.hand('fist')), at(248, 184, .42, K.hand('fist'), { flip: true }),
      at(200, 62, .68, at(0, 0, 1.0, K.head({ hair: 'short', hairC: '#a8602e', beard: 'square', hat: 'flat', hatC: '#1c1a22' }))), p('M176 26C196 6 232 8 244 26C226 20 204 26 190 34Z', C.white),
      at(330, 268, 1, form('M-34-14L-2-24 2-14-4-8 2 0-6 8-30 14Z', C.paper, 'M-40 6H10V20H-40Z'), form('M14-26L42-16 36 14 8 6 14-2 8-10Z', C.paper, 'M0 2H50V20H0Z'), s('M-26-8L-10-13M-24 0L-10-4M20-14L34-9M18-5L32 0', C.stone, 2), c(28, 12, 9, '#7a1420'), c(27, 10, 4, C.red))] },

  { id: T + 'edward-vi', cue: 'Boy king, prayer book', quiz: true,
    alt: 'A small boy on a towering throne, feet dangling well above the floor, crown slipping over his ears, holds up a big red book with a cross. A candle beside him has just gone out.',
    look: 'The crown and throne are far too big for him, but the prayer book fits. His candle is out at 15.',
    draw: () => [box(0, 0, 400, 300, '#bfe0cd'), p('M260 0H400V190L300 300H110Z', '#d8eeda'), box(0, 246, 400, 54, '#6fa58d'), p('M0 246H400V252H0Z', '#4f8672'), p('M110 300H300L322 276H168Z', '#8abfa3'),
      // throne
      form('M132 270V84L144 60V34L200 6 256 34V60L268 84V270H250V210H150V270Z', wood, 'M206 0H280V280H206Z'), p('M150 200V92Q200 50 250 92V200Z', '#e0b04c'), p('M200 71Q230 72 250 92V200H200Z', '#c08a35'), c(200, 34, 10, C.gold), c(200, 34, 5, C.red), c(144, 30, 7, C.gold), c(256, 30, 7, C.gold), c(132, 82, 6, C.gold), c(268, 82, 6, C.gold),
      form('M120 160H146V170H140V214H260V170H254V160H280V170H274V270H258V228H142V270H126V170H120Z', woodDk, 'M206 150H290V280H206Z'),
      p('M100 270H300V282H100Z', C.redDk), p('M90 282H310V294H90Z', '#a93527'),
      // boy
      form('M176 218H196V246H178ZM204 218H224V246H206Z', C.white, 'M188 210H196V250H188ZM216 210H226V250H216Z'), p('M170 252C170 244 180 242 196 243V253H170ZM230 252C230 244 220 242 204 243V253H230Z', C.ink),
      form('M200 140C176 140 166 156 164 184L158 222H242L236 184C234 156 224 140 200 140Z', '#274f78', 'M206 130H250V230H206Z'), s('M164 214H236', C.gold, 5),
      s('M170 160L152 188 168 200M230 160L248 188 232 200', '#3b6b98', 17), s('M160 194L170 201M240 194L230 201', C.white, 14),
      p('M184 140Q200 152 216 140V134H184Z', C.white),
      at(200, 112, .62, K.head({ hair: 'bob', hairC: '#c98b3e', eyes: 'down', neck: false })), K.crown('arched', 200, 100, 72, { cap: C.wine, rot: -7 }),
      form('M156 164L198 172 202 172 244 164V210L202 219H198L156 210Z', '#c0322b', 'M200 160H250V224H200Z'), p('M156 210L198 219H202L244 210V215L202 225H198L156 215Z', C.paper), s('M200 173V219', C.redDk, 3), K.cross(178, 208, 32, C.goldLt), p('M214 180L232 177V200L214 204Z', 'none', `stroke="${C.goldLt}" stroke-width="2.5"`), at(153, 200, .4, K.hand('fist')), at(247, 200, .4, K.hand('fist'), { flip: true }),
      p('M334 150H346V250H334ZM318 250H362V256H318Z', C.goldDk), K.candle(340, 156, 26, { w: 11, lit: false }), s('M340 118C326 104 356 92 342 76C330 62 356 50 346 32', C.white, 5, 'opacity=".85"')] },

  { id: T + 'mary-i', cue: 'Bloody Mary, Catholic', quiz: true,
    alt: 'A stern queen in black, wearing a gold cross and holding a red rose, sits in a room where everything is red. Through the window three columns of smoke rise.',
    look: 'All in red: Bloody Mary with her Catholic cross, and the smoke of the burnings outside.',
    draw: () => [box(0, 0, 400, 300, '#a81f28'), range(5, i => range(5, k => p(`M${160 + i * 60 + (k % 2) * 30} ${20 + k * 50}q14 16 0 34q-14-18 0-34Z`, '#8a1520'))), box(0, 0, 14, 300, '#6b0f1b'),
      p(K.arch(28, 30, 112, 174), '#6b0f1b'), clip(K.arch(38, 40, 92, 156), box(30, 30, 110, 180, '#f4b04e'), box(30, 110, 110, 90, '#e8742f'), [[58, .8], [86, 1.1], [112, .7]].map(([x, k]) => at(x, 172, k, p('M-4 0C-12-24 6-40-6-66C-14-90 12-110 0-150H22C30-112 8-92 14-66C20-42 2-24 6 0Z', '#5a2630'), p('M0-22C10-10 9 2 0 6C-10 2-9-10 0-22Z', C.goldLt))), p('M30 172C60 160 100 162 140 172V210H30Z', '#4a1220')), s('M84 40V196M38 104H130', '#6b0f1b', 5), box(22, 198, 124, 12, '#d9634f'),
      // chair
      form('M180 96H196V300H176ZM344 96H360L364 300H344Z', '#5b0c18', 'M344 90H370V300H350Z'), box(186, 108, 168, 192, '#c93338'), box(186, 108, 168, 10, C.gold), c(188, 92, 9, C.gold), c(352, 92, 9, C.gold),
      // dress
      form('M270 134C228 136 208 150 202 184L188 300H356L340 184C332 150 312 136 270 134Z', '#231827', 'M286 130H370V300H300Z', '#000000', .4), p('M248 300L262 214H280L300 300Z', '#5f2436'), p('M262 214H280L290 256 300 300H274Z', '#4a1a2a'),
      p('M238 150L270 178 302 150 288 134H252Z', C.white), s('M240 152L270 180 300 152', C.gold, 4), s('M270 176V196', C.gold, 2.5), K.cross(270, 232, 40, C.goldLt),
      form('M206 176C188 206 194 236 208 250L262 246 256 226 232 224 236 184Z', '#3b2a40', 'M190 236H270V260H190Z', '#000000', .4), form('M334 176C352 206 346 236 332 250L276 256 278 238 308 228 302 184Z', '#2b1d30', 'M280 240H350V260H280Z', '#000000', .4), p('M196 214C186 250 204 262 222 262L232 236ZM344 214C354 250 336 262 318 262L308 236Z', '#d8b98e'),
      s('M250 236L260 236M288 246L280 247', C.white, 14), at(284, 248, .46, K.hand('fist'), { flip: true }), s('M262 252L244 206', C.green, 4), p('M250 226l-14 2 6-10Z', C.green), at(258, 238, .46, K.hand('fist')), K.rose(242, 196, 13, '#e0343a', C.green),
      at(270, 94, .82, K.head({ hair: 'parted', hairC: '#9a5a30', hat: 'french', hatC: '#231827', lips: '#a9333f' })), p('M236 78C228 120 232 138 222 150L240 150 244 108ZM304 78C312 120 308 138 318 150L300 150 296 108Z', '#231827')] },

  { id: T + 'elizabeth-religion', cue: 'Keeps the balance', quiz: true,
    alt: 'A red-haired queen in an immense pearl-covered dress and lace ruff holds her arms out level like a pair of scales: a gold cross hangs from one hand, a plain black book from the other. Two pictures of ships hang behind her.',
    look: 'Her famous Armada portrait dress, turned into scales: Catholic cross on one side, plain Protestant book on the other, dead level.',
    draw: () => [box(0, 0, 400, 300, '#173a40'), [[18, 0], [270, 1]].map(([x, k]) => [box(x, 22, 112, 92, C.goldDk), clip(`M${x + 7} 29h98v78h-98Z`, box(x, 20, 120, 90, k ? '#2f4b6b' : '#8cc3c9'), box(x, 78, 120, 40, k ? '#1d3150' : '#3f8c98'), K.foam([[x + 10, 94, 22], [x + 70, 98, 24]], C.white, 2))]),
      K.repeat([[70, 88, .42], [330, 88, .42, ' scale(-1 1)']], K.galleon(0, 0, 1)),
      p('M0 250H400V300H0Z', '#5f1d26'),
      // sleeves held out as the beam
      form('M196 128C150 112 110 116 82 136C66 148 62 160 70 164L84 168C120 176 160 172 200 160ZM204 128C250 112 290 116 318 136C334 148 338 160 330 164L316 168C280 176 240 172 200 160Z', '#f3e6cb', 'M50 152C120 168 180 158 200 150C220 158 280 168 350 152V190H50Z', '#b08a5a', .55),
      K.dots([[104, 142], [126, 141], [148, 140], [296, 142], [274, 141], [252, 140]], '#cf5f6a', 9),
      form('M200 150C176 132 172 150 182 196C120 214 76 252 66 300H334C324 252 280 214 218 196C228 150 224 132 200 130Z', '#f7ecd6', 'M206 120H350V300H226Z', '#b08a5a', .5),
      p('M192 196H208L232 300H168Z', '#e2b24f'), s('M182 196C150 220 124 254 112 300M218 196C250 220 276 254 288 300', '#e2b24f', 7),
      [[150, 250], [140, 280], [168, 224], [250, 250], [260, 280], [232, 224], [96, 280], [112, 254], [304, 280], [288, 254]].map((q, i, all) => i ? '' : [K.dots(all, '#cf5f6a', 12), K.dots(all, C.white, 5.2)]), 
      form('M172 124H228L220 190 200 214 180 190Z', '#2a2238', 'M200 120H240V220H200Z', '#000000', .35), s('M178 130L200 206 222 130M184 128L200 176 216 128', C.white, 4, 'stroke-dasharray="0.1 6.500"'), c(200, 150, 6, '#cf5f6a'), c(200, 150, 2.6, C.goldLt),
      K.ruff(200, 100, 62, 50, 24, C.white, '#a99f8a'),
      at(200, 82, .6, K.head({ hair: 'none', hairC: '#c4512b', neck: false, skin: '#f8dcc2', dk: '#dba98a', lips: '#b93a2c' })), p('M180 78C166 44 178 34 200 38C222 34 234 44 220 78C218 62 210 56 200 60C190 56 182 62 180 78Z', '#c4512b'), K.dots(range(7, i => [178 + i * 7.4, 50 - [0, 4, 6, 4, 6, 4, 0][i]]), C.white, 6), K.crown('saxon', 200, 43, 26),
      // hands and pans
      at(74, 158, .5, K.hand('fist'), { flip: true, rot: 20 }), at(326, 158, .5, K.hand('fist'), { rot: 20 }),
      s('M64 162L36 226M64 162L92 226M336 162L308 226M336 162L364 226', C.goldLt, 2.5), K.cross(64, 226, 48, C.goldLt), p('M48 222H80V230H48Z', C.goldLt), form('M316 190H356V228H316Z', '#14181f', 'M340 180H360V230H340Z', '#000000', .4), p('M319 222H356V227H319Z', C.paper), p('M316 188H322V228H316Z', '#39424e'), s('M330 200H346M330 206H346', '#59636f', 2.5),
      p('M30 226H98C94 244 78 248 64 248C50 248 34 244 30 226ZM302 226H370C366 244 350 248 336 248C322 248 306 244 302 226Z', C.gold), p('M64 226H98C94 244 78 248 64 248ZM336 226H370C366 244 350 248 336 248Z', C.goldDk)] },

  { id: T + 'mary-queen-of-scots', cue: '20 years a prisoner', quiz: true,
    alt: 'A cold stone wall at night with one barred window. Inside, lit by gold light, a woman in black with a white veil holds a rosary. Twenty marks are scratched in the stone and a thistle grows below.',
    look: 'A Scottish thistle under a barred window, and 20 scratches on the wall for 20 years locked up.',
    draw: () => [box(0, 0, 400, 300, '#5f7787'), [[0, 0, 90, 50], [250, 50, 90, 50], [340, 150, 60, 50], [60, 250, 100, 50], [330, 0, 70, 50], [0, 150, 40, 50], [225, 250, 80, 50]].map(([x, y, w, h]) => box(x, y, w, h, '#6d8696')), p('M280 0H400V300H330Z', '#40576a', 'opacity=".45"'), K.brick(0, 0, 400, 300, 6, 4, '#43596a', 3),
      p(K.arch(166, 24, 176, 222), '#2c3e4e'), p(K.arch(166, 24, 176, 222).replace('V246Z', 'V246Z'), '#8fa3ae', 'opacity=".25"'),
      clip(K.arch(182, 40, 144, 190), box(170, 30, 170, 210, '#f2b649'), c(212, 86, 60, '#f9d987'), 
        form('M254 132C222 134 206 152 202 184L194 240H316L306 184C302 152 286 134 254 132Z', '#1c1b2b', 'M262 120H330V240H266Z', '#000000', .4),
        p('M254 46C218 46 210 82 214 108C220 130 212 150 200 160C222 166 236 152 240 138H268C272 152 286 166 308 160C296 150 288 130 290 108C294 82 286 50 254 52Z', C.white), p('M276 62C290 74 292 90 290 108C288 130 296 150 308 160C286 166 272 152 268 138Z', '#dfe5e6'),
        at(254, 98, .66, K.head({ hair: 'parted', hairC: '#7e3f25', eyes: 'down' })), p('M222 112C216 60 232 48 254 58C276 48 292 60 286 112C284 90 276 74 254 82C232 74 224 90 222 112Z', C.white), K.ruff(254, 137, 24, 8, 14),
        s('M214 176L222 206 246 204M294 176L286 206 262 204', '#34324a', 15), at(244, 204, .36, K.hand('fist')), at(264, 204, .36, K.hand('fist'), { flip: true }), s('M254 208C240 222 262 228 254 236', C.redDk, 3.5, 'stroke-dasharray="0.1 5"')),
      s('M200 46V232M226 36V232M282 36V232M308 46V232', '#16222d', 7), s('M184 132H324M184 182H324', '#16222d', 6), p('M156 230H352V250H156Z', '#8fa3ae'), p('M156 243H352V250H156Z', '#43596a'),
      range(4, i => { const x = 24 + (i % 2) * 66, y = 56 + (i >> 1) * 72; return s(`M${x} ${y}v42M${x + 11} ${y + 2}v42M${x + 22} ${y - 1}v42M${x + 33} ${y + 1}v42M${x - 7} ${y + 34}L${x + 41} ${y + 6}`, '#eef3f3', 5); }),
      p('M0 288C60 280 90 292 140 286C220 280 320 292 400 284V300H0Z', '#2c3e4e'), K.thistle(96, 296, 1.05, { stem: 46, leaf: '#4c8a66', flower: '#b665a8' }), K.thistle(128, 298, .7, { stem: 40, leaf: '#3a6f52', flower: '#8f4c8c' })] },

  { id: T + 'james-i', cue: 'Two crowns, one head', quiz: true,
    alt: 'A picture split down the middle, blue with six thistles on the left, red with one rose on the right. One king in a tall hat stands across the line, lifting a crown in each hand.',
    look: 'One head, two crowns: six thistles because he was James the Sixth in Scotland, one rose for James the First in England.',
    draw: () => [box(0, 0, 200, 300, '#24558c'), box(200, 0, 200, 300, '#c23b2e'), K.rays(200, 150, 18, '#ffffff', { opacity: .1 }),
      s('M24 300V236M60 300V244M96 300V236', '#5f9a70', 3), K.repeat([[24, 252, .72], [60, 260, .72], [96, 252, .72], [24, 306, .72], [60, 314, .72], [96, 306, .72]], K.thistle(0, 0, 1, { stem: 30, leaf: '#7fb48a', flower: '#e3a9dc' })),
      s('M340 300C336 280 342 264 338 246', '#1f4a38', 6), p('M340 288C360 288 372 274 376 262C358 262 342 268 340 288ZM338 292C318 290 306 280 302 268C320 268 336 274 338 292Z', '#1f4a38'), K.rose(338, 226, 30, C.white, '#1f4a38'),
      // raised arms
      s('M150 214L96 176 88 128', '#1b2340', 34), s('M250 214L304 176 312 128', '#3a1420', 34), s('M88 138L87 126M312 138L313 126', C.white, 30),
      K.crown('arched', 86, 108, 88, { cap: '#7c3f8c', gem: C.teal }), K.crown('arched', 314, 108, 88, { cap: '#1f3158', gem: C.red }),
      at(87, 122, .8, K.hand('grip'), { rot: -90 }), at(313, 122, .8, K.hand('grip'), { rot: 90, flip: true }),
      // body
      form('M200 182C152 184 128 204 120 240L112 300H288L280 240C272 204 248 184 200 182Z', '#1b2340', 'M200 170H300V300H200Z', '#3a1420', 1), s('M200 204V300', C.gold, 3), K.dots(range(5, i => [200, 218 + i * 18]), C.goldLt, 9), s('M156 206L148 300M244 206L252 300', C.gold, 3),
      K.ruff(200, 186, 54, 20, 22), at(200, 138, .92, K.head({ hair: 'short', hairC: '#8a4f2a', beard: 'pointed', hat: 'tall', hatC: '#15151f', neck: false })), p('M222 78C232 46 262 40 262 62C250 62 238 72 230 92Z', C.white), c(222, 88, 7, C.gold), c(222, 88, 3.5, C.white)] },

  { id: T + 'divine-right', cue: 'Appointed by God', quiz: true,
    alt: 'Two hands reach towards each other across a golden sky. One comes down out of the clouds holding out a crown; the other, in a lace cuff, stretches up to take it. Far below, a small hall sits in shadow.',
    look: 'Michelangelo’s two famous hands, but God’s is passing a crown straight to the king, over Parliament’s head.',
    draw: () => [K.sky('#f6cf7a', '#fbeecb', { steps: 5 }), K.rays(330, 40, 26, '#fffbe6', { opacity: .55, r: 560 }),
      p('M0 262C80 246 160 250 240 256C300 248 350 252 400 262V300H0Z', '#8f7a9c'), at(300, 268, 1, form('M-54 0V-26H-40V-40L-34-50-28-40V-26H28V-40L34-50 40-40V-26H54V0Z', '#5b4a70', 'M4-60H60V10H4Z'), p('M-14 0V-14A7 7 0 0 1 0-14V0Z', '#2f2542')), p('M0 276C100 262 200 272 400 270V300H0Z', '#6c5a80'),
      K.cloud(290, 22, 1.5, '#f3dfd2'), K.cloud(400, 120, 1.4, '#f0d3c5'), K.cloud(376, 48, 2, '#ffffff'),
      // hand from the clouds
      form('M400 28C372 26 338 40 312 58L330 100C356 92 382 90 400 92Z', '#fffaf0', 'M400 66C370 68 346 78 326 92L330 110H400Z', '#b79ac0', .5), at(322, 78, 1.55, K.hand('open', { skin: '#f7d2a8', dk: '#d99a68' }), { flip: true, rot: -22 }),
      K.cloud(396, 104, 1.1, '#ffffff'),
      K.crown('arched', 208, 156, 78, { cap: '#7c2450', rot: -14 }), 
      // the king's hand
      form('M0 300V214C36 206 70 206 96 192L122 236C96 262 60 284 40 300Z', '#2d5f94', 'M0 256C50 250 90 230 112 214L140 240 60 300H0Z'), s('M20 222C50 216 76 212 94 202M34 246C60 238 84 230 104 218', '#86b0cf', 4),
      p('M90 186L102 180 108 186 116 180 122 190 130 190 130 200 138 204 134 214 140 222 130 230 118 240Z', C.white), s('M104 192L120 226M114 190L128 220', C.stone, 2), at(124, 208, 1.5, K.hand('open'), { rot: -32 })] },

  { id: T + 'charles-i-causes', cue: '11 years, no Parliament', quiz: true,
    alt: 'A king in pale satin, wide black hat and long hair stands hand on hip, holding up a limp drawstring purse with a hole in it; only a moth flies out. Behind him are eleven empty seats, a cobweb and a padlocked door.',
    look: 'Eleven empty seats for eleven years without Parliament. Now his purse is empty and he needs them back.',
    draw: () => [box(0, 0, 400, 300, '#7d8447'), box(0, 0, 400, 26, '#4e5530'), range(9, i => box(8 + i * 46, 30, 32, 72, '#6d753d')), box(0, 108, 400, 8, '#4e5530'), box(0, 214, 400, 86, '#c2a263'), p('M0 246H400V250H0ZM0 276H400V280H0Z', '#a58648'),
      p(K.arch(170, 40, 60, 124), '#3a2a1c'), p(K.arch(176, 46, 48, 118), '#6b4a2c'), s('M200 46V164', '#3a2a1c', 3), s('M182 104L200 118 218 104', C.stone, 4), box(191, 112, 18, 16, C.gold), s('M195 112v-4a5 5 0 0 1 10 0v4', C.goldDk, 3), 
      // eleven chairs: six behind, five in front
      K.repeat(range(6, i => [22 + i * 41, 160, .82]).concat(range(5, i => [30 + i * 47, 222, 1.02])), [form('M-15-28H15V20H-15Z', '#5e2f1d', 'M4-30H20V22H4Z'), box(-10, -22, 20, 24, '#a9472f'), box(-18, 20, 36, 9, '#3f6b57'), s('M-14 30V54M14 30V54', '#41200f', 5)]),
      s('M0 26L78 40M0 26L64 78M0 26L16 104M26 31Q22 38 21 43 12 44 5 52M50 35Q40 50 42 60 24 64 10 78M72 39Q58 58 58 73 32 82 15 98', '#f1eed8', 1.8),
      e(322, 288, 66, 9, C.ink, 'opacity=".28"'),
      // king
      p('M300 222H322L318 278H298ZM330 222H350L356 278H336Z', '#e8dcc0'), form('M292 224L300 262H322L324 224ZM328 224L332 262H354L356 224Z', '#6a4a32', 'M312 220H324V270H312ZM346 220H360V270H346Z'), p('M286 286C286 276 300 274 322 276V288H286ZM366 286C366 276 354 274 334 276V288H366Z', '#33231a'),
      form('M294 176H356L364 232H328L326 214 322 232H284Z', '#b1382b', 'M334 170H370V240H338Z'),
      form('M324 92C298 92 284 104 282 128L292 186C312 194 340 194 360 186L368 128C366 104 350 92 324 92Z', '#dfe7ea', 'M334 80H380V200H342Z', '#56707c', .45), s('M325 100V188', '#8ea4ad', 2.5), 
      s('M362 112L390 144 362 172', '#c3d0d6', 18), s('M368 168L360 174', C.white, 16), at(360, 174, .46, K.hand('fist'), { flip: true, rot: -30 }),
      s('M290 112L282 142 264 126', '#eef3f4', 17), s('M268 130L262 124', C.white, 16),
      s('M250 158C236 166 240 178 230 184M266 158C280 166 274 180 284 188', '#5a2a1a', 2.5), c(230, 186, 4, C.gold), c(284, 190, 4, C.gold),
      form('M250 156C238 172 226 192 236 206C246 214 254 204 260 208C268 214 280 210 282 200C284 186 274 170 266 156Z', '#b8763a', 'M264 150H290V220H258C270 200 270 176 264 150Z'), s('M252 164C248 178 242 188 244 200M262 166C264 180 262 190 268 202', '#7f4a20', 2.5), p('M246 194l8-3 4 7-6 6-7-3Z', '#7d8447'), s('M246 194l8-3 4 7-6 6-7-3Z', '#7f4a20', 1.5),
      form('M250 156L238 140 246 142 252 136 258 142 266 136 270 142 280 138 266 156Z', '#d99a55', 'M262 130H290V160H262Z'), s('M248 156H268', '#5a2a1a', 5), at(262, 128, .48, K.hand('fist'), { rot: 100 }),
      p('M222 132C210 118 204 126 209 134C204 142 214 144 222 137C230 144 240 142 235 134C240 126 234 118 222 132Z', C.white), s('M222 130V139M222 130l-4-6M222 130l4-6', C.brownDk, 2),
      p('M292 104L304 88H346L358 104 340 118 324 108 308 118Z', C.white),
      at(324, 62, .62, K.head({ hair: 'long', long: .72, hairC: '#6d4227', beard: 'pointed', hat: 'wide', hatC: '#17171e', neck: false })), p('M300 34C284 14 262 22 264 40C276 34 290 40 306 42Z', '#e9e1cf')] },

  { id: T + 'charles-i-execution', cue: 'Executed, republic', quiz: true,
    alt: 'A snowy grey day. A great axe stands upright on a black-draped platform with a crown lying tipped over beside it. Rows of hats watch from below, and a pale palace stands behind.',
    look: 'The axe stands, the crown has fallen, and England has no king: only a cold day in Whitehall.',
    draw: () => [K.sky('#c3d0d6', '#edf1f1', { to: 190 }), box(0, 60, 400, 120, '#a9b9c1'), box(0, 52, 400, 10, '#8b9da7'), range(7, i => [box(20 + i * 56, 76, 28, 44, '#d9e2e5'), p(`M${16 + i * 56} 74L${34 + i * 56} 64 ${52 + i * 56} 74Z`, '#8b9da7'), box(20 + i * 56, 134, 28, 40, '#d9e2e5'), s(`M${34 + i * 56} 76V120M${20 + i * 56} 98H${48 + i * 56}M${34 + i * 56} 134V174`, '#8b9da7', 2.5), box(54 + i * 56, 62, 8, 118, '#bccad0')]),
      box(0, 172, 400, 80, '#1b1e26'), p('M0 172H400V184Q367 198 334 184 300 198 267 184 234 198 200 184 167 198 134 184 100 198 67 184 34 198 0 184Z', '#30343f'), p('M0 166H400V174H0Z', C.white),
      // axe
      form('M192 34H206V170H192Z', '#6b4027', 'M200 30H210V172H200Z'), form('M204 38C228 40 252 28 270 12C290 44 290 92 270 122C252 106 228 94 204 96Z', '#5d6b75', 'M200 70H300V130H200Z'), p('M270 12C290 44 290 92 270 122L260 114C276 88 276 46 260 21Z', '#f4f8f8'), p('M182 44H208V90H182Z', '#3a444d'),
      p('M150 172C150 160 176 156 200 158C240 154 300 156 344 172Z', C.white), e(90, 168, 70, 5, '#8b9da7', 'opacity=".6"'), K.crown('arched', 122, 120, 106, { cap: '#7c2450', rot: -72 }),
      // the crowd
      box(0, 236, 400, 64, '#59646f'),      range(9, i => { const x = 14 + i * 47, y = 262 + (i % 2) * 8; return [p(`M${x - 24} 300C${x - 22} ${y + 8} ${x + 22} ${y + 8} ${x + 24} 300Z`, i % 2 ? '#4b5661' : '#38424d'), e(x, y, 10, 12, ['#5a3b28', '#8a6038', '#3a2a22'][i % 3]), i % 3 === 1 ? p(`M${x - 13} ${y + 8}C${x - 18} ${y - 24} ${x + 18} ${y - 24} ${x + 13} ${y + 8}Z`, '#e4e9ea') : p(`M${x - 19} ${y - 4}H${x + 19}V${y + 1}H${x - 19}ZM${x - 11} ${y - 4}L${x - 8} ${y - 26}H${x + 8}L${x + 11} ${y - 4}Z`, '#11141a')]; }), s('M37 300V196M320 300V190', '#8b9da7', 3), p('M37 180l5 16h-10ZM320 174l5 16h-10Z', '#a9b9c1'),
      [[40, 30], [90, 54], [130, 20], [300, 34], [350, 60], [380, 22], [160, 80], [66, 110], [320, 120], [366, 140], [24, 146], [230, 16], [100, 86], [290, 150], [180, 26]].map((q, i, all) => i ? '' : K.dots(all, C.white, 6.4))] },

  { id: T + 'restoration', cue: 'Back from exile', quiz: true,
    alt: 'A painting in a heavy gold frame shows a king with a huge black curly wig. The left side is still grey and cracked; a brush is bringing the colours back, with a Dutch windmill behind him. May blossom lies below.',
    look: 'The king restored like an old painting: colour returns to Charles II, home from the Netherlands in May.',
    draw: () => { const king = [box(60, 20, 280, 240, '#e7a24a'), K.sky('#6fb3c4', '#f3dfa8', { steps: 3, to: 200 }), box(60, 176, 280, 80, '#4f8a5a'), box(60, 170, 280, 12, '#3f8c98'),
        at(282, 176, 1, form('M-12 0L-8-44H8L12 0Z', '#7a4a2b', 'M2-50H20V0H2Z'), p('M-10-44Q0-60 10-44Z', '#8c2a24'), s('M-34-76L34-14M-31-11L31-79', C.brownDk, 3), p('M-34-76l9-8 24 24-5 6ZM34-14l-9 8-24-24 5-6ZM-31-11l-8-9 24-22 6 5ZM31-79l8 9-24 22-6-5Z', C.white, 'opacity=".9"')),
        form('M188 166C130 170 104 196 96 260H282C274 196 246 170 188 166Z', '#c0322b', 'M196 160H290V262H206Z'), p('M150 172C128 180 114 200 108 260H140C146 226 160 200 178 184ZM226 172C248 180 262 200 268 260H236C230 226 216 200 198 184Z', C.white), s('M124 206l5 7M118 232l5 7M138 196l5 7M132 224l5 7M252 206l-5 7M258 232l-5 7M244 224l-5 7', C.ink, 4), p('M170 172H206L200 214 188 206 176 214Z', C.white),
        at(188, 118, .84, K.head({ hair: 'periwig', hairC: '#231a22', hairLt: '#6a5665', beard: 'moustache', neck: true })), K.crown('arched', 188, 70, 54, { cap: '#5f3b86' })];
      return [box(0, 0, 400, 300, '#3b2b52'), range(10, i => box(i * 42, 0, 20, 300, '#443260')), clip('M66 26H334V250H66Z', king, p('M66 26H172C150 60 178 90 150 120C134 146 168 170 146 200C132 222 150 236 140 250H66Z', '#a7a59f', 'opacity=".86"'), s('M66 70L96 84 90 110 116 122M66 176L92 168 104 190 98 214M130 26L122 48 134 60M66 232L88 236', '#5d5a58', 2.5)),
        p('M44 4H356L334 26H66V250L44 272Z', C.gold), p('M356 4V272H44L66 250H334V26Z', '#c4862a'), p('M52 12H348V264H52ZM60 20V256H340V20Z', C.goldLt, 'fill-rule="evenodd"'), [[55, 15], [345, 15], [55, 261], [345, 261]].map(([x, y]) => [c(x, y, 15, C.gold), c(x, y, 8, C.goldDk)]),
        at(150, 150, 1, p('M0 0C-12 2-24 14-26 24C-12 26 4 18 10 8Z', '#c0322b'), p('M0 0L10 8 20-2 12-10Z', C.stone), p('M12-10L20-2 88-66 82-72Z', '#e2c08a'), { rot: 178, flip: false }),
        s('M0 288C60 270 130 292 200 280C270 290 340 272 400 286', '#4a6b3c', 6), K.repeat(range(13, i => [10 + i * 32, 284 + (i % 3 - 1) * 8]), [p('M12-6q12-12 18 0q-8 8-18 0Z', '#7fa65a'), range(5, k => c(7 * Math.cos(k * 1.257), 7 * Math.sin(k * 1.257), 5, C.white)), c(0, 0, 3.5, C.rose)])]; } },

  { id: T + 'james-ii', cue: 'Catholic heir is born', quiz: true,
    alt: 'Night. A glowing gold cradle with a newborn boy sits in the centre, a cross above it. A king in a long wig leans in proudly from the right; two grown women in green turn away on the left.',
    look: 'Two Protestant daughters were next in line. Then came a Catholic baby boy, and everyone else took fright.',
    draw: () => [box(0, 0, 400, 300, '#1d2149'), c(212, 190, 178, '#2a2f63'), c(212, 190, 128, '#454480'), c(212, 190, 84, '#8a6a9a'), c(212, 190, 52, '#f1c777'), K.rays(212, 190, 20, '#c9a5d0', { opacity: .16, r: 330 }), p('M0 252H400V300H0Z', '#14173a'), p('M60 252H340L380 300H20Z', '#2a2f63'),
      K.cross(212, 118, 88, C.goldLt),
      // daughters turned away
      [[96, 268, 206, '#2f7a5b', '#8f4b2a'], [48, 278, 222, '#1f5c49', '#4a2a1c']].map(([x, y, h, col, hair]) => at(x, y, h / 100, form('M-8-80C-2-84 8-82 10-76L12-56 8-50C20-36 24-14 26 0H-28C-24-20-14-38-8-50L-13-58Z', col, 'M-30-90H0C-6-60-2-40-10 0H-30Z', C.ink, .35), at(1, -91, .12, K.profile(), p('M-10-49C8-52 24-42 22-28C6-30-2-20-6 0C-10 20-16 34-24 40C-24 60-30 80-38 90C-52 60-56 10-48-20C-44-40-30-50-10-49Z', hair), { flip: true }), s('M8-72L15-58-2-54', mix(col, '#ffffff', .15), 7), c(-3, -54, 3, C.skin))),
      // cradle
      form('M150 206H274L262 254H162Z', '#d99a34', 'M216 200H280V260H216Z'), p('M144 200H280V210H144Z', C.goldLt), s('M146 262Q212 284 278 262', C.goldDk, 8), s('M168 252L164 268M256 252L260 268', C.goldDk, 6), s('M176 216L180 248M200 216V248M224 216L224 248M248 216L244 248', C.goldDk, 3), form('M248 206V150C250 128 280 128 284 150V206Z', '#d99a34', 'M266 120H290V210H266Z'),
      p('M154 202C160 184 200 178 236 188L240 202Z', C.white), c(240, 182, 16, C.skin), p('M224 178C224 162 256 160 257 180C250 170 236 170 224 178Z', C.white), s('M229 183q3.5 3 7 0M243 183q3.5 3 7 0', C.ink, 2), s('M237 191h5', '#a9483f', 2), p('M160 201C166 188 190 184 214 192L212 202Z', '#e9c9d2'),
      // father
      form('M330 122C372 124 400 150 404 200V300H296L308 250 292 214 300 156C304 136 312 124 330 122Z', '#6b2f6f', 'M352 110H410V300H340Z'), s('M322 164L314 208 288 210', '#8a4690', 26), s('M292 210L284 209', C.white, 21), at(280, 208, .5, K.hand('fist'), { flip: true }),
      at(328, 88, .66, p('M-40 40H0L22 56 10 84-30 80Z', C.white), K.profile(), p('M-14-54C10-62 28-46 24-30C10-36 2-24 2-8C-8 10-8 30-14 48C-8 70-4 92-14 108C-40 112-58 92-56 60C-64 30-60-46-14-54Z', '#51301f'), s('M-40-26q12-10 24 0M-46 2q12-10 24 0M-46 32q12-10 24 0M-44 62q12-10 24 0M-42 90q12-10 22 0', '#8a5a3a', 5), { flip: true, rot: -14 })] },

  { id: T + 'glorious-revolution', cue: 'Orange, no fight', quiz: true,
    alt: 'A giant orange with a green leaf rises like a sun over a flat calm sea. A single line of ships sails in under it, and a crowned man and woman stand hand in hand on the shore with a sword stuck in the sand.',
    look: 'William of Orange sails in from Holland with Mary beside him, and the sword stays in the sand: no fighting.',
    draw: () => [K.sky('#f9d9a0', '#fdeecb', { steps: 3, to: 190 }), at(18, 27, .91, form('M200 14C268 14 316 62 316 126C316 190 268 236 200 236C132 236 84 190 84 126C84 62 132 14 200 14Z', '#ee7f1e', 'M240 0C290 60 280 170 190 240H330V0Z', '#b94d12', .5), s('M118 96C124 74 138 56 156 46', '#f9b868', 9), [[150, 120], [176, 84], [132, 150], [220, 60], [208, 130], [170, 160]].map(([x, y]) => c(x, y, 2.6, '#c65a14')), p('M192 18C184 12 190 2 200 6L206 18Z', '#5b4a22'), p('M204 14C222-10 262-8 284 14C256 34 222 32 204 14Z', '#3f7a45'), s('M206 14Q244 8 278 14', '#8fbf6d', 2.5)),
      box(0, 190, 400, 110, '#2f8a96'), s('M104 196H296M118 206H282M134 216H262M156 226H240', '#f0a04b', 5), K.foam([[20, 206, 60], [130, 214, 70], [250, 208, 60], [330, 222, 50]], '#d7efe6'),
      K.repeat([[42, 194, .5], [350, 194, .5], [120, 200, .72], [262, 200, .72]], K.galleon(0, 0, 1, { flag: '#8c2a24' })),
      p('M0 254C80 238 140 232 200 234C270 232 330 240 400 256V300H0Z', '#f0d49a'), p('M0 254C80 238 140 232 200 234C270 232 330 240 400 256V262C300 242 100 242 0 262Z', C.white),
      e(200, 290, 60, 6, '#c9a463'), K.person(176, 290, 128, { dress: 'coat', c: '#22315c', c2: '#e3661c', legs: C.white, hair: '#4a2a1c', long: true, hat: 'arched', arms: [[[9, -76], [16, -60], [19, -48]]] }), K.person(224, 290, 122, { dress: 'gown', c: '#fbf6e8', c2: '#e3661c', hair: '#6d3f24', long: true, hat: 'arched', arms: [[[-8, -76], [-16, -62], [-20, -50]]] }),
      s('M318 284V256', C.snow, 7), p('M302 252H334V258H302Z', C.goldDk), s('M318 252V238', C.brownDk, 6), c(318, 234, 5, C.goldDk), e(318, 285, 16, 3.5, '#c9a463')] },

  { id: 'global-power.george-i', cue: 'German, poor English', quiz: true,
    alt: 'A king in a white wig speaks and his speech bubble is full of spiky triangles. Three ministers in a row answer with bubbles full of soft circles, and hold the papers.',
    look: 'He talks German triangles, they talk English circles, so the ministers end up holding the papers.',
    draw: () => [box(0, 0, 400, 300, '#cfe3e6'), range(5, i => box(12 + i * 80, 14, 60, 170, 'none', 'stroke="#ffffff" stroke-width="4"')), box(0, 196, 400, 104, '#9cc0c8'), box(0, 190, 400, 8, C.white),
      K.bubble(168, 48, 122, 66, [128, 96]), p('M124 58l13-24 13 24ZM156 40l12 22 12-22ZM186 58l13-24 13 24Z', '#c0322b'),
      K.bubble(318, 48, 120, 60, [318, 92], '#24506e'), c(288, 48, 9, '#f7d374'), c(312, 48, 9, '#f7d374'), c(338, 48, 9, '#f7d374'),
      // ministers
      [[262, '#2f6b5c'], [318, '#8a5a34'], [374, '#3c4a72']].map(([x, col], i) => [form(`M${x} 156C${x - 28} 158 ${x - 34} 176 ${x - 36} 226H${x + 36}C${x + 34} 176 ${x + 28} 158 ${x} 156Z`, col, `M${x + 6} 150H${x + 50}V230H${x + 6}Z`), p(`M${x - 8} 158H${x + 8}L${x + 5} 186 ${x} 178 ${x - 5} 186Z`, C.white)]), K.repeat([262, 318, 374].map(x => [x, 128, .5]), K.head({ hair: 'powdered', hairC: '#a8998a', turn: -1 })),
      p('M176 214H400V300H188Z', '#7a3b26'), p('M172 206H400V218H172Z', '#a85a36'), K.repeat([[232, 200], [288, 204], [344, 200]], [form('M-8-26L28-30 32 4-4 8Z', C.paper, 'M14-40h40v60h-36Z', C.ink, .1), s('M2-17l19-2M3-9l19-2M4-1l12-1', C.stone, 2.5), at(-8, -2, .38, K.hand('fist'))]),
      // the king, large, in profile
      form('M70 170C24 172 0 196 0 230V300H170L160 232C152 192 120 170 70 170Z', '#c0322b', 'M0 170H56C40 220 50 260 40 300H0Z'), p('M86 172L116 178 128 240 118 300H96L104 236Z', C.white), p('M104 180C116 186 122 200 116 214C108 206 102 196 104 180Z', '#f0e6d0'), s('M134 240L142 300', C.gold, 5), s('M60 176C96 196 104 250 96 300', '#4a7fb5', 14),
      form('M96 186C120 184 136 196 146 208L172 212 170 240 136 240C116 236 98 222 96 186Z', '#d8453a', 'M90 222L180 230V250H90Z'), form('M158 208L180 212 176 242 156 242Z', C.white, 'M150 230H190V250H150Z'), at(182, 226, .8, K.hand('palm'), { rot: -28 }),
      at(80, 122, 1.12, K.profile({ skin: '#f3c3a0', dk: '#d6936c' }), p('M-8-56C16-60 28-46 24-32C12-38 4-30 2-14C-2-2-10-2-12 10C-8 22-14 30-12 42C-10 56-16 64-22 68C-46 72-60 52-54 30C-62 10-56-10-52-18C-54-44-32-58-8-56Z', '#fbf6ea'), s('M-42-30q14-10 26-2M-46-10q14-10 28-2M-46 12q14-10 28-2M-44 34q14-10 26-2M-38 54q10-8 20-2', '#b9b4a8', 4)), K.crown('arched', 72, 62, 66, { cap: '#7c2450', rot: -8 })] },

  { id: 'global-power.victoria', cue: 'Queen at 18, widow in black', quiz: true,
    alt: 'An old queen in black with a white veil and tiny crown sits before an oval mirror. The face looking back is herself as a girl of eighteen, in white, with her hair down.',
    look: 'The old widow in black looks in the mirror and sees the teenager who became queen: almost 64 years between them.',
    draw: () => [box(0, 0, 400, 300, '#a183ae'), range(7, i => range(5, k => [p(`M${20 + i * 62 + (k % 2) * 31} ${14 + k * 62}c12 8 12 20 0 30c-12-10-12-22 0-30Z`, '#927399')])), box(0, 250, 400, 50, '#5a3d66'), box(0, 246, 400, 6, '#c9b0d2'),
      // mirror
      form('M66 262H156L170 290H52Z', '#4a2a1c', 'M112 250H180V300H112Z'), box(104, 230, 14, 40, '#6b4027'), e(111, 130, 88, 118, C.goldDk), e(109, 129, 82, 112, C.gold), clip('M111 24C152 24 184 72 184 130C184 188 152 236 111 236C70 236 38 188 38 130C38 72 70 24 111 24Z', box(30, 20, 160, 220, '#cfe9ea'), p('M30 20H100L30 130Z', '#e6f6f4'), 
        form('M108 176C70 178 52 204 46 250H174C168 204 146 178 108 176Z', '#fffdf6', 'M30 170H96C80 200 78 230 74 250H30Z', '#8fb4c0', .5), s('M80 190Q108 206 138 190', '#bcd6da', 4),
        at(104, 124, 1, K.profile({ skin: '#f8d3b4', dk: '#e3a583' }), p('M-8-52C14-56 26-44 22-30C8-36-2-22-6-4C-8 22-10 34-16 48C-14 70-20 84-30 92C-52 88-62 60-54 30C-60-10-52-48-8-52Z', '#8a5530'), s('M-40-28C-26-40-10-42 6-38M-48 0C-36-14-26-18-16-18M-44 34C-38 20-32 14-22 12M-40 62C-36 50-32 46-24 44', '#b57a4b', 4))), s('M58 60L84 40M54 80L98 44', C.white, 5, 'opacity=".8"'),
      // the widow
      form('M282 144C236 148 214 176 206 218L188 300H400V196C384 160 340 142 282 144Z', '#17141f', 'M310 130H410V300H330Z', '#000000', .5), s('M226 220C216 246 214 270 212 296M256 230C244 254 242 276 242 298', '#3d3650', 4), form('M330 150C372 160 396 200 400 250V300H378C380 230 366 180 322 160Z', '#6b2f3c', 'M390 150H410V300H390Z'),
      s('M288 186L258 226 230 224', '#2a2536', 28), s('M240 225L230 224', C.white, 20), at(226, 224, .56, K.hand('fist'), { flip: true }), s('M238 172Q256 192 282 178', '#5e8bbd', 7),
      at(278, 106, 1.02, K.profile({ skin: '#eec3a6', dk: '#cc9379' }), p('M-8-52C12-56 24-44 21-30C8-34 0-24-4-8C-10 8-20 12-30 12C-50 0-50-48-8-52Z', '#d5d3d6'), s('M2 34Q10 40 16 38M4 8Q10 12 16 10', '#cc9379', 2.5), { flip: true }), p('M268 54C300 44 326 60 328 100C332 140 352 160 364 184C334 190 306 176 300 150C296 120 304 80 268 62Z', '#fdfaf4'), s('M300 70C314 96 310 140 334 170M314 74C322 100 322 134 344 164', '#c9c3d0', 3), K.crown('small', 282, 58, 38, { rot: 8 })] },

  { id: 'democracy.constitutional-monarchy', cue: 'Reigns, does not rule', quiz: true,
    alt: 'A great ship cuts through green water. Its golden figurehead is a king with crown, robe and sceptre leaning out over the bow, while at the stern a small person in a dark suit holds the wheel.',
    look: 'The golden king is the figurehead everyone sees. The Prime Minister, in the plain suit at the back, does the steering.',
    draw: () => [K.sky('#8fd3cc', '#e4f3dc', { to: 210 }), c(330, 66, 30, '#f7d374'), K.cloud(230, 60, .7, C.white), K.cloud(110, 40, .55, C.white),
      // masts and sails
      s('M206 176V10M300 172V34', C.brownDk, 6), form('M152 26Q206 38 262 26Q276 80 262 130Q206 116 152 130Q168 78 152 26Z', C.paper, 'M212 0H290V140H206Q232 70 212 0Z', '#4d8c8c', .25), form('M270 48Q300 56 334 48Q346 90 334 132Q300 122 270 132Q280 88 270 48Z', C.paper, 'M306 40H350V140H300Z', '#4d8c8c', .25), s('M206 14L88 134', C.brownDk, 2),
      p('M206 12C230 2 240 18 262 8V24C240 32 230 16 206 26Z', C.red),
      // hull: bow left
      form('M96 150C150 176 220 178 284 170L288 146H388L384 200C380 234 366 256 350 270H156C120 240 104 196 96 150Z', '#1f3a5f', 'M100 214C200 236 300 232 400 210V290H100Z'), s('M106 176C170 200 280 200 384 180', C.gold, 6), s('M290 148H386', C.gold, 6), range(5, i => box(160 + i * 40, 204, 16, 14, C.goldLt)), s('M292 146V128M316 146V128M368 146V128M386 146V128M290 128H390', C.goldDk, 4),
      s('M130 158L84 132', C.brownDk, 7),
      // figurehead
      form('M110 152C94 144 84 120 78 104L52 100C40 112 36 132 44 152C54 178 82 200 112 206C116 190 116 170 110 152Z', C.gold, 'M48 150C66 170 88 176 120 170V210H60Z', C.goldDk, .8), p('M112 206C96 218 84 208 90 200C96 206 106 204 110 194Z', C.gold), s('M60 128C70 150 86 164 108 172M50 144C62 166 82 182 106 190', C.goldLt, 4), s('M74 116L58 146 36 138', C.goldLt, 14), s('M40 158L18 84', '#fff0c0', 4), c(17, 80, 7, '#fff0c0'), c(33, 137, 8, C.goldLt),
      at(62, 82, .56, K.profile({ skin: C.goldLt, dk: C.goldDk, lips: C.goldDk, eye: false }), p('M-10-48C10-50 22-40 20-30C6-32-2-16-6 6C-10 30-8 36-20 50C-44 54-52 26-46 0C-52-30-36-48-10-48ZM-6 24C6 30 14 16 26 16C28 34 24 56 8 66C-4 58-8 40-6 24Z', C.goldDk), { flip: true, rot: 8 }), K.crown('fleur', 67, 58, 42, { rot: 10, gold: C.goldLt, light: C.white }),
      // the PM at the wheel
      K.person(350, 146, 86, { dress: 'suit', c: '#232a3a', legs: '#232a3a', hair: '#55392a', arms: [[[-9, -74], [-22, -58], [-34, -62]]], armC: '#323b50' }), p('M348 80l3 0 2 16-4 4-3-4Z', C.red), c(316, 100, 17, 'none', `stroke="${C.brown}" stroke-width="5"`), s(range(4, i => { const a = i * Math.PI / 4; return `M${316 + 24 * Math.cos(a)} ${100 + 24 * Math.sin(a)}L${316 - 24 * Math.cos(a)} ${100 - 24 * Math.sin(a)}`; }).join(''), C.brown, 3.5), p('M312 116H320L324 146H308Z', C.brownDk),
      box(0, 256, 400, 44, '#2a8f86'), p('M60 262C90 246 120 238 150 252C190 268 260 250 300 258C340 264 370 250 400 256V270H40Z', C.white), p('M0 268C60 258 120 276 190 266C260 258 330 276 400 266V300H0Z', '#1d746e'), K.foam([[30, 284, 60], [140, 290, 70], [270, 282, 80]], '#9ed8c6')] },

  { id: 'democracy.elizabeth-ii', cue: 'Diamond Jubilee', quiz: true,
    alt: 'A gigantic sparkling diamond hangs over a street party. Bunting zigzags between terraced houses down to a long table with cakes, and a small lady in a bright pink coat and hat stands at its head with a corgi.',
    look: 'A diamond for 60 years: the queen’s street party of 2012, with bunting, cake and a corgi.',
    draw: () => [K.sky('#36b0d8', '#bfe9ee', { to: 210 }), K.rays(200, 78, 20, '#ffffff', { opacity: .45, r: 400 }),
      // houses in perspective
      form('M0 40L112 116V214L0 262Z', '#d9653f', ['M0 200L112 170V214L0 262Z']), p('M0 40L112 116V106L0 10Z', '#5b3a3e'), form('M400 40L288 116V214L400 262Z', '#efb95a', ['M400 40L288 116V214L400 262Z']), p('M400 40L288 116V106L400 10Z', '#5b3a3e'),
      [0, 1].map(m => { const X = x => m ? 400 - x : x, Y = (x, f) => 40 + .679 * x + f * (222 - 1.108 * x), pane = (a, b, f, h) => `M${X(a)} ${Y(a, f)}L${X(b)} ${Y(b, f)}V${Y(b, h)}L${X(a)} ${Y(a, h)}Z`; return [p([[6, 24], [48, 62], [80, 91]].map(([a, b]) => pane(a, b, .14, .4)).join('') + pane(26, 38, .52, .8) + pane(64, 73, .52, .8) + pane(93, 100, .52, .8), '#fdf3d0'), p(pane(4, 20, .5, 1) + pane(46, 58, .5, 1) + pane(80, 88, .5, 1), m ? '#23407c' : '#1f6f86'), s(`M${X(42)} ${Y(42, 0)}V${Y(42, 1)}M${X(77)} ${Y(77, 0)}V${Y(77, 1)}`, '#5b3a3e', 2, 'opacity=".5"')]; }),
      p('M0 262L112 214H288L400 262V300H0Z', '#8f9fae'),
      // diamond
      at(30, 2, .85, form('M130 62L162 28H238L270 62 200 152Z', '#dff6fb', ['M200 152L228 62H270Z', 'M238 28L228 62H270Z', 'M162 28L172 62H130Z'], '#3a8fc0', .55), p('M172 62L162 28 200 62 238 28 228 62ZM172 62H200V152Z', '#ffffff'), p('M172 62L200 28 228 62 200 152Z', '#a7e0f0', 'opacity=".55"'), s('M130 62H270M162 28L172 62 200 152 228 62 238 28M172 62L200 28 228 62M130 62L162 28H238L270 62 200 152Z', '#ffffff', 3)),
      p('M292 22l5 13 13 5-13 5-5 13-5-13-13-5 13-5ZM112 92l4 9 9 4-9 4-4 9-4-9-9-4 9-4ZM114 20l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z', C.white),
      // bunting
      [[0, 76, 400, 60, 80], [40, 122, 330, 118, 44]].map(([x0, y0, x1, y1, sag], j) => { const at2 = t => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t) * .95], n = j ? 13 : 15; return [s(curve(range(9, i => at2(i / 8))), C.white, 2), range(n, i => { const [x, y] = at2((i + .5) / n), k = j ? 8 : 11; return p(`M${x - k} ${y - 1}h${2 * k}l${-k} ${k * 1.9}Z`, [C.red, C.white, '#23407c'][i % 3]); })]; }),
      // table
      at(200, 242, 1, K.person(0, 0, 92, { dress: 'gown', c: '#e8408a', c2: '#e8408a', hair: '#eceae6', arms: [[[-9, -76], [-15, -62], [-10, -52]]], armC: '#d0337a' }), p('M-18-87H18V-82H-18ZM-13-87C-13-104 13-104 13-87Z', '#c22a70'), c(10, -94, 4.5, C.goldLt), s('M-8-71Q0-64 8-71', C.white, 3, 'stroke-dasharray="0.1 4"'), s('M10-69L19-54 13-44', '#d0337a', 7), box(6, -43, 14, 11, C.ink), s('M9-43q4-8 8 0', C.ink, 2)),
      p('M158 226H242L330 300H70Z', '#fdf3d0'), p('M158 226H242L247 230H153Z', '#ffffff'), p('M190 226H210L232 300H168Z', '#c0322b'), [[170, 238, 8], [230, 240, 8], [134, 262, 12], [266, 264, 12]].map(([x, y, r], i) => [e(x, y + r * .6, r * 1.3, r * .4, '#a7bcc6'), p(`M${x - r} ${y + r * .5}V${y - r * .5}H${x + r}V${y + r * .5}Z`, i % 2 ? '#c98a4b' : '#8a5230'), p(`M${x - r} ${y - r * .1}V${y - r * .7}Q${x} ${y - r * 1.3} ${x + r} ${y - r * .7}V${y - r * .1}Z`, i % 2 ? '#e7649b' : C.white), c(x, y - r * 1.1, r * .3, C.red)]),
      // the queen and her corgi
      K.corgi(326, 268, 1)] },
];
