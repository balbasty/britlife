// Tudors and Stuarts: the facts outside the contrast sets. The five pictures of Henry VIII's wives share one rail of six rings
// (as in his own picture): the wife's place in the row is lit, a cracked ring means divorced, a black one executed or died, a gold one survived.
import * as K from '../kit.mjs';
import { flag, fire, smoke } from '../props/battles.mjs';
import { arm, bust, candles } from '../props/festivals.mjs';
import { harp } from '../props/government.mjs';
import { whiteTower, pine } from '../props/landmarks.mjs';
import { quill, openBook } from '../props/makers.mjs';
import { sheet, wax, lion, timber, emptyHood, pearls, gable, wifeRail, puritanHat } from '../props/early-britain.mjs';
const { C, p, s, c, e, box, at, form, curve, range, mix, clip, repeat, dots } = K;
const T = 'tudors-stuarts.';
/** The Pope's crossed keys, about 60 wide. */
const keys = (x, y, k, a = C.gold, b = '#dfe6ea') => at(x, y, k, [[a, -45], [b, 45]].map(([col, r]) => at(0, 0, 1, c(0, 26, 9, 'none', `stroke="${col}" stroke-width="6"`), s('M0 17V-30', col, 6), p('M0-32H16V-24H10V-20H16V-12H0Z', col), { rot: r })));

export default [
  { id: T + 'church-of-england',
    alt: 'Two huge hands with jewelled rings and slashed gold sleeves lower an enormous royal crown on to the tower of a small stone church, like a lid. In the grass lies a crumpled letter with a seal of crossed keys.',
    look: 'The Pope’s letter says no, so Henry makes his own Church and puts the crown on top.',
    draw: () => [K.sky('#5a3f86', '#e5a9b4', { to: 240 }), K.rays(200, 110, 18, '#ffe9c4', { opacity: .22 }), K.land([[0, 250], [130, 236], [270, 240], [400, 230]], '#4f8a4a'), K.oak(28, 252, .72, '#2f6b48'), K.oak(382, 244, .6, '#2f6b48'),
      // church
      p('M226 206L250 164H340L364 206Z', '#8a4a3a'), form('M232 270V204H358V270Z', '#e6dcc4', 'M320 200H370V274H320Z'), form('M150 274V138H250V274Z', '#f3ead2', 'M214 130H260V280H214Z'), s('M150 176H250', '#c9b98f', 5), p(K.arch(182, 226, 36, 48), '#5a3420'), p('M188 152h8v18h-8ZM204 152h8v18h-8Z', C.ink), p(K.arch(186, 188, 28, 28), '#2f5f8c'), p([256, 292, 328].map(x => K.arch(x, 220, 18, 32)).join(''), '#2f5f8c'), s('M200 226V274', '#3a2217', 2),
      K.crown('arched', 200, 146, 164, { cap: '#a3262f' }),
      // Henry's hands
      [0, 1].map(f => at(f ? 400 : 0, 0, 1, s('M-20 20L62 74', '#b3262c', 66), s('M8 28l14 12M34 44l14 12M22 12l14 12', '#f7d374', 6), s('M66 78L74 84', C.white, 56), at(84, 92, 1.25, K.hand('open'), { rot: 26 }), K.ring(124, 112, 7, '#2f7f86'), K.ring(108, 92, 6, C.red), { flip: !!f })),
      // letter
      form('M36 274L62 252 96 262 128 256 122 284 90 294 50 292Z', C.paper, 'M84 240H140V300H76Z', C.tan, .4), s('M56 268L84 272M54 280L80 284', C.tan, 3), c(106, 276, 16, '#b3262c'), keys(106, 276, .32, C.goldLt, C.white)] },

  { id: T + 'catherine-aragon', cue: 'Spanish, mother of Mary', quiz: true,
    alt: 'A queen in a pointed jewelled headdress stands against red and gold walls patterned with little castles, holding a giant split pomegranate. One small auburn-haired girl stands beside her. Of six rings hanging above, the first is lit and cracked in two.',
    look: 'Wife one of six, ring cracked: divorced. The pomegranate was her badge from Spain, and only one child lived, Mary.',
    draw: () => [box(0, 0, 400, 300, '#c12f2a'), box(0, 74, 400, 26, '#e9ac2c'), box(0, 200, 400, 100, '#e9ac2c'), repeat(range(12, i => [34 + (i % 4) * 110 + (i > 3 && i < 8 ? 55 : 0), [140, 186, 60][i / 4 | 0]]), p('M-14 0V-20h5v5h5v-9h8v9h5v-5h5V0H4V-8a4 4 0 0 0-8 0V0Z', '#e9ac2c')), 
      wifeRail([1], { y: 22 }),
      bust(170, 178, 1.12, { c: '#2b2036', h: { hair: 'parted', hairC: '#a85f35' }, down: 130 }), at(170, 113, 1.12, gable('#1d1a26', C.goldLt)), p('M128 200H212L204 236H136Z', C.goldLt), p('M136 206H204L198 230H142Z', '#f3d2b4'), s('M128 200H212L204 236H136Z', '#a3262f', 4), K.cross(170, 236, 28, '#a3262f'),
      s('M112 214L104 262 170 280', '#4a3560', 32), s('M232 214L252 252 216 276', '#3a294c', 32), 
      // pomegranate
      p('M214 176l-12-22 14 6 8-14 8 14 14-6-10 22Z', '#c98a22'), form('M222 176C190 168 172 192 176 218C180 246 200 262 222 262C246 262 264 246 268 218C272 190 252 168 222 176Z', '#d8402f', 'M232 160H280V270H216C244 240 248 200 232 160Z'), p('M222 184C200 188 194 214 204 236C212 248 234 248 240 236C250 214 244 188 222 184Z', '#fbe3c0'), dots([[214, 200], [228, 198], [210, 214], [222, 212], [235, 213], [213, 228], [227, 228]], '#a3142f', 12),
      at(184, 270, .8, K.hand('open'), { rot: -14 }), at(258, 262, .74, K.hand('open'), { flip: true, rot: -30 }),
      // Mary
      bust(336, 226, .68, { c: '#2f6d6a', h: { hair: 'long', long: .7, hairC: '#b5552b' }, down: 130 }), s('M324 236Q336 248 348 236', C.goldLt, 3), K.cross(336, 264, 20, C.goldLt), s('M311 180C318 160 354 160 361 180', C.goldLt, 6)] },

  { id: T + 'anne-boleyn', cue: 'Executed, mother of Elizabeth', quiz: true,
    alt: 'Evening in a blue-green room. On a red cushion rest an empty black French hood and a string of pearls, with a sword lying in front. Through the window stands the White Tower. A little red-haired girl looks on, and her huge shadow on the wall wears a crown and a ruff. The second of six rings is black.',
    look: 'Wife two, black ring: executed at the Tower of London. But look at the shadow of her daughter, Elizabeth.',
    draw: () => [box(0, 0, 400, 300, '#2f7f7c'), p('M0 60L190 44V300H0Z', '#4aa096'), 
      // shadow
      p('M112 190L54 300H206L150 190 156 164H106ZM108 166L76 196 84 216 122 192ZM154 166L186 196 178 216 140 192Z', '#1a4f52'), e(131, 158, 56, 20, '#1a4f52'), e(131, 124, 25, 30, '#1a4f52'), p('M100 104L90 58 112 76 131 48 150 76 172 58 162 104Z', '#1a4f52'), dots([[90, 56], [131, 46], [172, 56]], '#1a4f52', 11),
      wifeRail([2], { y: 22 }),
      box(208, 62, 176, 142, '#16393c'), clip('M216 70H376V196H216Z', K.sky('#3b2f63', '#e58a6a', { to: 200 }), c(352, 94, 14, '#fbe3c0'), whiteTower(276, 200, .74, '#e6d8c8'), p('M330 116l8-8 4 5 10-7-4 8 6 3-10 4-5 6-3-7Z', C.ink)), box(200, 196, 192, 12, '#6fb5a8'),
      box(196, 262, 204, 38, '#4a2d1f'), box(196, 262, 204, 7, '#7a4a2b'),
      form('M222 262C212 246 216 232 232 234H362C378 232 382 246 372 262Z', '#b3262c', 'M330 226H390V266H326Z'), c(220, 260, 5, C.goldLt), c(374, 260, 5, C.goldLt), at(342, 190, .72, emptyHood(0, 0, 1, '#1d1a26')), 
      pearls(262, 240, 32, 8, 18, 7), at(222, 282, 1, form('M0-4H128L142 0 128 4H0Z', '#e8eef0', 'M0 0H150V8H0Z'), p('M-4-16H4V16H-4Z', C.gold), s('M-6 0H-24', '#2b1a14', 6), c(-28, 0, 5, C.gold)),
      // Elizabeth
      at(74, 292, 1, K.person(0, 0, 100, { dress: 'gown', c: '#a9402c', c2: '#e9c46a', hair: '#e0662a', long: true, back: false, arms: [[[-8, -74], [-18, -58], [-6, -46]], [[8, -74], [18, -58], [6, -46]]], armC: '#c0533a' }))] },

  { id: T + 'jane-seymour', cue: 'Died after having Edward', quiz: true,
    alt: 'A queen in a pointed headdress, painted all in pale grey like a ghost, looks down at the baby in her arms. The baby glows in gold and wears a tiny crown. A candle beside them has just gone out. The third of six rings is black.',
    look: 'Wife three, black ring: she gave Henry his son, Edward, and died soon after the birth.',
    draw: () => [box(0, 0, 400, 300, '#6f7fa8'), range(6, i => box(i * 72 - 12, 0, 34, 300, '#7d8db4')), c(214, 214, 118, '#a9b4d0', 'opacity=".55"'), wifeRail([3], { y: 22 }),
      bust(218, 184, 1.08, { c: '#c3ccd8', h: { hair: 'parted', hairC: '#b9b3b0', eyes: 'down', skin: '#eef0f2', dk: '#c5ced8', lips: '#a5a9b8' }, down: 130, dark: '#5f6f92' }), at(218, 121.400, 1.08, gable('#aeb9ca', '#e3e8ef', '#99a6bc')),
      s('M150 234L128 276 174 296', '#d3dae3', 34), s('M288 234L306 272 250 300', '#a5b0c4', 34),
      // Edward
      c(214, 228, 74, '#ffdf86', 'opacity=".4"'), at(214, 232, 1, form('M-78 26C-70-4-30-14 14-16C52-18 76-2 74 20C70 48 20 56-24 54C-56 52-80 44-78 26Z', '#f3b93c', 'M-90 24C-30 40 40 40 90 14V70H-90Z', '#a35a14', .45), s('M-52 0L-40 52M-24-10L-6 54M6-16L26 50', '#fff0b8', 7), at(50, -10, .52, K.head({ hair: 'none', eyes: 'shut', neck: false }), p('M-36 6C-46-60 46-60 36 6L28-10C22-34-22-34-28-10Z', '#fff3c9'), { rot: 24 }), K.crown('saxon', 60, -31, 32, { rot: 24 })),
      at(154, 278, .85, K.hand('open', { skin: '#eef0f2', dk: '#aab4c6' }), { rot: -8 }), at(284, 264, .8, K.hand('open', { skin: '#eef0f2', dk: '#aab4c6' }), { flip: true, rot: -24 }),
      K.candle(48, 292, 74, { w: 16, lit: false, stick: C.gold }), s('M48 204C34 188 62 176 48 160C36 146 60 134 50 116', '#eef0f2', 5, 'opacity=".85"'), p('M360 300C356 274 366 258 360 238', 'none', 'stroke="#4f6b5a" stroke-width="5"'), K.rose(360, 224, 20, '#f4f6f8', '#4f6b5a')] },

  { id: T + 'anne-of-cleves', cue: 'German, divorced soon after', quiz: true,
    alt: 'A round miniature portrait of a queen in red and gold with a wide jewelled headdress has split down the middle in a jagged crack. The left half lies by a shield with gold lions, the right half by a shield with a black eagle. The fourth of six rings is cracked.',
    look: 'Wife four, cracked ring: divorced. Her famous little portrait by Holbein, cleaved in two like her name.',
    draw: () => { const art = [c(0, 0, 100, '#3f9a8c'), form('M0 38C-40 42-68 50-87 50A100 100 0 0 0 87 50C68 50 40 42 0 38Z', '#b3262c', 'M10 30H110V130H24Z'), p('M-40 44L-26 104H26L40 44Z', C.gold), p('M-28 46L-16 74H16L28 46C10 40-10 40-28 46Z', '#7a1a26'), s('M-34 54L-22 92M34 54L22 92', C.goldLt, 4), s('M-56 60C-30 84 30 84 56 60', C.goldLt, 6), at(0, -14, 1.02, K.head({ hair: 'none', eyes: 'down', hairC: '#8a5a34' })), p('M-34 2C-58-6-60-34-42-52C-20-72 20-72 42-52C60-34 58-6 34 2C32-26 20-42 0-42C-20-42-32-26-34 2Z', C.gold), p('M0-66C28-68 44-54 48-44C58-26 54-6 34 2C32-26 20-42 0-42Z', C.goldDk), dots([[-44, -12], [-46, -30], [-34, -46], [-18, -55], [0, -58], [18, -55], [34, -46], [46, -30], [44, -12]], C.paper, 8), c(0, 0, 100, 'none', `stroke="${C.goldDk}" stroke-width="14"`), c(0, 0, 100, 'none', `stroke="${C.goldLt}" stroke-width="7"`)];
      const crack = 'M0-120L-14-70 12-44-12-8 14 24-10 58 8 120', cut = side => crack + `H${side * 130}V-120Z`;
      return [box(0, 0, 400, 300, '#f0b9c0'), range(8, i => p(`M${i * 60 - 20} 60l24 34-24 34-24-34ZM${i * 60 + 10} 170l24 34-24 34-24-34Z`, '#e79aa8')), wifeRail([4], { y: 22 }),
        // shields
        at(46, 224, 1, form('M-34-40H34V0C34 24 16 38 0 46C-16 38-34 24-34 0Z', '#b3262c', 'M6-50H40V50H6Z'), repeat([[0, -22, .75], [0, -1, .75], [0, 20, .6]], at(0, 0, .8, lion(0, 0, 1)))),
        at(354, 224, 1, form('M-34-40H34V0C34 24 16 38 0 46C-16 38-34 24-34 0Z', '#f3c33c', 'M6-50H40V50H6Z'), p('M-4-26C-10-34 2-38 6-30L12-28 5-24V-16L26-30 28-6 20-10 18 6 10 0 6 12 12 28 0 24-12 28-6 12-10 0-18 6-20-10-28-6-26-30-5-16V-24Z', '#16181f')),
        [-1, 1].map((d, i) => at(200 + d * 16, 178, 1, clip(cut(d), i ? '<use href="#cleves"/>' : `<g id="cleves">${art.flat(9).join('')}</g>`), { rot: d * 7 })), s('M200 66v14M186 76l6 8M214 76l-6 8', '#8c1f3a', 5)]; } },

  { id: T + 'last-two-wives', cue: 'One executed, one survived', quiz: true,
    alt: 'Two halves. On the left, in dark blue, two matching empty French hoods with pearls stand side by side. On the right, in bright green and yellow, a queen in red holds a four-leaf clover next to an empty throne with a feathered hat on it. The last two of six rings are lit, one black, one shining gold.',
    look: 'Howard went the way of her cousin Anne: two empty hoods. Parr, the last, outlived Henry: his chair is empty and she is still here.',
    draw: () => [box(0, 0, 194, 300, '#1f2f52'), box(200, 0, 200, 300, '#8fc36a'), clip('M200 0H400V300H200Z', c(300, 160, 130, '#f7dc7a')), K.rays(300, 160, 16, '#fff3c0', { opacity: .5, r: 230 }).replace('<path', '<path clip-path="url(#parr)"'), '<clipPath id="parr"><path d="M200 0H400V300H200Z"/></clipPath>', box(194, 0, 6, 300, C.white),
      box(0, 250, 194, 50, '#141f38'), box(0, 250, 194, 6, '#3a4f7d'), at(52, 176, 1.12, emptyHood(0, 0, 1, '#2f6b4a')), at(142, 176, 1.12, emptyHood(0, 0, 1, '#8c1f3a')), pearls(52, 268, 34, 9, 16, 7), pearls(142, 268, 34, 9, 16, 7),
      wifeRail([5, 6], { y: 22 }),
      // throne with hat
      at(-8, 0, 1, form('M334 300V130L364 108 394 130V300Z', '#6b4027', 'M368 100H400V300H368Z'), p('M344 210V140L364 124 384 140V210Z', '#a3262f'), box(326, 214, 80, 16, '#8a5430')), at(360, 214, .56, p('M-50-2C-60-24-30-34 0-34C34-34 60-24 50-2C30-10-30-10-50-2Z', '#1d1a26'), s('M-46-5C-26-13 26-13 46-5', C.goldLt, 5), p('M-24-24C-4-50 44-46 60-16C40-24 10-24-10-14Z', C.white)), 
      // Parr
      at(-14, 0, 1, bust(272, 176, .98, { c: '#c02c30', h: { hair: 'parted', hairC: '#b5703a' }, down: 130 }), p('M236 118C228 74 250 62 272 62C294 62 316 74 308 118L302 112C302 88 292 80 272 80C252 80 242 88 242 112Z', '#1d1a26'), s('M242 112C242 86 252 78 272 78C292 78 302 86 302 112', C.goldLt, 6), p('M238 194H306L298 226H246Z', C.goldLt), p('M244 199H300L294 221H250Z', '#f3d2b4'),
      s('M222 212L214 262 250 276', '#d9484a', 26)), at(256, 276, .7, K.hand('fist')), s('M268 270L268 246', '#2f7f4a', 5), repeat([[0, 0], [0, 0, 1, ' rotate(90)'], [0, 0, 1, ' rotate(180)'], [0, 0, 1, ' rotate(270)']].map(q => [268 + q[0], 238, 1, q[3] || '']), p('M0 0C-14-6-14-20-6-21Q-1-21 0-16Q1-21 6-21C14-20 14-6 0 0Z', '#2f8f4f'))] },

  { id: T + 'reformation',
    alt: 'A monk hammers a sheet of paper on to a tall wooden church door. On the steps below, four people from different countries each read their own open book, with speech bubbles in four colours and four different patterns. An old key-crossed banner lies on the ground.',
    look: 'Protestants protest: a paper nailed to the church door, and everyone reads the Bible in their own language.',
    draw: () => [box(0, 0, 400, 300, '#d9c39a'), K.brick(0, 0, 400, 240, 6, 5, '#c4ab7c', 3), 
      p('M112 214V96C112 40 154 14 200 4C246 14 288 40 288 96V214Z', '#8d7a58'), p('M126 214V98C126 52 162 28 200 18C238 28 274 52 274 98V214Z', '#5a3420'), s('M200 18V214M163 34V214M237 34V214', '#40241a', 4), s('M126 84H156M126 170H156M274 84H244M274 170H244', '#16181f', 7),
      sheet(214, 62, 74, 84, { rows: 6, lw: 3.500 }), c(214, 70, 5, C.ink),
      // monk with hammer
      form('M128 118C104 124 96 152 94 180L88 236H170L164 176C162 146 152 124 140 118Z', '#2b2a2e', 'M138 110H180V240H142Z', '#000000', .4), at(136, 92, .56, K.profile(), p('M-10-49C10-50 20-42 22-30L-2-26-10-10-34 0C-46-20-36-48-10-49Z', '#5a3a22'), p('M-20-50C-4-54 8-50 12-44C2-38-18-38-26-44Z', '#d9a685')), p('M100 132C112 112 140 110 154 122L146 142C130 136 114 138 104 148Z', '#1b1a1e'),
      arm([[146, 136], [172, 124], [180, 94]], '#3b3a40', { w: 20, k: .5, pose: 'grip' }), s('M170 84L200 62', '#8a5430', 7), at(202, 62, 1, box(-9, -15, 18, 32, '#8d9aa2'), { rot: 52 }), s('M226 54l12-10M230 66l16 0M212 48l0-14', '#f7d374', 5),
      box(0, 236, 400, 64, '#a98d62'), box(0, 236, 400, 7, '#efdcae'), box(0, 266, 400, 5, '#8d7450'),
      // readers
      [[38, '#2f5f8c', '#c98b3e', C.skin, '#2f5f8c', 0], [240, '#a3262f', '#2b1a14', C.skin2, '#a3262f', 1], [302, '#3f7a4a', '#8a4a26', C.skin, '#3f7a4a', 2], [364, '#6d3f7a', '#4a2d1f', C.skin, '#6d3f7a', 3]].map(([x, col, hair, skin, b, i]) => [K.bubble(x - (i === 3 ? 4 : 0), 170 - (i % 2) * 14, 50, 36, [x, 204], b), s([`M${x - 14} 166h28M${x - 14} 175h18`, `M${x - 14} 152v10M${x - 5} 152v10M${x + 4} 152v10M${x + 13} 152v10`, `M${x - 15} 170q5-9 10 0t10 0t10 0`, `M${x - 18} 160l7-8 7 8 7-8 7 8`][i], C.white, 4),
        c(x, 220, 11, skin), p(`M${x - 13} 222C${x - 16} 200 ${x + 16} 200 ${x + 13} 222L${x + 8} 214H${x - 8}Z`, hair), form(`M${x - 24} 300L${x - 18} 242Q${x} 226 ${x + 18} 242L${x + 24} 300Z`, col, `M${x + 6} 220H${x + 40}V300H${x + 6}Z`)]), repeat([[38, 274], [240, 274], [302, 274], [364, 274]], [p('M-24-20H24V6H-24Z', '#2b1a14'), p('M0-18C-8-24-16-23-23-21V3C-16 1-8 0 0 5C8 0 16 1 23 3V-21C16-23 8-24 0-18Z', C.paper), s('M0-18V4M-17-14H-6M-17-8H-6M6-14H17M6-8H17', C.tan, 2)]),
      at(112, 280, 1, p('M-46 6L-30-14 40-10 52 8 10 14Z', '#e9c46a'), keys(4, 0, .5, '#a3262f', '#7a4a2b'), { rot: 4 })] },

  { id: T + 'scottish-reformation',
    alt: 'Pouring rain on a plain grey stone church with a thistle by the door. A minister in black stands in the bright doorway with his palm held up. Left outside on the wet path are a gold crown on one side and a pair of crossed keys with a triple crown on the other.',
    look: 'Scotland, 1560: the Pope’s keys are put out, and the crown has to wait outside too. This Church is not run by the state.',
    draw: () => [K.sky('#27466b', '#7fa3bd', { to: 220 }), p('M-10 20L200 120 410 20V60L230 140 410 226V262L200 160-10 262V226L170 140-10 60Z', '#a9c4d6', 'opacity=".35"'), K.cloud(80, 40, 1, '#3a5a7d'), K.cloud(300, 34, 1.2, '#3a5a7d'),
      K.land([[0, 226], [200, 216], [400, 226]], '#3f6b52'), p('M150 236H250L300 300H100Z', '#8fa3ad'), 
      // kirk
      p('M96 120L200 30 304 120Z', '#3d4a55'), form('M110 240V120L200 44 290 120V240Z', '#b9c2c4', 'M226 40H300V244H226Z'), form('M184 50V20L200 4 216 20V50Z', '#a5b0b4', 'M202 0H220V60H202Z'), p('M193 26h14v16h-14Z', C.ink), s('M126 150h22M124 190h18M256 150h20M262 196h16M150 110h20M236 112h14', '#98a5aa', 4),
      p(K.arch(156, 116, 88, 124), '#6b7a82'), clip(K.arch(166, 126, 68, 114), box(160, 120, 80, 124, '#f7c95a'), c(200, 160, 40, '#fdeab0')),
      // minister
      form('M200 160C176 162 170 178 170 200L166 262H234L230 200C230 178 222 162 200 160Z', '#17181f', 'M206 150H240V270H210Z', '#000000', .5), p('M192 158H208L212 178 200 172 188 178Z', C.white), at(200, 136, .52, K.head({ hair: 'short', hairC: '#4a2d1f', beard: 'full' })), p('M176 122C170 102 186 98 200 98C214 98 230 102 224 122C214 114 186 114 176 122Z', '#17181f'),
      s('M178 178L160 210 178 224', '#2b2d38', 17), box(174, 208, 26, 34, '#5a3420'), at(180, 226, .42, K.hand('fist')), arm([[224, 178], [252, 196], [262, 170]], '#23242e', { w: 17, k: .66, pose: 'palm' }),
      // outside
      e(326, 284, 48, 7, '#2b4a3a'), K.crown('arched', 326, 280, 78, { rot: 7 }), 
      e(66, 286, 56, 7, '#2b4a3a'), keys(38, 262, .72), at(88, 280, .92, form('M-22 0C-30-24-18-54 0-62C18-54 30-24 22 0Q0 6-22 0Z', '#f4f1e6', 'M4-70H40V10H4Z'), s('M-23-3Q0 4 23-3M-23-22Q0-15 23-22M-18-41Q0-35 18-41', C.gold, 6), c(0, -64, 5, C.gold), { rot: 12 }),
      K.thistle(128, 262, .8, { stem: 40, flower: '#b57fc4' }), K.thistle(274, 258, .8, { stem: 40, flower: '#b57fc4' }),
      s(range(22, i => `M${(i * 67) % 400} ${(i * 41) % 270}l-8 18`).join(''), '#dbe8f0', 2.500, 'opacity=".65"')] },

  { id: T + 'shakespeare-lines',
    alt: 'The top of a giant planet Earth has been sliced flat to make a theatre stage with red curtains. On the left a young man in black holds up a skull and thinks. On the right a crowned king in armour charges with his sword through a hole in a stone wall.',
    look: 'Skull: Hamlet, to be or not to be. Hole in the wall: Henry V, once more unto the breach. And the stage is the whole world.',
    draw: () => [box(0, 0, 400, 300, '#f0b23f'), K.rays(200, 140, 18, '#ffe08a', { opacity: .55 }),
      clip('M36 178H364C372 250 320 372 200 372C80 372 28 250 36 178Z', box(0, 170, 400, 140, '#2b7fa6'), p('M60 176C96 186 128 196 120 220C108 240 84 232 78 262C72 288 40 262 30 230V176ZM196 200C236 190 276 204 268 228C258 240 246 236 244 262C238 292 218 300 208 272C200 250 176 236 180 218ZM300 180C330 190 380 190 376 230C350 250 326 232 316 214C300 208 292 196 300 180Z', '#6fae4f'), p('M270 170H380V310H200C280 290 300 230 270 170Z', C.ink, 'opacity=".2"')),
      e(200, 180, 166, 30, '#7a4a2b'), e(200, 174, 166, 30, '#c98f55'), s('M60 160L48 186M110 150L96 198M158 146L150 203M206 145L208 204M254 147L268 201M304 152L324 192', '#a06a3a', 3),
      // curtains
      p('M0 0H400V40Q366 62 333 40 300 62 267 40 233 62 200 40 167 62 133 40 100 62 67 40 33 62 0 40Z', '#a3262f'), K.curtain(0, 0, 44, 176, '#b9302f', 2), K.curtain(356, 0, 44, 176, '#b9302f', 2), s('M0 40Q33 62 67 40 100 62 133 40 167 62 200 40 233 62 267 40 300 62 333 40 366 62 400 40', '#f7d374', 5),
      // Hamlet
      e(112, 184, 44, 7, '#8a5a34'), form('M98 146H110L108 182H92ZM114 146H126L132 182H116Z', '#2b2438', 'M118 140H140V190H118Z'), form('M112 94C94 96 88 110 88 128L84 154H140L136 128C136 110 130 96 112 94Z', '#17131f', 'M116 90H150V160H118Z', '#000000', .5), p('M100 96L112 108 124 96 130 102 112 116 94 102Z', C.white), at(112, 72, .5, K.head({ hair: 'bob', hairC: '#d9a441', turn: 1 })),
      s('M92 108L80 132 100 138', '#352b48', 13), arm([[130, 108], [146, 126], [158, 104]], '#2b2438', { w: 13, k: .5, pose: 'palm', turn: 10 }), at(166, 78, .78, form('M-20-4C-24-30 24-30 20-4C20 4 14 6 13 12V20H-13V12C-14 6-20 4-20-4Z', '#fbf3df', 'M6-30H30V24H6Z'), c(-8, -4, 5.500, C.ink), c(8, -4, 5.500, C.ink), p('M0 4l3 6h-6Z', C.ink), s('M-6 14v6M0 14v6M6 14v6', C.ink, 1.800)),
      // Henry V and the breach
      form('M236 176V66H356V176H330C334 160 322 152 326 136C318 128 326 108 312 104C304 88 286 92 278 104C262 108 268 128 260 138C264 152 254 160 258 176Z', '#9aa3a5', 'M320 60H360V180H320Z'), s('M236 88H270M322 88H356M236 116H256M332 116H356M236 146H252M334 146H356M262 66V88M300 66V88M338 66V88M246 88V116M344 88V116', '#6b7678', 3), p('M244 178l10-12 12 4 2 10ZM322 182l6-10 12 2 4 9Z', '#7d878a'),
      form('M286 146L270 180H284L300 156 308 182H322L312 146Z', '#8d9aa2', 'M304 140H330V190H304Z'), form('M296 104C280 106 276 118 278 132L282 150H314L318 130C318 116 312 106 296 104Z', '#b3262c', 'M300 100H330V154H302Z'), lion(298, 124, .4), lion(299, 138, .4),
      s('M284 112L262 118 242 100', '#a9b6bd', 11), at(240, 98, .42, K.hand('fist'), { flip: true, rot: 40 }), K.sword(238, 92, 60, 150), s('M312 112L326 128 316 140', '#8d9aa2', 11), at(296, 84, .48, K.head({ hair: 'short', hairC: '#6b4027', turn: -1 })), K.crown('fleur', 296, 70, 34)] },

  { id: T + 'king-james-bible',
    alt: 'A big crimson Bible stands on a table dressed up as a king: it wears a wide white ruff, a tall black hat with a feather and a little crown on its cover. Two ribbon bookmarks, one blue and one gold, hang from it. Candles burn on each side.',
    look: 'The Bible wears King James’s own hat and ruff. Two ribbons for its two names: King James and Authorised.',
    draw: () => [box(0, 0, 400, 300, '#1f4a7a'), range(5, i => range(3, j => p(`M${44 + i * 80 + (j % 2) * 40} ${30 + j * 70}q14 18 0 38q-14-20 0-38Z`, '#2b5f96'))), c(200, 130, 120, '#3a73ac', 'opacity=".7"'), box(0, 256, 400, 44, '#5a3420'), box(0, 256, 400, 7, '#8a5430'),
      e(200, 266, 110, 8, C.ink, 'opacity=".3"'),
      s('M176 246V292', '#e5a52f', 11), s('M222 246V286', '#7fc0e0', 11), p('M170 290h12v10h-12ZM216 284h12v14l-6-6-6 6Z', '#1f4a7a', 'opacity="0"'),
      form('M112 128H278V262H112Z', '#a3203a', 'M232 120H290V270H238Z'), p('M278 128L294 136V256L278 262Z', C.paper), s('M283 134V256M288 138V254', C.tan, 1.500), p('M112 250H278L294 246V256L278 262H112Z', C.paper), form('M112 128H278V250H112Z', '#b3263f', 'M226 120H290V260H232Z'), box(112, 128, 18, 122, '#7a1530'), s('M142 140H266V238H142Z', C.goldLt, 4), dots([[142, 140], [266, 140], [142, 238], [266, 238]], C.gold, 13),
      K.crown('arched', 204, 204, 54, { cap: '#1f3158' }), K.cross(204, 236, 28, C.goldLt),
      K.ruff(200, 122, 104, 27, 28), 
      at(200, 112, 1.5, form('M-32 0L-27-58C-10-66 10-66 27-58L32 0Z', '#16171f', 'M8-80H50V10H14Z', '#000000', .45), p('M-58 2C-30-10 30-10 58 2C30 14-30 14-58 2Z', '#16171f'), s('M-32-8Q0-1 32-8', C.gold, 6)), p('M232 88C244 30 302 18 304 56C284 54 264 72 246 104Z', C.white), s('M240 96C252 66 274 48 298 48', C.stone, 2.500), c(238, 96, 9, C.gold), c(238, 96, 4.500, C.red),
      K.candle(52, 262, 80, { w: 18, stick: C.gold }), K.candle(348, 262, 80, { w: 18, stick: C.gold })] },

  { id: T + 'ulster-plantations',
    alt: 'A giant hand sets a tiny settler in a tall hat into a brown ploughed field, where rows of other little settlers already grow like seedlings with green leaves at their feet. Two plant labels show a thistle and a rose. In the distance a family with a bundle walks away from a cottage.',
    look: 'People were planted, not potatoes: Protestants from Scotland (thistle) and England (rose), on land taken from Catholic families.',
    draw: () => [K.sky('#a9c9b4', '#f0efd2', { steps: 3, to: 110 }), p('M0 96L60 70 130 92 220 60 320 90 400 72V130H0Z', '#6d9a78'), K.land([[0, 112], [150, 100], [400, 108]], '#4f8f4a'),
      // family leaving
      at(52, 112, .8, box(-22, -20, 44, 20, '#e6dcc4'), p('M-28-18L-14-40H14L28-18Z', '#b98f45'), box(-5, -14, 10, 14, C.ink)), K.person(102, 118, 36, { dress: 'cloak', c: '#5a4a3a', c2: '#7a6a52', back: true, hair: '#4a2d1f' }), K.person(120, 118, 33, { dress: 'gown', c: '#7a3b32', back: true, hair: '#8a4a26', long: true }), K.person(135, 118, 22, { dress: 'gown', c: '#4a5a6a', back: true, hair: '#8a4a26' }), c(94, 88, 7, '#c9a56a'),
      p('M0 142C120 124 280 124 400 138V300H0Z', '#7a4a2b'), s('M0 172C130 156 270 156 400 168M0 216C130 200 270 200 400 212M0 272C130 254 270 254 400 266', '#5a3320', 13), s('M0 162C130 146 270 146 400 158M0 204C130 188 270 188 400 200M0 258C130 240 270 240 400 252', '#96613a', 5),
      // planted settlers
      ['#2f5f9c', '#b3262c'].map((col, i) => repeat(i ? [[34, 208, .62], [104, 200, .62], [174, 197, .62], [60, 264, .92], [158, 252, .92]] : [[62, 164, .42], [118, 158, .42], [176, 156, .42], [234, 156, .42]], [p('M0 0C-22 2-30-10-32-20C-14-22-2-12 0 0ZM0 0C22 2 30-10 32-20C14-22 2-12 0 0Z', '#7fc04f'), K.person(0, 2, 84, { dress: 'cloak', c: col, c2: C.white, hat: 'tall', hatC: '#1d1a26', hair: '#8a5a34' }), p('M-26 9C-12-9 12-9 26 9Z', '#96613a')])),
      // label stakes
      box(334, 170, 7, 60, '#c99a62'), box(314, 140, 48, 42, C.paper), K.thistle(338, 180, .5, { stem: 26 }), box(364, 226, 8, 70, '#c99a62'), box(340, 194, 54, 46, C.paper), K.rose(367, 217, 13, '#c02c30'),
      // hand
      e(262, 256, 34, 9, '#4a2817'), at(262, 252, 1, K.person(0, 0, 100, { dress: 'cloak', c: '#b3262c', c2: C.white, hat: 'tall', hatC: '#1d1a26', hair: '#8a5a34' })), 
      s('M326-14L290 72', '#1d1a26', 56), s('M294 64L286 84', C.white, 50), at(282, 94, 1.45, K.hand('grip'), { rot: 108 })] },

  { id: T + 'american-colonies',
    alt: 'Dawn seen from a wooded American beach, looking out to sea. The rising sun is a red-haired queen’s face in a huge golden ruff and crown. A rowing boat of settlers in tall hats comes ashore with an English flag, next to a small fort of wooden stakes and dark pine trees.',
    look: 'Elizabeth, the Virgin Queen, rises like the sun over the first English colonies on America’s east coast: Virginia is named after her.',
    draw: () => [K.sky('#e8697a', '#fbd99a', { to: 190 }), K.rays(200, 150, 24, '#fff0b8', { opacity: .4 }),
      K.ruff(200, 152, 112, 92, 30, '#fff3c9', '#e0a13a'), at(200, 122, 1.02, K.head({ hair: 'none', neck: false, skin: '#fbe0c4', dk: '#e6b58e', lips: '#b93a2c', hairC: '#c4512b' })), p('M168 116C146 62 164 46 200 52C236 46 254 62 232 116C230 90 218 80 200 86C182 80 170 90 168 116Z', '#d2562a'), dots(range(9, i => [168 + i * 8, 70 - Math.sin(i * Math.PI / 8) * 12]), C.white, 6), K.crown('saxon', 200, 60, 48),
      box(0, 172, 400, 128, '#2f8a96'), s('M120 184H280M140 196H260M164 208H236', '#fbd99a', 5), K.foam([[20, 190, 50], [320, 188, 50], [300, 214, 60]], '#a8dcd8'),
      p('M0 250C80 226 190 262 270 250C330 240 370 246 400 236V300H0Z', '#f0cf94'), p('M0 278C120 262 260 290 400 268V300H0Z', '#d9ae6a'),
      // fort and pines
      repeat([[386, 262, 1.5], [350, 252, 1.1]], pine(0, 0, 1, '#1d4f46')), repeat([[14, 266, 1.7], [48, 252, 1.2]], pine(0, 0, 1, '#1d4f46')),
      repeat(range(8, i => [266 + i * 15, 262]), form('M-7.500 0V-44L0-54 7.500-44V0Z', '#8a5430', 'M2-60H10V2H2Z')), s('M260 238H378', '#5a3420', 5), s('M282 210V150', C.brownDk, 4), flag('george', 282, 150, 44),
      // boat
      repeat([[128, 238], [160, 240], [192, 238]], K.person(0, 0, 58, { dress: 'cloak', c: '#2b2d38', c2: C.white, hat: 'tall', hatC: '#17131f', hair: '#8a5a34' })), K.person(98, 236, 56, { dress: 'gown', c: '#8c1f3a', c2: C.white, hat: 'hood', hatC: C.white }), form('M66 218C100 230 190 230 230 214L214 250C190 262 104 262 82 250Z', '#6b4027', 'M60 238H240V270H60Z'), s('M66 218C100 230 190 230 230 214', '#a8764a', 5), s('M118 232L84 272M178 232L212 270', '#4a2d1f', 5), K.foam([[62, 262, 30], [214, 260, 30]], C.white, 4, 1)] },

  { id: T + 'puritans',
    alt: 'A bare white church with plain windows. A man in black with a tall hat and square white collar holds a small black book, while a woman in a white cap sweeps a glittering heap of gold candlesticks, jewels, coloured glass and lace out of the open door.',
    look: 'Puritans want it pure: sweep out every frill and leave plain walls, plain clothes and a plain book.',
    draw: () => [box(0, 0, 400, 300, '#eef0ec'), p('M0 0H60V240L0 300Z', '#dfe3df'), box(60, 236, 340, 64, '#c9cdc6'), p('M60 236L0 300H60Z', '#c9cdc6'), box(60, 232, 340, 5, '#b5bcb6'), 
      [92, 172].map(x => [p(K.arch(x, 40, 46, 96), '#b5bcb6'), p(K.arch(x + 5, 46, 36, 85), '#cfe4ea'), s(`M${x + 23} 46V131M${x + 5} 84H${x + 41}M${x + 5} 108H${x + 41}`, '#b5bcb6', 3)]),
      p(K.arch(266, 40, 118, 198), '#aab1ab'), clip(K.arch(276, 50, 98, 188), K.sky('#7fc4d6', '#dff0da', { to: 200 }), p('M260 190C310 170 350 176 390 186V240H260Z', '#6fae4f')), p('M374 98L400 76V280L374 240Z', '#6b4027'), p('M276 236H374L400 300H270Z', '#fff6d8', 'opacity=".8"'),
      // heap of finery
      p('M246 296C250 262 280 246 312 246C350 246 384 266 392 296Z', '#8c2f62'), s('M262 292C270 262 300 256 318 274', '#e9a9c4', 10), 
      p('M296 262l22-12 8 20-20 8Z', '#2f7fc0'), p('M344 254l20 4-8 20-18-6Z', '#e0452f'), p('M324 240l14-10 10 16-14 8Z', '#3fae5a'), at(284, 258, 1, s('M0 0V-40M-14-30H14M-14-30V-42M14-30V-42M0-40V-52', C.gold, 6), p('M-14 6H14L4-6H-4Z', C.goldDk), { rot: -24 }), K.crown('coronet', 356, 292, 44), K.cross(330, 290, 40, C.goldLt), p('M368 244C368 228 392 228 390 246C388 258 384 262 384 272H374C374 262 368 256 368 244Z', C.gold), dots([[268, 280], [280, 290], [304, 288], [380, 280], [312, 236]], C.white, 8), s('M262 262l-8-10M306 230l0-12M352 236l8-10', '#f0a82f', 4),
      // man
      form('M98 150C68 152 58 172 56 200L48 296H148L140 200C138 172 128 152 98 150Z', '#1d1f26', 'M104 140H160V300H112Z', '#000000', .45), p('M74 148H122L134 178H62Z', C.white), s('M98 156V178', '#c9cdc6', 2.500), at(98, 112, .7, K.head({ hair: 'bob', hairC: '#6b4027' })), puritanHat(98, 90, .92, '#1d1f26', '#d5d9d4'),
      s('M66 186L58 224 92 236', '#33363f', 22), box(92, 208, 34, 42, '#0e0f14'), box(122, 211, 4, 36, C.white), at(98, 236, .55, K.hand('fist')),
      // woman sweeping
      form('M194 160C176 162 170 178 170 196L160 296H238L222 196C220 176 210 162 194 160Z', '#5b6069', 'M198 150H250V300H206Z'), p('M180 206H210L222 290H172Z', C.white), p('M176 158H212L220 180H168Z', C.white), at(194, 130, .58, K.head({ hair: 'parted', hairC: '#8a5a34', eyes: 'down', turn: 1 })), p('M172 138C162 98 178 92 194 92C210 92 226 98 216 138L210 128C212 108 204 104 194 104C184 104 176 108 178 128Z', C.white),
      s('M190 176L262 278', '#8a5430', 7), p('M252 268L268 258 292 286 262 300Z', '#e0b04c'), s('M264 272l12 18M270 268l14 16', '#a8762a', 3), s('M180 178L176 206 206 206', '#6d737d', 17), s('M212 178L236 196 226 222', '#4a4e57', 17), at(206, 204, .5, K.hand('fist')), at(222, 224, .5, K.hand('fist'))] },

  { id: T + 'cromwell-ireland',
    alt: 'Under a dark red sky the long black shadow of a man in a broad hat with a sword falls across green Irish fields. It reaches a town whose stone wall is broken open and smoking. In the foreground a golden harp stands with snapped strings.',
    look: 'Cromwell’s shadow still lies across Ireland: a broken town wall and a broken harp.',
    draw: () => [K.sky('#3a1520', '#c4452f', { to: 150 }), c(312, 104, 30, '#f0a35e'), smoke(96, 104, 1, '#2b1a20'), smoke(170, 96, .8, '#3a2228'), smoke(236, 104, .7, '#2b1a20'),
      p('M0 130C80 110 300 110 400 126V300H0Z', '#62a356'), p('M0 176C120 160 280 160 400 172V300H0Z', '#4f9150'), s('M0 208C100 192 160 196 220 200M250 180L400 196M60 300L20 180M330 176L390 300', '#38743f', 4),
      // town
      p('M70 92L92 70 114 92ZM206 92L230 66 254 92Z', '#4a2a2a'), form('M40 134V86h10v8h10v-8h10v8h10v-8h10v8h10v-8h12L128 104 120 116 134 134ZM200 134L208 118 198 104 212 94V84h10v8h10v-8h10v8h10v-8h10v8h10v-8h10v8h10V134Z', '#a59c8c', 'M84 80H140V140H88ZM250 80H300V140H250Z'), tower0(40, 136), tower0(292, 136), p('M130 136l8-10 12 3 6-7 12 6 10-4 12 12Z', '#7d7466'),
      fire(156, 118, .34, { a: '#e2562a' }), 
      // shadow
      p('M120 300L142 232C130 214 134 196 146 186L156 180C152 172 152 164 156 158L128 154C140 146 152 144 158 144L162 124C172 120 186 120 194 124L198 144C206 144 218 146 230 154L202 158C206 164 206 172 202 180L214 186C226 196 230 212 224 228L252 300Z', '#0b1714'), p('M224 200L292 262 288 268 218 212Z', '#0b1714'), p('M226 214l12-14 5 4-12 14Z', '#0b1714'),
      // harp
      e(332, 288, 46, 7, '#1d3f2c'), at(330, 222, 1, s('M-22-58C-4-34 22-46 36-60', '#f0b83a', 11), s('M-22-58L-16 62M-16 62L38-8C46-24 34-40 36-60', '#d9962a', 11), s('M-6-44V42M4-44V32M16-46L12-20M26-50L24-34', '#fbe3a0', 2.500), s('M12 8C18 14 10 20 18 26M24-20C32-14 22-8 28-2', '#fbe3a0', 2.500), c(-22, -58, 8, '#f0b83a'))] },

  { id: T + 'eleven-year-republic',
    alt: 'A great clock face with no numbers. Eleven plain black hats mark the hours from one to eleven, but in the place of twelve glows a gold crown. The clock hand has passed the last hat and is almost at the crown. A crowd below looks up with raised arms.',
    look: 'Eleven black hats for eleven years without a king. The next stroke is the crown again.',
    draw: () => [K.sky('#5a6b52', '#a9ad7a', { to: 300 }), K.rays(200, 134, 22, '#f0e6b0', { opacity: .22 }), 
      c(200, 138, 130, '#4a2d1f'), c(200, 138, 122, C.goldDk), c(200, 138, 116, '#f3ead2'), p('M200 22A116 116 0 0 1 200 254A150 150 0 0 0 200 22Z', '#c9b98f', 'opacity=".5"'), c(200, 138, 64, 'none', 'stroke="#d8c79c" stroke-width="3"'),
      c(200, 46, 38, '#ffe08a'), 
      repeat(range(11, i => { const a = (i + 1) * Math.PI / 6; return [200 + 92 * Math.sin(a), 146 - 92 * Math.cos(a)]; }), puritanHat(0, 0, .46, '#16181f', '#8d949c')),
      K.crown('arched', 200, 68, 66),
      at(200, 138, 1, p('M-6 14L-4-40H4L6 14Z', '#7a1a26'), p('M-13-38L0-64 13-38Z', '#7a1a26'), { rot: -13 }), c(200, 138, 11, '#7a1a26'), c(200, 138, 5, C.goldLt),
      repeat([[24, 322], [120, 342], [216, 350], [312, 340], [396, 322]], at(0, 0, .82, K.person(0, 0, 100, { dress: 'cloak', c: '#4a3a5a', back: true, hair: '#6b4027', arms: [[[-8, -76], [-20, -90], [-22, -112]], [[8, -76], [20, -90], [22, -112]]] }))), repeat([[72, 330], [168, 346], [264, 346], [354, 328]], at(0, 0, .86, K.person(0, 0, 100, { dress: 'cloak', c: '#8c3a2c', back: true, hair: '#2b1a14', hat: 'cap', hatC: C.white })))] },

  { id: T + 'habeas-corpus',
    alt: 'A picture on two levels. Below is a dark stone dungeon with an open iron shackle on the floor. Above, in warm light, a judge in a long wig and red robe unrolls a parchment that falls down through the ceiling like a staircase. A prisoner climbs up it into the light.',
    look: 'Bring the body to court: the law itself is the staircase out of the dungeon.',
    draw: () => [box(0, 0, 400, 300, '#232a3a'), K.brick(0, 118, 400, 182, 5, 5, '#323b50', 3), box(0, 0, 400, 118, '#f0b95a'), range(5, i => box(12 + i * 80, 0, 56, 92, '#f7cf80')), box(0, 104, 400, 16, '#8a5430'), 
      p('M110 104H262L230 300H20Z', '#f7d58a', 'opacity=".22"'), p('M118 104H258V122H118Z', '#f7d58a'),
      // window bars below
      p(K.arch(316, 168, 56, 62), '#0f1420'), s('M330 172V230M344 168V230M358 172V230', '#5b6880', 5),
      // parchment stair
      p('M276 78L248 78V112H214V148H180V184H146V220H112V256H70V288H36C24 288 24 272 36 272H54V240H96V204H130V168H164V132H198V96H232V62H276Z', C.paper), p('M248 112H214V122H248ZM214 148H180V158H214ZM180 184H146V194H180ZM146 220H112V230H146ZM112 256H70V266H112Z', '#c9a96a'), s('M206 104H240M172 140H206M138 176H172M104 212H138M64 248H102', '#a98d5a', 3), c(38, 280, 9, '#d8bc84'), c(38, 280, 4, '#a98d5a'),
      // judge
      bust(322, 72, .74, { c: '#c02c30', h: { hair: 'periwig', hairC: '#d9d6cc', old: true, eyes: 'down' }, down: 60 }), p('M306 70h12l4 26h-14ZM326 70h12l-2 26h-14Z', C.white), s('M288 96L270 84', '#d9484a', 22), at(272, 80, .56, K.hand('grip'), { flip: true, rot: 10 }), p('M264 92H400V130H264Z', '#6b3a20'), box(258, 88, 142, 8, '#a8693a'),
      // prisoner
      form('M150 154L140 180H152L164 162 174 168V144H188V134L168 122Z', '#6b6456', 'M168 120H200V190H168Z'), form('M150 92C136 96 134 112 138 130L144 152H176L178 124C178 106 168 92 150 92Z', '#a89a7c', 'M158 88H190V160H158Z'), arm([[164, 106], [186, 108], [204, 90]], '#bdb08f', { w: 14, k: .5, pose: 'open' }), s('M144 106L130 128 142 142', '#bdb08f', 14), at(142, 144, .42, K.hand('fist')), at(156, 70, .5, K.profile(), p('M-10-49C12-50 24-40 22-28C10-34 2-28-4-16L-10 10-14 34-40 54C-50-6-40-48-10-49Z', '#5a3a22'), p('M-8 14C4 22 12 14 26 14L28 28C28 46 14 54 0 50C-8 40-12 26-8 14Z', '#5a3a22')),
      // open shackle
      s('M214 286C196 286 192 262 210 256', '#8d9aa2', 8), s('M238 256C258 262 254 284 238 286', '#8d9aa2', 8), s('M238 286L262 280M270 284L288 278M296 284L316 282M324 280L344 286', '#6b7890', 6), e(376, 282, 18, 16, '#4a566e')] },

  { id: T + 'glencoe-jacobites',
    alt: 'A tall hourglass stands in deep snow at night. Inside it the falling sand is snow, and it has buried a row of small dark cottages under three mountains at the bottom. An unopened letter with a red seal and a feather pen lie outside in the snow, beside one white rose.',
    look: 'Time ran out: the MacDonalds’ promise came too late, and Glencoe lies silent in the snow. The white rose stands for James’s supporters, the Jacobites.',
    draw: () => { const bulb = 'M126 34H274C276 84 246 118 212 142V158C246 182 276 216 274 266H126C124 216 154 182 188 158V142C154 118 124 84 126 34Z';
      return [K.sky('#1a2148', '#4a5a8c'), dots([[20, 40], [54, 92], [30, 150], [82, 30], [90, 170], [60, 210], [310, 50], [344, 100], [380, 40], [326, 160], [372, 180], [300, 210], [96, 116], [350, 226], [14, 234], [390, 130]], C.white, 5),
        p(bulb, '#7f93c4', 'opacity=".55"'), clip(bulb, p('M120 34H280V74H120Z', '#2b3563', 'opacity=".5"'), p('M150 112C176 104 224 104 250 112L212 142H188Z', C.white), box(120, 158, 160, 110, '#7f8fc4'), p('M112 268L158 186 180 214 200 172 224 214 244 186 290 268Z', '#4a5890'), p('M200 172L214 198 206 194 200 202 193 196 188 198ZM158 186L168 199 160 197 155 204 148 204ZM244 186L254 204 247 202 242 197 236 198Z', C.white),
          repeat([[156, 254, 1.05], [200, 250, 1.05], [244, 254, 1.05]], [box(-15, -16, 30, 20, '#141a38'), p('M-20-14L-10-30H10L20-14Z', '#dfe6f4'), box(-4, -10, 8, 12, '#5f6fa3')]), p('M116 268V252C150 240 176 258 200 248C230 240 256 256 286 246V268Z', C.white), s('M200 140V236', C.white, 5, 'stroke-dasharray="0.1 9"')),
        s('M142 48C142 80 160 102 178 118M142 252C142 222 158 200 176 186', C.white, 5, 'opacity=".7"'), 
        p('M112 22H288V38H112ZM112 262H288V280H112Z', '#8a4f2a'), box(112, 34, 176, 4, '#5a3420'), box(112, 262, 176, 5, '#b5753f'), box(118, 38, 9, 226, '#6b3a20'), box(273, 38, 9, 226, '#6b3a20'),
        p('M0 270C60 252 110 276 200 272C290 268 340 250 400 266V300H0Z', C.white), p('M0 288C100 274 260 294 400 280V300H0Z', '#c9d3e8'),
        at(58, 262, 1, form('M-36-20H36V20H-36Z', C.paper, 'M10-30H50V30H10Z', C.tan, .4), s('M-36-20L0 6 36-20', C.tan, 3), wax0(0, 4), { rot: -10 }), quill(100, 284, 88, 38, '#e8eef0'),
        s('M340 292C342 270 334 258 338 240', '#4f8a5a', 5), p('M338 272l20-10-6 16Z', '#4f8a5a'), K.rose(338, 230, 22, C.white, '#4f8a5a')]; } },
];
function tower0(x, y) { return form(`M${x - 12} ${y}V${y - 62}h6v6h5v-6h6v6h5v-6h6V${y}Z`, '#948b7b', `M${x + 3} ${y - 70}h20v74h-20Z`); }
function wax0(x, y) { return c(x, y, 11, '#c02c30') + c(x, y, 6.500, 'none', 'stroke="#7d1420" stroke-width="2.500"'); }
