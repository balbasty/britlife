// Who could vote, and when (contrast "voting-rights"). Each has its own colour and oversized object; see ../kit.mjs.
import * as K from '../kit.mjs';
import * as G from '../props/government.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix } = K;
const violet = '#6b3f8f', leafy = '#3f7d4e';

export default [
  { id: 'democracy.early-vote', cue: 'Men with property', quiz: true,
    alt: 'A gentleman in a top hat walks through a glowing doorway with a whole house tucked under his arm and a big key in his hand. Behind a thick velvet rope a woman, a workman and a farmhand are left standing in the shade.',
    look: 'No house, no vote. The rope holds back every woman and every man without property.',
    draw: () => [box(0, 0, 400, 300, '#7a1f2b'), range(8, i => box(i * 52, 0, 26, 236, '#8a2834')), box(0, 236, 400, 64, '#4a1420'), 
      p(K.arch(216, 18, 168, 226), '#c98a3a'), p(K.arch(230, 32, 140, 212), '#fbe3a0'), K.rays(300, 120, 14, '#ffffff', { opacity: .3, r: 70 }), p('M230 244H370L400 300H190Z', '#d9a24a'), 
      G.ballotBox(346, 238, .72, { c: '#3a2433' }),
      // left out
      [K.person(40, 262, 158, { dress: 'gown', c: '#6d5a78', c2: '#8f7f98', hair: '#3b2a2a', skin: '#c79a86', hat: 'hood', hatC: '#a596ac' }), K.person(94, 256, 164, { dress: 'tunic', c: '#5a6478', c2: '#3d4557', legs: '#3d3346', hair: '#4a3026', skin: '#c79a86', hat: 'cap', hatC: '#3d4557' }), K.person(146, 262, 156, { dress: 'tunic', c: '#7a6a5a', c2: '#4e4238', legs: '#3d3346', hair: '#8a5a3a', skin: '#a87a62', hat: 'wide', hatC: '#a58a5a' })],
      // the gentleman with his house
      K.person(262, 284, 206, { dress: 'coat', c: '#1f3158', c2: C.white, legs: '#e9dcc0', hat: 'tall', hatC: '#15151f', hair: '#7a4a2b', flip: true }), 
      K.house(196, 214, 72, 52, '#f2dcae', '#b93a2c', '#3f78ab'), s('M243 122L212 140', '#2c4272', 17), s('M212 140L186 178 190 216 240 222', '#2c4272', 17), c(246, 221, 10, C.skin),
      s('M284 124L308 158 322 168', '#1a2848', 17), G.key(328, 166, .8, C.gold, { rot: -8 }), c(326, 168, 9, C.skin),
      // rope
      [[14], [188]].map(([x]) => [box(x - 5, 176, 10, 106, C.gold), box(x, 176, 5, 106, C.goldDk), c(x, 170, 11, C.goldLt), e(x, 284, 22, 7, C.goldDk)]), s('M14 190Q100 262 188 190', '#5a0f1c', 20), s('M14 188Q100 256 188 188', '#d8344a', 15), s('M40 206Q100 240 160 206', '#f07a86', 3, 'opacity=".7"')] },

  { id: 'democracy.chartists', cue: 'Six demands, five won', quiz: true,
    alt: 'A big wicker shopping basket holds five cards: a man, a padlocked envelope, a circle cut into equal slices, a coin, and a man on a platform. A sixth card, a calendar, is left alone on the shelf. Six marks on a list show five ticks and one cross.',
    look: 'Every man votes, in secret, in equal regions, for paid MPs, and any man can stand: five in the basket. Yearly elections stayed on the shelf.',
    draw: () => { const card = (x, y, r, col, ...k) => at(x, y, 1, form('M-30-36H30V36H-30Z', col, 'M14-40H34V40H14Z', C.ink, .12), box(-25, -31, 50, 62, C.paper), k, { rot: r }), man = (x, y, k, col) => at(x, y, k, c(0, -14, 8, col), p('M-14 16V6C-14-8 14-8 14 6V16Z', col)); return [box(0, 0, 400, 300, '#3f9a8f'), s(range(7, i => `M0 ${20 + i * 40}H400`).join('') + range(10, i => `M${20 + i * 40} 0V240`).join(''), '#58aea2', 2.5), box(0, 236, 400, 64, '#8a5a35'), box(0, 236, 400, 8, '#b07a48'),
      // shelf and the one left behind
      box(268, 104, 132, 12, '#6b4027'), p('M290 116h10v18l-10-10ZM370 116h10v8l-10 10Z', '#4a2b1a'), box(268, 104, 132, 4, '#a9703f'), p('M306 112L350 112 400 236H250Z', C.ink, 'opacity=".08"'),
      at(338, 66, 1.05, form('M-34-34H34V36H-34Z', C.white, 'M18-40H40V40H18Z', C.ink, .1), box(-34, -34, 68, 18, C.red), s('M-18-40V-26M18-40V-26', C.ink, 5), p(range(12, i => `M${-26 + i % 4 * 14} ${-8 + Math.floor(i / 4) * 14}h9v9h-9Z`).join(''), '#8fb8c0')),
      // the list
      at(48, 96, 1, p('M-32-84H32V84L22 76 11 84 0 76-11 84-22 76-32 84Z', C.paper), range(6, i => s(`M-2 ${-66 + i * 25}H22`, C.stone, 4)), s(range(5, i => `M-24 ${-66 + i * 25}l5 6 9-13`).join(''), leafy, 4.5), s('M-24 53l12 12M-12 53l-12 12', C.red, 5), { rot: -4 }),
      // basket
      s('M112 210C112 10 304 10 304 210', '#8a5029', 15), s('M112 210C112 10 304 10 304 210', '#c98a4a', 7),
      card(174, 116, -7, '#d9536a', man(0, 0, 1.2, '#d9536a')), card(242, 116, 7, '#6d4b86', man(0, -8, .9, '#6d4b86'), box(-20, 10, 40, 14, '#6d4b86'), box(-14, 6, 28, 6, '#b79ac0')), card(142, 172, -12, '#3f78ab', p('M-20-14H20V14H-20Z', '#3f78ab'), s('M-20-13L0 2 20-13', C.white, 3), box(-8, 2, 16, 13, C.gold), s('M-5 2V-3a5 5 0 0 1 10 0V2', C.gold, 3)),
      card(276, 172, 12, '#e37a2b', c(0, 0, 20, C.gold), c(0, 0, 14, C.goldLt), c(0, 0, 6, C.gold)), card(209, 176, 1, leafy, c(0, 0, 21, leafy), s('M-21 0H21M-10.500-18.200L10.500 18.200M10.500-18.200L-10.500 18.200', C.paper, 4)),
      form('M100 196H316L296 284H120Z', '#c98a4a', 'M250 190H330V290H236Z', '#6f4322', .4), s(range(4, r => range(12, i => `M${106 + r * 4.500 + i * (17.4 - r * .8)} ${210 + r * 21}q${r % 2 ? '7 8 14 0' : '7-8 14 0'}`).join('')).join(''), '#8a5029', 4), box(94, 190, 228, 13, '#8a5029'), box(94, 190, 228, 5, '#dba567'), e(208, 288, 104, 6, '#5a3520', 'opacity=".5"')]; } },

  { id: 'democracy.vote-1918', cue: 'Thirty candles', quiz: true,
    alt: 'A woman in a munitions worker’s cap and overalls holds up a voting paper behind an enormous white cake. Thirty lit candles stand on it in three rows of ten. Everything glows purple, white and green.',
    look: 'War work changed minds, but count the candles: she must be over thirty.',
    draw: () => [box(0, 0, 400, 300, '#5b3480'), c(200, 130, 190, violet), c(200, 130, 140, '#8357a8'), c(200, 130, 92, '#a07cc0'),
      p('M0 0H400V26L380 44 360 26 340 44 320 26 300 44 280 26 260 44 240 26 220 44 200 26 180 44 160 26 140 44 120 26 100 44 80 26 60 44 40 26 20 44 0 26Z', '#ffffff', 'opacity=".16"'),
      G.arm([[258, 156], [302, 122], [300, 84]], '#5f7f92', 26, { pose: 'grip', k: 1 }), at(304, 40, 1, p('M-26-28H26V28H-26Z', C.white), s('M-14-16H14M-14-6H14', C.stone, 3), s('M-8 4L8 20M8 4L-8 20', leafy, 5), { rot: 8 }), at(300, 66, 1, K.hand('grip'), { rot: -88 }),
      G.bust(200, 116, .92, { c: '#5f7f92', shirt: '#e9e2cf', v: 34 }), s('M170 128L160 190M230 128L240 190', '#3f5a6b', 9), at(200, 84, .86, K.head({ hair: 'bob', hairC: '#8a4a26' })), p('M164 74C150 22 250 22 236 74Q200 52 164 74Z', leafy), p('M162 78Q200 50 238 78L236 66Q200 40 164 66Z', '#2f5f3b'), c(200, 57, 6, C.gold),
      // cake
      e(200, 284, 188, 14, '#3f2360'), form('M22 208V272C22 292 378 292 378 272V208Z', C.white, 'M250 200H390V300H250Z', violet, .22), s('M22 262C30 284 370 284 378 262', leafy, 8), e(200, 208, 178, 36, C.white), e(200, 208, 168, 31, '#efe4f5'),
      s(`M24 214` + range(11, i => `q16 ${i % 2 ? 20 : 26} 32 ${[6, 4, 2, 1, 1, 0, -1, -1, -2, -4, -6][i]}`).join(''), violet, 7),
      K.repeat([[66, 197], [57, 213], [75, 229]].flatMap(([x, y]) => range(10, i => [x + i * 27.5 + 10, y, 1])), [box(-3.5, -34, 7, 34, C.red), p('M-3.500-26L3.500-32V-25L-3.500-19ZM-3.500-10L3.500-16V-9L-3.500-3Z', C.white), p('M0-54C6-46 5-38 0-38C-5-38-6-46 0-54Z', C.goldLt), p('M0-47C3-43 2-39 0-39C-2-39-3-43 0-47Z', C.orange)])] },

  { id: 'democracy.vote-1928', cue: 'Equal at twenty-one', quiz: true,
    alt: 'A giant golden key serves as the post of a pair of scales. A young woman with bobbed hair and a cloche hat stands in one pan, a young man in a bowler hat in the other, and the beam is perfectly level against a green sunburst.',
    look: 'The key of the door is for turning 21, and at last the beam is level: the same age for women and men.',
    draw: () => [box(0, 0, 400, 300, '#1f5a4a'), K.rays(200, 262, 18, '#3f8a6b', { from: 180, sweep: 180, opacity: .9 }), p('M0 262H400V300H0Z', '#143a33'), p('M0 262H400V268H0Z', C.gold), 
      s('M24 24H100M24 24V90M34 34H84M34 34V74M376 24H300M376 24V90M366 34H316M366 34V74', C.gold, 3),
      // key post
      p('M130 278H270L252 262H148Z', C.goldDk), form('M190 76H210V262H190Z', C.gold, 'M201 70H215V264H201Z', C.goldDk, .8), p('M210 196H246V212H232V222H246V240H210Z', C.gold), p('M210 232H246V240H210Z', C.goldDk), c(200, 42, 27, 'none', `stroke="${C.gold}" stroke-width="13"`), s('M180 27A25 25 0 0 1 196 17', C.goldLt, 5), 
      form('M60 82C110 70 160 78 200 78C240 78 290 70 340 82V92C290 84 240 92 200 92C160 92 110 84 60 92Z', C.goldLt, 'M200 60H350V84C290 78 240 86 200 86Z', C.goldDk, .55), c(200, 84, 13, C.goldDk), c(200, 84, 7, C.goldLt),
      [[76, 0], [324, 1]].map(([x, m]) => [s(`M${x} 88L${x - 58} 214M${x} 88L${x + 58} 214`, C.goldLt, 3), m
        ? [K.person(x, 212, 104, { dress: 'suit', c: '#3f78ab', c2: C.white, legs: '#2a4f78', hair: '#3b2a2a', arms: [[[-10, -78], [-19, -60], [-16, -42]], [[10, -78], [19, -60], [16, -42]]] }), p(`M${x - 15} 114Q${x} 107 ${x + 15} 114L${x + 13} 117Q${x} 113 ${x - 13} 117ZM${x - 9} 113C${x - 9} 97 ${x + 9} 97 ${x + 9} 113Z`, '#15151f'), p(`M${x - 3} 130h6l1 16-4 6-4-6Z`, C.red)]
        : [s(`M${x - 5} 212V178M${x + 5} 212V178`, C.skin, 6), K.person(x, 212, 104, { dress: 'tunic', c: '#e9736a', c2: '#e9736a', legs: 'none', hair: '#3b2219', arms: [[[-10, -78], [-19, -60], [-16, -42]], [[10, -78], [19, -60], [16, -42]]] }), p(`M${x - 15} 154H${x + 15}L${x + 17} 190H${x - 17}Z`, '#e9736a'), s(`M${x - 15} 158H${x + 15}`, C.goldLt, 4), s(range(8, i => `M${x - 15 + i * 4.3} 186v9`).join(''), C.goldLt, 2), p(`M${x - 9} 118C${x - 13} 128 ${x - 7} 130 ${x - 6} 122ZM${x + 9} 118C${x + 13} 128 ${x + 7} 130 ${x + 6} 122Z`, '#3b2219'), p(`M${x - 11} 117C${x - 12} 98 ${x + 12} 98 ${x + 11} 117Q${x} 108 ${x - 11} 117Z`, '#6d2f5a'), c(x + 9, 111, 3.5, C.goldLt), s(`M${x - 5} 128Q${x} 158 ${x + 5} 128`, C.white, 2)],
        form(`M${x - 64} 212H${x + 64}Q${x + 50} 240 ${x} 240Q${x - 50} 240 ${x - 64} 212Z`, C.gold, `M${x + 6} 210H${x + 70}V244H${x - 10}Z`, C.goldDk, .7), s(`M${x - 64} 212H${x + 64}`, C.goldLt, 5)])] },

  { id: 'global-power.women-vote', cue: 'Two steps, ten years', quiz: true,
    alt: 'Two giant steps climb towards a ballot box in a yellow sunrise. A grey-haired woman in a long skirt and sash has reached the first step, and a young woman in a short twenties dress stands on the higher one. Ten little flags hang between them.',
    look: 'Step one for the over-thirties, step two for everyone at 21; the ten flags are the ten years between, and the factory wheel is the war work that opened the way.',
    draw: () => [K.sky('#f7b733', '#fdeeb8', { steps: 4 }), K.rays(330, 60, 24, '#fff6d0', { opacity: .7 }), c(330, 60, 58, '#fffbe6'),
      form('M96 214H400V300H96Z', '#e2603f', 'M96 214H400V226H96Z', '#ffffff', .35), form('M238 132H400V300H238Z', '#c23f35', 'M238 132H400V144H238Z', '#ffffff', .35), p('M224 226H238V300H224Z', C.ink, 'opacity=".14"'), box(0, 288, 400, 12, '#7a2a2a'),
      G.cog(166, 260, 26, '#8f3226', '#e2603f'), G.cog(202, 272, 15, '#8f3226', '#e2603f'), s('M296 214L310 230 338 194', '#fbe3a0', 9), c(317, 214, 38, 'none', 'stroke="#fbe3a0" stroke-width="6"'),
      // ten flags
      s('M182 114Q232 116 246 62', '#8f3226', 2.5), range(10, i => { const t = (i + .5) / 10, x = 182 * (1 - t) ** 2 + 464 * t * (1 - t) + 246 * t * t, y = 114 * (1 - t) ** 2 + 232 * t * (1 - t) + 62 * t * t; return p(`M${x - 4.5} ${y - .5 + t * 4}L${x + 3.5} ${y - t * 5}L${x + 3} ${y + 14}Z`, i % 2 ? violet : leafy); }),
      // the older woman
      K.person(150, 214, 132, { dress: 'gown', c: violet, c2: violet, hair: '#cfcac2', arms: [[[-9, -76], [-21, -62], [-12, -50]], [[9, -76], [22, -66], [34, -76]]] }), p('M128 100H172L166 91H158C158 78 142 78 142 91H134Z', '#3b2547'), c(161, 90, 5, C.white), s('M141 108L164 156', C.white, 7), s('M143 106L166 154', leafy, 2.5),
      // the younger woman
      s('M270 132V106M280 132V106', C.skin, 5), K.person(275, 132, 108, { dress: 'tunic', c: '#2f9a8f', c2: '#2f9a8f', legs: 'none', hair: '#3b2219', arms: [[[-10, -76], [-21, -62], [-13, -48]], [[9, -76], [24, -68], [40, -72]]] }), p('M260 74H290L293 110H257Z', '#2f9a8f'), s('M260 78H290', C.goldLt, 3.5), s(range(8, i => `M${259 + i * 4.6} 107v8`).join(''), C.goldLt, 2.4), p('M266 38C260 46 264 52 269 44ZM284 38C290 46 286 52 281 44Z', '#3b2219'), s('M265 30Q275 25 285 30', C.goldLt, 3.5),
      at(322, 48, .5, p('M-12-14H12V14H-12Z', C.white), s('M-6-6L6 6M6-6L-6 6', C.ink, 4)), G.ballotBox(354, 132, .82, { c: '#1f3158', paper: false })] },

  { id: 'democracy.vote-1969', cue: 'Votes at 18, Moon year', quiz: true,
    alt: 'Two astronauts bounce across the grey Moon towards a wooden polling booth with a striped curtain. One, with long hair inside the helmet, holds a voting paper; flower stickers decorate the space suits. Eighteen stars shine around the blue Earth.',
    look: 'One small step into the polling booth, in the year of the Moon landing. Count eighteen stars.',
    draw: () => { const suit = (x, y, k, o, ...arms) => at(x, y, k, box(-22, -78, 14, 34, '#8f9ba3'), s(arms[0], '#dfe6ea', 13), form('M-15-82H13C20-66 18-50 15-38L22-20 26-2H8L0-28-10-10-22-2-30-12-18-26C-20-50-20-66-15-82Z', C.white, 'M4-90H40V6H6Z', '#5f7f92', .3), p('M8-2H28V5H6ZM-24-4L-33-14-39-8-28 3Z', '#7d8b94'), s(arms[1], '#ffffff', 13), c(0, -96, 21, C.white), c(3, -96, 16.500, '#16283f'), at(3, -92, .3, K.head(o)), s('M-9-104Q-5-111 4-111', '#ffffff', 3), box(-16, -44, 32, 5, C.orange), box(-10, -72, 16, 11, '#cfd8dc'), dots5(9, -52, 5)), dots5 = (x, y, r) => [range(5, i => c(x + r * Math.cos(i * 1.257), y + r * Math.sin(i * 1.257), r * .62, '#e8408a')), c(x, y, r * .55, C.goldLt)]; return [box(0, 0, 400, 300, '#0f1730'), 
      p(K.range(18, i => { const [x, y, r] = [[24, 40, 7], [60, 18, 5], [98, 52, 6], [134, 22, 7], [172, 48, 5], [36, 86, 5], [78, 100, 6], [128, 84, 5], [20, 134, 6], [212, 18, 6], [246, 46, 5], [290, 16, 6], [262, 72, 5], [376, 18, 7], [180, 116, 5], [204, 82, 6], [60, 148, 5], [236, 96, 5]][i]; return `M${x} ${y - r}L${x + r * .28} ${y - r * .28} ${x + r} ${y} ${x + r * .28} ${y + r * .28} ${x} ${y + r} ${x - r * .28} ${y + r * .28} ${x - r} ${y} ${x - r * .28} ${y - r * .28}Z`; }).join(''), C.goldLt),
      K.land([[0, 226], [90, 214], [200, 222], [300, 212], [400, 220]], '#b9c0c6'), p('M0 254C100 240 240 262 400 246V300H0Z', '#98a1aa'), [[56, 270, 34], [196, 284, 26], [140, 238, 16], [350, 284, 40]].map(([x, y, r]) => [e(x, y, r, r * .28, '#7a858f'), e(x + 2, y + r * .08, r * .86, r * .2, '#89939c')]),
      // booth
      form('M284 236V72H384V236Z', '#a9703f', 'M350 60H390V240H350Z'), box(276, 62, 116, 16, '#7a4a2b'), box(294, 86, 80, 150, '#3a2016'), box(300, 176, 74, 8, '#c98a52'), range(4, i => p(`M${334 + i * 10} 86h10v${104 + (i % 2) * 4}h-10Z`, i % 2 ? C.white : '#e8408a')), s('M292 88H376', C.gold, 4), box(276, 232, 116, 10, '#7a4a2b'), at(334, 44, .9, p('M-20-16H20V16H-20Z', C.white), s('M-9-9L9 9M9-9L-9 9', C.red, 6)),
      suit(88, 232, .98, { hair: 'long', hairC: '#c9863a' }, 'M-12-74L-34-58-40-74', 'M10-74L34-66 48-80'), at(140, 146, .62, p('M-16-20H16V20H-16Z', C.white), s('M-8-8L8 8M8-8L-8 8', '#e8408a', 5), { rot: 10 }), 
      suit(214, 250, 1.1, { hair: 'short', hairC: '#3b2219', skin: C.skin3, dk: C.skin3Dk }, 'M-12-74L-32-54-26-38', 'M10-74L36-70 56-84')]; } },

  { id: 'democracy.who-can-vote', cue: 'Three passports, one list', quiz: true,
    alt: 'A hand holds up a fan of three passports: a dark blue one with a crown, a wine red one with a harp, and a green one with a globe. Beside them hangs a clipboard with a list of people, one of them ticked in green.',
    look: 'British, Irish and Commonwealth passports all open the polling station, once your name is ticked on the register.',
    draw: () => { const pass = (rot, col, art) => at(150, 268, 1, form('M-44-214H44Q50-214 50-208V-92H-50V-208Q-50-214-44-214Z', col, 'M20-220H54V-80H20Z', C.ink, .16), s('M-22-118H22M-14-108H14', C.gold, 4), art, { rot }); return [box(0, 0, 400, 300, '#ef8a3c'), c(150, 140, 170, '#f4a14f'), c(150, 140, 116, '#f8ba6c'),
      // clipboard
      at(318, 148, 1, form('M-60-118H60V122H-60Z', '#7a4a2b', 'M30-120H64V126H30Z'), box(-50, -100, 100, 212, C.paper), form('M-26-126H26V-102H-26Z', C.stoneDk, 'M4-130H30V-100H4Z'), c(0, -126, 9, C.stoneDk), K.repeat(range(5, i => [-34, -76 + i * 40]), [c(0, -6, 6.5, '#c9b48c'), p('M-10 12C-10-2 10-2 10 12Z', '#c9b48c'), s('M20 0H46', '#c9b48c', 6)]), box(-46, -15, 92, 38, '#d5ecc8'), c(-34, -2, 6.5, leafy), p('M-44 16C-44 2-24 2-24 16Z', leafy), s('M-14 4H4', leafy, 6), s('M14 4L22 13 38-10', leafy, 8), { rot: 3 }),
      pass(-24, '#1f3158', K.crown('arched', 0, -140, 48, { cap: '#1f3158', gem: C.gold, gem2: C.gold })), pass(22, '#1f7a5c', [c(0, -160, 24, 'none', `stroke="${C.gold}" stroke-width="4"`), s('M-24-160H24M0-184V-136M0-184Q-22-160 0-136M0-184Q22-160 0-136', C.gold, 3)]), pass(-1, '#7c2038', [form('M-16-134C-22-156-20-178-10-190C0-180 12-186 20-184C24-176 14-172 12-160C10-146 0-134-16-134Z', C.gold, 'M0 0Z'), p('M-10-142C-14-156-12-168-7-178C0-172 8-175 10-172C4-162 4-148-10-142Z', '#7c2038'), s('M-8-176V-144M-3-174V-147M2-173V-153', C.gold, 2)]),
      // hand holding them
      form('M104 300L112 262H188L198 300Z', '#2f7f86', 'M160 250H210V300H166Z'), box(106, 252, 88, 14, C.white), form('M112 254C96 230 100 208 112 196C130 184 176 184 190 198C202 214 200 236 188 254Z', C.skin2, 'M168 180H210V260H172Z', C.skin2Dk, .5), s('M118 214L122 170M142 206L143 164M166 206L165 166M188 216L186 176', C.skin2, 19), s('M130 200V178M154 198V174M177 202V180', C.skin2Dk, 2.5), s('M112 236Q124 214 150 218', C.skin2, 19), s('M118 246Q134 228 154 228', C.skin2Dk, 2.5)]; } },

  { id: 'global-power.boroughs', cue: 'In a pocket, or rotten', quiz: true,
    alt: 'A tiny village with a church pokes out of the enormous waistcoat pocket of a rich gentleman, who pats it with a ringed hand. Next to him stands a huge brown apple core with a worm, and one lonely voter waits on top.',
    look: 'Pocket borough: the whole village is in one family’s pocket. Rotten borough: only the core is left, with one voter.',
    draw: () => [box(0, 0, 400, 300, '#a3a04a'), K.rays(320, 150, 16, '#b9b566', { opacity: .7 }), box(0, 262, 400, 38, '#6d6a2c'),
      // waistcoat
      form('M0 0H188C214 60 226 160 220 300H0Z', '#5d2a4a', 'M150 0H240V300H176Z'), range(4, i => s(`M${20 + i * 44} 0V300`, '#74395d', 5)), p('M0 0H96L52 120 0 150Z', '#f3ead2'), p('M96 0H132L60 150 0 186V150L52 120Z', '#3f1c33'), K.dots([[66, 170], [62, 216], [58, 262]], C.gold, 14), s('M66 172C90 206 100 208 116 196', C.goldLt, 4, 'stroke-dasharray="1 7"'),
      // village in the pocket
      e(148, 186, 64, 24, '#6f9a4e'), K.house(92, 190, 26, 22, '#f2dcae', '#b9543a'), K.house(174, 192, 28, 22, '#e9c79a', '#8a4a35'), at(146, 190, 1, box(-14, -30, 32, 30, '#d8d2c2'), p('M-18-30L2-46 22-30Z', '#6b7678'), box(-26, -48, 16, 48, '#c9c2b0'), p('M-28-48L-18-78-8-48Z', '#6b7678'), p('M4 0v-12a5 5 0 0 1 10 0V0Z', C.brownDk)), K.oak(204, 194, .3), K.house(118, 200, 22, 16, '#fbe9c4', '#b9543a'),
      form('M84 192H214L206 268Q148 284 92 268Z', '#74395d', 'M170 180H220V290H176Z'), s('M84 192H214', '#8f4f74', 9), s('M90 204H208', C.goldLt, 2.5, 'stroke-dasharray="6 6"'),
      G.arm([[20, 330], [62, 276], [92, 246]], '#3f1c33', 36, { pose: 'open', k: 1.25, turn: 18 }), 
      // apple core
      form('M272 128C284 116 304 120 312 124C322 118 344 116 354 128C360 142 336 152 334 188C332 222 362 232 354 250C342 266 322 262 312 260C302 262 282 266 270 250C264 232 292 222 290 188C288 152 266 142 272 128Z', '#f0dfa8', ['M322 110H364V270H318C330 220 322 160 322 110Z'], '#8a6a2a', .35), p('M272 128C284 116 304 120 312 124C322 118 344 116 354 128C356 136 346 142 340 148C320 140 304 140 286 148C280 142 270 136 272 128ZM270 250C268 240 276 234 282 228C300 236 324 236 342 228C348 234 356 242 354 250C342 266 322 262 312 260C302 262 282 266 270 250Z', '#8f3a2a'), p('M306 180q6 14 0 26q-7-12 0-26ZM320 176q7 14 1 26q-7-12-1-26Z', C.brownDk), c(300, 158, 6, '#b08a3c'), c(326, 214, 5, '#b08a3c'), 
      s('M290 212C274 214 270 200 262 206C254 212 250 204 246 196', '#8fbf5a', 9), c(245, 194, 6.5, '#8fbf5a'), c(243, 192, 1.8, C.ink), e(312, 268, 58, 7, '#4f4d20'),
      s('M312 124Q310 104 322 96', C.brownDk, 7), K.person(296, 124, 60, { dress: 'coat', c: '#2f5f7a', legs: C.ink, hat: 'tricorn', arms: [[[9, -76], [20, -72], [26, -84]]] }), at(312, 72, .4, p('M-13-16H13V16H-13Z', C.white), s('M-7-7L7 7M7-7L-7 7', C.ink, 5))] },

  { id: 'global-power.reform-act-1832', cue: 'Rotten ones binned', quiz: true,
    alt: 'A hand tips brown apple cores into a big blue dustbin. Behind it, a cart with a ballot box rolls from empty sheep fields on the left to a busy town of brick houses and smoking chimneys on the right.',
    look: 'Rotten boroughs go in the bin, and the ballot box moves from the sheep to the towns.',
    draw: () => { const core = [p('M-15-24Q0-32 15-24Q17-16 8-11Q4 0 8 10Q17 16 15 24Q0 32-15 24Q-17 16-8 10Q-4 0-8-11Q-17-16-15-24Z', '#e2c987'), p('M-15-24Q0-32 15-24Q17-16 10-13Q0-18-10-13Q-17-16-15-24ZM-15 24Q0 32 15 24Q17 16 10 12Q0 17-10 12Q-17 16-15 24Z', '#8f3a2a'), s('M0-28Q0-36 5-38', C.brownDk, 3), p('M0-5q4 6 0 11q-4-5 0-11Z', C.brownDk)]; return [K.sky('#a9d3df', '#eef3dc', { steps: 3, to: 200 }), 
      p('M0 170C50 130 110 140 160 172L210 210H0Z', '#8fb765'), p('M0 200C80 176 150 180 230 204V300H0Z', '#6f9f50'), K.repeat([[70, 172, .8], [26, 208, 1.2], [62, 232, 1.300]], [e(0, -8, 12, 8, C.white), c(12, -11, 5, C.ink), s('M-6 0V4M6 0V4', C.ink, 2.5)]), K.oak(20, 168, .5),
      // the town
      [[262, 66, 14, 146], [306, 40, 16, 170], [372, 58, 14, 150]].map(([x, y, w, h]) => [p(`M${x} ${y}h${w}l4 ${h}h${-w - 8}Z`, '#8a3a2c'), box(x - 3, y, w + 6, 8, '#5f2820')]), K.cloud(290, 46, .55, '#8f9aa0'), K.cloud(340, 22, .7, '#7f8a92'), K.cloud(388, 44, .5, '#8f9aa0'),
      box(330, 118, 70, 90, '#b9543a'), p('M330 118l17.500-16v16l17.500-16v16l17.500-16v16L400 102V118Z', '#7a3226'), p(range(9, i => `M${338 + i % 3 * 21} ${128 + Math.floor(i / 3) * 22}h12v13h-12Z`).join(''), C.goldLt), [[240, 34, 54, '#c9674a'], [274, 34, 66, '#a8442f'], [308, 34, 52, '#c9674a']].map(([x, w, h, col]) => K.house(x, 214, w, h, col, '#6b2e24')),
      p('M0 214C100 206 300 204 400 210V300H0Z', '#c9a56a'), p('M0 234C100 226 300 226 400 232V300H0Z', '#b48c50'),
      // cart with ballot box
      at(296, 232, 1, G.ballotBox(-2, -14, .68, { c: '#1f3158' }), box(-42, -16, 82, 8, C.brownDk), s('M40-12L62-18', C.brownDk, 5), [-26, 22].map(x => c(x, -4, 12, '#e9c68a', `stroke="${C.brownDk}" stroke-width="4"`))), K.person(366, 236, 66, { dress: 'tunic', c: '#b9543a', c2: C.brownDk, legs: '#3b2f33', hat: 'cap', hatC: C.ink, arms: [[[-9, -74], [-14, -58], [-12, -46]]] }), K.foam([[196, 222, 34], [204, 232, 26], [198, 242, 34]], C.white, 3),
      // bin
      K.repeat([[128, 108, .9, ' rotate(24)'], [186, 122, .9, ' rotate(-30)'], [160, 66, .8, ' rotate(80)'], [122, 152, .9, ' rotate(-12)'], [170, 160, .9, ' rotate(30)']], core),
      at(26, 0, 1, form('M62 168H190L176 290H76Z', '#2f6fa3', 'M138 160H200V300H130Z', '#12304d', .4), s('M90 184L98 278M126 184V278M162 184L154 278', '#1f4f7a', 5), form('M54 156H198V172H54Z', '#4a8cc0', 'M140 150H210V180H140Z', '#12304d', .4), e(126, 292, 60, 6, '#8a6a3a')),
      G.arm([[92, -20], [108, 22]], '#6d2f5a', 38, { pose: 'open', k: 1.2, turn: 6, up: true })]; } },

  { id: 'global-power.chartists-1867', cue: 'Giant petition', quiz: true,
    alt: 'Workers in caps carry a gigantic roll of paper on their shoulders through a smoky orange dusk. The sheet trails far behind them, covered in signatures. Ahead, a tall stone doorway stands open just a crack, letting out a thin strip of light.',
    look: 'Millions of signatures on one enormous roll. The door was shut at first, then opened a crack in 1867.',
    draw: () => [K.sky('#a8452a', '#f2a65a', { steps: 5, to: 220 }), [[20, 96], [66, 70], [112, 104]].map(([x, y]) => p(`M${x} ${y}h14l5 ${224 - y}h-24Z`, '#7a3020')), K.cloud(56, 82, .6, '#7a3a2c'), K.cloud(110, 50, .8, '#8a4632'), K.cloud(152, 92, .5, '#7a3a2c'), 
      // door
      form('M296 0H400V262H296Z', '#6f5a52', 'M296 0H312V262H296Z', '#f6d58a', .3), K.brick(296, 0, 104, 262, 7, 2, '#5a4640', 2.5), p('M318 262V108Q318 56 366 34Q414 56 414 108V262Z', '#4a3833'), p('M328 262V112Q328 68 366 48Q404 68 404 112V262Z', '#5f2f1e'), p('M328 262V112Q329 96 336 82V262Z', '#ffe9a0'), p('M328 262H336L300 300H236Z', '#ffe9a0', 'opacity=".55"'), s('M352 60V262M374 54V262', '#43200f', 3), c(346, 176, 5, C.gold), 
      box(0, 260, 400, 40, '#4a2a22'), p('M328 262H336L286 300H226Z', '#ffe9a0', 'opacity=".45"'),
      // trailing sheet
      form('M152 74C104 74 60 128 0 116V214C60 226 104 188 152 188Z', C.paper, 'M0 176C60 188 104 140 152 140V230H0Z', '#a8452a', .3), s(range(5, r => range(7, i => { const x = 6 + i * 21, y = 134 + r * 17 - Math.max(0, x - 34) * (.34 - r * .012); return `M${x} ${y}q3-6 5 0t5-1 5 0`; }).join('')).join(''), '#5a6a7a', 2.2),
      // workers
      [[70, 0], [124, 1], [178, 2], [232, 3]].map(([x, i]) => K.person(x, 294, 96, { dress: 'tunic', c: ['#3f5a7a', '#6b6a3a', '#2f6f6a', '#7a3a4a'][i], c2: '#2a201e', legs: '#2a2430', skin: i === 1 ? C.skin2 : C.skin, hat: 'cap', hatC: ['#2a2430', '#5a4636', '#2a2430', '#3f4a55'][i], arms: [[[-9, -78], [-16, -96], [-10, -112]], [[9, -78], [16, -96], [10, -112]]] })),
      // the roll
      form('M150 74H238V188H150Z', C.paper, 'M150 140H240V190H150Z', '#a8452a', .3), s(range(5, r => range(3, i => `M${166 + i * 24} ${92 + r * 18}q3-7 6 0t6-1 5 0`).join('')).join(''), '#5a6a7a', 2.4), e(238, 131, 30, 57, '#e6cf9c'), e(238, 131, 30, 57, 'none', 'stroke="#fff8e4" stroke-width="4"'), s('M238 172C222 170 216 150 217 130C218 108 228 92 240 92C252 94 258 114 257 132C256 150 250 160 240 160C230 158 228 146 228 132C229 118 234 108 240 108C246 112 248 124 246 134C244 142 238 142 238 134', '#a8764a', 3.5), box(48, 186, 214, 8, C.brownDk)] },
];
