// Poets (contrast "poets"). A scene out of the poem; authors.mjs holds the novelists.
import * as K from '../kit.mjs';
import * as M from '../props/makers.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;

export default [
  { id: 'arts.early-poetry', cue: 'Monster in the hall', quiz: true,
    alt: 'At night an enormous green monster with glowing yellow eyes and long claws looms over a wooden hall. In the bright doorway stands one tiny warrior with his sword raised. Three walkers with staffs pass on the road in front.',
    look: 'Beowulf faces the monster in the dark hall; behind his back the Canterbury pilgrims are already on the road.',
    draw: () => [K.sky('#0b1626', '#1d3a4a', { to: 260, steps: 4 }), c(200, 92, 112, '#28505a'), c(200, 92, 84, '#3f7072'), K.dots([[24, 30], [60, 80], [340, 24], [380, 70], [30, 130], [366, 124], [90, 24]], '#dfe6f5', 4),
      // monster behind the roof
      form('M40 256C20 190 60 130 110 112C126 60 150 30 200 28C250 30 274 60 290 112C340 130 380 190 360 256Z', '#4d7f55', 'M206 20H400V270H236C250 180 236 90 206 20Z', '#0b2a22', .5), p('M150 48L128 14 172 34ZM250 48L272 14 228 34Z', '#d9cfa8'), p('M160 38L172 18 182 32 194 12 206 32 218 16 230 34 242 40C220 30 180 30 160 38Z', '#23463a'),
      p('M146 78C160 68 180 74 190 90C176 98 156 96 146 78ZM254 78C240 68 220 74 210 90C224 98 244 96 254 78Z', '#ffe24d'), e(172, 84, 4, 8, C.ink), e(228, 84, 4, 8, C.ink), s('M140 68L188 80M260 68L212 80', '#1b3a30', 7),
      p('M146 112C170 104 230 104 254 112C250 142 230 152 200 152C170 152 150 142 146 112Z', '#2a0f14'), p('M150 111L158 128 166 109ZM172 108L180 126 188 107ZM212 107L220 126 228 108ZM234 109L242 128 250 111ZM166 146L172 132 180 150ZM220 150L228 132 234 146Z', C.paper),
      // hall
      p('M92 262V196L200 138 308 196V262Z', '#6b4027'), p('M200 138L308 196V262H200Z', '#4c2c1b'), s('M112 200V260M136 190V260M264 190V260M288 200V260', '#35200f', 4), p('M70 206L200 130 330 206 322 218 200 148 78 218Z', '#a8713a'), p('M200 130L330 206 322 218 200 148Z', '#7a4a2b'), s('M200 142L182 116M200 142L218 116', '#a8713a', 8),
      p(K.arch(166, 178, 68, 88), '#ffd36a'), p('M166 262H234L290 300H110Z', '#ffd36a', 'opacity=".5"'),
      // claws on the roof
      ...[[92, false], [308, true]].map(([x, flip]) => at(x, 176, 1, s('M-46 44C-40 8-26-6-4 0', '#1b3a30', 30), s('M-46 44C-40 8-26-6-4 0', '#75a86c', 23), s('M-6-4L18 6M-8 2L12 20M-14 8L0 30', '#75a86c', 11), p('M14-2L36 14 14 12ZM8 16L24 38 4 26ZM-6 26L2 48-12 32Z', C.paper), { flip })),
      // hero, seen from behind
      s('M206 226L222 208', '#7a1f1c', 7), s('M223 208L236 172', C.white, 5), s('M217 206L230 211', C.gold, 4), K.person(199, 264, 62, { dress: 'cloak', c: '#a3261e', hair: '#8a4a1c', back: true }), c(186, 240, 11, C.gold), c(186, 240, 4, C.redDk),
      p('M0 270C100 262 300 262 400 270V300H0Z', '#0f2420'), p('M0 280C100 274 300 274 400 280V292C300 286 100 286 0 292Z', '#c9b27c'),
      [[34, '#5b7fa5'], [66, '#c98b3e'], [98, '#9a5b86']].map(([x, col]) => [s(`M${x + 12} 288V248`, C.tan, 3), K.person(x, 289, 42, { dress: 'cloak', c: col, c2: col, hat: 'wide', hatC: C.brown, arms: [[[6, -60], [24, -58]]] })])] },

  { id: 'arts.milton', cue: 'Apple and snake', quiz: true,
    alt: 'A gigantic red apple fills a green garden. A yellow snake is coiled round it and leans down to speak to two tiny people, a man and a woman dressed in leaves.',
    look: 'Adam and Eve, the apple and the snake: that is how Paradise was lost.',
    draw: () => [box(0, 0, 400, 300, '#2c6e49'), c(200, 130, 190, '#3d8757'), c(200, 130, 140, '#6dad62'), c(200, 130, 104, '#cfe08a'), K.repeat([[10, 10, 1.1, ' rotate(130)'], [70, -6, 1, ' rotate(170)'], [130, -14, .8, ' rotate(200)'], [390, 14, 1.1, ' rotate(-130)'], [330, -6, 1, ' rotate(-170)'], [270, -14, .8, ' rotate(-200)'], [-8, 90, 1, ' rotate(100)'], [408, 96, 1, ' rotate(-100)']], M.leaf(0, 0, 90, 0, '#1f5038', '#2f6e4b')),
      p('M0 250C100 230 300 230 400 250V300H0Z', '#255c3e'), e(204, 262, 110, 12, '#123326', 'opacity=".5"'),
      s('M212 74C210 50 216 36 230 24', C.brownDk, 9), at(222, 44, 1, form('M0 0C16-30 56-34 84-14C62 14 26 18 0 0Z', '#4f9a4a', 'M0 0C30-6 60-12 84-14C62 14 26 18 0 0Z')),
      form('M206 82C180 58 112 62 104 134C98 204 146 262 178 262C192 262 196 256 208 256C220 256 224 262 238 262C270 262 316 204 310 134C302 62 234 58 206 82Z', '#cc2f2a', 'M250 40C290 120 276 220 216 270H330V40Z', '#5d0f1c', .4), s('M130 118C132 98 142 88 156 84', '#f08a7a', 11),
      // snake
      ...[['#7a5a12', 27], ['#f2c832', 21], ['#c2541f', 21, 'stroke-dasharray="7 21"']].map(([col, w, dash]) => p('M86 118C100 78 140 56 178 58C214 60 214 94 238 106C256 116 270 104 298 117C326 130 322 156 280 164C220 176 160 172 116 184C88 192 88 210 114 218C160 236 250 232 300 200C324 184 346 194 342 216', 'none', `stroke="${col}" stroke-width="${w}" ${dash ?? 'stroke-linecap="round"'}`)), form('M331 214C332 232 338 246 352 254C354 240 353 228 353 214Z', '#f2c832', 'M343 200H360V260H343Z', '#7a5a12', .4),
      at(82, 134, 1, form('M-18-20C-6-28 14-26 18-14C20 0 8 24-4 34C-18 28-28-4-18-20Z', '#f2c832', 'M4-30H30V40H0Z', '#7a5a12', .35), c(-10, -4, 4, C.ink), c(9, -4, 4, C.ink), s('M-5 34L-8 48M-8 48L-15 54M-8 48L-3 56', C.red, 3), { rot: 10 }),
      // Adam and Eve
      ...[[34, 288, 92, '#6b3f22', false], [70, 292, 86, '#b5642b', true]].map(([x, y, h, hair, long]) => [K.person(x, y, h, { dress: 'tunic', c: C.skin, c2: C.skin, legs: C.skin, hair, long, arms: [long ? [[8, -74], [18, -92], [16, -112]] : [[8, -74], [20, -60], [22, -46]], [[-8, -74], [-18, -56], [-12, -42]]], armC: C.skin }), p(`M${x - 15} ${y - h * .28}L${x - 13} ${y - h * .5}H${x + 13}L${x + 15} ${y - h * .28}L${x + 9} ${y - h * .34} ${x + 4} ${y - h * .24} ${x - 2} ${y - h * .34} ${x - 8} ${y - h * .24}Z`, '#2f8f5b')])] },

  { id: 'arts.wordsworth', cue: 'Daffodils and a cloud', quiz: true,
    alt: 'A lone walker in a dark coat, seen from behind on a rock, looks over a blue lake with one white cloud right above him. The whole shore is a bright yellow sea of daffodils, with huge ones in front.',
    look: 'Lonely as a cloud above a host of golden daffodils; he stands like the wanderer in the famous painting of a man above the mist.',
    draw: () => [K.sky('#8fd0e6', '#dcf0ec', { to: 140, steps: 4 }), p('M0 128L60 76 110 112 176 52 246 116 300 80 400 134V160H0Z', '#8fb5a5'), p('M176 52L246 116 240 160H190Z', '#6f9a8d'), p('M300 80L400 134V160H320Z', '#6f9a8d'), box(0, 138, 400, 60, '#4b9cc4'), K.foam([[20, 152, 50], [100, 164, 40], [280, 150, 60], [330, 168, 50], [240, 176, 30]], '#c8e8f2', 3),
      K.cloud(196, 34, 1.05, C.white), 
      p('M0 180C80 164 130 176 200 182C280 188 340 168 400 176V300H0Z', '#8bb544'), p('M0 214C100 200 300 204 400 210V300H0Z', '#5f9a3c'),
      K.repeat(range(38, i => [8 + (i * 47) % 392, 190 + (i * 29) % 62, .5 + ((i * 29) % 62) / 90]), [c(0, 0, 9, '#ffd94a'), c(0, 0, 4, '#f08a24')]),
      // walker
      p('M146 240L160 214 178 204 214 202 236 212 252 240Z', '#7d7f86'), p('M206 203L214 202 236 212 252 240H214Z', '#5b5d68'), s('M226 146L246 204', C.brownDk, 4),
      p('M184 160H198L196 206H180ZM200 160H213L220 206H204Z', '#26343f'), form('M184 104C172 108 170 130 170 172L182 178 198 170 214 178 226 172C226 130 224 108 212 104Z', '#1f4a52', 'M200 96H240V190H206Z'), s('M218 112L230 132 228 148', '#173a41', 12), s('M178 112L166 134 176 148', '#1f4a52', 12), c(228, 148, 6, C.skin), box(192, 92, 12, 14, C.skinDk), e(198, 84, 13, 15, '#b5742f'), p('M172 80Q198 90 224 80L222 74Q198 82 174 74ZM184 78L181 46Q198 40 215 46L212 78Q198 82 184 78Z', '#1b2a33'), s('M184 72Q198 77 212 72', '#4f7f86', 4), s('M198 108V168', '#173a41', 2),
      // big ones in front
      s('M40 236Q46 270 40 304M98 268V304M330 232Q336 270 330 304M278 270V304M382 272V304M156 278V304M226 282V304', '#3a6e2c', 5), K.repeat([[56, 304], [114, 312, .8], [346, 304], [296, 312, .8], [12, 312, .8], [180, 316, .6]], p('M0 0C-2-30 4-46 16-56C16-30 12-14 10 0Z', '#3a6e2c')),
      K.repeat([[40, 236, 1, ' rotate(10)'], [98, 268, .76, ' rotate(40)'], [330, 232, 1.05, ' rotate(20)'], [278, 270, .74], [382, 272, .82, ' rotate(44)'], [156, 278, .6, ' rotate(14)'], [226, 282, .6, ' rotate(30)']], M.daffodil(0, 0, 34))] },

  { id: 'arts.blake-byron', cue: 'Tyger, Beauty, Abroad', quiz: true,
    alt: 'A tiger with flames for fur prowls through a dark blue forest. Behind it a beautiful woman in a starry black gown walks along a hill under the stars, and a small thrush sings on a branch of white blossom.',
    look: 'Blake’s burning tyger, Byron’s Beauty walking in the starry night, and Browning’s English blossom missed from abroad.',
    draw: () => [K.sky('#0e1540', '#2f3f86', { to: 240, steps: 4 }), K.dots([[150, 26], [186, 60], [214, 20], [250, 46], [348, 24], [376, 66], [384, 120], [330, 100], [224, 96], [166, 104], [204, 130]], '#fff6d8', 5), K.dots([[236, 74], [366, 44], [190, 90], [396, 90], [150, 64]], '#aab6e6', 3),
      p('M160 196C220 150 330 140 400 160V300H120Z', '#1c2759'),
      // Byron's Beauty
      form('M290 74C280 78 280 92 284 104C274 130 262 150 250 176C280 188 324 188 350 172C330 150 318 128 312 104C316 90 314 78 304 74Z', '#11112b', 'M304 60H360V190H312Z', '#000000', .3), K.dots([[288, 122], [300, 142], [278, 150], [312, 160], [292, 168], [268, 170], [330, 168], [304, 116]], '#ffe9a6', 5), p('M286 78Q297 86 308 78L304 70H290Z', C.skin2), s('M310 82L330 106 344 96', C.skin2, 7), s('M284 82L270 102 262 118', C.skin2, 7), at(297, 52, .42, K.head({ hair: 'long', long: .6, hairC: '#1a1110', skin: C.skin2, dk: C.skin2Dk, eyes: 'down' })), K.dots([[288, 34], [298, 30], [308, 34]], '#ffe9a6', 5),
      // Browning's blossom and thrush
      s('M-4 54C40 62 80 50 128 34M50 58L74 84M86 48L96 20', '#6b4a3a', 7), K.repeat([[24, 50, 1], [74, 86, 1.1], [98, 18, 1], [130, 34, 1.1], [54, 38, .8], [106, 54, .8]], [range(5, i => c(9 * Math.cos(i * 1.257), 9 * Math.sin(i * 1.257), 7.500, '#fdeef0')), c(0, 0, 4, C.rose)]), at(66, 40, .9, p('M-28 8L-46 16-42 6-26-4Z', '#7a5232'), form('M-28 4C-26-16-6-22 4-20C6-34 26-34 28-20C28 0 14 14-6 14C-18 14-26 12-28 4Z', '#8a6040', 'M-30-30H10C-6-6-20 0-30 4Z', '#5a3a24', .4), p('M8-8C20-14 27-14 28-20C28 0 14 14-6 14C0 8 4 0 8-8Z', '#f6e6c4'), K.dots([[14, -2], [8, 6], [18, -8]], '#5a3a24', 4), p('M27-26L42-34 30-20ZM28-20L42-16 28-15Z', C.gold), c(18, -24, 2.500, C.ink)),
      // trees
      p('M0 110H16C20 180 20 240 32 300H0ZM374 180H392C392 220 394 260 400 300H362C370 260 374 220 374 180Z', '#0a0f30'),
      p('M0 268C100 248 300 250 400 268V300H0Z', '#0a0f30'),
      // tiger with flames
      K.repeat([[96, 196, 1], [128, 186, 1.2], [164, 184, 1.1], [198, 190, 1.2], [232, 194, 1]], [p('M-22 10C-26-20-8-30-12-56C6-42 10-34 10-24C16-30 18-36 16-44C32-22 28-4 22 10Z', '#f2622a'), p('M-12 12C-14-8-4-14-4-30C8-18 14-6 12 12Z', '#ffd94a')]),
      s('M78 214C44 216 30 190 40 166C44 154 58 156 56 168', '#e8842b', 12), s('M40 166C44 154 58 156 56 168', '#26150f', 12), s('M50 206L56 196M38 190L50 186', '#26150f', 6),
      s('M106 236L86 262 94 284M216 240L234 262 226 284', '#a8501a', 21), form('M74 214C76 190 110 182 150 188C190 180 236 182 256 206L258 244C240 258 220 252 200 250C170 256 140 254 118 252C92 252 74 240 74 214Z', '#e8842b', 'M60 236C120 246 200 236 270 226V270H60Z', '#8c3a12', .45), s('M98 232L112 262 104 286M204 240L198 264 206 286', '#e8842b', 22), s('M98 288H112M200 288H214M90 286H100M222 286H234', '#fbe6c2', 13),
      p('M104 186L116 222 120 185ZM136 187L146 228 152 188ZM170 185L176 224 186 183ZM204 183L206 216 220 185ZM100 252L116 256 100 262ZM196 256L212 260 196 266Z', '#26150f'),
      at(276, 214, .92, M.tigerFace())] },

  { id: 'arts.scott', cue: 'Monument like a rocket', quiz: true,
    alt: 'A tall Gothic stone monument with pointed spires blasts off like a rocket from a city street, flames and smoke pouring from its base. A white statue sits under its arch; a castle stands on a rock behind among purple hills.',
    look: 'Scott the Scot: his stone rocket of a monument, with the writer sitting inside, over Edinburgh.',
    draw: () => [K.sky('#cdbfe0', '#f2e6ee', { to: 230, steps: 4 }), p('M0 200L70 150 140 190 220 160 300 186 360 150 400 170V240H0Z', '#8c6fa8'), p('M0 214C80 190 160 206 240 200C320 196 360 204 400 196V260H0Z', '#6d4b86'),
      p('M10 196L30 150 60 140 96 146 120 196Z', '#5b5868'), K.castle(66, 146, .62, '#4a4657', '#f7d374'),
      // street
      [[270, 52, 74, '#cdb79a'], [322, 40, 92, '#b99d7c'], [362, 44, 70, '#d8c4a6']].map(([x, w, h, col]) => K.house(x, 252, w, h, col, '#4a4657', '#f7e3a4')), [[0, 48, 60, '#d8c4a6'], [48, 42, 44, '#b99d7c']].map(([x, w, h, col]) => K.house(x, 252, w, h, col, '#4a4657', '#f7e3a4')), box(0, 250, 400, 50, '#8a8494'),
      // flames
      p('M150 208C146 240 160 250 158 282C172 268 178 262 184 270C190 278 192 288 200 296C208 288 210 278 216 270C222 262 228 268 242 282C240 250 254 240 250 208Z', '#f0702a'), p('M168 208C166 230 176 238 180 256C188 250 194 256 200 274C206 256 212 250 220 256C224 238 234 230 232 208Z', '#ffd94a'), p('M186 208C186 224 194 230 200 244C206 230 214 224 214 208Z', C.white),
      M.puffs([[60, 286, 28], [100, 272, 26], [132, 288, 30], [20, 296, 26], [268, 288, 30], [300, 272, 26], [342, 286, 28], [384, 296, 26], [168, 298, 18], [232, 298, 18]], '#f7f2f4', '#b7a9bd'),
      // the monument
      ...[[138, 208, false], [262, 208, true]].map(([x, y, flip]) => at(x, y, 1, form('M-14 0V-76L-10-84V-104L0-136 10-104V-84L14-76V0Z', '#5e5148', 'M2-140H20V0H2Z', '#1c1512', .4), s('M-14-76H14M-10-100H10M-14-36H14', '#8f7d6c', 4), p('M-5-8V-28L0-34 5-28V-8Z', '#2a211c'), { flip })),
      s('M148 120L176 84M252 120L224 84', '#5e5148', 9),
      form('M156 208V112L170 100V72L180 62V44L200 8 220 44V62L230 72V100L244 112V208Z', '#6f6055', 'M202-4H250V210H202Z', '#1c1512', .4), s('M156 112H244M170 74H230M180 46H220', '#a08d7a', 5), p('M168 100V84L172 76 176 84ZM224 100V84L228 76 232 84Z', '#8f7d6c'), p('M188 100V84Q200 68 212 84V100ZM192 64V56Q200 46 208 56V64Z', '#2a211c'), p('M160 112L156 92 166 104ZM240 112L244 92 234 104Z', '#8f7d6c'),
      p('M168 208V156Q200 104 232 156V208Z', '#2a211c'), s('M168 208V156Q200 104 232 156V208', '#a08d7a', 5),
      // seated statue
      p('M176 208V200H224V208Z', '#c9c2b8'), form('M200 158C188 160 184 172 184 186L180 200H222L220 188 212 184C214 172 210 160 200 158Z', C.white, 'M202 150H230V204H206Z', '#8a8494', .4), e(200, 150, 8, 9.500, C.white), p('M192 148C191 138 209 138 208 148Z', '#dcd5cc')] },

  { id: 'arts.war-poets', cue: 'Notebook in the trench', quiz: true,
    alt: 'A muddy open notebook lies on the sandbags of a trench at dawn, with a pencil and one red poppy. Two soldiers’ steel helmets rest on either side of it, and a single candle burns between barbed wire posts.',
    look: 'Two helmets for two soldier poets, and a candle for the doomed youth of Owen’s Anthem.',
    draw: () => [K.sky('#6f7474', '#d9b48c', { to: 170, steps: 5 }), c(200, 150, 46, '#f0d3a4', 'opacity=".7"'), p('M0 150C60 138 120 148 170 146C240 142 330 150 400 140V220H0Z', '#5c5145'), p('M54 146L58 96 66 110 70 84 76 146ZM330 144L336 84 342 104 352 92 350 144Z', '#463d35'), 
      s('M20 190V104M124 180V112M276 180V112M380 190V104M20 118Q72 144 124 122T276 122T380 116M20 142Q72 160 124 144T276 144T380 140', '#2f2a26', 4), s(range(18, i => { const x = 34 + i * 20.5, y = 132 + 8 * Math.sin(i * .9); return `M${x - 5} ${y - 6}l10 12M${x + 5} ${y - 6}l-10 12`; }).join(''), '#2f2a26', 2),
      // sandbags
      box(0, 192, 400, 108, '#4a3d2c'),
      K.repeat([[30, 196], [98, 192], [166, 196], [234, 192], [302, 196], [370, 192], [-4, 232], [64, 230], [132, 234], [200, 230], [268, 234], [336, 230], [404, 234], [30, 270], [98, 268], [166, 272], [234, 268], [302, 272], [370, 268], [-4, 304], [64, 304], [132, 306], [200, 304], [268, 306], [336, 304], [404, 304]], form('M-32-10C-28-22 28-22 32-10C38 4 36 14 30 18C10 22-10 22-30 18C-36 14-38 4-32-10Z', '#a08a66', 'M-40 6C-10 12 20 10 40 0V30H-40Z', '#3a2c1c', .45)),
      // helmets
      ...[[62, 212, -7], [338, 212, 7]].map(([x, y, r]) => at(x, y, 1.15, e(0, 7, 50, 13, '#3d472f'), form('M-34 4C-34-44 34-44 34 4C20 12-20 12-34 4Z', '#75805a', 'M8-50H60V24H16Z', '#1f2618', .4), form('M-50 6C-46 0-38-2-33-2C-20 6 20 6 33-2C38-2 46 0 50 6C40 18-40 18-50 6Z', '#828d64', 'M10-10H60V30H16Z', '#1f2618', .4), s('M-24-12C-20-24-12-28-4-29', '#aab58c', 4), { rot: r })),
      K.candle(200, 176, 34, { w: 13, stick: '#6b7678' }), c(200, 118, 30, C.goldLt, 'opacity=".3"'),
      // notebook
      at(200, 284, 1, p('M-92-84L84-90 96 2-98 8Z', '#2a1f1a'), form('M0-82C-30-94-66-90-86-84L-90 0C-60-8-30-8 0 4C30-10 60-10 90-4L80-88C60-94 30-96 0-82Z', '#efe3c4', 'M0-90H26L30-2 0 6Z', '#8a7350', .35), s('M0-80V2', '#a08a66', 2.500), s(range(5, i => `M-74 ${-70 + i * 13}Q-44 ${-76 + i * 13}-14 ${-66 + i * 13}M14 ${-66 + i * 13}Q44 ${-78 + i * 13} ${i > 2 ? 40 : 72} ${-74 + i * 13}`).join(''), '#6b665c', 3), p('M-90 0L-88-34C-78-30-76-18-64-16C-56-14-54-4-46-6C-60-8-76-4-90 0ZM80-88L84-60C74-64 72-72 62-74C56-78 60-88 52-91C62-91 72-90 80-88Z', '#7a5c3c'), K.dots([[-50, -18], [-38, -28], [58, -58], [-70, -46]], '#7a5c3c', 7)),
      at(252, 256, 1, form('M-34-5H26L36 0 26 5H-34Z', '#d9a441', 'M-40 1H40V9H-40Z'), p('M26-5L38 0 26 5Z', '#f0dcb0'), p('M34-2L40 0 34 2Z', C.ink), { rot: -28 }),
      // poppy
      s('M152 262C146 276 140 284 128 292', '#3f5a35', 4), c(142, 246, 14, '#c8281f'), c(164, 246, 14, '#a81f1a'), c(153, 258, 14, '#d9372b'), c(153, 238, 13, '#d9372b'), c(153, 249, 7, C.ink)] },

  { id: 'arts.later-poets', cue: 'Two poets, one marriage',
    alt: 'Two hands with gold wedding rings, one in a lace cuff and one in a dark sleeve, write with feather pens on the same large heart. Behind them stand a pot of four feather quills and a pot of four modern pens.',
    look: 'Elizabeth Barrett Browning and Robert Browning, two poets in one marriage. Four quills for the 1800s, four pens for the 1900s.',
    draw: () => [box(0, 0, 400, 300, '#d9798a'), range(9, i => p(`M${i * 48 - 6} 0h22v300h-22Z`, '#cf6a7d')), box(0, 116, 400, 184, '#6b3040'), box(0, 116, 400, 9, '#8f4a58'),
      // quill pot: four
      ...[[62, -26, C.white], [76, -9, '#bcdde2'], [90, 9, C.white], [104, 26, '#f7d374']].map(([x, r, col]) => M.quill(x, 112, 104, r, col)), form('M50 92H116L110 142H56Z', '#26493c', 'M88 80H130V150H92Z'), e(83, 92, 33, 6, '#12261f'),
      // pen pot: four
      ...[[294, -20, '#2f5a73'], [310, -6, C.red], [326, 8, '#1d2f38'], [340, 22, '#35a05a']].map(([x, r, col]) => at(x, 104, 1, form('M-7-84C-7-92 7-92 7-84V0H-7Z', col, 'M2-100H20V10H2Z'), box(-7, -50, 14, 4, C.goldLt), s('M7-82V-56', C.goldLt, 3), { rot: r })), form('M284 92H350L346 142H288Z', C.gold, 'M320 80H360V150H324Z'), e(317, 92, 33, 6, C.goldDk),
      // heart page
      p('M203 294C80 232 84 146 140 138C174 134 194 156 203 174C212 156 232 134 266 138C322 146 326 232 203 294Z', '#3f1824', 'opacity=".45" transform="translate(4 6)"'), form('M200 290C78 228 82 142 138 134C172 130 192 152 200 170C208 152 228 130 262 134C318 142 322 228 200 290Z', C.paper, 'M200 160C208 152 228 130 262 134C318 142 322 228 200 290Z', '#c99a62', .22), s('M124 164Q146 158 170 168M118 180Q146 174 178 184M126 196Q150 190 166 196M276 164Q254 158 230 168M282 180Q254 174 222 184M274 196Q252 190 236 196', '#8a6a72', 3.500),
      // hands
      M.quill(172, 208, 122, -34, C.white), s('M-10 304L60 262 118 216', '#e7b9d2', 42), p('M98 206L122 190 150 214 132 236C116 232 104 222 98 206Z', C.white), K.dots([[106, 206], [116, 218], [130, 228]], '#e7b9d2', 7), at(136, 208, 1.15, K.hand('grip'), s('M18-3L21 6', C.gold, 5.5), { rot: -44 }),
      M.quill(228, 208, 122, 34, '#f7d374', { shade: '#b5731f' }), s('M410 304L340 262 282 216', '#1f3158', 42), p('M302 206L278 190 250 214 268 236C284 232 296 222 302 206Z', C.white), at(264, 208, 1.15, K.hand('grip'), s('M18-3L21 6', C.gold, 5.5), { rot: 44, flip: true })] },

  { id: 'global-power.robert-burns', cue: 'Midnight, arms crossed', quiz: true,
    alt: 'Four people in a row, wearing tartan sashes, cross their arms and hold hands with their neighbours, singing. Behind them a huge clock shows midnight against a red tartan wall, and confetti falls.',
    look: 'New Year at midnight: everyone crosses arms for Auld Lang Syne, words by Burns.',
    draw: () => [box(0, 0, 400, 300, '#b32a2a'), p(range(5, i => `M${i * 90 + 10} 0h26v300h-26Z`).join(''), '#1f4c39', 'opacity=".75"'), p(range(4, i => `M0 ${i * 84 + 12}h400v24h-400Z`).join(''), '#1f4c39', 'opacity=".75"'), s(range(5, i => `M${i * 90 + 68} 0V300`).join('') + range(4, i => `M0 ${i * 84 + 66}H400`).join(''), '#f2c832', 3), s(range(5, i => `M${i * 90 + 23} 0V300`).join('') + range(4, i => `M0 ${i * 84 + 24}H400`).join(''), '#0f2a4a', 4),
      c(200, 92, 88, C.goldDk), c(200, 92, 82, C.gold), c(200, 92, 71, C.paper), s(range(12, i => { const a = i * Math.PI / 6; return `M${200 + 60 * Math.sin(a)} ${92 - 60 * Math.cos(a)}L${200 + (i % 3 ? 65 : 54) * Math.sin(a)} ${92 - (i % 3 ? 65 : 54) * Math.cos(a)}`; }).join(''), C.ink, 5), p('M196 60L200 34 204 60Z', C.ink), p('M192 98L190 66 200 54 210 66 208 98Z', C.ink), c(200, 94, 9, C.red),
      M.confetti([[16, 30], [50, 64], [88, 20], [108, 70], [292, 20], [318, 66], [350, 26], [384, 60], [30, 110], [380, 116], [336, 112], [104, 112]], [C.goldLt, '#7fc0d8', C.white, C.pink], 7),
      // singers
      ...[[50, '#26344f', { hair: 'short', hairC: '#b5642b', beard: 'full' }, C.skin], [150, '#e6c98f', { hair: 'long', long: .6, hairC: '#3a2418' }, C.skin2], [250, '#2f7f86', { hair: 'short', hairC: '#e8e2d6' }, C.skin], [350, '#6d4b86', { hair: 'bob', hairC: '#15110f' }, C.skin3]].map(([x, col, o, skin]) => { const dk = mix(skin, '#7a3a14', .35);
        return [form(`M${x - 44} 310C${x - 46} 250 ${x - 40} 216 ${x - 14} 208H${x + 14}C${x + 40} 216 ${x + 46} 250 ${x + 44} 310Z`, col, `M${x + 8} 200H${x + 60}V310H${x + 10}Z`), p(`M${x - 28} 214L${x - 12} 206 ${x + 42} 284V304Z`, '#c4392b'), at(x, 172, .66, K.head({ ...o, skin, dk })), e(x, 188, 6, 7, '#5d1a1f')]; }),
      ...[[50, '#33456a', '#1d2940'], [150, '#efd7a6', '#c9a96c'], [250, '#3f959c', '#24666c'], [350, '#8462a0', '#523a68']].map(([x, a, b]) => [s(`M${x + 34} 238L${x + 14} 262 ${x - 34} 278`, b, 19), s(`M${x - 34} 238L${x - 14} 262 ${x + 34} 278`, a, 19)]),
      ...[0, 100, 200, 300, 400].map((x, i) => [[-9, [C.skin, C.skin, C.skin2, C.skin, C.skin3][i]], [9, [C.skin, C.skin2, C.skin, C.skin3, C.skin][i]]].map(([d, sk]) => [e(x + d, 280, 12, 9, sk), s(`M${x + d - 5} 277h10M${x + d - 5} 283h10`, mix(sk, '#3a1a08', .35), 1.8)]))] },

  { id: 'middle-ages.chaucer', cue: 'Pilgrims off the press', quiz: true,
    alt: 'A big wooden printing press rolls out a long strip of printed paper that turns into a road. Three pilgrims on horses ride along it, chatting in speech bubbles, towards a cathedral with tall towers.',
    look: 'Chaucer’s pilgrims tell tales on the way to Canterbury; Caxton’s press prints the road they ride on.',
    draw: () => [K.sky('#e88f5a', '#f8d9a8', { to: 190, steps: 4 }), c(330, 74, 46, '#fbe7bd'), p('M130 178C200 150 300 150 400 160V300H60Z', '#c9773f'), p('M100 236C200 200 320 214 400 200V300H60Z', '#a8562c'),
      // cathedral
      form('M296 158V92L302 78 308 92V112H322V70L330 52 338 70V112H352V92L358 78 364 92V158Z', '#f0dcb0', 'M330 50H380V160H330Z', '#a8562c', .45), p(K.arch(324, 130, 13, 28) + 'M299 104h6v16h-6ZM355 104h6v16h-6ZM327 80h7v18h-7Z', '#7a4a2b'), c(330, 118, 6, '#7a4a2b'), p('M364 158V126H392L400 134V158Z', '#d9bd86'),
      // paper road
      p('M96 262C150 300 230 300 300 268C360 240 380 206 330 180C318 174 322 164 334 158H348C340 166 346 172 360 180C420 212 392 262 320 294C240 322 130 316 60 292Z', C.tan, 'transform="translate(3 7)"'), p('M96 262C150 300 230 300 300 268C360 240 380 206 330 180C318 174 322 164 334 158H348C340 166 346 172 360 180C420 212 392 262 320 294C240 322 130 316 60 292Z', C.paper), s('M112 278L104 294M128 285L122 301M144 290L139 304M160 293L157 304M176 295L174 304M194 296L193 304', '#8a7a68', 4),
      // riders
      ...[[196, 292, .74, '#7a4a2b', '#6d4b86', 'wide'], [276, 276, .62, '#d9d2c4', '#2f7f86', 'hood'], [346, 236, .5, '#4a3226', '#c1272d', null]].map(([x, y, k, coat, col, hat], i) => at(x, y, k, M.horse(0, 0, 1, { coat, mane: mix(coat, '#101820', .5) }), form('M-20-68C-22-96-18-118 0-122C16-118 18-96 14-70L20-44H4L0-62Z', col, 'M4-130H30V-40H8Z'), s('M4-108L20-90 34-88', mix(col, '#ffffff', .2), 9), c(35, -88, 5, C.skin), c(2, -136, 13, C.skin), i ? p('M-13-128C-18-154 20-156 16-134C8-146-6-144-6-126Z', i > 1 ? '#8a5a34' : C.white) : [p('M-20-142Q2-132 26-144Q2-140-20-142ZM-11-142C-12-160 14-160 13-143Z', C.redDk)])),
      K.bubble(180, 150, 66, 40, [190, 180]), s('M162 144H198M162 155H186', C.redDk, 4), K.bubble(262, 170, 50, 32, [278, 196], '#2f7f86'), K.dots([[250, 170], [262, 170], [274, 170]], C.paper, 7),
      // press
      form('M8 292V34H28V292ZM128 292V34H148V292Z', '#6b4027', 'M20 30H28V300H20ZM140 30H148V300H140Z'), form('M0 24H156V52H0Z', '#7a4a2b', 'M0 42H156V60H0Z'), form('M70 52H88V130H70Z', '#b8bfc0', 'M80 50H90V132H80Z'), s('M68 62L90 70M68 76L90 84M68 90L90 98', '#5f6a6c', 4), s('M80 112L172 96', '#8a5a34', 9), c(174, 96, 9, C.red), form('M40 130H118V148H40Z', '#8a5a34', 'M40 140H118V150H40Z'), box(30, 148, 98, 13, C.ink), form('M24 172H134V200H24Z', '#a8713a', 'M24 188H134V204H24Z'), box(28, 164, 102, 9, C.paper), form('M0 200H156V220H0Z', '#6b4027', 'M0 212H156V222H0Z'), 
      p('M36 220H122C130 238 118 252 96 262L60 292C34 282 28 250 36 220Z', C.paper), p('M36 220H60C54 250 60 270 84 272L60 292C34 282 28 250 36 220Z', C.tan, 'opacity=".5"'), s('M68 232H110M70 244H106M74 256H94', '#8a7a68', 4)] },

  { id: 'middle-ages.john-barbour', cue: 'Bruce with three bees', quiz: true,
    alt: 'A crowned knight gallops across a green field with a giant feather pen as his lance. His horse wears a bright yellow cloth with three big bees on it, and a wood of spears stands behind him.',
    look: 'Three bees for Barbour, Bruce and Bannockburn, and a pen for a lance because it is a poem.',
    draw: () => [K.sky('#6fb3dd', '#d3ebf2', { to: 180, steps: 4 }), K.cloud(330, 40, .6, C.white), p('M0 170C90 140 260 150 400 166V240H0Z', '#6d9a5c'), K.castle(346, 164, .5, '#7d8a92', '#3a4a55'),
      s(range(16, i => `M${10 + i * 17} 222L${16 + i * 17} ${74 + (i * 7) % 18}`).join(''), '#6b4a34', 4), p(range(16, i => `M${12 + i * 17} ${76 + (i * 7) % 18}l4-18 5 18Z`).join(''), '#dfe6e8'), range(9, i => [c(20 + i * 31, 196, 12, '#8fa0a3'), p(`M${7 + i * 31} 196a13 13 0 0 1 26 0Z`, '#5f6d72'), p(`M${4 + i * 31} 230c0-24 32-24 32 0Z`, i % 2 ? '#a8432f' : '#26493c')]),
      p('M0 214C100 200 300 204 400 214V300H0Z', '#8fb84a'), p('M0 262C100 250 300 254 400 264V300H0Z', '#6d9a3a'), e(200, 288, 130, 9, '#3f6b2c', 'opacity=".6"'),
      // horse with cloth
      at(200, 288, 1.62, s('M-30-40L-40-22-54-10M20-40L40-30 38-12', '#4a4f55', 9), s('M-40-40L-56-24-66-28M32-44L56-34 66-20', '#dfe3e4', 10), s('M-66-28L-70-32M66-20L70-16M-54-10L-58-8M38-12L36-7', C.ink, 9)),
      at(200, 288, 1.62, form('M26-86L42-110C46-118 50-121 56-122L58-132L66-120C74-112 84-98 86-90C86-82 78-80 72-84L62-90C58-78 52-62 44-52Z', '#f2c832', 'M50-60L60-100 90-84V-70L60-60Z', '#a8561c', .35), p('M70-112C78-104 85-96 86-90C86-82 78-80 72-84L64-90Z', '#dfe3e4'), c(66, -106, 3, C.ink), s('M62-92L84-90', C.redDk, 2.500)),
      p('M118 176C96 190 92 220 100 250C104 262 92 268 100 272L122 256 140 266 160 254 182 264 204 252 226 262 246 250 262 256C258 240 270 220 278 200C290 178 296 160 290 150L246 142C230 166 190 172 160 166C144 164 128 166 118 176Z', '#f2c832'), p('M118 176C96 190 92 220 100 250C104 262 92 268 100 272L122 256 140 266 160 254 182 264 204 252 226 262 246 250 262 256', 'none', `stroke="${C.red}" stroke-width="5" stroke-linejoin="round"`),
      M.bee(136, 218, .86), M.bee(204, 214, .86), M.bee(262, 186, .7, { rot: -30 }),
      // Bruce
      s('M196 170L212 208 222 214', '#8fa0a3', 15), form('M176 172C172 134 176 108 196 104C216 106 224 134 220 172Z', '#f2c832', 'M202 100H230V180H206Z', '#a8561c', .35), s('M176 170H220', C.red, 6), 
      M.quill(236, 152, 168, 24, C.white), s('M200 124L228 142 250 122', '#8fa0a3', 16), at(250, 120, .62, K.hand('fist', { skin: '#b8c2c4', dk: '#5f6d72' }), { rot: -30 }), 
      at(198, 76, .62, p('M-32 52C-46 20-40-44 0-46C40-44 46 20 32 52L18 64H-18Z', '#8fa0a3'), K.head({ hair: 'none', beard: 'full', hairC: '#a8602e', neck: false }), p('M-34 10C-40-50 40-50 34 10L27-8C24-28-24-28-27-8Z', '#b8c2c4')), K.crown('fleur', 198, 58, 48)] },

  { id: 'since-1945.dylan-thomas', cue: 'Welsh voice on radio', quiz: true,
    alt: 'A red dragon roars out of the loudspeaker of an old wooden radio on a windowsill, straight at a huge sun sinking into a bay with a little harbour town. A bottle of milk stands beside the radio.',
    look: 'A Welsh dragon on the wireless rages at the dying of the light. The milk is for Under Milk Wood.',
    draw: () => [K.sky('#35183c', '#e8743b', { to: 190, steps: 6 }), c(96, 178, 92, '#f08a3c', 'opacity=".5"'), c(96, 178, 66, '#ffd36a'), box(0, 178, 400, 80, '#4a2348'), s('M44 188H148M56 198H136M70 208H122M84 218H108', '#ffb75a', 5),
      p('M0 178C20 160 34 158 54 178ZM170 178C220 140 290 130 400 136V190H160Z', '#2a1230'), K.repeat([[186, 180], [208, 176], [230, 178], [252, 172]], [p('M-9 0V-14L0-22 9-14V0Z', '#1a0b20'), box(-3, -11, 6, 6, C.goldLt)]),
      box(0, 254, 400, 46, '#8a5a34'), box(0, 254, 400, 8, '#c08a4a'), box(0, 0, 14, 262, '#1a0b20'), box(386, 0, 14, 262, '#1a0b20'), box(0, 0, 400, 12, '#1a0b20'),
      // radio
      form('M232 258V148C232 112 256 96 304 96C352 96 376 112 376 148V258Z', '#9a5a2c', 'M322 90H380V262H330Z', C.brownDk, .4), s('M240 252V150C240 120 262 104 304 104C346 104 368 120 368 150V252', '#c98b4a', 4), c(292, 168, 46, C.brownDk), c(292, 168, 38, '#d9a860'), range(4, i => s(`M${264 + i * 18} 140V198`, '#a8713a', 4)), box(258, 222, 92, 16, '#ffe7a0'), s('M268 226V234M282 226V234M296 226V234M310 226V234M324 226V234M338 226V234', '#8a5a34', 2.500), box(302, 220, 4, 20, C.red), c(356, 176, 8, C.goldLt), c(356, 200, 8, C.goldLt), box(238, 256, 20, 6, C.ink), box(350, 256, 20, 6, C.ink),
      // dragon
      p('M250 96C262 60 300 40 344 34C332 48 334 58 340 66C326 64 318 72 318 84C304 78 294 86 292 98C278 92 266 98 262 112Z', '#8c1b27'), s('M250 100L344 34M252 102L318 84', '#c1272d', 5),
      form('M318 190C290 196 268 178 262 150C256 120 246 104 224 96L206 66C244 58 284 82 294 124C300 150 312 156 320 158Z', '#c1272d', 'M206 66C250 76 270 100 278 140C284 164 300 172 330 176V150L300 100 240 50Z', '#5d0f1c', .5), p('M262 78L278 66 276 90ZM280 98L298 92 290 114ZM290 122L308 120 298 136ZM240 66L252 52 256 72Z', '#f2c832'),
      form('M238 58C222 36 196 36 180 48L132 50C122 54 120 64 126 70L176 80 144 104C140 112 146 120 156 118L206 106C232 104 246 84 238 58Z', '#d9302f', 'M150 104L206 92C226 88 236 76 238 58L250 90 210 120H140Z', '#5d0f1c', .45), p('M176 80L126 70 150 66 184 74ZM144 104L176 80 190 88 160 104Z', '#5d0f1c'), p('M132 71L136 82 142 73ZM148 74L152 84 158 76ZM150 100L150 88 158 94Z', C.white), p('M204 42L232 14 226 46ZM222 48L256 30 238 60Z', '#f2c832'), p('M184 54C192 46 204 50 206 60C196 62 188 60 184 54Z', '#ffe24d'), c(196, 55, 3, C.ink), c(134, 58, 3, '#5d0f1c'),
      s('M108 74Q88 88 100 108M88 62Q58 88 78 124', '#ffe7a0', 6),
      // milk bottle
      form('M198 256V214C198 204 206 202 206 190H220C220 202 228 204 228 214V256Z', C.white, 'M216 180H232V260H218Z', '#6d4b86', .3), box(204, 184, 18, 8, '#7fc0d8')] },
];
