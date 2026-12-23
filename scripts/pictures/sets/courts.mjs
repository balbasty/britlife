// Courts, judges and juries (contrast "courts"). Each has its own colour and oversized object; see ../kit.mjs.
import * as K from '../kit.mjs';
import * as G from '../props/government.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix } = K;

export default [
  { id: 'community.jury-selection', cue: 'Names from a drum', quiz: true,
    alt: 'A huge golden lottery drum is full of white cards, each with a little person on it. A hand lifts one card out into a beam of light, above a bench with twelve places.',
    look: 'The drum holds the electoral register. A hand draws you out at random, and one of the twelve jury seats lights up.',
    draw: () => [box(0, 0, 400, 300, '#5a2a63'), K.rays(158, 128, 22, '#8d4d8f', { opacity: .55 }),
      s('M158 132L92 262M158 132L224 262M82 262H234', '#3a1a42', 12),
      c(158, 128, 102, '#8c5a1c'), c(158, 128, 98, C.gold), c(158, 128, 86, '#f7e3ae'), c(158, 128, 86, '#e9c06a', 'opacity=".5"'),
      K.clip('M158 42a86 86 0 0 1 0 172a86 86 0 0 1 0-172Z', p('M60 120Q110 96 158 112T260 104V220H60Z', '#d79b3c'), K.repeat([[92, 130, 1, ' rotate(-20)'], [128, 122, 1, ' rotate(14)'], [166, 130, 1, ' rotate(-10)'], [206, 122, 1, ' rotate(22)'], [232, 142, 1, ' rotate(-8)'], [104, 162, 1, ' rotate(12)'], [140, 158, 1, ' rotate(-24)'], [180, 164, 1, ' rotate(8)'], [216, 170, 1, ' rotate(-18)'], [126, 194, 1, ' rotate(4)'], [160, 196, 1, ' rotate(-14)'], [194, 198, 1, ' rotate(16)']], [p('M-15-19H15V19H-15Z', C.white), c(0, -6, 5.5, '#8d4d8f'), p('M-9 12C-9 0 9 0 9 12Z', '#8d4d8f'), s('M15-19V19H-15', '#cdb27a', 2)])),
      s('M98 66A86 86 0 0 1 150 43', C.white, 6, 'opacity=".8"'), s('M158 26V230M56 128H260', C.goldDk, 4, 'opacity=".55"'), c(158, 128, 13, C.goldDk), c(158, 128, 6, C.goldLt), s('M158 128L226 188 246 180', C.goldDk, 7), c(250, 178, 8, C.red),
      p('M322 0L262 0 276 120H352Z', '#fff3c4', 'opacity=".35"'),
      at(302, 72, 1.75, p('M-15-19H15V19H-15Z', C.white), c(0, -6, 5.5, C.red), p('M-9 12C-9 0 9 0 9 12Z', C.red), { rot: -8 }), G.arm([[440, 190], [364, 128]], '#2f7f86', 38, { pose: 'grip', k: 1.15, up: true }),
      box(0, 262, 400, 38, '#3a1a42'), K.repeat(range(12, i => [24 + i * 32, 300]), p('M-12 0V-22A12 12 0 0 1 12-22V0Z', '#8a5430')), p('M364 300V278A12 12 0 0 1 388 278V300Z', C.goldLt)] },

  { id: 'law.judiciary', cue: 'Government hands off', quiz: true,
    alt: 'A judge in a white wig and red robe sits calmly beside level scales. A thick sheet of glass stands in front of two people in suits, whose hands are flattened against it. Westminster is behind them.',
    look: 'The politicians can only press against the glass. On the judge’s side the scales stay level.',
    draw: () => [box(0, 0, 400, 300, '#a9d8d3'), box(0, 0, 238, 300, '#d8efe6'), range(4, i => box(14 + i * 56, 16, 40, 150, '#c3e2da')),
      G.westminster(356, 206, .62, { stone: '#7fb3b4', dark: '#5b9197', roof: '#4b7f88', lit: '#a9d8d3', face: '#d8efe6', hands: '#4b7f88' }), box(238, 206, 162, 94, '#5b9197'),
      // politicians
      s('M388 196L336 176 298 128', '#2b3a52', 27), s('M302 133L296 126', C.white, 24), at(285, 126, 1.08, K.hand('palm', { skin: C.skin2, dk: C.skin2Dk }), { rot: -90 }),
      form('M400 150C366 152 344 176 338 214L332 300H400Z', '#2b3a52', 'M372 150H400V300H360Z'), at(368, 116, .92, K.profile({ skin: C.skin2, dk: C.skin2Dk }), p('M-10-49C10-54 24-42 22-30C6-34 0-22-2-8C-8-10-14 0-12 10L-20 34C-52 26-52-44-10-49Z', '#2a201e'), { flip: true }),
      s('M346 268L316 262 296 230', '#5c6470', 27), s('M299 235L294 227', C.white, 24), at(284, 228, 1.08, K.hand('palm'), { rot: -90 }),
      form('M358 224C328 226 312 246 306 276L304 300H400V240C390 228 374 226 358 224Z', '#5c6470', 'M366 220H400V300H360Z'), at(352, 194, .8, K.profile(), p('M-10-49C10-54 24-42 22-28C8-30 4-22 2-10C-6-10-10 4-10 14L-4 46C-40 60-56 40-48 10C-54-28-40-48-10-49Z', '#b5713a'), { flip: true }),
      // the glass
      p('M234 0H262V300H234Z', '#ffffff', 'opacity=".55"'), p('M234 0H240V300H234ZM258 0H262V300H258Z', '#5fa9ad'), p('M243 40L257 20V60L243 90ZM243 170L257 146V156L243 182Z', '#ffffff'),
      // the judge
      at(112, 130, 1.02, G.bust(0, 0, 1.08, { c: '#c0322b', shirt: C.white, v: 26 }), s('M-40 14L-20 150M40 14L20 150', '#7a1d24', 9), G.bands(0, 6, 1.25), at(0, -40, 1.08, K.head({ hair: 'powdered', hairC: '#efe9dc', eyes: 'open', old: true }))),
      p('M0 236H234V300H0Z', '#7a4a2b'), p('M0 228H234V242H0Z', '#a9703f'), s('M20 256H214V290H20Z', '#5c341d', 4),
      G.scales(186, 230, .78, { span: 34 }), G.arm([[46, 196], [62, 222], [92, 224]], '#c0322b', 24, { pose: 'fist', k: .8 })] },

  { id: 'law.magistrates', cue: 'Petty crime, little court', quiz: true,
    alt: 'A guilty-looking mouse clutches a stolen wedge of cheese between two doll-sized courthouses. The left one is red with three flowers: a rose, a daffodil and a shamrock. The right one is blue with a single thistle.',
    look: 'Only a cheese thief, so only a little court: one for England, Wales and Northern Ireland, and Scotland’s own for petty matters.',
    draw: () => [K.sky('#f0c257', '#fae6a6', { steps: 3, to: 220 }), c(200, 150, 128, '#fdf3cc', 'opacity=".7"'), box(0, 226, 400, 74, '#a8683a'), box(0, 226, 400, 8, '#c98a52'), s('M0 262H120M170 280H400M250 254H390', '#8a5029', 3),
      G.court(76, 246, 1.24, { roof: '#c0392b', door: '#842622' }), K.rose(46, 146, 11, C.red, C.greenDk), G.daffodil(76, 104, 14), G.shamrock(106, 144, 13, '#3f8a4a'),
      G.court(324, 246, 1.24, { roof: '#2a5f9e', door: '#1f3158' }), at(324, 130, .62, K.thistle(0, 0, 1, { stem: 14 })),
      // mouse
      s('M226 262C262 272 262 236 246 230', '#d99a92', 6),
      form('M200 140C166 146 154 190 156 226C158 262 180 272 200 272C220 272 242 262 244 226C246 190 234 146 200 140Z', '#9b9299', 'M208 130H260V280H214Z'), e(200, 228, 26, 34, '#d8d0cf'),
      e(178, 272, 20, 7, '#e2a79e'), e(222, 272, 20, 7, '#e2a79e'),
      [[158, 88], [242, 88]].map(([x, y], i) => c(x, y, 27, i ? '#857b84' : '#9b9299') + c(x, y, 17, '#e9b3aa')),
      form('M200 78C172 78 156 104 162 130C168 150 188 166 200 168C212 166 232 150 238 130C244 104 228 78 200 78Z', '#b0a7ad', 'M204 70H250V170H202Z', C.ink, .16), c(184, 118, 6, C.ink), c(216, 118, 6, C.ink), c(186, 116, 2, C.white), c(218, 116, 2, C.white), s('M174 104L188 108M226 104L212 108', '#5d555c', 3.5), e(200, 146, 8, 6, '#d9706e'), s('M200 152V158M176 142L148 136M176 148L150 152M224 142L252 136M224 148L250 152', '#6b636a', 2),
      form('M166 226L230 196V240H166Z', '#f7c93c', 'M160 226H240V250H160Z', '#c98a1c', .7), c(182, 233, 4, '#c98a1c'), c(206, 230, 5.5, '#b5731f'), c(218, 212, 4.5, '#c98a1c'), 
      e(168, 216, 13, 9, '#b0a7ad'), e(234, 216, 13, 9, '#8f858d')] },

  { id: 'law.who-are-magistrates', cue: 'Unpaid neighbours', quiz: true,
    alt: 'Three everyday people sit side by side behind a court bench: a baker in a tall white hat with a loaf, a postwoman in a cap with a letter, and a gardener in a straw hat with a carrot. An empty purse lies upside down and a moth flies out.',
    look: 'Local people, not lawyers. The purse is empty because magistrates are usually not paid.',
    draw: () => [box(0, 0, 400, 300, '#e08a57'), range(7, i => box(i * 60 - 4, 0, 30, 200, '#d67b48')), p('M130 0H270V30Q200 74 130 30Z', '#b4552f'), s('M130 30Q200 74 270 30', C.goldLt, 5), 
      // high-backed bench
      p('M16 226V76Q72 40 128 76Q200 30 272 76Q328 40 384 76V226Z', '#6b3a22'), p('M28 226V84Q74 54 118 84V226ZM138 226V84Q200 48 262 84V226ZM282 226V84Q326 54 372 84V226Z', '#8a4d2c'),
      G.bust(74, 156, .74, { c: C.white, dark: '#7f97a5', shirt: '#cfe0e4', v: 20 }), at(74, 128, .74, K.head({ hair: 'short', hairC: '#6b4027', beard: 'moustache' })), form('M50 104C44 86 34 86 34 70C34 52 54 48 60 54C64 40 86 40 90 54C98 48 116 54 114 70C114 86 104 86 98 104Z', C.white, 'M80 40H120V110H78Z', '#7f97a5', .35), s('M50 104Q74 96 98 104', '#cfd8dc', 5),
      G.bust(200, 156, .74, { c: '#b8322b', shirt: '#cfe0ee', tie: '#1f3158', v: 40 }), at(200, 128, .74, K.head({ hair: 'bob', hairC: '#1f1a1c', skin: C.skin3, dk: C.skin3Dk, lips: '#6e2a2a' })), p('M172 108C168 76 232 76 228 108Q200 96 172 108Z', '#1f3158'), p('M170 110Q200 94 230 110Q200 118 170 110Z', '#121d38'), c(200, 94, 5, C.gold),
      G.bust(326, 156, .74, { c: '#4f7f53', shirt: '#f0dfb8', v: 34 }), at(326, 128, .74, K.head({ hair: 'short', hairC: '#c9c4ba', skin: C.skin2, dk: C.skin2Dk, old: true })), p('M306 104C304 76 348 76 346 104Z', '#f2d27a'), p('M282 108Q326 88 370 108Q326 118 282 108Z', '#e0b64e'), s('M306 101Q326 95 346 101', C.red, 5),
      // bench front
      box(0, 222, 400, 78, '#7a4327'), box(0, 214, 400, 14, '#b06a3d'), s('M20 244H120V288H20ZM142 244H258V288H142ZM280 244H380V288H280Z', '#5a2f1a', 4),
      form('M30 196C30 180 104 180 104 196C108 212 98 218 66 218C36 218 26 212 30 196Z', '#d9953f', 'M20 204H120V222H20Z', '#8a5029', .5), s('M46 188L54 204M64 186L72 204M82 188L90 204', '#f6d08a', 4),
      form('M174 186H224V218H174Z', C.white, 'M174 208H224V218H174Z', C.stone, .4), s('M174 187L199 206 224 187', C.stone, 3), box(214, 190, 7, 8, C.red),
      at(300, 208, .9, form('M0-10C22-14 46-6 58 0C46 6 22 12 0 9C-8 6-8-8 0-10Z', C.orange, 'M0 2H60V14H-10Z'), s('M-4 0Q-18-14-26-14M-4 0H-28M-4 0Q-18 10-24 12', C.green, 5)),
      // empty purse and moth
      at(200, 288, .9, form('M-30-6C-40-36-22-44 0-44C22-44 40-36 30-6Z', '#3f2a54', 'M6-50H40V0H10Z'), s('M-31-5H31', C.gold, 6), c(-5, 3, 4, C.goldLt), c(5, 3, 4, C.goldLt)), at(250, 262, .9, p('M0 0C-16-16-26-8-18 4C-14 8-4 6 0 2C4 6 14 8 18 4C26-8 16-16 0 0Z', '#f6e6c8'), s('M0-4V6', C.brownDk, 3), { rot: 18 })] },

  { id: 'law.serious-crime', cue: 'Crown south, sheriff north', quiz: true,
    alt: 'On the red left side an enormous crown sits on top of a courthouse with three flowers below. On the blue right side a mountain rises: a court with a big star badge stands at its foot, and a dagger points the way up to a second court on the snowy summit.',
    look: 'Follow the hats: the Crown Court down south, the sheriff’s star in Scotland, and for murder you climb high, to the High Court.',
    draw: () => [box(0, 0, 200, 300, '#b5312a'), K.rays(100, 150, 18, '#d85a45', { opacity: .5, r: 200 }), box(200, 0, 200, 300, '#8cc0de'), 
      G.court(100, 262, 1.5, { roof: '#7a1d24', door: '#5d1a2b', wall: '#f6ddc0' }), K.crown('arched', 100, 138, 128, { cap: '#5d1a2b' }), box(0, 262, 200, 38, '#7a1d24'), K.rose(52, 282, 9, C.white, '#3f8a4a'), G.daffodil(100, 282, 12), G.shamrock(148, 280, 12, '#7fc07a'),
      K.clip('M200 0H400V300H200Z', K.cloud(236, 56, .5, C.white), form('M180 300L262 170 296 126 318 78H348L372 134 420 220V300Z', '#2d5b96', 'M332 70L346 140 330 200 356 300H430V70Z', '#14254a', .4), p('M306 104L318 78H348L360 106 348 116 338 104 326 120 316 106Z', C.white), box(200, 268, 200, 32, '#1f3f6e')),
      box(197, 0, 6, 300, C.paper),
      s('M288 246C340 240 350 214 318 196C286 178 300 152 334 146C352 142 342 122 334 98', '#f7d374', 5, 'stroke-dasharray="1 11"'),
      G.court(334, 84, .64, { roof: '#14254a', wall: '#e8eef0' }), at(362, 168, 1.05, K.sword(0, 0, 50), { rot: 200 }),
      G.court(258, 276, .78, { roof: '#14254a', wall: '#e8eef0' }), p(K.range(10, i => { const r = i % 2 ? 15 : 35, a = (i * 36 - 90) * Math.PI / 180; return `${i ? 'L' : 'M'}${258 + r * Math.cos(a)} ${178 + r * Math.sin(a)}`; }).join('') + 'Z', C.gold), K.dots(range(5, i => { const a = (i * 72 - 90) * Math.PI / 180; return [258 + 35 * Math.cos(a), 178 + 35 * Math.sin(a)]; }), C.goldLt, 11), c(258, 178, 11, C.goldDk), c(258, 178, 6, C.goldLt),
      at(374, 296, .6, K.thistle(0, 0, 1, { stem: 40, leaf: '#7fb48a', flower: '#d59ad0' }))] },

  { id: 'law.jury-size', cue: 'Dozen eggs, rugby team', quiz: true,
    alt: 'On the left, an open egg box holds twelve eggs with small calm faces. On the right, fifteen rugby players in dark blue shirts line up in three rows on the grass, with tall white goalposts behind.',
    look: 'Count them: a dozen eggs for England, Wales and Northern Ireland, a team of fifteen for Scotland.',
    draw: () => { const cols = ['#f3d3a8', '#d89c68', '#fbead0', '#8f5c3e']; return [box(0, 0, 400, 300, '#f6d25f'), K.rays(96, 150, 10, '#fbe79a', { opacity: .8, r: 260 }), box(200, 0, 200, 300, '#bfe3ea'), K.cloud(250, 40, .55, C.white), box(200, 118, 200, 182, '#4f9a56'), p('M200 160h200v40H200Z', '#458b4e'),
      s('M262 130V10M338 130V10M262 72H338', C.white, 6),
      // egg box
      form('M10 78L22 26H176L188 78Z', '#a7b0b4', 'M10 66H190V80H10Z'), form('M8 78H190V268Q190 280 178 280H20Q8 280 8 268Z', '#8d979c', 'M8 262H190V282H8Z'), 
      range(3, r => K.repeat(range(4, i => [34 + i * 43.5, 126 + r * 62]), p('M-20 0H20L14 26H-14Z', '#5f696e'))),
      cols.map((col, n) => K.repeat(range(12, i => i).filter(i => (i * 3 + Math.floor(i / 4)) % 4 === n).map(i => [34 + i % 4 * 43.5, 126 + Math.floor(i / 4) * 62]), p('M0-34C-13-34-18-12-18 0C-18 16 18 16 18 0C18-12 13-34 0-34Z', col))),
      K.repeat(range(12, i => [34 + i % 4 * 43.5, 126 + Math.floor(i / 4) * 62]), [p('M4-33C14-28 18-10 18 0C18 8 11 12 4 12Z', C.ink, 'opacity=".12"'), K.dots([[-6, -8], [6, -8]], C.ink, 4.5), s('M-4 1H4', '#7a3b30', 2.4)]),
      range(3, r => K.repeat(range(4, i => [34 + i * 43.5, 126 + r * 62]), p('M-21.7 6Q0 20 21.700 6V28H-21.700Z', '#a7b0b4'))),
      // the fifteen
      [[0, 158], [1, 214], [2, 270]].map(([r, y]) => range(2, v => K.repeat(range(5, i => i).filter(i => (i + r) % 2 === v).map(i => [226 + i * 37, y]), [K.person(0, 0, 78, { dress: 'tunic', c: '#1f3158', c2: C.white, legs: v ? C.skin2 : C.skin, skin: v ? C.skin2 : C.skin, hair: v ? '#2a201e' : '#b5713a', arms: [[[-10, -76], [-20, -56], [-14, -42]], [[10, -76], [20, -56], [14, -42]]] })]))),
      at(300, 284, .9, form('M-26 0C-16-18 16-18 26 0C16 18-16 18-26 0Z', C.white, 'M-30 4H30V20H-30Z')), box(197, 0, 6, 300, C.paper)]; } },

  { id: 'law.county-court', cue: 'Money and marriages', quiz: true,
    alt: 'A tall wedding cake is being sliced exactly in half. A black sleeve with white cuff holds the long knife from above. The little bride and groom on top look away from each other, and two equal piles of coins stand beside the cake.',
    look: 'Who owes what, and who is leaving whom: the court’s knife divides the wedding cake and the coins fairly.',
    draw: () => { const half = f => at(200, 262, 1, form('M8 0V-52H104V0Z', C.white, 'M64-60H110V4H64Z', C.rose, .25), form('M8-52V-100H78V-52Z', C.white, 'M50-110H90V-50H50Z', C.rose, .25), form('M8-100V-142H54V-100Z', C.white, 'M34-150H60V-98H34Z', C.rose, .25), p('M8 0H18V-142H8ZM8-34H104V-28H8ZM8-82H78V-76H8Z', '#e2a066'), s(`M20-52Q32-36 44-52Q56-36 68-52Q80-36 92-52L104-46M20-100Q30-86 40-100Q50-86 60-100Q70-86 78-98M20-142Q28-130 36-142Q44-130 54-140`, '#d9536a', 5), K.dots([[32, -44], [56, -44], [80, -44], [30, -93], [50, -93], [70, -93]], C.goldLt, 6), { flip: f }); return [box(0, 0, 400, 300, '#eda1a6'), range(9, i => p(`M${i * 50 - 12} 0h24v236h-24Z`, '#f3b8ba')), box(0, 236, 400, 64, '#a2435a'), p('M0 236H400V244H0Z', '#c4627a'),
      e(134, 270, 122, 12, '#6f2a40'), e(266, 270, 122, 12, '#6f2a40'), p('M20 262H190V270H20ZM210 262H380V270H210Z', '#e8eef0'), half(true), half(false),
      p('M166 54C152 58 148 92 146 121H186C184 92 180 58 166 54Z', '#fbdcdc'), K.person(164, 121, 62, { dress: 'gown', c: C.white, c2: '#dfe8ec', hair: '#6b4027', flip: true }), c(158, 90, 5, C.red), c(154, 86, 4, C.goldLt), K.person(234, 121, 62, { dress: 'suit', c: '#1f3158', legs: '#1f3158', hair: '#2a201e', arms: [[[8, -78], [18, -64], [10, -54]]] }),
      // knife
      form('M190 128H214V236Q212 262 192 268Z', '#dfe9ee', 'M204 120H220V270H204Z', '#7f97a5', .6), box(186, 118, 32, 11, C.gold), 
      G.arm([[214, -40], [202, 34]], '#17171f', 48, { pose: 'fist', k: 1.45 }), s('M202 90V122', '#4a2a1c', 14),
      K.hoard([[42, 292, 2], [74, 296, 3], [326, 296, 3], [358, 292, 2]], 28, 7)]; } },

  { id: 'law.high-court-session', cue: 'Giant money bags', quiz: true,
    alt: 'A colossal sack bursting with gold coins towers over four tiny lawyers in wigs, two hauling it left and two hauling it right. Behind them are pointed court towers on the left and a castle on a rock on the right.',
    look: 'Civil but huge: the money dwarfs the lawyers. London’s High Court pulls one way, Edinburgh’s Court of Session the other.',
    draw: () => [K.sky('#17404c', '#e9a45a', { steps: 6, to: 236 }), 
      // Royal Courts of Justice, spiky
      at(66, 232, 1, p('M-70 0V-70L-62-84-54-70V-78H-36V-104L-28-134-20-104V-84L-4-116 12-84V-104L20-134 28-104V-78H44V-70L52-84 60-70V0Z', '#0f2c36'), p('M-12-40a8 8 0 0 1 16 0V-14H-12ZM-54-52h7v18h-7ZM-40-52h7v18h-7ZM26-52h7v18h-7ZM40-52h7v18h-7ZM-30-94h5v14h-5ZM18-94h5v14h-5Z', '#f3c56b'), c(-4, -72, 9, '#f3c56b')),
      p('M262 236L282 178 306 164 372 160 400 176V236Z', '#1d4a55'), K.castle(342, 172, .76, '#0f2c36', '#f3c56b'),
      p('M0 232C100 224 300 224 400 232V300H0Z', '#7a4a34'), p('M0 256C120 246 280 248 400 256V300H0Z', '#5c3426'),
      // sack
      e(200, 270, 112, 12, '#3a2018'), form('M168 104C116 130 88 178 96 226C102 262 130 270 200 270C270 270 298 262 304 226C312 178 284 130 232 104Z', '#c99a62', ['M214 90C270 130 262 220 226 280H320V90Z', 'M96 236H310V280H96Z'], '#6f4322', .4), s('M178 118C160 140 150 160 146 184M222 118C236 134 244 150 248 172M196 122V150', '#8a5a30', 4),
      p('M152 60L172 104H228L250 60C236 74 224 58 210 70C196 56 184 74 172 62C166 68 158 66 152 60Z', '#dcb27a'), 
      K.coins(178, 66, 4, 30, 7), K.coins(222, 70, 5, 30, 7), K.coins(200, 60, 5, 30, 7), s('M166 106H234', '#b93a2c', 11), s('M172 106L98 218M228 106L302 218', '#efd9a8', 5),
      c(200, 196, 36, C.goldDk), c(200, 193, 36, C.gold), c(200, 193, 27, C.goldLt), G.scales(200, 214, .3, { col: C.goldDk, span: 56 }),
      [[92, 1], [50, 1], [308, 0], [350, 0]].map(([x, f], i) => at(x, 284, 1, K.person(0, 0, 80, { dress: 'gown', c: '#17171f', c2: '#17171f', hat: 'wig', hatC: C.white, arms: [[[6, -74], [f ? 18 : 18, -78 + 4]]] }), p('M-3-66H3L4-54H-4Z', C.white), { rot: f ? -14 : 14, flip: !!0 })), s('M98 218L36 224M302 218L364 224', '#efd9a8', 5),
      K.hoard([[132, 292, 1], [262, 294, 1]])] },
];
