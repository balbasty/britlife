// Patron saints, their days and the Union Flag (contrast "patron-saints").
import * as K from '../kit.mjs';
import * as F from '../props/festivals.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const U = 'uk-today.';

export default [
  { id: 'global-power.union-flag', cue: 'Three crosses, no dragon', quiz: true,
    alt: 'Three small flags hang in a row: a red cross on white, a white diagonal cross on blue, a red diagonal cross on white. Bands of light run down from them into one big combined flag. A little red dragon stands outside, looking in.',
    look: 'George, Andrew and Patrick stack up into one flag. The Welsh dragon was left out.',
    draw: () => [box(0, 0, 400, 300, '#f6e6bf'), K.rays(200, 200, 22, '#fffaf0', { opacity: .55 }), 
      p('M28 76L116 76 300 124H56ZM156 76H244L300 124H100ZM284 76H372L344 124H100Z', '#e5a52f', 'opacity=".35"'), s('M0 14H400', C.brownDk, 6), s('M34 14V24M110 14V24M162 14V24M238 14V24M290 14V24M366 14V24', C.brownDk, 3),
      [25, 153, 281].map(x => box(x + 3, 27, 94, 57, '#8c6a3a', 'opacity=".35"')), F.crossFlag(25, 22, 94), F.saltire(153, 22, 94), F.saltire(281, 22, 94, '#ffffff', '#c8102e'),
      box(48, 128, 280, 140, '#8c6a3a', 'opacity=".4"'), F.unionFlag(40, 118, 280), s('M34 112V300', C.brownDk, 8), c(34, 108, 8, C.gold),
      p('M320 300C330 280 360 276 400 280V300Z', '#6f8f4a'), at(364, 290, .42, F.dragon(0, 0, 1))] },

  { id: U + 'saint-david', cue: '1 March, Wales', quiz: true,
    alt: 'An old white-bearded monk in a black hood stands on a small green hill with a plain wooden staff, a white dove on his shoulder and a big yellow flower on his chest. Behind him is a black banner with a gold cross; the last snow is melting.',
    look: 'David comes first in the year: a daffodil opens as the snow melts. The hill is said to have risen under his feet.',
    draw: () => [box(0, 0, 400, 300, '#f4c53a'), K.rays(200, 150, 18, '#fbe08a', { opacity: .7 }),
      s('M314 300V16', C.brownDk, 6), c(314, 14, 7, C.goldDk), p('M314 26H396V152C380 144 372 160 356 150C340 142 330 158 314 150Z', '#1b1b22'), p('M314 74H396V94H314ZM346 26H366V151L356 150 346 147Z', '#f4c53a'),
      p('M0 252C60 236 110 246 130 250C160 206 250 206 284 252C330 240 370 250 400 246V300H0Z', '#4d8c47'), p('M130 250C160 206 250 206 284 252C240 232 220 260 130 250Z', '#6aa858'), p('M0 270C40 256 90 262 116 282C140 296 100 300 0 300ZM400 266C350 262 320 276 330 300H400Z', C.white),
      // robes
      form('M200 104C166 106 144 120 136 156L122 250C170 262 232 262 282 250L266 156C258 120 234 106 200 104Z', '#22212b', 'M210 100H300V270H236C246 210 236 150 210 100Z', '#000000', .45), p('M184 106H216L224 256H176Z', '#fff6dc'), p('M192 108H208L212 257H188Z', '#e0a72f'), s('M160 116L146 250M240 116L258 250', '#e0a72f', 5),
      F.arm([[154, 132], [124, 172], [112, 160]], '#34323f', { w: 28, k: .62, pose: 'grip', cuff: '#fff6dc', turn: -40 }), s('M112 284V50', '#8a5630', 9),
      F.arm([[248, 132], [270, 176], [240, 190]], '#2b2934', { w: 28, k: .62, pose: 'fist', cuff: '#fff6dc' }),
      form('M200 4C160 6 150 46 154 84C156 106 166 122 200 130C234 122 244 106 246 84C250 46 240 6 200 4Z', '#34323f', 'M206 0H260V140H206Z', '#000000', .45), p('M200 16C172 18 166 50 168 84C172 112 184 120 200 122C216 120 228 112 232 84C234 50 228 18 200 16Z', '#17161f'), at(200, 68, .76, K.head({ hair: 'short', hairC: '#dcdcd6', beard: 'full', old: true, eyes: 'down' })),
      s('M200 176L206 222', '#3a7d3f', 6), F.daffodil(200, 164, .82),
      at(262, 106, .8, p('M-26 4C-22-14-6-20 6-16C10-28 26-28 26-16L34-13 26-10C24 8 4 16-10 12L-34 22-30 10Z', C.white), p('M-16 4C-6-6 6-6 12-2C6 10-6 12-16 4Z', '#ccd6d9'), c(20, -18, 2, C.ink), s('M0 14V20M6 13V19', C.orange, 2.5))] },

  { id: U + 'saint-patrick', cue: '17 March, Ireland', quiz: true,
    alt: 'Everything is green. A white-bearded bishop in green points his gold crook to the sea, and four snakes slither away from him. A giant three-leaved plant fills the sky behind his head.',
    look: 'Patrick, all in green, drives out the snakes of the legend, with his shamrock behind him.',
    draw: () => { const snake = 'M0 0C14-22 30 18 46-4C60-22 74 12 88-2C96-10 104-12 110-10';
      return [K.sky('#bfe3a8', '#e6f3c6', { to: 230 }), F.shamrock(176, 108, 92, { leaf: '#3da35a', dark: '#1f7a45', vein: '#8fd08f', stem: [.1, 1.4] }),
        box(260, 206, 140, 94, '#2f8f8a'), K.foam([[300, 226, 40], [340, 246, 44], [316, 270, 60]], '#c5ecd6'), p('M0 216C80 200 180 212 262 214C286 226 276 240 300 250C290 268 310 280 318 300H0Z', '#2f8046'), p('M262 214C286 226 276 240 300 250C290 268 310 280 318 300H296C290 280 276 268 280 250C260 240 268 226 244 216Z', '#e0cf98'),
        form('M160 112C126 114 106 130 98 166L78 286C130 300 200 300 244 286L222 166C214 130 194 114 160 112Z', '#0e5a3a', 'M168 106H260V300H200C212 230 200 160 168 106Z', '#04251a', .45), p('M144 114H176L188 293H132Z', '#f6ecc9'), p('M154 116H166L170 294H150Z', '#e0a72f'), s('M120 124L100 288M200 124L224 288', '#e0a72f', 5),
        F.arm([[116, 142], [86, 184], [108, 208]], '#177048', { w: 30, k: .66, pose: 'fist', cuff: '#f6ecc9' }), 
        F.crozier(270, 216, 160), F.arm([[204, 140], [236, 160], [258, 152]], '#177048', { w: 30, k: .7, pose: 'grip', cuff: '#f6ecc9' }),
        at(160, 74, .78, K.head({ hair: 'short', hairC: '#e9e6da', beard: 'full', beardC: '#f3f0e6' })), F.mitre(160, 52, 54, '#0e7a48', '#f0c04a'), F.shamrock(160, 28, 9, { leaf: '#f6ecc9', dark: '#e0cf98', vein: 'none' }),
        [[252, 250, .8, '#8a3f7c'], [286, 276, 1, '#c4542b'], [232, 288, .8, '#d9a02c'], [304, 232, .7, '#5b3b86']].map(([x, y, k, col]) => at(x, y, k, s(snake, col, 11), p('M104-16C112-24 126-20 126-12C126-4 112 0 104-6Z', col), c(117, -14, 2.2, C.white), s('M126-12l10-2M126-12l9 4', '#b93a2c', 2)))]; } },

  { id: U + 'saint-george', cue: '23 April, dragon slayer', quiz: true,
    alt: 'A knight in silver armour with a red cross on his white tunic charges on a rearing white horse, driving his lance down at a green dragon outside a cave.',
    look: 'George strikes the dragon, staged like Raphael’s small painting: white horse, red cross, English spring.',
    draw: () => [K.sky('#f3b8a0', '#fbe6c8', { to: 220 }), K.castle(338, 170, .5, '#c98a80'), p('M0 176C60 150 120 172 200 170C280 158 340 168 400 160V300H0Z', '#93b062'), p('M260 200C300 168 370 160 400 168V300H240Z', '#6d8f4a'),
      K.repeat([[24, 180, .6], [366, 176, .5]], [box(-3, -30, 6, 32, C.brown), c(0, -50, 28, '#f6d3da'), c(-16, -40, 16, '#f0bcc8'), c(16, -38, 17, '#e8a9b8')]),
      // cave and dragon
      p('M0 300V206C10 166 60 150 98 172C130 190 134 230 150 300Z', '#6b5a4c'), p('M0 300V230C14 196 56 184 82 206C106 226 108 262 114 300Z', '#2a211d'), p('M0 268C120 250 260 268 400 262V300H0Z', '#4f7a3c'),
      at(108, 292, .82, F.dragon(0, 0, 1, { col: '#2f8a5a', belly: '#d9c65a', wing: '#1f5f4a', flip: true })),
      // knight on horseback
      F.horse(262, 268, 1.12, { gait: 'rear', flip: true, rot: 20, col: '#ffffff', dark: '#a7b6c2', mane: '#dfe6ea' }),
      at(262, 268, 1.12, form('M-30-98L36-96 42-52C10-44-20-48-34-56Z', '#c4302b', 'M-40-60H50V-30H-40Z'), s('M-32-58Q0-44 42-54', C.gold, 4), s('M66-132L100-122M44-100L98-114', '#c4302b', 4), { flip: true, rot: 20 }),
      p('M300 72C340 70 372 92 390 130C360 124 330 130 306 124Z', '#c4302b'), p('M300 72C330 84 350 104 356 126L306 124Z', '#8f1f22'),
      form('M262 84C264 66 308 66 312 84L314 146H258Z', C.white, 'M294 60H330V150H298Z', '#7d8f9b', .4), box(281, 74, 10, 72, '#c8102e'), box(261, 98, 51, 10, '#c8102e'),
      form('M270 138L300 140 292 176 270 200 252 194 266 166Z', '#b8c4cc', 'M290 130L310 140 290 190 260 204Z', '#3a4a58', .4), p('M272 196L246 190 238 202 268 208Z', '#8494a0'),
      s('M292 73L134 208', '#5a3424', 6), p('M134 208L118 222 126 200 138 196Z', C.snow),
      s('M270 88L250 104 238 118M304 92L286 88 278 84', '#b8c4cc', 16), c(238, 119, 9, '#8494a0'), c(277, 85, 9, '#8494a0'),
      form('M264 58C262 26 312 26 310 58L304 72H270Z', '#c6d0d6', 'M292 20H320V80H294Z', '#3a4a58', .4), p('M262 50L286 48 288 56 264 58Z', C.ink), s('M268 64H284', '#6b7b87', 2.5), p('M288 32C300 6 336 6 340 34C326 26 310 30 296 36Z', '#c4302b')] },

  { id: U + 'saint-andrew', cue: '30 November, Scotland', quiz: true,
    alt: 'A dark snowy night. A bearded old man in a blue plaid stands with raised hands against a great white X-shaped cross, taller than himself. Snow lies on the mountains and two purple prickly flowers grow in it.',
    look: 'Andrew is last in the year: winter dark, blue all round, and his X-shaped cross, the white one on the Scottish flag.',
    draw: () => [K.sky('#0e2f63', '#2b68ad', { to: 250 }), p('M0 220L70 140 120 190 170 150 240 210 320 130 400 210V300H0Z', '#1f4680'), p('M70 140L94 164 80 170 72 162 58 172 48 165ZM320 130L346 157 330 164 318 154 306 164 292 158ZM170 150L190 167 178 172 168 166 156 168Z', C.white),
      p('M0 262C80 240 180 258 260 252C320 246 370 256 400 250V300H0Z', '#dfeaf2'), p('M0 284C100 266 260 288 400 272V300H0Z', '#b9cfe0'),
      // the cross
      p('M74 24L102 0 332 278 304 302ZM326 24L298 0 68 278 96 302Z', '#8fa9c4', 'transform="translate(8 3)"'), p('M74 24L102 0 332 278 304 302ZM326 24L298 0 68 278 96 302Z', C.white), s('M96 18L186 126M306 18L214 128M110 270L140 234', '#d3e0ea', 3),
      // Andrew
      form('M200 128C168 130 150 144 146 176L136 288H264L254 176C250 144 232 130 200 128Z', '#c9a86c', 'M210 120H280V300H232C240 230 232 170 210 120Z', '#5a3a1c', .4), form('M160 142C184 128 216 128 240 142L264 288H214C220 230 200 180 160 142Z', '#17508f', 'M230 130H280V300H250Z', '#08203f', .4), s('M196 164L230 180M208 188L244 204M214 214L250 230M218 242L256 254M216 270L260 278M214 142C236 180 246 230 246 288M232 142C250 180 258 230 260 280', '#7fb2dc', 2.5), s('M140 232H212', C.brownDk, 6),
      s('M160 156L132 128 128 98', '#c9a86c', 24), s('M240 156L268 128 272 98', '#17508f', 24), at(128, 96, .66, K.hand('fist'), { rot: -84, flip: false }), at(272, 96, .66, K.hand('fist'), { rot: 84, flip: true }),
      at(200, 92, .78, K.head({ hair: 'long', long: .4, hairC: '#8f8a84', beard: 'full', beardC: '#b9b4ac' })),
      K.thistle(356, 296, 1.1, { stem: 40, leaf: '#4c8a66', flower: '#b58ad6' }), K.thistle(34, 298, .85, { stem: 34, leaf: '#3a6f52', flower: '#9a6fc0' }),
      K.dots([[24, 40], [60, 96], [36, 180], [120, 40], [170, 24], [230, 40], [350, 60], [380, 110], [340, 196], [376, 20], [60, 220], [300, 230], [280, 60], [20, 130], [84, 270], [330, 280]], C.white, 7)] },

  { id: U + 'saints-order', cue: 'All four in order', quiz: true,
    alt: 'A red dragon happily holds a shiny apple. From nose to tail four flowers grow along its back in a row: a yellow daffodil, a green shamrock, a red rose and a purple thistle.',
    look: 'Dragons Prefer Good Apples: David, Patrick, George, Andrew. Read the flowers from the dragon’s nose to its tail.',
    draw: () => [box(0, 0, 400, 300, '#cfe39a'), K.rays(60, 160, 20, '#f2f7cf', { opacity: .6 }), p('M0 254C120 236 280 250 400 244V300H0Z', '#7fae4d'), p('M0 278C120 266 280 280 400 268V300H0Z', '#5f913c'),
      // long body facing left
      p('M300 236C360 230 386 200 372 172C364 156 384 152 392 164L396 142 372 138C350 144 350 170 354 184C354 204 326 208 296 200Z', '#c0302b'),
      p('M250 226H284L290 276H312L316 288H258ZM150 226H186L182 276H198L202 288H146Z', '#8f2028'),
      form('M84 92C100 80 118 90 118 112C120 140 140 156 176 160C230 158 300 154 318 186C332 220 300 246 262 246C220 250 160 250 130 236C92 218 84 170 78 138Z', '#c0302b', 'M80 200C150 230 260 220 340 170V270H80Z', '#1d2f38', .25), p('M80 130C84 176 96 218 132 236C170 250 230 250 280 244C220 238 160 232 132 208C108 188 104 150 100 124Z', '#f0b765'),
      p('M208 230H246L248 278H266L270 290H210ZM112 218H148L144 278H160L164 290H104Z', '#d23b33'),
      // head
      p('M96 66L112 34 116 72ZM80 62L88 30 98 62Z', C.cream), form('M122 98C124 66 96 56 74 64L30 72C14 74 10 88 18 98L40 104C30 110 34 122 46 122L88 120C108 122 120 114 122 98Z', '#d23b33', 'M14 96L70 98 100 124H10Z', '#1d2f38', .2), s('M40 104Q64 108 84 98', '#5d1420', 3), c(82, 82, 8, C.white), c(80, 82, 4, C.ink), c(26, 82, 3, C.ink), p('M46 104l4 9 5-9ZM62 105l4 8 5-10Z', C.white),
      // apple
      s('M112 178L78 190 64 180', '#d23b33', 20), at(48, 178, 1, form('M0-20C-22-36-46-18-38 8C-32 34-12 40 0 32C12 40 32 34 38 8C46-18 22-36 0-20Z', '#e8452f', 'M8-40H50V50H4Q26 10 8-40Z', '#7a1420', .35), s('M0-20Q0-32 8-38', C.brownDk, 4), p('M4-28C14-44 30-42 34-38C28-26 14-22 4-28Z', '#4f8a3c'), p('M-26-8C-28-18-18-24-14-20C-20-14-20-8-22 0Z', '#ffd9b8')), s('M66 172l12-4M66 182h12M64 192l12 2', C.cream, 5),
      // the four flowers
      s('M150 160V112M206 160V106M262 160V108M316 184V118', '#3a7d3f', 6), F.daffodil(152, 90, .62), F.shamrock(207, 88, 30, { leaf: '#2f9a4e' }), K.rose(262, 92, 26, '#c42f32', '#3a7d3f'), K.thistle(316, 160, 1.15, { stem: 30, leaf: '#3a7d5a', flower: '#8f4fa8' })] },

  { id: U + 'saints-holidays', cue: 'Two get the day off', quiz: true,
    alt: 'A sunny beach. Two saints with halos and sunglasses lounge in deckchairs, one chair blue with a white X, one white with a red X. Behind them two more saints in suits, one with a red-cross badge and one with a yellow flower, trudge to an office.',
    look: 'Andrew and Patrick get the day off. George and David go to work.',
    draw: () => { const both = kid => K.repeat([[92, 278], [250, 278]], kid), chair = (x, cloth) => at(x, 278, 1, cloth);
      const lounger = (x, robe, hair, beard, sk) => at(x, 278, 1, at(-44, -92, .44, K.head({ hair: 'short', hairC: hair, beard, beardC: hair, eyes: 'none' }), { rot: -14 }),
        form('M-52-62C-34-72-18-62-12-46L20-30 52-34 58-20 22-6C-6-8-34-26-52-62Z', robe, 'M-50-50L20-16 60-30V10H-50Z'), s('M-30-54L-2-44 14-58', robe, 13));
      return [K.sky('#38b1c4', '#bdebe4', { steps: 3, to: 150 }), c(56, 44, 30, '#ffe48a'), K.rays(56, 44, 16, '#ffe48a', { opacity: .35, r: 90 }), box(0, 130, 220, 50, '#1f8f9e'), K.foam([[20, 146, 40], [100, 158, 50], [40, 168, 30]], C.white), p('M0 172C120 160 260 184 400 176V300H0Z', '#f3d78f'), p('M210 176C250 168 330 178 400 170V300H380C330 240 280 200 210 176Z', '#8b949c'),
        // office
        box(300, 0, 100, 178, '#5b6875'), s('M320 20h.1M380 20h.1M320 52h.1M350 52h.1M320 84h.1M350 84h.1M380 84h.1M350 116h.1M380 116h.1', '#8fa3b0', 20, 'stroke-linecap="square"').replace('stroke-linecap="round" ', ''), [[340, 10], [370, 42], [310, 106]].map(([x, y]) => box(x, y, 20, 20, '#f7d374')), box(330, 140, 34, 38, '#2b343d'),
        // two at work
        [[238, 178, 82, '#4a525c', C.greenDk], [284, 190, 92, '#3a424c', C.navy]].map(([x, y, h, col], i) => [F.halo(x, y - h * .94, 13), K.person(x, y, h, { dress: 'suit', c: col, hair: i ? '#7a4a2b' : '#c9c9c4', arms: [[[9, -76], [16, -58], [18, -44]]] }), box(x + 8, y - h * .43, 24, 17, C.brown), s(`M${x + 15} ${y - h * .43}v-4h10v4`, C.brownDk, 2.5), i ? [box(x - 9, y - 72, 11, 11, C.white), s(`M${x - 3.500} ${y - 71}v9M${x - 8} ${y - 66.500}h9`, '#c8102e', 2.5)] : [F.star(x - 4, y - 58, 8, '#f8d749', 6, .5), c(x - 4, y - 58, 3, C.orange)]]),
        both([s('M-52 4L34-74M44 6L-22-60', '#8a5a30', 7), F.halo(-46, -96, 27)]),
        chair(92, clip('M-50-62L30-4 46-24-34-80Z', at(-50, -84, 1, box(0, 0, 100, 84, '#005eb8'), s('M8 14L88 72M80 20L18 62', C.white, 13)))), lounger(92, '#2d6fb0', '#8a5a34', 'full'),
        chair(250, clip('M-50-62L30-4 46-24-34-80Z', at(-50, -84, 1, box(0, 0, 100, 84, C.white), s('M8 14L88 72M80 20L18 62', '#c8102e', 13)))), lounger(250, '#2f9a4e', '#eceae0', 'full'),
        both([at(-44, -92, .44, p('M-30-14H-4V-2C-6 8-26 8-28-2ZM4-14H30L28-2C26 8 6 8 4-2Z', C.ink), s('M-6-12H6', C.ink, 4), { rot: -14 }), s('M52-26L84-10l8-7M46-22L74 0l9-6M14-58l3-3', C.skin, 9), form('M8-84H28L24-58H12Z', '#f7b733', 'M20-90H32V-50H20Z'), s('M20-84L26-100', C.red, 3)])]; } },
];
