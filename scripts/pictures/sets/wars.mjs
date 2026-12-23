// Wars (contrast "wars"). One oversized object each; see ../kit.mjs and ../props/battles.mjs.
import * as K from '../kit.mjs';
import * as B from '../props/battles.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const { limb, flag, pole, fire, smoke, soldier, star, brodie } = B;
const M = 'middle-ages.', G = 'global-power.', W = 'world-wars.', S = 'since-1945.';
const lily = [s('M0 0Q-4-30 0-58', '#2f6b45', 5), p('M0-10C-20-20-26-40-24-56C-10-46-2-32 0-10ZM2-4C18-12 28-28 28-44C14-36 4-24 2-4Z', '#3f8a55'), p('M-6-56C-8-72-22-82-30-84C-24-94-10-94-4-88C-6-100 4-108 8-108C14-100 14-92 12-88C20-94 32-90 36-82C24-80 12-70 8-56Z', C.white), p('M8-56C12-70 24-80 36-82C30-88 20-92 12-88C6-80 2-68 0-56Z', '#d5dccb'), s('M2-68L0-84M5-68L10-84', C.gold, 3)];
const fleur = (x, y, k, col = C.goldLt) => at(x, y, k, p('M0-16C8-6 8 0 3 6H-3C-8 0-8-6 0-16ZM-5 6C-8-4-18-6-18 2C-18 8-12 8-11 4C-8 4-7 6-7 8H7C7 6 8 4 11 4C12 8 18 8 18 2C18-6 8-4 5 6ZM-7 9H7L4 18H-4Z', col));
const lion = (x, y, k, col = C.goldLt) => at(x, y, k, p('M-22-2C-30-4-30-16-22-18C-24-12-22-8-16-8H6C6-18 22-20 24-10L20-4C20 2 16 4 12 4L16 14H10L6 6H-8L-12 14H-18L-16 4Z', col));

export default [
  { id: M + 'crusades', cue: 'A cross sewn on', quiz: true,
    alt: 'A knight in chain mail is sewing a big red cross on to his white tunic with an oversized needle and red thread. Behind him a road winds east across the desert to a walled city with a golden dome, under a rising sun.',
    look: 'Crusade comes from cross: he stitches one on, then takes the road east to Jerusalem.',
    draw: () => [K.sky('#e88f6a', '#fbe0a0', { steps: 5, to: 190 }), c(320, 122, 56, '#fdeec0'), p('M160 176C240 160 330 162 400 170V300H120Z', '#e3b25c'), p('M400 206C340 196 250 210 180 250V300H400Z', '#cf9544'),
      // the city
      at(318, 172, 1, p('M-66 0V-26H-58V-32H-50V-26H-42V-32H-34V-26H-26V-32H-18V-26H18V-32H26V-26H34V-32H42V-26H50V-32H58V-26H66V0Z', '#a8643f'), box(-34, -44, 14, 20, '#c9824f'), box(26, -50, 12, 26, '#c9824f'), p('M26-50L32-60 38-50Z', '#8a4a35'), box(-12, -42, 26, 18, '#d99a5e'), p('M-14-42C-16-66 18-66 16-42Z', C.gold), p('M2-62C10-60 16-54 16-42H4Z', C.goldDk), s('M1-62V-70', C.gold, 2.5), p('M-7 0V-12A7 7 0 0 1 7-12V0Z', '#4a2a22')),
      s('M314 176C300 190 360 196 340 214C310 236 240 236 216 300', '#fbe6b0', 11), K.repeat([[270, 214, .7], [380, 204, .5]], p('M-24 0C-20-10 12-10 28 0Z', '#b87f38')),
      // knight
      form('M20 300C20 210 44 158 104 150H140C196 158 214 210 220 300Z', '#8f9ba3', 'M128 140H230V300H140Z'), s(range(4, i => `M${34 - i * 3} ${206 + i * 24}q8 8 14 0M${194 + i * 5} ${206 + i * 24}q8 8 14 0`).join(''), '#5d6b75', 3),
      form('M64 164C90 148 152 148 178 164L186 300H54Z', C.white, 'M128 140H200V300H140Z', '#8f7a6a', .28), 
      p('M104 180H138V214H172V246H138V300H104V246H70V214H104Z', C.red), s('M104 180H138V214H172V246H138V300M104 300V246H70V214H104V180', '#fbe0a0', 2.5, 'stroke-dasharray="6 5"'),
      // coif and face
      form('M121 24C70 24 70 74 74 104C76 134 62 152 54 166C90 180 152 180 188 166C180 152 166 134 168 104C172 74 172 24 121 24Z', '#a7b2b9', 'M130 10H200V190H140Z'), s(range(5, i => `M${84 - i * 3} ${116 + i * 11}q9 7 18 0M${140 + i * 3} ${116 + i * 11}q9 7 18 0`).join('') + 'M100 40q10-8 20-2M130 38q10-4 20 6', '#6b7880', 3),
      clip('M121 46C92 46 88 76 92 100C96 124 108 134 121 134C134 134 146 124 150 100C154 76 150 46 121 46Z', at(121, 88, .92, K.head({ hair: 'none', hairC: '#7a4a2b', beard: 'full', eyes: 'down', neck: false }))),
      // hands, needle and thread
      limb([[212, 226, 34], [222, 262, 28], [196, 258, 20]], '#7b8790'), at(192, 254, .66, K.hand('fist'), { flip: true, rot: 10 }), limb([[30, 226, 34], [22, 268, 30], [58, 274, 20]], '#a7b2b9'), at(58, 272, .66, K.hand('fist'), { rot: -10 }),
      s('M172 230C196 180 236 190 226 150C222 130 244 124 262 136', '#d8352c', 4), at(176, 236, 1, p('M0-2.500L-46 0 0 2.500 50 5C58 4 58-4 50-5Z', '#f4f8f8'), s('M42 0H50', '#5d6b75', 2.5), { rot: -50, flip: false })] },

  { id: M + 'hundred-years-war', cue: 'Really 116 years', quiz: true,
    alt: 'Two very old knights with white beards down to the ground still cross swords in front of a giant hourglass. One wears red with gold lions, the other blue with gold lilies. Sixteen candles burn on top of the hourglass, which is nearly empty.',
    look: 'They fought until their beards reached the floor: a hundred years in the glass, plus sixteen candles on top.',
    draw: () => [box(0, 0, 200, 300, '#d6a08a'), box(200, 0, 200, 300, '#9db4cf'), K.rays(200, 150, 22, '#fff6e0', { opacity: .3 }), p('M0 262H400V300H0Z', '#7a6a58'), p('M0 262H400V268H0Z', '#94826c'),
      // hourglass with candles
      p('M126 258H274V274H126ZM126 48H274V64H126Z', '#8a5430'), p('M126 268H274V274H126ZM126 58H274V64H126Z', '#5a3420'), box(132, 64, 8, 196, '#a86a3c'), box(260, 64, 8, 196, '#7a4a2b'),
      form('M150 64H250C252 110 236 134 208 160C236 186 252 212 250 258H150C148 212 164 186 192 160C164 134 148 110 150 64Z', '#f3f8f4', 'M206 60H260V260H206Q240 160 206 60Z', '#7a9aa8', .3), p('M176 128Q200 122 224 128Q212 146 204 158H196Q188 146 176 128Z', '#e0a93f'), s('M200 156V230', '#e0a93f', 3), p('M152 256C152 226 178 206 200 202C222 206 248 226 248 256Z', '#e0a93f'), p('M200 202C222 206 248 226 248 256H214Q218 224 200 202Z', '#b57a2a'), s('M160 76Q158 108 176 126', C.white, 5),
      K.repeat(range(16, i => [134.500 + i * 8.750, 48, i % 2 ? .92 : 1.08]), [p('M-2.600 0V-20H2.600V0Z', '#c3392f'), p('M-2.600 0V-20H-.6V0Z', C.white), p('M0-36C5-29 3-23 0-23C-3-23-5-29 0-36Z', '#f8b030')]),
      // knights
      K.repeat([[84, 276], [316, 276, 1, ' scale(-1 1)']], [limb([[-12, -84, 34], [-22, -44, 22], [-26, -4, 16]], '#6b7680'), limb([[12, -84, 34], [22, -44, 22], [26, -4, 16]], '#8795a0'), p('M-38-4H-16V4H-42ZM16-4H38L46 4H16Z', '#4c5a66'), limb([[24, -156, 30], [52, -138, 22], [74, -152, 16]], '#8795a0')]),
      [[84, 0, '#c3302a'], [316, 1, '#2b5fa8']].map(([x, f, col]) => at(x, 276, 1, form('M-30-166C-14-176 20-176 32-166L36-72H-38Z', col, 'M8-180H50V-60H14Z'), { flip: !!f })),
      K.repeat([[84, 276], [316, 276, 1, ' scale(-1 1)']], [at(2, -196, .58, K.head({ hair: 'none', hairC: '#cfd2d0', old: true })), form('M-22-198C-26-240 30-240 26-198L22-204C18-216-14-216-18-204Z', '#aab7be', 'M6-250H50V-190H10Z'),
        form('M-16-190C-12-180 14-180 20-190C32-150 26-110 24-70C22-40 12-14 4-4C-8-18-18-50-20-90C-22-130-26-160-16-190Z', '#f6f4ee', 'M6-200H40V0H2C12-60 14-130 6-200Z', '#8f949a', .3), s('M-8-160Q-10-100 0-40M8-160Q14-100 8-46M-2-178H8', '#c5c8c8', 2.5),
        at(76, -152, .5, K.hand('fist'), { rot: -30 }), limb([[-26, -154, 30], [-44, -128, 22], [-40, -104, 15]], '#6b7680')]),
      [[84, 0, '#c3302a'], [316, 1, '#2b5fa8']].map(([x, f, col]) => at(x, 276, 1, form('M-72-142H-12V-104C-14-80-28-66-42-58C-56-66-70-80-72-104Z', col, 'M-40-150H0V-50H-40Z'), s('M-72-142H-12V-104C-14-80-28-66-42-58C-56-66-70-80-72-104Z', C.goldLt, 3), K.repeat([[-56, -122], [-28, -122], [-42, -92]], f ? fleur(0, 0, .66) : lion(2, 2, .46)), { flip: !!f })),
      at(166, 124, 1, box(-3, -84, 7, 84, C.snow), p('M-3-84L.5-94 4-84Z', C.snow), box(-11, 0, 23, 5, C.gold), { rot: 38 }), at(234, 124, 1, box(-4, -84, 7, 84, '#c9d3d8'), p('M-4-84L-.5-94 3-84Z', '#c9d3d8'), box(-12, 0, 23, 5, C.gold), { rot: -38 })] },

  { id: M + 'wars-of-roses', cue: 'Lancaster against York', quiz: true,
    alt: 'Two enormous roses face each other like fighters, a red one on the left and a white one on the right, their thorny stems crossed like swords. A single gold crown hangs in the air between them.',
    look: 'Red for Lancaster, white for York, thorns crossed, and one crown that both of them want.',
    draw: () => { const leafy = (k, o, col, dark) => at(0, 0, k, K.repeat(range(5, i => [0, 0, 1, ` rotate(${o + i * 72})`]), form('M0 6C-44-6-50-58-22-72C-10-80-4-70 0-66C4-70 10-80 22-72C50-58 44-6 0 6Z', col, 'M4-90H60V10H0Z', dark, .7))), petals = (a, b, d) => [leafy(1, 0, a, b), leafy(.56, 36, d, b), c(0, 0, 15, C.gold), K.dots(range(8, i => [10 * Math.cos(i * .785), 10 * Math.sin(i * .785)]), C.goldDk, 4)], leaf = 'M0 0C6-26 34-34 54-26C46-6 22 8 0 0Z';
      return [box(0, 0, 200, 300, '#5b1f2c'), box(200, 0, 200, 300, '#2f4a66'), K.rays(200, 96, 20, '#ffffff', { opacity: .08 }), p('M0 270Q200 246 400 270V300H0Z', '#1f3a30'),
        s('M96 132C120 200 210 230 296 304', '#4f8a55', 11), s('M304 132C280 200 190 230 104 304', '#2f6b45', 11), p('M126 188l-18 2 14 12ZM166 226l-6 18 18-8ZM216 240l14-14 2 20ZM142 194l16-10 0 20Z', '#4f8a55'), p('M274 188l18 2-14 12ZM234 226l6 18-18-8ZM184 240l-14-14-2 20ZM258 194l-16-10 0 20Z', '#2f6b45'),
        [[118, 184, 160], [282, 184, -10], [240, 262, 10], [160, 262, 140]].map(([x, y, r]) => at(x, y, .95, form(leaf, '#4f8a55', 'M0 0L54-26 40 20H0Z'), { rot: r })),
        at(90, 100, 1.08, petals('#d8302c', '#8c1822', '#ee5a4a')), at(310, 100, 1.08, petals('#fffaf0', '#a9b4c0', '#ffffff')),
        K.rays(200, 120, 14, C.goldLt, { r: 62, opacity: .6 }), K.crown('arched', 200, 146, 74, { cap: '#6d4b86' })]; } },

  { id: G + 'american-independence', cue: 'Thirteen colonies leave', quiz: true,
    alt: 'A harbour at dusk. A ship under one huge sail of thirteen red and white stripes, with a blue corner holding a ring of white stars, heads out to open sea. A crowned teapot is left on the quay and tea chests float in the water.',
    look: 'Tea tax overboard, and thirteen stripes sail away from the king. The ring of stars is the traditional first flag.',
    draw: () => [K.sky('#3f8fb0', '#f8d9a0', { steps: 5, to: 210 }), c(330, 170, 34, '#fbe9b8'), K.cloud(56, 60, .8, '#cfe3da'), box(0, 204, 400, 96, '#2b6d86'), s('M300 214H362M308 224H352', '#fbe9b8', 4),
      // ship
      at(222, 236, 1, s('M-2 0V-222', C.brownDk, 7), 
        clip('M-92-196Q0-216 98-196Q120-120 98-34Q0-54-92-34Q-70-120-92-196Z', range(13, i => box(-100, -214 + i * 13.900, 230, 14.200, i % 2 ? C.white : '#c3302a')), box(-100, -216, 92, 98.500, '#24407a'), range(13, i => star(-52 + 27 * Math.cos(i * .4833 - 1.57), -160 + 27 * Math.sin(i * .4833 - 1.57), 6, C.white)), p('M50-220H130V-20H30Q90-120 50-220Z', C.ink, 'opacity=".16"')), s('M-96-196Q0-216 102-196', C.brownDk, 6), p('M-2-222L38-230 32-222 40-212-2-210Z', '#c3302a'),
        form('M-108-26C-60-18 60-18 112-34C108-4 92 22 70 32H-76C-96 20-106 0-108-26Z', '#7a4a2b', 'M-120 6H120V40H-120Z'), s('M-104-18C-60-8 60-8 108-24', C.gold, 4), s('M108-32L150-58', C.brownDk, 6), range(5, i => box(-70 + i * 32, 0, 11, 10, '#33201a'))),
      p('M90 268C120 254 150 270 180 262C230 252 270 272 300 262C330 254 360 262 400 258V300H90Z', '#1f5468'), s('M112 264Q160 254 206 264M240 264Q290 252 338 262', '#cfe6e4', 4),
      // quay, teapot with crown
      p('M0 226H104V300H0Z', '#6b5648'), p('M0 220H112V232H0Z', '#8f7560'), s('M20 232V300M52 232V300M84 232V300', '#4a3a32', 5),
      at(62, 184, .94, form('M-30-16C-44 10-34 32-20 36H20C34 32 44 10 30-16Z', '#eef1ea', 'M6-30H50V40H10Z', '#4f7f96', .4), s('M30-2C52-10 50 24 28 20', '#cfd8d4', 7), form('M-32 2C-46 0-46-18-56-22L-48-28C-34-24-36-10-28-10Z', '#eef1ea', 'M-60-10H0V10H-60Z', '#4f7f96', .2), box(-24, 36, 48, 5, '#b9c5c2'), s('M-32 10H33', '#3f6fa8', 4), K.crown('arched', 0, -16, 54, { cap: C.wine })),
      // tea chests
      [[116, 286, -12], [330, 288, 10], [212, 290, 6]].map(([x, y, r]) => at(x, y, 1, form('M-20-20H20V12H-20Z', '#c98d4f', 'M6-30H30V20H6Z'), p('M-20-20L-10-30H30L20-20Z', '#e0ab6b'), s('M-20-4H20M-10-20V12M10-20V12', '#7a4a2b', 2.5), p('M-8-30q8-14 16 0Z', '#3f5a35'), { rot: r })), p('M90 296C130 288 160 298 200 294C250 290 300 300 400 292V300H90Z', '#2b6d86')] },

  { id: G + 'crimean-war', cue: 'First media war', quiz: true,
    alt: 'A photographer hides under a black cloth behind an enormous old wooden camera on a tripod. In its round lens shines a bronze cross-shaped medal on a crimson ribbon. Across the brown valley stand cannons and smoke, and three flags on a hill.',
    look: 'The war everybody saw in the papers: the camera looks at Crimea and catches a Victoria Cross. The flags are Britain, France and Turkey.',
    draw: () => [K.sky('#a58a68', '#ecd9b0', { steps: 4, to: 170 }), smoke(52, 156, .9, '#8a7458'), smoke(110, 150, .6, '#94805f'), p('M0 150C50 126 90 130 130 154C200 160 270 120 340 124L400 118V300H0Z', '#a07f4e'), p('M0 190C90 164 220 186 400 158V300H0Z', '#7f6238'), p('M0 236C120 214 280 226 400 214V300H0Z', '#5f4828'),
      // flags of the allies on the hill
      [['union', 274], ['france', 316], ['ottoman', 358]].map(([f, x], i) => [pole(x, 140, 124 - i * 6, C.brownDk, 3), flag(f, x, 18 + i * 6, 38, { h: 25 })]),
      // enemy guns
      K.repeat([[28, 176, .8], [78, 170, .7], [40, 212, 1]], [p('M-4-14L36-24 38-15-2-3Z', '#2f3238'), c(-2, 0, 11, 'none', 'stroke="#3a2618" stroke-width="4"'), s('M-2-10V10M-12 0H8M-10 6L-28 12', '#3a2618', 3)]), 
      K.repeat([[14, 232], [60, 242], [96, 214], [116, 246]], e(0, 0, 7, 5, '#2f3238')),
      // tripod
      s('M206 196L156 296M206 196L262 296', '#8a5430', 10), s('M206 196L214 290', '#5a3420', 10),
      // photographer
      limb([[318, 240, 38], [324, 270, 26], [318, 300, 22]], '#33302f'), limb([[340, 240, 36], [350, 270, 25], [352, 300, 22]], '#22201f'),
      form('M268 74C300 58 344 74 356 112C366 150 362 200 364 250C340 262 312 262 294 250L286 190H262Z', '#2a2430', 'M330 60H380V270H330C346 190 346 120 330 60Z', '#000000', .4), s('M290 96C320 110 330 150 328 200M282 130C298 150 304 180 306 220', '#4a4152', 4),
      limb([[296, 190, 26], [276, 212, 20], [256, 196, 13]], '#4a4152'), at(258, 196, .56, K.hand('fist'), { flip: true, rot: 40 }),
      // camera
      p('M196 82H226V192H196Z', '#4a3040'), s('M202 82V192M210 82V192M218 82V192', '#6b4a5c', 3), form('M224 70H274V204H224Z', '#a8652f', 'M250 60H280V210H250Z'), form('M130 70H198V204H130Z', '#c07a3a', 'M130 176H200V210H130Z'), p('M130 70H198V78H130Z', '#e0a55a'), s('M138 86V196M190 86V196', '#8a5228', 3), p('M124 200H280V210H124Z', '#6b4027'),
      e(128, 138, 50, 56, '#8a5f1f'), e(120, 138, 50, 56, '#d9a441'), e(118, 138, 41, 47, '#6b4a1a'), e(116, 138, 37, 43, '#23303c'), p('M88 116C96 100 112 96 124 98C106 106 96 122 94 142Z', '#5d7f92'),
      // Victoria Cross
      p('M100 98H132V120L126 126H106L100 120Z', '#9c1f36'), p('M100 98H108V123L106 126 100 120Z', '#c23a50'), box(98, 119, 36, 5, '#c99352'), at(116, 146, .92, p('M-6-6L-17-25H17L6-6 25-17V17L6 6 17 25H-17L-6 6-25 17V-17Z', '#d39a5c'), p('M0 0L17-25 6-6 25-17V17L6 6 17 25Z', '#a86a35'), c(0, 0, 7.5, '#e9bd84'), c(0, 0, 4, '#a86a35'))] },

  { id: G + 'boer-war', cue: 'Farmers in South Africa', quiz: true,
    alt: 'A tall bearded farmer in a wide-brimmed hat stands beside his plough on dry orange grassland with a rifle over his shoulder and a belt of cartridges. Down in the valley a long thin column of soldiers in pale sun helmets is held up.',
    look: 'Boer is Dutch for farmer: a plough in one hand, a rifle on his shoulder, and an empire kept waiting in the valley.',
    draw: () => [K.sky('#e9a04f', '#fbe3a8', { steps: 5, to: 180 }), c(76, 84, 32, '#fdf0c4'), p('M0 150H60L74 128H130L146 152H230L250 118H330L348 146H400V230H0Z', '#c4793f'), p('M74 128H130L134 134H70ZM250 118H330L334 126H246Z', '#d9955a'), p('M0 176C110 164 260 172 400 160V300H0Z', '#d9a349'), 
      // column
      s('M0 208C70 196 130 190 200 184C260 180 330 176 400 176', '#f0c877', 12), K.repeat(range(15, i => [8 + i * 14.500, 208 - i * 1.700, 1 - i * .022]), [p('M-4-14H4L5 2H-5Z', '#a3814e'), s('M5-6L10-28', '#4a3428', 1.8), c(0, -17, 3.4, C.skin), p('M-8-18Q0-28 8-18Z', '#fdf3d6')]), pole(16, 192, 44, C.brownDk, 2.5), flag('union', 16, 149, 34, { h: 22 }),
      at(366, 176, .72, s('M0 0C4-20-6-30 2-50M0-26L22-52M0-34L-20-54', '#5a3a24', 6), p('M-52-50C-40-68 40-70 56-50C40-44-36-44-52-50ZM-30-64C-14-78 30-76 38-64Z', '#6d7a3a')),
      p('M0 232C90 214 250 218 400 210V300H0Z', '#a8622f'), s('M0 252Q200 226 400 236M0 272Q200 246 400 256M10 296Q200 268 400 278', '#7f4422', 5),
      // plough
      s('M90 206L128 246L176 254', '#5a3420', 8), s('M100 196L136 238', '#8a5430', 8), p('M134 240L186 250 206 278C176 284 152 274 142 256Z', '#8795a0'), p('M186 250L206 278C190 281 176 278 166 272Z', '#4c5a66'), s('M150 250L38 262', '#6b4027', 9), c(44, 270, 18, 'none', 'stroke="#5a3420" stroke-width="6"'), s('M44 254V286M28 270H60', '#5a3420', 4), p('M150 284C170 270 210 272 234 286Z', '#7f4422'),
      // farmer
      s('M304 132L232 20', '#3a3f45', 7), limb([[262, 206, 34], [256, 246, 25], [252, 288, 20]], '#7a6242'), limb([[288, 206, 34], [298, 246, 25], [302, 288, 20]], '#5f4a30'), p('M236 284H264V296H228C228 288 230 286 236 284ZM290 284H314C322 286 328 290 328 296H290Z', '#33231a'),
      form('M242 114C262 102 292 104 308 116L312 214C290 224 258 224 236 214Z', '#7a4a2b', 'M282 96H330V230H288Z'), p('M264 108H288L278 150Z', '#e9dcbc'), s('M250 116L304 206', '#4a2a1c', 13), s('M252 116L304 203', C.gold, 8, 'stroke-dasharray="2.500 7" stroke-linecap="butt"').replace('stroke-linecap="round" ', ''),
      limb([[248, 126, 30], [214, 158, 24], [184, 190, 15]], '#8f5a36', .1), at(186, 188, .6, K.hand('fist'), { rot: 128 }),
      limb([[302, 126, 28], [328, 160, 24], [304, 146, 15]], '#5f3822'), s('M296 122L318 158', '#6b4027', 12), at(312, 142, .56, K.hand('fist'), { flip: true, rot: 40 }),
      at(274, 74, .72, K.head({ hair: 'short', hairC: '#8a5a2c', beard: 'full', neck: true })), p('M246 56C244 22 262 28 274 32C288 26 306 24 304 56Z', '#a3814e'), p('M220 56C240 46 312 46 332 54C312 66 240 68 220 56Z', '#a3814e'), p('M220 56C240 68 312 66 332 54C312 60 240 62 220 56Z', '#6b5030'), s('M247 50Q274 42 303 49', '#5a3420', 5)] },

  { id: W + 'ww1-sides', cue: 'Central Powers surrounded', quiz: true,
    alt: 'Three soldiers stand back to back on a red disc in the middle: one in a spiked helmet, one in a tall pale cap and one in a red fez. On the left stand a British and a French soldier with flags, on the right a Russian and a Japanese one, all pressing inwards.',
    look: 'The Central Powers are the three in the centre. The Allies squeeze them from both sides of the map.',
    draw: () => [K.sky('#7fb0c4', '#d8e6d8', { steps: 3, to: 300 }), p('M0 0H120L176 150 120 300H0ZM400 0H280L224 150 280 300H400Z', '#4d86a6', 'opacity=".55"'), e(200, 262, 220, 60, '#8fa86a'), e(200, 258, 112, 36, '#b5443a'),
      // allies
      [[36, 'france', '#3f6fae', '#b5342c', 'kepi', '#3f6fae', 0], [92, 'union', '#8a7c4e', '#8a7c4e', 'peaked', '#7a6d42', 0], [308, ['#fffaf0', '#2b4f94', '#c3302a'], '#8f9a6a', '#4a5238', 'peaked', '#6f7a4c', 1], [364, 'japan', '#b79a5c', '#b79a5c', 'peaked', '#a3302a', 1]].map(([x, f, col, legs, h, hc, fl], i) => [pole(fl ? x + 20 : x - 20, 262, 190, C.brownDk, 4), flag(f, fl ? x + 20 : x - 20, 74, 50, { h: 34, flip: !!fl }), soldier(x, 266, 138, h, hc, { dress: 'coat', c: col, c2: mix(col, '#101820', .25), legs, hair: C.brownDk, arms: [[[9, -74], [26, -66], [34, -72]], [[-9, -74], [-16, -58], [-14, -50]]] }, fl)]),
      // central powers
      [[148, ['#23262e', '#fffaf0', '#c3302a'], 172], [200, 'austria', 184], [252, 'ottoman', 172]].map(([x, f, y], i) => [pole(x, 200, 176, C.brownDk, 4), flag(f, x, 26 + (i === 1 ? -4 : 8), 44, { h: 30 })]),
      soldier(152, 276, 158, 'pickel', '#3a4450', { dress: 'coat', c: '#6f7a72', c2: '#59635c', legs: '#4a524c', hair: '#c98b3e', arms: [[[-9, -74], [-20, -58], [-10, -50]], [[9, -74], [16, -56], [14, -48]]] }), soldier(250, 276, 158, 'fez', 0, { dress: 'coat', c: '#8a7348', c2: '#6f5b36', legs: '#5a4a2c', skin: C.skin2, hair: C.ink, arms: [[[9, -74], [20, -58], [10, -50]], [[-9, -74], [-16, -56], [-14, -48]]] }), soldier(201, 290, 164, 'shako', '#7fa0bc', { dress: 'coat', c: '#8fb0c9', c2: '#6f90ab', legs: '#5d7a92', hair: C.brownDk, arms: [[[-9, -74], [-18, -58], [-6, -52]], [[9, -74], [18, -58], [6, -52]]] })] },

  { id: W + 'easter-rising', cue: 'Dublin rises, 1916', quiz: true,
    alt: 'A grand grey building with six tall columns is burning against a green dusk, with a green, white and orange flag flying on its roof. In front, in a neat row, stand seven tall white lilies.',
    look: 'Dublin’s Post Office in flames, and white Easter lilies in front, worn to this day for those who died.',
    draw: () => [K.sky('#0f4a3c', '#7fb56a', { steps: 5, to: 230 }), c(200, 130, 150, '#d9a83f', 'opacity=".35"'), c(200, 130, 100, '#f0b24a', 'opacity=".4"'), smoke(90, 80, 1.1, '#23352f'), smoke(300, 84, 1.2, '#23352f'),
      fire(70, 104, 1), fire(120, 100, 1.1), fire(284, 100, 1.1), fire(334, 104, .95), fire(200, 60, .6), 
      form('M24 96H376V240H24Z', '#8f9a94', 'M24 226H376V240H24Z'), p('M18 88H382V100H18Z', '#c3ccc4'), [44, 82, 296, 334].map(x => [box(x, 118, 24, 38, '#f3a13a'), p(`M${x} 156V140q6-14 12-4q6-12 12 0V156Z`, '#e2562a'), box(x, 180, 24, 40, '#2f3f3a'), s(`M${x + 12} 118V156M${x} 136h24`, '#5d6b66', 2.5)]),
      box(118, 92, 164, 148, '#4f5f59'), box(118, 92, 164, 14, '#d5dcd2'), p('M110 94L200 54 290 94Z', '#d5dcd2'), p('M130 90L200 60 270 90Z', '#a3aea6'), range(6, i => [form(`M${122 + i * 28.500} 106h15l1 124h-17Z`, '#e4e9df', `M${131 + i * 28.500} 100h20v134h-20Z`)]), p('M108 230H292V240H108ZM96 240H304V250H96Z', '#c3ccc4'),
      pole(200, 56, 48, C.brownDk, 4), at(200, 8, 1, clip('M0 0Q18-6 34 0T66 0V32Q50 38 34 32T0 32Z', box(0, -10, 22, 60, '#2f8f55'), box(22, -10, 22, 60, C.white), box(44, -10, 24, 60, '#ee8a2c'))),
      p('M0 248C100 240 300 240 400 248V300H0Z', '#1c3d33'), K.repeat(range(7, i => [38 + i * 54, 302 - Math.abs(i - 3) * 1.500, 1.050]), lily)] },

  { id: W + 'ww2-starts', cue: 'Poland is the line', quiz: true,
    alt: 'A black leather glove has pushed over a row of giant dominoes painted like flags. The fallen ones lean on the last, white over red, which two raised hands on the other side now hold up: Stop.',
    look: 'Austria falls, then Czechoslovakia. At white-and-red Poland, Britain and France say stop.',
    draw: () => { const dom = (h, art) => clip(`M0 0H52Q58 0 58 6V${h - 6}Q58 ${h} 52 ${h}H6Q0 ${h} 0 ${h - 6}V6Q0 0 6 0Z`, art, p('M44 0H60V200H44Z', C.ink, 'opacity=".18"'));
      return [K.sky('#5b5f68', '#b9b4aa', { steps: 5, to: 230 }), K.cloud(90, 40, 1.5, '#4c5059'), K.cloud(290, 30, 1.8, '#4c5059'), p('M0 228H400V300H0Z', '#4a4038'), p('M0 228H400V236H0Z', '#6b5d50'), 
        p('M292 242H304L352 300H326Z', '#e8352c'), 
        e(180, 252, 150, 10, C.ink, 'opacity=".3"'),
        // dominoes: Austria, Czechoslovakia, Poland
        at(100, 250, 1, at(0, -142, 1, dom(142, [box(0, 0, 60, 48, '#d8352c'), box(0, 47, 60, 48, C.white), box(0, 94, 60, 50, '#d8352c')])), { rot: 47 }),
        at(160, 250, 1, at(0, -142, 1, dom(142, [box(0, 0, 60, 72, C.white), box(0, 71, 60, 72, '#d8352c'), p('M0 0L40 71 0 142Z', '#2b4f94')])), { rot: 27 }),
        at(232, 250, 1, at(0, -166, 1.120, dom(148, [box(0, 0, 60, 74, C.white), box(0, 74, 60, 76, '#e0262f')])), { rot: 5 }),
        // the pushing hand
        at(24, 6, 1, form('M-30 60H0C30 58 60 70 84 88L62 134C40 120 20 114-30 114Z', '#5f665a', 'M0 92L90 110V140H0Z'), at(74, 112, 1.7, K.hand('open', { skin: '#1d1f26', dk: '#4c5262' }), { rot: 24 }), p('M62 80L92 94 74 138 48 126Z', '#1d1f26')),
        // the hands that stop it
        form('M400 74H352L346 122H400Z', '#24407a', 'M340 104H400V130H340Z'), p('M356 74h9l-5 48h-9Z', C.white), p('M341 78H356L351 120H336Z', C.white), at(346, 98, 1.05, K.hand('palm'), { flip: true, rot: 4 }), 
        form('M400 170H356L350 218H400Z', '#6f9ccb', 'M340 200H400V224H340Z'), p('M360 170h9l-5 48h-9Z', '#c3302a'), p('M345 174H360L355 216H340Z', C.white), at(350, 194, 1.05, K.hand('palm', { dk: '#c9875f' }), { flip: true, rot: 4 }),
        s('M262 66l-6-16M282 62l2-18M300 70l12-14', '#e8352c', 5)]; } },

  { id: W + 'axis-allies', cue: 'Berlin, Rome, Tokyo', quiz: true,
    alt: 'A dark red wheel turns on an iron axle. On its rim stand three landmarks: a gate with columns, a round ruined arena and a red temple gate. Seven round badges hem it in: British, French and Polish colours, a maple leaf, a kangaroo, a fern and a springbok.',
    look: 'The Axis turns on three points: Berlin, Rome and Tokyo. The seven Allies close in all round.',
    draw: () => { const badge = (x, y, art) => at(x, y, 1, c(0, 0, 33, '#e9d7a0'), clip('M-28 0A28 28 0 1 1 28 0A28 28 0 1 1-28 0Z', art));
      return [box(0, 0, 400, 300, '#1f4a5c'), c(200, 150, 190, '#2b6076'), c(200, 150, 140, '#3a7a8f'), K.rays(200, 150, 24, '#cfe6e4', { opacity: .12 }),
        c(204, 156, 84, '#101c24', 'opacity=".35"'), c(200, 150, 82, '#5a1622'), c(200, 150, 82, 'none', 'stroke="#8c2430" stroke-width="12"'), c(200, 150, 70, 'none', 'stroke="#2f0f18" stroke-width="3"'), s(range(3, i => { const a = (i * 120 - 90) * Math.PI / 180; return `M200 150L${200 + 72 * Math.cos(a)} ${150 + 72 * Math.sin(a)}`; }).join(''), '#a83a3a', 14), c(200, 150, 20, '#3a444d'), c(200, 150, 12, '#8795a0'), c(197, 147, 5, '#dfe8ea'),
        // Berlin, Rome, Tokyo standing on the rim
        at(200, 78, 1.1, box(-32, -8, 64, 8, '#c9ad72'), range(5, i => box(-30 + i * 13.500, -36, 7, 30, '#ecd79c')), box(-34, -46, 68, 11, '#ecd79c'), box(-20, -54, 40, 9, '#c9ad72'), p('M-10-54L-6-64H8L12-54Z', '#6f9a86')),
        at(132, 188, 1.05, form('M-36 14V-14C-36-26 0-32 14-26V-14L34-8V14Z', '#e6bd84', 'M6-40H40V20H10Z'), p('M-30 12V2a5 5 0 0 1 10 0V12ZM-15 12V2a5 5 0 0 1 10 0V12ZM0 12V2a5 5 0 0 1 10 0V12ZM15 12V2a5 5 0 0 1 10 0V12ZM-30-6V-11a4 4 0 0 1 9 0V-6ZM-15-6V-12a4 4 0 0 1 9 0V-6ZM0-6V-12a4 4 0 0 1 9 0V-6Z', '#7a4a2b')),
        at(268, 202, 1.05, s('M-20 0V-46M20 0V-46', '#e0402f', 8), p('M-38-58Q0-48 38-58L34-46Q0-40-34-46Z', '#e0402f'), p('M-40-60Q0-50 40-60L38-55Q0-45-38-55Z', '#23262e'), s('M-28-30H28', '#e0402f', 6), box(-3, -44, 6, 12, '#e0402f')),
        badge(46, 46, [box(-30, -30, 60, 60, '#24407a'), s('M-30-30L30 30M30-30L-30 30', C.white, 11), s('M-30-30L30 30M30-30L-30 30', C.red, 4), s('M0-30V30M-30 0H30', C.white, 16), s('M0-30V30M-30 0H30', C.red, 9)]),
        badge(354, 46, [box(-30, -30, 20, 60, '#2b4f94'), box(-10, -30, 20, 60, C.white), box(10, -30, 20, 60, '#c3302a')]), badge(38, 140, [box(-30, -30, 60, 30, C.white), box(-30, 0, 60, 30, '#e0262f')]),
        badge(362, 140, [box(-30, -30, 60, 60, C.white), p('M0-24L6-12 14-16 11-2 21-9 23-3 20 5 11 11H3V22H-3V11H-11L-20 5-23-3-21-9-11-2-14-16-6-12Z', '#c3302a')]),
        badge(50, 242, [box(-30, -30, 60, 60, '#e0a93f'), p('M14-22L18-14C22-12 20-8 14-8C10 0 10 6 4 12L6 20H-6L-2 14C-8 14-12 8-10 2C-16 8-20 16-26 18C-22 8-16-4-4-8C2-10 6-14 8-18L8-24 11-18ZM6-2L14 2 12 5 4 3Z', '#7a3b22')]),
        badge(350, 242, [box(-30, -30, 60, 60, '#1f2a2c'), s('M-16 20C-8 4 2-10 16-20', '#e4eae6', 3), range(6, i => { const t = i / 6, x = -12 + t * 26, y = 13 - t * 31, k = 1 - t * .6; return p(`M${x} ${y}q${-12 * k} ${2 * k} ${-16 * k} ${-10 * k}q${12 * k} ${-2 * k} ${16 * k} ${10 * k}q${14 * k} ${8 * k} ${19 * k} ${-2 * k}q${-10 * k} ${-6 * k} ${-19 * k} ${2 * k}Z`, '#e4eae6'); })]),
        badge(200, 266, [box(-30, -30, 60, 60, '#2f7a55'), s('M-5-6C-12-14-10-22-6-26M5-6C12-14 10-22 6-26', '#2a1c14', 3.5), p('M-20-6L-8-8C-6-12 6-12 8-8L20-6 9 0C8 10 6 18 4 22H-4C-6 18-8 10-9 0Z', '#c98d4f'), p('M-3-10H3L5 14 3 22H-3L-5 14Z', C.white), s('M-7-3L-5 12M7-3L5 12', '#7a4222', 2.5), c(-6, 0, 1.8, C.ink), c(6, 0, 1.8, C.ink), e(0, 20, 3, 2, C.ink)])]; } },

  { id: W + 'soviet-invasion', cue: 'Frozen in Russia', quiz: true,
    alt: 'A white blizzard. A big grey tank is stuck to its turret in snow, icicles hanging from its gun. In front, a snowman wears a black cocked hat like Napoleon’s, and onion domes stand safe on the horizon.',
    look: 'Napoleon’s old hat is already there in the snow. The tanks freeze before they reach Moscow’s onion domes.',
    draw: () => [K.sky('#8fb6d6', '#e9f1f6', { steps: 4, to: 180 }), 
      at(330, 150, 1, p('M-50 0V-34H-34V-52H-22V-34H-8V-62H8V-34H20V-46H32V-34H48V0Z', '#a7c0d4'), [[-28, -52, 1], [0, -62, 1.4], [26, -46, .9]].map(([x, y, k], i) => at(x, y, k, p('M-10 0C-16-12-4-16 0-28C4-16 16-12 10 0Z', ['#d98a8a', '#e0b86a', '#8fb8a0'][i]), s('M0-28V-36M-3-33H3', '#c9a45a', 1.8)))),
      p('M0 158C80 132 160 150 230 146C300 140 360 146 400 152V300H0Z', '#dbe8f0'), p('M0 190C100 160 220 176 400 170V300H0Z', '#f4f9fb'),
      // tank
      at(164, 206, 1.12, at(0, 0, 1, box(20, -72, 128, 11, '#4c565f'), box(20, -66, 128, 5, '#333b43'), box(140, -76, 18, 18, '#4c565f'), form('M-62-44L-48-86H22L44-44Z', '#6b7680', 'M4-90H60V-40H14Z'), box(-32, -98, 34, 14, '#4c565f'), form('M-112-16L-96-46H86L112-14V6H-112Z', '#59636c', 'M-120-22H120V10H-120Z'), p('M-30-76h12v10h10v10h-10v10h-12v-10h-10v-10h10Z', C.white, 'transform="translate(2 6)"'), p('M-26-72h4v12h12v4h-12v12h-4v-12h-12v-4h12Z', C.ink, 'transform="translate(2 6)"')),
        form('M-124 34C-138 10-126-12-104-12H104C126-12 138 10 124 34Z', '#333b43', 'M-140 14H140V40H-140Z'), range(6, i => [c(-88 + i * 35, 14, 14, '#7d8890'), c(-88 + i * 35, 14, 5, '#333b43')]), { rot: -5 }),
      // snow and ice on it
      p('M100 98C120 90 170 88 196 94C198 104 180 100 170 106C150 100 120 108 102 104ZM54 146C70 138 90 142 104 140C120 142 108 152 92 150C74 156 60 154 54 146Z', '#ffffff'), p('M206 118H334V124l-4 16-4-16H314l-5 26-5-26H290l-4 14-4-14H268l-5 22-5-22H244l-4 12-4-12H206Z', '#e4f3fb'), p('M200 112C230 106 300 100 338 106V118C300 114 240 118 204 124Z', '#ffffff'),
      p('M0 214C50 196 110 224 170 218C230 212 280 226 330 210C360 202 380 206 400 208V300H0Z', '#ffffff'), p('M0 240C80 222 140 252 220 244C280 238 340 250 400 236V300H0Z', '#dbe8f0'), 
      // snowman
      e(320, 288, 58, 8, '#a9c3d6'), c(320, 250, 40, '#ffffff'), p('M330 211A40 40 0 0 1 320 290A60 60 0 0 0 330 211Z', '#c3d7e4'), c(320, 194, 26, '#ffffff'), p('M328 169A26 26 0 0 1 322 220A40 40 0 0 0 328 169Z', '#c3d7e4'), K.dots([[311, 190], [329, 190], [320, 236], [320, 252]], C.ink, 7), p('M319 196L292 202 320 204Z', '#ee7f1e'), s('M310 210Q320 215 330 209', C.ink, 2.5), s('M284 242L254 222M262 228l-10 2M356 242L386 224M378 229l10 3', '#5a3a24', 5),
      form('M272 178C274 146 300 126 320 126C342 126 366 146 370 178C340 164 302 164 272 178Z', '#1b1e28', 'M326 120H380V180H330Z', '#000000', .4), c(322, 148, 9, '#c3302a'), c(322, 148, 6, C.white), c(322, 148, 3, '#2b4f94'), 
      K.dots(range(38, i => [(i * 73) % 400, (i * 47) % 296]), '#ffffff', 6), K.dots(range(20, i => [(i * 97 + 20) % 400, (i * 61 + 10) % 290]), '#c3dcec', 4)] },

  { id: S + 'falklands', cue: 'Taskforce to the South Atlantic', quiz: true,
    alt: 'A line of tall black and white penguins with golden necks watches from a grassy shore, with one fluffy sheep among them. Out on the cold green sea a fleet of grey warships and an aircraft carrier steams in.',
    look: 'Penguins, a sheep, and warships at the bottom of the map: the taskforce has come all the way from Britain.',
    draw: () => { const penguin = [form('M-6-124C10-128 20-116 20-104C34-84 38-44 28-8H-26C-38-44-34-84-20-104C-20-114-16-122-6-124Z', '#222b38', 'M10-130H50V0H14Z', '#000000', .35), p('M-4-98C14-98 24-70 22-34C20-14 12-6 0-6C-14-6-22-20-22-44C-22-72-16-96-4-98Z', C.white), p('M-6-100C4-102 14-96 16-84C8-76-8-76-16-84C-16-92-12-98-6-100Z', '#f2b632'), p('M-18-112L-42-106-18-104Z', '#e0a24a'), c(-8, -112, 2.6, C.white), p('M26-86C42-66 42-40 34-24C28-40 26-62 22-80Z', '#222b38'), p('M-24-86C-40-68-42-44-36-28C-28-42-26-62-22-80Z', '#2f3a4a'), p('M-24-6H-2V2H-28ZM4-6H24L30 2H4Z', '#3a3038')];
      return [K.sky('#8fc4c9', '#e6efdf', { steps: 4, to: 140 }), K.cloud(70, 34, 1, '#f4f8f0'), K.cloud(300, 26, 1.3, '#f4f8f0'), box(0, 136, 400, 164, '#2f7f8a'), box(0, 136, 400, 5, '#bfe0d9'), K.foam([[10, 160, 50], [130, 186, 60], [260, 172, 60], [330, 204, 60], [180, 214, 50]], '#8fcac6', 3),
        // carrier and escorts
        at(206, 134, 1.150, p('M-86-14H92L108-26V-16L82 10H-74Z', '#5d6b75'), p('M-86-20H92L108-28V-20L92-14H-86Z', '#a3b0b9'), box(-4, -44, 34, 24, '#7d8b95'), box(6, -58, 12, 16, '#93a1ab'), s('M12-58V-76M4-68H20', '#5d6b75', 2.5), p('M-66-22L-50-30-44-22ZM-40-22L-24-30-18-22ZM56-22L72-30 78-22Z', '#2f3a44'), pole(-84, -20, 26, '#3a444d', 2), flag('union', -84, -46, 24, { h: 15 })),
        K.repeat([[60, 158, .72], [344, 162, .9], [140, 168, .6]], [p('M-60-10H56L70-20 58 8H-52Z', '#6b7a84'), p('M-30-10V-24H-10V-38H10V-22H30V-10Z', '#93a1ab'), s('M0-38V-58M-8-50H8M38-14L54-20', '#5d6b75', 3), p('M-66 8H60L50 13H-56Z', '#dff0ea')]),
        p('M0 238C60 214 130 226 200 230C270 226 340 214 400 226V300H0Z', '#d9cf8a'), p('M0 256C80 236 160 250 230 250C300 250 350 236 400 246V300H0Z', '#7f9a4c'), s('M14 262l4-14M22 264l8-12M270 270l4-14M280 272l7-12M388 262l-5-14', '#5f7a38', 4),
        K.repeat([[52, 290, 1.12], [128, 280, .96, ' scale(-1 1)'], [364, 292, 1.18, ' scale(-1 1)']], penguin),
        // sheep
        at(246, 288, 1.150, s('M-26-20V0M-12-18V0M14-18V0M28-20V0', '#33302f', 7), form('M-40-34C-50-46-40-58-30-54C-28-68-10-70-4-60C4-70 20-66 22-56C36-60 46-46 38-36C46-26 36-14 24-18C16-8-2-8-8-16C-18-8-36-14-34-22C-42-22-46-30-40-34Z', '#fbf6ea', 'M-60-30H60V0H-60Z', '#8f949a', .3), form('M34-58C44-64 56-58 58-48C60-38 52-30 44-32C34-34 30-48 34-58Z', '#3a3634', 'M48-70H70V-20H50Z'), p('M30-60C36-70 48-68 50-58C42-54 34-54 30-60Z', '#fbf6ea'), p('M34-52L22-46 34-44Z', '#3a3634'), c(48, -48, 2.4, C.white))]; } },

  { id: S + 'afghanistan-iraq', cue: 'Troops flown home', quiz: true,
    alt: 'A big helicopter with two sets of spinning blades lifts off in a cloud of dust. Below it the land is split: snowy mountains and a blue-domed shrine on the left, a spiral tower, palm trees and two rivers on the right.',
    look: 'Two rotors for two countries, Afghan mountains and the two rivers of Iraq, and the troops are on their way out.',
    draw: () => [K.sky('#d98f8a', '#f8dcc0', { steps: 5, to: 190 }), c(206, 150, 40, '#fdebc8'),
      // Afghanistan
      p('M0 170L30 104 52 132 92 74 130 128 150 110 196 190H0Z', '#8a6f86'), p('M92 74L112 102 100 110 92 102 80 112 72 102ZM30 104L42 120 32 124 20 126ZM150 110L162 132 148 130 140 120Z', C.white), p('M92 74L130 128 150 110 196 190H110Z', C.ink, 'opacity=".14"'), 
      p('M0 186C70 170 150 180 212 186L200 300H0Z', '#c99a6a'), at(62, 216, 1, box(-30, -30, 60, 32, '#e9d3a8'), p('M-10 2V-14Q0-26 10-14V2Z', '#2f6f86'), p('M-20-30C-26-52-8-58 0-66C8-58 26-52 20-30Z', '#2f8fa6'), p('M0-66C8-58 26-52 20-30H6Q12-50 0-66Z', '#1f6078'), s('M-36 2V-46M36 2V-46', '#d9bd8a', 6), s('M-36-46V-54M36-46V-54', '#2f8fa6', 5)),
      // Iraq
      p('M212 186C280 176 340 176 400 182V300H196Z', '#e3bd78'), s('M400 212C350 206 330 230 290 236C250 242 240 270 222 304M400 244C370 240 350 256 330 268C312 280 306 292 304 304', '#3f9aa8', 11), 
      at(338, 200, 1, p('M-34 0L-24-22H24L34 0Z', '#b57a45'), p('M-24-18L-17-38H17L24-18ZM-17-34L-11-52H11L17-34ZM-10-48L-6-62H6L10-48Z', '#c98d54'), s('M-26-4L27-14M-21-20L20-29M-14-36L13-44M-8-50L7-56', '#8a5430', 3)),
      B.palm(262, 232, .6), B.palm(392, 246, .7, { flip: true }), s('M206 186L198 300', '#a86f4a', 3, 'stroke-dasharray="8 7"'),
      // dust
      K.cloud(130, 278, 1.5, '#e6c9a0'), K.cloud(250, 284, 1.6, '#efd6ae'), K.cloud(190, 290, 1.2, '#f6e4c4'),
      // helicopter
      at(196, 108, 1.080, e(-92, -56, 84, 8, '#fffaf0', 'opacity=".55"'), e(92, -72, 84, 8, '#fffaf0', 'opacity=".55"'), s('M-172-56H-14M14-72H174', '#33393a', 3), box(-96, -56, 8, 20, '#33393a'), box(88, -72, 8, 20, '#33393a'),
        form('M-138 6C-136-14-122-28-104-32L-100-44H-82L-74-32H56L72-58H106L118-28 122 0 104 22H-116C-130 20-138 14-138 6Z', '#66704a', ['M-150 4H130V40H-150Z', 'M84-70H130V30H100Z']), p('M-134-4C-130-16-122-22-112-24V-4Z', '#bfe0e6'), p('M-106-22H-92V-4H-106Z', '#bfe0e6'), range(5, i => c(-66 + i * 26, -10, 6, '#2f3a34')), p('M-116 16H100V26H-108Z', '#4f5838'), [[-92, 30], [-74, 30], [74, 30], [92, 30]].map(([x, y]) => c(x, y, 7, '#23262a')), s('M-60 8H50', '#4f5838', 2.5), c(66, -12, 8, '#24407a'), c(66, -12, 3.6, C.red), { rot: 6 })] },
];
