// Cards added in December 2026 to fill gaps, from several topics.
import * as K from '../kit.mjs';
import * as B from '../props/battles.mjs';
import * as F from '../props/festivals.mjs';
import * as G from '../props/government.mjs';
import * as L from '../props/landmarks.mjs';
import * as M from '../props/makers.mjs';
import * as P from '../props/global-power.mjs';
import * as V from '../props/values.mjs';
const { C, p, s, c, e, box, at, form, range, mix, clip } = K;

/** One half of a playing card without its head, drawn round its middle: a king's shoulders, and pips down the left. */
const half = (robe, sash, pip) => at(0, 0, 1, clip('M-78-128H78V0H-78Z', at(16, 0, 1, p('M-60 4C-58-26-34-34 0-36C34-34 58-26 60 4Z', robe), p(sash, C.gold))), pip);
const tall = (x, y, w, h, col) => box(x, y, w, h, col) + s(`M${x + w / 2} ${y}v${h}M${x} ${y + h * .36}h${w}M${x} ${y + h * .68}h${w}`, '#5c4a3a', 1.6);

/** Outline of Ireland, simplified from src/data/uk-map.json; Dublin is at 234 162. */
const ISLE = 'M44 232L46 236L69 236L64 241L52 245L51 250L46 252L47 259L53 255L52 260L56 262L72 259L57 268L55 273L82 267L86 268L67 278L77 277L67 283L67 286L86 281L89 286L100 282L107 283L112 280L118 281L120 277L126 280L129 273L137 270L135 260L143 262L140 267L151 266L159 258L170 256L171 249L191 245L192 248L196 247L199 241L201 247L206 240L214 246L224 246L227 242L220 234L225 234L244 191L241 168L236 163L243 161L239 156L243 150L237 142L237 126L232 124L233 116L243 117L239 110L246 114L252 111L255 101L263 101L273 85L268 69L254 72L262 65L263 59L252 47L249 30L233 26L216 31L197 14L199 20L191 20L192 38L187 39L190 32L186 21L180 22L176 29L171 24L166 28L159 27L151 38L153 49L149 48L146 54L135 58L140 64L162 65L157 75L147 75L138 83L144 89L122 86L117 93L110 83L91 80L88 85L83 81L79 83L76 95L81 88L83 89L84 94L81 95L86 97L86 105L81 112L96 112L97 114L94 119L82 120L82 130L69 134L72 141L67 144L83 146L79 149L82 153L89 149L90 159L116 159L118 160L115 163L118 164L109 170L104 167L94 181L98 183L91 194L71 206L88 202L98 205L85 206L81 213L69 216L74 220L72 226L75 229L66 227L64 223L61 228L59 224L54 225Z';

export default [
  { id: 'tudors-stuarts.king-of-ireland',
    alt: 'A map of an island with a large gold crown on it. On its east coast a small ring of wooden fence has burst open, and red spreads out from it in waves to every shore. Two Tudor kings, one thin and one very broad, stand on the coast opposite.',
    look: 'Thin Henry VII and broad Henry VIII: red spreads out through the broken fence, the Pale, until the whole island is under one crown.',
    draw: () => { const isle = ISLE; return [box(0, 0, 400, 300, '#2d7480'), K.foam([[14, 60, 30], [20, 200, 26], [270, 30, 40], [262, 270, 34], [22, 268, 30], [276, 120, 22]], C.sky, 3, .5),
      p(isle, '#17434f', 'transform="translate(6 8)"'), clip(isle, box(0, 0, 400, 300, '#4f8f57'), c(232, 161, 240, '#c85a44'), c(232, 161, 140, '#bd4436'), c(232, 161, 94, '#ab3329'), c(232, 161, 46, '#8d2525')),
      s(isle, '#f0dfb8', 4), 
      // broken fence round Dublin
      K.repeat(range(9, i => { const a = (52 + i * 32) * Math.PI / 180, out = i > 3 && i < 7; return [Math.round(208 + 32 * Math.cos(a)) - (out ? 12 : 0), Math.round(160 + 32 * Math.sin(a)) - (i === 6 ? 8 : 0), 1, out ? ` rotate(${i * 6 - 70})` : '']; }), form('M-6 14V-14L0-22 6-14V14Z', '#c08a4d', 'M1-30H10V20H1Z')),
      L.tower(212, 174, 24, 30, C.cream, { n: 3 }),
      s('M168 150L142 142M176 194L156 216M182 116L172 88', C.goldLt, 6), p('M130 138L146 130 143 151ZM146 226L150 208 164 220ZM168 74L181 88 164 94Z', C.goldLt),
      K.crown('arched', 108, 186, 64), 
      // England's shore and the two kings
      p('M400 60C360 70 340 110 346 150C330 190 306 220 300 300H400Z', '#d9b777'), p('M400 80C372 90 356 120 360 154C344 200 322 230 318 300H400Z', '#e6cd96'),
      K.person(318, 262, 122, { dress: 'cloak', c: '#2b2438', c2: '#7a2f38', hat: 'cap', hatC: C.ink, long: true, hair: C.brown, arms: [[[-8, -76], [-22, -60], [-38, -66]]] }),
      at(362, 280, 1.4, p('M-14-34H-4V0H-15ZM4-34H14L15 0H4Z', C.paper), form('M-12-83H12C32-78 32-52 24-30H-24C-32-52-32-78-12-83Z', C.red, 'M4-90H40V0H8Z'), p('M-9-82H9L12-32H-12Z', C.gold), s('M-20-74L-32-56-20-44M20-74L32-56 20-44', C.redDk, 9), c(-18, -43, 4, C.skin), c(18, -43, 4, C.skin), e(0, -92, 8, 8.500, C.skin), p('M-8-92C-8-78 8-78 8-92C4-86-4-86-8-92Z', '#a3532a'), p('M-13-97Q0-108 13-97Q0-94-13-97Z', C.ink), K.crown('fleur', 0, -101, 17))]; } },

  { id: 'tudors-stuarts.shakespeare-words',
    alt: 'A giant feather pen stands upright in the fold of an open book. Pink blossom and fat green-tipped buds sprout from the feather as if it were a branch. On the pages, as on a stage, stand a king, a gravedigger with a spade, a maid with a basket and a farmer.',
    look: 'His pen bursts into the darling buds of May, and ordinary people share the stage with the king.',
    draw: () => [K.sky('#7fc0b8', '#f7ebc4', { to: 230, steps: 5 }), K.rays(200, 150, 16, '#fffaf0', { r: 330, opacity: .3 }), 
      box(0, 236, 400, 64, '#6a3b2a'), e(200, 276, 180, 16, C.ink, 'opacity=".25"'),
      M.openBook(200, 282, 360, { ruled: false }),
      s('M200 246V30', '#8a5a3a', 7), s('M200 190C170 170 140 172 112 150M200 150C230 130 262 134 296 104M200 110C176 92 160 90 136 62M200 82C218 62 238 60 254 32M200 220L190 246', '#8a5a3a', 5),
      form('M200 236C176 190 172 80 206 14C234 70 228 180 200 236Z', C.white, 'M202 0H260V260H202Z', '#8fa5a8', .4), s('M200 246L204 40', '#8a5a3a', 4),
      K.repeat([[112, 148, 1.1], [296, 102, 1.2], [136, 60, 1], [254, 32, 1.1], [150, 168, .8], [252, 130, .9], [168, 88, .8]], [range(5, i => c(11 * Math.cos(i * 1.257), 11 * Math.sin(i * 1.257), 9, '#f7c3cf')), c(0, 0, 5, C.rose)]),
      K.repeat([[88, 134, 1, ' rotate(-50)'], [318, 84, 1, ' rotate(50)'], [112, 44, 1, ' rotate(-40)'], [276, 14, 1, ' rotate(40)'], [276, 128, .9, ' rotate(70)'], [128, 172, .9, ' rotate(-100)'], [232, 48, .8, ' rotate(-20)']], [p('M0 12C-10 4-8-8 0-18C8-8 10 4 0 12Z', '#e8839b'), p('M0 14C-10 10-10 2-8-4L0 4 8-4C10 2 10 10 0 14Z', C.green)]),
      K.person(76, 262, 92, { dress: 'cloak', c: C.purple, c2: C.gold, hat: 'fleur', arms: [[[8, -76], [20, -62], [22, -48]]] }),
      K.person(136, 270, 92, { dress: 'tunic', c: '#7c8a52', c2: C.brownDk, hat: 'cap', hatC: C.brown, legs: C.brown, arms: [[[10, -76], [24, -62], [28, -50]]] }), s('M164 226L170 262', C.brownDk, 4), p('M163 256L178 254 182 272 170 278 164 272Z', C.stoneDk),
      K.person(266, 270, 92, { dress: 'gown', c: C.red, c2: C.white, hat: 'hood', hatC: C.white, arms: [[[8, -76], [20, -58], [28, -50]]] }), p('M282 222H306L302 238H286Z', C.tan), s('M284 222Q294 204 304 222', C.brown, 3), c(290, 220, 4, C.red), c(297, 219, 4, C.gold),
      K.person(326, 262, 92, { dress: 'tunic', c: C.tealDk, c2: C.tan, hat: 'wide', hatC: '#d9a94e', legs: C.brownDk, arms: [[[10, -76], [24, -64], [30, -78]]] }), M.leaf(354, 194, 1, 0, C.green), s('M354 262V176', C.brownDk, 4), s('M346 178V166M354 178V162M362 178V166M346 178H362', C.stoneDk, 3)] },

  { id: 'tudors-stuarts.two-numbers', cue: 'Two kings, two numbers each',
    alt: 'Two big playing cards, each showing a king who is a different number each way up. The first king has two red roses beside him, and seven purple thistles when the card is turned over. The second has three red roses one way and two purple thistles the other.',
    look: 'Turn the card: James is two in England (roses) and seven in Scotland (thistles). William is three in England and two in Scotland.',
    draw: () => { const cards = [[104, -4, 2, 7, C.red, C.blue], [298, 4, 3, 2, C.orange, C.navy]], sash = 'M-40-28L-28-32 24 4H6Z', spots = f => cards.flatMap(f), turned = (x, rot, a, b, k = 1) => [x, 150, 1, ` rotate(${rot}) translate(${a} ${b})${k === 1 ? '' : ` scale(${k})`}`];
      const thistles = n => range(n, i => n > 4 ? [i < 5 ? -64 : -42, i < 5 ? -96 + i * 22 : -96 + (i - 5) * 22, .3] : [-57, -92 + i * 38, .52]);
      return [box(0, 0, 400, 300, '#1f5a4c'), K.rays(200, 150, 18, '#2f7a64', { opacity: .6 }),
        cards.map(([x, rot, , , a, b]) => at(x, 150, 1, p('M-74-132H94V148H-74Z', C.ink, 'opacity=".25"'), p('M-84-136Q-84-140-80-140H80Q84-140 84-136V136Q84 140 80 140H-80Q-84 140-84 136Z', C.white), half(a, sash, ''), at(0, 0, 1, half(b, sash, ''), { rot: 180 }), { rot })),
        K.repeat(spots(([x, rot, n]) => range(n, i => turned(x, rot, -58, -112 + i * 34))), K.rose(0, 0, 12)),
        K.repeat(spots(([x, rot, , n]) => thistles(n).map(([a, b, k]) => turned(x, rot + 180, a, b, k))), K.thistle(0, 0, 1, { stem: 20 })),
        K.repeat(spots(([x, rot]) => [turned(x, rot, 16, -62, .64), turned(x, rot + 180, 16, -62, .64)]), [K.head({ hair: 'periwig', hairC: '#4a3026' }), p('M-22 52H22L10 80 0 92-10 80Z', C.white), K.crown('arched', 0, -50, 74, { cap: C.purple })]),
        cards.map(([x, rot]) => at(x, 150, 1, s('M-78 0H78', C.gold, 6), { rot }))]; } },

  { id: 'global-power.power-to-ministers',
    alt: 'A see-saw balances on a huge orange in front of the Houses of Parliament. A king in crown and red robes stands high in the air on one end. Four ministers in wigs and long coats weigh the other end down.',
    look: 'After William of Orange’s revolution the balance tips: the king still has his crown, but the ministers now have the weight.',
    draw: () => [K.sky('#f0b75c', '#fbe9bd', { to: 220, steps: 4 }), c(306, 74, 34, '#fff3cf'), at(200, 214, 1, G.westminster(0, 0, 1.5, { stone: '#d99a62', dark: '#9a5a3a', roof: '#7a4a4a', lit: '#fbe3a0' })), K.land([[0, 216], [200, 206], [400, 216]], '#5f8f55'), K.land([[0, 262], [200, 252], [400, 262]], '#4a7748'),
      e(206, 278, 70, 8, C.ink, 'opacity=".25"'), form('M206 194C240 192 252 214 250 238C248 264 230 278 206 278C182 278 164 264 162 238C160 214 172 192 206 194Z', C.orange, 'M222 180H260V290H196C228 262 234 230 222 180Z', '#8c3a12', .35), K.dots([[186, 226], [180, 246], [198, 256], [214, 238]], '#c25c17', 4), p('M206 194C214 182 230 180 240 186C230 198 216 200 206 194Z', C.green),
      at(206, 192, 1, form('M-184-7H184V7H-184Z', '#8a5230', 'M-190 1H190V10H-190Z'), 
        [[78, C.navy, '#d9d3c4'], [104, C.brown, C.stone], [130, C.greenDk, C.white], [156, C.plum, '#cfc6b4']].map(([x, col, w], i) => K.person(x, -6, 92, { dress: 'coat', c: col, c2: C.white, hat: 'wig', hatC: w, legs: C.paper, hair: w, arms: i === 0 ? [[[-10, -76], [-22, -60], [-18, -46]]] : [] })),
        at(-148, -6, 1.050, form('M-26 0V-58Q0-76 26-58V0Z', C.goldDk, 'M4-80H40V10H4Z'), K.person(0, 0, 108, { dress: 'cloak', c: C.red, c2: C.white, hat: 'arched', long: true, hair: '#4a3226', arms: [[[-10, -76], [-26, -58], [-28, -76]], [[10, -76], [26, -60], [30, -80]]] }), K.dots([[-2, -70], [3, -54], [-3, -38], [3, -22]], C.ink, 4)), { rot: 14 })] },

  { id: 'global-power.navy-slave-ships',
    alt: 'A white-sailed navy ship flying a flag with a red cross stands across the path of a dark ship that has lowered its sails. In front of the rising sun hangs a heavy iron chain, snapped in the middle, with its last links falling into the sea.',
    look: 'The Royal Navy bars the slave ship’s way, and the chain breaks.',
    draw: () => [K.sky('#e88a4a', '#fbe3a6', { to: 190, steps: 5 }), c(206, 188, 66, '#fff1c2'), box(0, 186, 400, 114, '#1f6273'), K.foam([[150, 200, 110], [168, 214, 74], [180, 228, 50]], '#fff1c2', 4, .7), 
      // slaver, sails furled
      at(76, 212, .92, s('M-34-20V-104M6-20V-124M42-20V-96M56-24L88-46M-54-82H-12M-18-98H32M26-76H60', '#221a22', 4), s('M-52-77H-14M-14-92H28M28-71H58', '#6b5a58', 8), form('M-66-40L-44-36V-24H36L48-34 70-32C64-12 58 0 48 4H-46C-58-4-64-22-66-40Z', '#2c2026', 'M-80-12H80V10H-80Z')),
      // navy
      K.galleon(288, 226, 1.42, { hull: '#1c2a3e', sail: C.white, flag: C.red, flip: true }), range(6, i => box(238 + i * 17, 204, 8, 8, C.goldLt)), s('M356 196V120', C.brownDk, 4), F.crossFlag(356, 118, 42),
      K.foam([[190, 236, 60], [330, 240, 60], [20, 222, 50], [104, 220, 40], [30, 270, 60], [300, 276, 60]], C.sky, 3, .6),
      // chain
      [[-6, 26, 24], [30, 45, 30], [68, 61, 20], [107, 72, 14], [146, 78, 6]].map(([x, y, r], i) => [x, y, r, i]).concat([[406, 26, -24, 0], [370, 45, -30, 1], [332, 61, -20, 2], [293, 72, -14, 3]]).map(([x, y, r, i]) => at(x, y, 1, i % 2 ? s('M-22 0H22', '#39454d', 13) + s('M-20-3H20', '#8d9aa1', 4) : s('M-16-13H16A13 13 0 0 1 16 13H-16A13 13 0 0 1-16-13Z', '#39454d', 11) + s('M-16-15H16', '#8d9aa1', 4), { rot: r })),
      at(252, 100, 1, s('M12-14H-14A13 13 0 0 0-14 12H-4', '#39454d', 11), { rot: -34 }), at(180, 108, 1, s('M-12-14H14A13 13 0 0 1 14 12H4', '#39454d', 11), { rot: 44 }), s('M212 74L208 58M196 78L184 64M228 80L240 66', C.white, 4)] },

  { id: 'global-power.pankhurst-franchise-league',
    alt: 'A woman’s hand in a lace cuff, with a very large gold wedding ring, pushes a voting paper into a wooden ballot box. The box stands on the steps of a small Victorian town hall with a clock tower.',
    look: 'A wedding ring for married women, and a town hall for local elections.',
    draw: () => [K.sky('#8fc1c9', '#f3ead0', { to: 220, steps: 4 }), K.cloud(60, 60, .8, C.white), K.cloud(352, 44, .7, C.white),
      // town hall
      at(136, 236, 1, form('M-112 0V-96H112V0Z', '#b9583c', 'M40-100H120V4H40Z'), p('M-120-96H120V-106H-120Z', C.cream), p('M-112-106L-96-130H96L112-106Z', '#4a5a66'), form('M-26-96V-186H26V-96Z', '#c86a48', 'M6-190H30V-90H6Z'), p('M-32-186H32V-194H-32Z', C.cream), p('M-28-194L0-232 28-194Z', '#4a5a66'), F.dial(0, -160, 19, 300, 60), 
        K.repeat([[-88, -20], [-54, -20], [54, -20], [88, -20]], [p(L.pointed(-11, -56, 22, 56), C.cream), p(L.pointed(-7, -49, 14, 45), '#26404f')]), p(L.pointed(-24, -78, 48, 78), C.cream), p(L.pointed(-17, -66, 34, 66), '#4a2a1c')),
      box(0, 234, 400, 66, '#c9b48c'), box(0, 234, 400, 8, '#e4d3ad'), s('M0 262H400', '#a8926a', 3),
      e(236, 288, 86, 8, C.ink, 'opacity=".25"'), form('M160 196H312V286H160Z', '#7a4627', 'M266 190H330V290H266Z'), form('M152 184H320V200H152Z', '#9a5f38', 'M266 180H330V204H266Z'), box(212, 188, 68, 6, C.ink), s('M172 210H300V274H172Z', '#5c321c', 3), p('M228 232h16l-3 22h-10Z', C.goldDk), c(236, 230, 8, C.goldDk), c(236, 230, 3, C.ink),
      at(246, 158, 1, box(-28, -76, 56, 109, C.white), s('M-17-14H17M-17-5H8', C.stone, 4), s('M-10 5L10 25M10 5L-10 25', C.ink, 5)),
      // hand
      p('M400 6L330 40 352 104 400 92Z', C.plum), K.ruff(338, 74, 16, 36, 12, C.white, C.stone), at(332, 78, 1.55, K.hand('open'), { rot: 166, flip: false }),
      s('M283 78C288 84 288 94 282 100', C.goldDk, 13), s('M283 78C288 84 288 94 282 100', C.gold, 9), s('M283 80Q286 84 286 88', C.goldLt, 4)] },

  { id: 'world-wars.churchill-life',
    alt: 'A hat stand holds three hats: a soldier’s sand-coloured sun helmet, a reporter’s brown hat with a card in its band, and a politician’s black hat with a blue ribbon. A typewriter stands on a desk beside it. Through the window a flag flies at half-mast over Parliament.',
    look: 'Three hats for one life: soldier, journalist and Conservative MP. The flag at half-mast is for his state funeral.',
    draw: () => [box(0, 0, 400, 300, '#7a2f33'), range(9, i => box(i * 48, 0, 22, 236, '#6b272c')), box(0, 236, 400, 64, '#4a2a1e'), box(0, 228, 400, 10, '#a86a3c'),
      // window
      box(212, 22, 166, 158, C.cream), clip('M222 32H368V170H222Z', K.sky('#8f9fb5', '#f0d3b0', { to: 170, steps: 4 }), at(286, 172, .8, G.westminster(0, 0, 1, { stone: '#7b6f86', dark: '#4e4560', roof: '#4e4560', lit: '#f0d3b0' })), s('M338 172V40', C.ink, 4), c(338, 40, 4, C.gold), F.unionFlag(290, 78, 46)), s('M295 32V170M222 100H368', C.cream, 6), box(204, 178, 182, 10, '#d9c493'),
      // stand
      s('M108 288V34', '#2c1812', 11), s('M108 262L74 294M108 262L142 294', '#2c1812', 9), s('M108 74C84 74 66 72 62 58M108 74C132 74 152 72 156 58M108 150C132 150 146 146 150 134', '#2c1812', 8), 
      // sun helmet
      at(60, 66, 1.2, form('M-26-6C-28-44 28-44 26-6Z', '#d9c08a', 'M6-50H40V4H8Z'), form('M-42 6C-34-12 34-12 42 6C22-2-22-2-42 6Z', '#c7aa6e', 'M8-20H50V10H8Z'), s('M-27-7Q0-15 27-7', '#8a6a3a', 6), c(0, -36, 4, C.gold)),
      // reporter
      at(158, 62, 1.15, form('M-24-6L-20-34Q-8-44 0-36Q8-44 20-34L24-6Z', '#8a5a34', 'M6-50H40V4H8Z'), form('M-44-6Q0-18 44-6Q30 8 0 6Q-30 8-44-6Z', '#7a4c2a', 'M8-20H50V10H8Z'), s('M-24-10Q0-16 24-10', '#3f2618', 8), at(16, -20, 1, box(-8, -13, 16, 20, C.white), s('M-4-7H4M-4-1H4', C.ink, 2), { rot: 14 })),
      // homburg
      at(160, 140, 1.15, form('M-24-6L-21-34Q-8-46 0-36Q8-46 21-34L24-6Z', '#171b24', 'M6-50H40V4H8Z', '#000000', .4), p('M-42-12Q-30-2 0-4Q30-2 42-12Q38 8 0 7Q-38 8-42-12Z', '#0f1219'), s('M-24-9Q0-4 24-9', '#2f6fc0', 7)),
      // desk and typewriter
      form('M196 244H400V258H196Z', '#8a5230', 'M0 252H400V260H0Z'), box(208, 258, 14, 42, '#6b3c22'), box(376, 258, 14, 42, '#6b3c22'), box(262, 170, 62, 44, C.white), s('M272 180H314M272 190H306', C.stoneDk, 3), form('M246 206H340L352 244H234Z', '#26323b', 'M306 200H360V250H312Z'), box(240, 200, 106, 11, '#3f4e58'), c(238, 205, 7, C.ink), c(348, 205, 7, C.ink), K.dots(range(18, i => [262 + (i % 6) * 13 + (i / 6 | 0) * 2 - 2, 221 + (i / 6 | 0) * 8]), C.cream, 6),
      p('M356 240H392L386 244H362Z', C.stone), s('M364 236L392 230', '#7a4a2b', 7), c(393, 230, 3, C.orange)] },

  { id: 'since-1945.postwar-rebuilding',
    alt: 'Two workers build a new brick wall in front of bombed, roofless houses. One wears a green scarf and carries bricks on his shoulder; the other lays a brick. A battered suitcase with a shamrock on it stands beside them. Pinned to a drawing board is a blue plan of a bomb with an atom’s rings.',
    look: 'The suitcase with a shamrock has come from Ireland to help rebuild. The plan on the board is Britain’s own atomic bomb.',
    draw: () => [K.sky('#a9cfd4', '#f8e2b4', { to: 220, steps: 4 }), c(196, 74, 30, '#fff3cf'),
      p('M0 236V84L18 96 26 76 48 104 60 92 74 130 92 136 96 236Z', '#8d8f98'), p('M14 128h18v28h-18ZM52 132h18v28h-18ZM14 178h18v28h-18ZM52 178h18v28h-18Z', '#f8e2b4'), p('M304 236V120L322 110 330 128 348 100 366 112 380 88 400 96V236Z', '#a2a0a4'), p('M340 144h16v26h-16ZM374 144h16v26h-16Z', '#f8e2b4'),
      box(0, 232, 400, 68, '#b08a5c'), p('M0 246C30 226 70 232 92 252H0Z', '#7c6a62'), 
      // new wall
      form('M96 262V196H128V176H160V156H214V262Z', '#c65a3c', 'M190 150H220V270H190Z'), K.brick(96, 156, 118, 106, 11, 4, '#f3d9b4', 2.4), p('M90 150H160V155H128V175H95V195H90Z', '#f8e2b4', 'opacity="0"'),
      // layer
      K.person(76, 284, 148, { dress: 'tunic', c: '#3f78ab', c2: '#1f3158', legs: '#2c3d52', hat: 'cap', hatC: C.brown, skin: C.skin, arms: [[[8, -76], [24, -66], [38, -78]], [[8, -72], [22, -54], [34, -62]]] }), at(138, 164, 1, box(-14, -8, 28, 14, '#d9714e'), box(-14, 4, 28, 4, C.cream)), p('M124 186L148 178 144 194Z', C.stone),
      // carrier
      K.person(262, 288, 156, { dress: 'tunic', c: '#e6d2a8', c2: C.brownDk, legs: '#5a4636', hair: '#b5582a', arms: [[[-10, -76], [-24, -64], [-22, -84]]], flip: false }), s('M250 158Q262 168 274 158M270 162L280 190', C.green, 10), s('M226 206V132', C.brownDk, 6), p('M200 134L248 134 254 126 206 124Z', C.brownDk), range(6, i => box(206 + (i % 3) * 15, 112 - (i / 3 | 0) * 11, 14, 10, i % 2 ? '#c65a3c' : '#d9714e')),
      // suitcase
      s('M174 252Q188 236 202 252', C.brownDk, 5), form('M150 252H228V296H150Z', '#a5642f', 'M196 248H232V300H196Z'), box(162, 252, 7, 44, '#6b3c1c'), box(210, 252, 7, 44, '#6b3c1c'), s('M189 276Q190 286 195 291', '#7fd08a', 4), K.repeat([[189, 275, 1], [189, 275, 1, ' rotate(120)'], [189, 275, 1, ' rotate(240)']], p('M0 0C-4-5-10-8-9-14C-8-20-2-20 0-16C2-20 8-20 9-14C10-8 4-5 0 0Z', '#7fd08a')),
      // drawing board
      s('M318 296L334 200M392 296L376 200', C.brownDk, 6), form('M306 160H398V250H306Z', '#d9b27a', 'M306 244H400V252H306Z'), box(313, 167, 78, 74, '#22569c'), at(352, 204, 1, s('M-20 0A20 10 0 1 0 20 0A20 10 0 1 0-20 0', '#fff', 0), form('M-8-20C-14-6-12 10 0 20C12 10 14-6 8-20L14-32H-14Z', '#dbe9f5', 'M2-40H20V24H2Z', '#22569c', .4), at(0, 0, 1, range(3, i => e(0, 0, 32, 10, 'none', `stroke="#ffd94a" stroke-width="3" transform="rotate(${i * 60})"`))))] },

  { id: 'since-1945.thatcher-career',
    alt: 'Two armchairs stand side by side by a window, with two steaming cups between them. On the blue one lies a square black handbag; on the other hangs a cowboy hat. Outside, a red-walled palace with onion domes is thawing: snow slides off, icicles drip and the sun breaks through.',
    look: 'Her handbag beside Reagan’s cowboy hat, side by side, as the Cold War melts over the Soviet Union.',
    draw: () => { const dome = (x, y, k, a, b) => at(x, y, k, box(-13, -4, 26, 60, '#c4543c'), clip('M-13 0C-30-18-16-38 0-58C16-38 30-18 13 0Z', box(-30, -60, 60, 62, a), range(4, i => p(`M${-40 + i * 20} 4L${-20 + i * 20}-60h9L${-29 + i * 20} 4Z`, b))), p('M-14-34C-10-46-4-50 0-58C4-50 12-46 15-32C10-26 8-36 2-30C-4-24-8-36-14-34Z', C.white), s('M0-58V-72', C.gold, 3));
      return [box(0, 0, 400, 300, '#2f4a5e'), box(54, 8, 292, 180, C.cream), clip('M66 20H334V178H66Z', K.sky('#7fb4d3', '#fbe6b8', { to: 178, steps: 4 }), K.rays(292, 56, 14, '#fff6d8', { r: 260, opacity: .45 }), c(292, 56, 24, '#ffe28a'), form('M96 178V120H262V178Z', '#c4543c', 'M200 100H270V180H200Z'), range(9, i => box(98 + i * 19, 110, 11, 12, '#c4543c')), dome(130, 100, .95, '#3f8c98', '#f0dfb8'), dome(182, 82, 1.2, '#e5a52f', '#4f7f53'), dome(232, 104, .9, '#3f78ab', '#fffaf0'), p('M60 178C100 156 150 170 200 164C260 158 300 170 340 162V180H60Z', C.white), p('M150 178C170 168 210 170 236 178Z', '#7fc3d3')), s('M200 20V178M66 98H334', C.cream, 7),
      p(`M54 18H346V26${range(18, i => `L${342 - i * 16} ${26 + [18, 8, 26, 12, 20, 6][i % 6]}L${334 - i * 16} 26`).join('')}H54Z`, '#d9f0f5'), K.dots([[310, 62], [214, 60], [118, 64], [246, 50], [150, 48], [86, 56]], '#d9f0f5', 6),
      box(0, 236, 400, 64, '#7d4a33'), e(200, 284, 180, 14, C.ink, 'opacity=".25"'), V.armchair(100, 286, 1.050, '#2f6fc0'), V.armchair(300, 286, 1.050, '#a8703c'),
      box(172, 234, 56, 7, C.brownDk), s('M200 240V282M184 284H216', C.brownDk, 6), K.repeat([[186, 234], [214, 234]], [form('M-9-14H9L6 0H-6Z', C.white, 'M2-20H14V4H2Z'), s('M8-12Q15-10 8-4', C.white, 3)]), s('M186 212q-5-6 0-12t0-12M214 212q-5-6 0-12t0-12', C.white, 3, 'opacity=".7"'),
      // handbag
      at(100, 236, 1, s('M-20-32C-20-66 20-66 20-32', C.ink, 7), form('M-34-36H34L38 4H-38Z', '#1a1f2a', 'M10-40H50V10H14Z', '#000000', .5), s('M-34-20Q0-8 34-20', '#4a5262', 3), box(-7, -20, 14, 12, C.gold)),
      // cowboy hat
      at(300, 228, 1.25, form('M-20-4L-18-34Q-8-44 0-34Q8-44 18-34L20-4Z', '#e6cfa0', 'M4-50H30V4H6Z'), form('M-46-16C-34 2-16-2 0-2C16-2 34 2 46-16C46 6 24 10 0 10C-24 10-46 6-46-16Z', '#d9bd86', 'M6-20H50V14H6Z'), s('M-20-7Q0-3 20-7', C.brown, 6))]; } },

  { id: 'arts.country-houses', cue: 'Grand house, many windows',
    alt: 'A tall, perfectly even stone mansion with six square towers glows in evening light. Rows of enormous windows cover almost the whole front. Sheep and a deer graze by open gates, while a ruined castle crumbles on a distant hill.',
    look: 'Peace in the countryside: the old castle falls to ruin, the gates stand open, and the new house has great windows in place of thick walls.',
    draw: () => [K.sky('#f0a860', '#fdeac0', { to: 210, steps: 5 }), K.cloud(66, 48, .7, '#fff3d6'), K.cloud(346, 64, .6, '#fff3d6'), K.land([[0, 176], [70, 150], [150, 176], [260, 172], [340, 156], [400, 172]], '#8fa56a'),
      at(48, 162, 1, p('M-26 0V-30L-20-26-16-38-8-34V-14L4-10 8-24 14-20 18-40 24-34 28 0Z', '#8a8290')), K.land([[0, 214], [200, 196], [400, 214]], '#6d9a55'),
      at(212, 220, 1, form('M-122 0V-108H122V0Z', '#e2bd80', 'M70-120H130V4H70Z', '#7a4a2b', .3), box(-126, -112, 252, 6, '#f3d9a4'),
        [-100, 0, 100].map((x, i) => form(`M${x - 26} 0V-150H${x + 26}V0Z`, '#eccb91', `M${x + 14}-160H${x + 30}V4H${x + 14}Z`, '#7a4a2b', .35) + box(x - 29, -154, 58, 6, '#f8e4b8') + s(`M${x - 24}-154v-10M${x - 8}-154v-14M${x + 8}-154v-14M${x + 24}-154v-10`, '#f3d9a4', 5)),
        [[-100, 1], [0, 1], [100, 1]].map(([x]) => [[-144, 32], [-104, 44], [-52, 42]].map(([y, h]) => tall(x - 19, y, 38, h, '#5fa3b5') + p(`M${x - 19} ${y + h}V${y + h * .4}L${x + 6} ${y}H${x + 19}Z`, '#ffe9a6', 'opacity=".75"'))),
        [-66, -40, 40, 66].map(x => [[-100, 40], [-50, 38]].map(([y, h]) => tall(x - 10, y, 20, h, '#5fa3b5') + p(`M${x - 10} ${y + h}V${y + h * .4}L${x + 4} ${y}H${x + 10}Z`, '#ffe9a6', 'opacity=".75"'))), box(-9, -24, 18, 24, '#5c3420')),
      p('M196 220H228L280 300H140Z', '#f0dcae'), K.land([[0, 236], [60, 232], [130, 252], [150, 300]], '#4f8246'), p('M400 236C340 230 300 250 274 300H400Z', '#4f8246'),
      [[132, 1], [292, -1]].map(([x, d]) => form(`M${x - 10} 290V222H${x + 10}V290Z`, '#d9b27a', `M${x + 2} 210H${x + 12}V292H${x + 2}Z`) + c(x, 214, 9, '#eccb91') + s(`M${x - d * 12} 286V240Q${x - d * 34} 236 ${x - d * 54} 222V276ZM${x - d * 26} 282V238M${x - d * 40} 280V232`, C.ink, 3.500)),
      L.sheep(48, 270, 1.1), L.sheep(92, 252, .8, { flip: true }), at(342, 268, 1.1, s('M-14-16V0M-9-16V0M10-16V0M15-16V0', '#8a5230', 3), form('M-18-26H14L22-44 30-42 22-14H-16Z', '#a8683a', 'M-20-18H30V-10H-20Z'), p('M20-52L36-46 34-40 22-40Z', '#a8683a'), s('M24-50C18-60 20-66 26-70M22-60L14-64M28-50C30-60 36-62 40-68M32-60L40-58', '#6b4027', 2.5))] },

  { id: 'arts.first-lines', cue: 'Five opening lines',
    alt: 'Five long bookmarks hang side by side over an open book. On them are a single white cloud over daffodils, a burning orange tiger, a woman in a dark gown under the stars, a branch of blossom over white cliffs, and a tolling bell above red poppies.',
    look: 'Five bookmarks, five first lines: Wordsworth’s lonely cloud, Blake’s burning tyger, Byron’s beauty in the night, Browning’s England in blossom and Owen’s bells for the war dead.',
    draw: () => { const d = 'M-34 0H34V208L0 190-34 208Z', mark = (x, y, ...kids) => at(x, y, 1, p(d, C.ink, 'opacity=".25" transform="translate(5 6)"'), clip(d, ...kids), s('M0 0V-30', C.gold, 4), c(0, 6, 4, C.paper));
      return [box(0, 0, 400, 300, '#6b2f45'), range(6, i => box(i * 72, 0, 34, 300, '#743650')), p('M28 196H372V300H28Z', C.redDk), p('M36 204Q120 190 200 214V296Q120 274 36 290Z', C.paper), p('M364 204Q280 190 200 214V296Q280 274 364 290Z', C.cream), s('M60 262Q120 254 180 268M60 244Q120 236 180 250M220 268Q280 254 340 262M220 250Q280 236 340 244', C.stone, 4),
      mark(42, 22, at(-40, 0, 1, K.sky('#6fb3d9', '#d6eef0', { to: 200 })), K.cloud(2, 74, .52, C.white), p('M-40 130Q0 108 40 126V210H-40Z', '#5f9a4a'), K.repeat([[-22, 142, .26], [4, 136, .24], [24, 148, .26], [-10, 164, .3], [16, 172, .28], [-28, 184, .3], [28, 194, .26]], [p(range(6, i => { const q = (d, a) => `${d * Math.cos(a)} ${d * Math.sin(a)}`, a = i * Math.PI / 3; return `M0 0L${q(34, a - .4)} ${q(50, a)} ${q(34, a + .4)}Z`; }).join(''), '#ffd94a'), c(0, 0, 18, C.orange), c(0, 0, 9, '#a84e18')])),
      mark(121, 14, box(-40, 0, 80, 210, '#14183a'), K.repeat([[-20, 204, .9], [18, 206, 1.1], [0, 190, 1.2], [0, 96, .8]], B.fire(0, 0, 1)), at(0, 104, .56, M.tigerFace())),
      mark(200, 22, box(-40, 0, 80, 210, '#232a66'), K.dots([[-22, 26], [14, 34], [-6, 50], [26, 62], [-26, 74], [24, 100], [-24, 116]], '#fff6d8', 5), F.crescent(16, 24, 9), form('M-8 84H8C12 100 10 112 10 120C22 150 28 180 32 210H-32C-28 180-22 150-10 120C-10 112-12 100-8 84Z', '#0d0f24', 'M4 80H40V212H10Z', '#000000', .4), K.dots([[-4, 126], [6, 142], [-10, 156], [2, 170], [-16, 180], [14, 178]], '#ffe9a6', 4), p('M-7 78H7V88Q0 94-7 88Z', C.skin2), at(0, 64, .36, K.head({ hair: 'long', long: .5, hairC: '#1a1110', skin: C.skin2, dk: C.skin2Dk, eyes: 'down' }))),
      mark(279, 14, at(-40, 0, 1, K.sky('#f6d79a', '#fdf0d0', { to: 200 })), box(-40, 140, 80, 70, '#3f8c98'), p('M-40 96L-6 100 4 112 0 146 6 162H-40Z', C.white), p('M-40 90Q-10 90 6 112L-10 108-40 106Z', '#5f9a4a'), s('M-10 106L-14 160M-26 108V158', '#d3cfc0', 3), s('M40 30C14 34 0 44-22 40M10 38L-2 62', '#6b4a3a', 5), K.repeat([[-22, 40, 1], [-2, 62, 1], [14, 36, 1.1], [32, 48, 1]], [range(5, i => c(8 * Math.cos(i * 1.257), 8 * Math.sin(i * 1.257), 6.500, C.white)), c(0, 0, 4, C.rose)])),
      mark(358, 22, at(-40, 0, 1, K.sky('#59616e', '#c9b39a', { to: 200 })), at(0, 40, 1, s('M-24 0H24M0 0V14', C.ink, 6), form('M-22 62C-14 50-18 14 0 12C18 14 14 50 22 62Z', C.goldDk, 'M4 0H40V70H8Z'), c(0, 66, 6, C.ink), { rot: 14 }), p('M-40 150Q0 136 40 150V210H-40Z', '#4a4034'), s('M-14 200L-14 164M12 204L12 154M-2 206V184', '#4f7f53', 3), K.repeat([[-14, 160, 1], [12, 150, 1.1], [-1, 182, .9]], F.poppy(0, 0, 11)))]; } },

  { id: 'leisure-places.wartime-films',
    alt: 'A packed cinema seen from the back row. A grey warship ploughs through waves on the big screen. The audience, in a steel helmet, a sailor’s cap, an officer’s cap and headscarves, watches from below. Over the stage a golden mask laughs.',
    look: 'Soldiers, sailors and families cheer up at a wartime sea film. The laughing mask is for the great comedies that came later.',
    draw: () => [box(0, 0, 400, 300, '#2a1524'), K.curtain(0, 0, 66, 250, '#a3283a', 4), K.curtain(334, 0, 66, 250, '#a3283a', 4), p('M0 0H400V34Q350 60 300 36Q250 58 200 38Q150 58 100 36Q50 60 0 34Z', '#b93a4a'), s('M0 34Q50 60 100 36Q150 58 200 38Q250 58 300 36Q350 60 400 34', C.gold, 5),
      box(70, 62, 260, 142, '#0f0a12'), clip('M78 70H322V196H78Z', K.sky('#b9c0c0', '#eceade', { to: 170, steps: 4 }), c(268, 104, 20, '#fbfaf0'), K.cloud(116, 104, .6, '#dcdcd2'), p('M78 158C130 150 260 150 322 158V200H78Z', '#7f8a8c'),
        at(204, 160, 1.12, form('M-86-20H76L96-26C90-10 82 2 74 8H-74C-82 0-86-10-86-20Z', '#4c565c', 'M-90-4H100V12H-90Z'), box(-34, -40, 62, 20, '#5d686e'), box(-4, -60, 26, 22, '#6b767c'), p('M-30-40L-28-62H-14L-12-40Z', '#4c565c'), p('M-58-40L-56-56H-44L-42-20H-60Z', '#5d686e'), s('M10-60V-88M0-78H20M10-86L-40-50M10-86L74-26', '#3c454a', 2.500), box(36, -32, 20, 12, '#5d686e'), s('M54-28L80-34M-66-26L-84-32', '#3c454a', 4), K.dots(range(8, i => [-28 + i * 7, -30]), '#eceade', 3), { flip: false }), M.puffs([[150, 92, 9], [138, 84, 11], [122, 80, 9]], '#8b9294'), p('M78 176C100 160 118 182 140 170C164 160 180 184 204 172C230 160 246 182 270 170C290 160 306 176 322 168V200H78Z', '#a9b3b3'), p('M276 162C296 148 312 150 318 160C306 158 296 164 290 172Z', C.white)),
      K.rays(200, 48, 16, C.goldLt, { r: 50, opacity: .3 }), P.mask(200, 40, .86),
      box(0, 236, 400, 64, '#1a0d18'),
      // audience
      [[34, '#5b2a3c'], [100, '#39492f'], [168, '#1f3158'], [234, '#7a4a2b'], [302, '#4a5568'], [368, '#2f5a52']].map(([x, col]) => form(`M${x - 30} 300C${x - 30} 270 ${x - 16} 262 ${x} 262C${x + 16} 262 ${x + 30} 270 ${x + 30} 300Z`, col, `M${x + 6} 250H${x + 34}V302H${x + 8}Z`) + c(x, 244, 17, '#c58d68')),
      form('M14 250C10 214 58 214 54 250Q34 262 14 250Z', '#d06a86', 'M36 200H60V262H38Z'), p('M28 252L34 266 42 252Z', '#d06a86'),
      B.brodie(100, 242, .92), 
      form('M149 236Q148 222 168 222Q188 222 187 236Z', C.white, 'M172 210H190V240H172Z'), box(149, 234, 38, 9, C.navy),
      p('M216 250C210 218 258 218 252 250Q246 258 234 258Q222 258 216 250Z', '#3a2118'), c(234, 226, 9, '#3a2118'),
      form('M280 236Q278 220 302 220Q326 220 324 236Z', '#5d6b80', 'M306 210H330V240H306Z'), box(284, 234, 36, 8, '#2c3646'),
      form('M348 250C344 214 392 214 388 250Q368 262 348 250Z', '#e0b64a', 'M370 200H396V262H372Z'), p('M362 252L368 266 376 252Z', '#e0b64a')] },

  { id: 'leisure-places.classic-actors',
    alt: 'Four men in evening suits, seen from behind, walk up a red carpet towards a glowing cinema. A white spotlight falls on each of them, and a large gold star shines above each head. Crowds with cameras flash on both sides.',
    look: 'Four suits, four spotlights, four stars: Burton, Niven, Olivier and Harrison.',
    draw: () => [K.sky('#141a3d', '#3b2f63', { to: 200, steps: 4 }), 
      form('M96 190V70H304V190Z', '#c98a3a', 'M250 60H310V200H250Z'), box(84, 60, 232, 12, C.goldLt), form('M150 60V18H250V60Z', '#d99b45', 'M224 10H254V64H224Z'), s('M168 26V54M184 26V54M200 26V54M216 26V54M232 26V54', '#8a5220', 5), box(110, 96, 180, 94, '#fdeebb'), box(80, 84, 240, 22, C.redDk), K.dots([...range(16, i => [88 + i * 15, 88]), ...range(16, i => [88 + i * 15, 102])], '#ffe9a0', 5), s('M154 106V190M200 106V190M246 106V190', '#b5731f', 5),
      box(0, 188, 400, 112, '#241a3a'), p('M130 188H270L400 300H0Z', C.red), p('M130 188H140L24 300H0ZM270 188H260L376 300H400Z', C.redDk),
      [0, 1, 2, 3].map(i => { const x = 80 + i * 80; return p(`M${x - 6} 0H${x + 6}L${x + 36} 280H${x - 36}Z`, '#fff6d8', 'opacity=".22"') + e(x, 280, 36, 8, '#ffd9a0', 'opacity=".55"'); }),
      range(4, i => { const x = 80 + i * 80, hair = ['#2a1a14', '#6b4a30', '#3a3436', '#8c8a88'][i], cream = i === 1 ? '#fffaf0' : '#14161f'; return K.person(x, 282, 162, { dress: 'suit', c: cream, c2: cream, armC: cream, legs: '#14161f', hair, back: true, arms: [[[[-9, -78], [-18, -60], [-14, -46]], [[9, -78], [18, -60], [14, -46]]], [[[-9, -78], [-18, -60], [-12, -48]], [[9, -78], [20, -84], [24, -104]]], [[[-9, -78], [-20, -66], [-12, -54]], [[9, -78], [18, -60], [14, -46]]], [[[-9, -78], [-20, -86], [-22, -106]], [[9, -78], [18, -60], [14, -46]]]][i] }); }),
      range(4, i => B.star(80 + i * 80, 98, 17, C.gold) + B.star(80 + i * 80, 97, 9, C.goldLt)),
      [[22, 226], [6, 262], [378, 226], [396, 262]].map(([x, y]) => at(x, y, 1.1, p('M-16 40C-16 14-10 6 0 6C10 6 16 14 16 40Z', '#120d22'), c(0, -4, 10, '#120d22'))), [[36, 206], [364, 210], [30, 250], [374, 250]].map(([x, y], i) => B.star(x, y, i < 2 ? 18 : 12, C.white, 8, .3))] },
];
