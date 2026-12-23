// The rest of "The UK today": places, people, languages, money, homes and faiths. No contrast sets, so no cue and no quiz.
import * as K from '../kit.mjs';
import * as G from '../props/government.mjs';
import * as F from '../props/festivals.mjs';
import * as L from '../props/landmarks.mjs';
import { sideHair } from '../props/sports.mjs';
import { emblem, talker, roll, plinth, church, spiral, beads, rockCastle } from '../props/uk-today.mjs';
const { C, p, s, c, e, box, at, form, curve, range, repeat, clip, mix } = K;
const U = 'uk-today.';
const bust = (col, skin) => p('M-10 0C-10-11-6-14 0-14S10-11 10 0Z', col) + c(0, -19, 6.500, skin);
const crowd = (list, cols) => cols.map(([col, skin], k) => { const l = list.filter((_, i) => i % cols.length === k); return l.length ? repeat(l, bust(col, skin)) : ''; });

/** Plain worker behind a desk, 48 wide, 60 tall, base centre x, y. */
const worker = (x, y, col, skin, hair, woman, hat = '') => at(x, y, 1, woman && p('M-14-46C-19-70 19-70 14-46L17-26H-17Z', hair), p('M-24 0C-24-22-14-28 0-28S24-22 24 0Z', col), p('M-4-36H4V-26L0-20-4-26Z', mix(skin, '#40200f', .25)), c(0, -46, 11.500, skin), p(woman ? 'M-12-44C-13-62 13-62 12-44C8-52 2-54-2-55C-6-52-10-50-12-44Z' : 'M-12-47C-13-61 13-61 12-47C8-53-8-53-12-47Z', hair), hat);

export default [
  { id: U + 'length',
    alt: 'A map of the island of Britain on a yellow sea. A giant walking boot stands beside it, and its long red lace runs from a flag on the northern tip all the way down to a flag at the south-western toe.',
    look: 'One bootlace laid from John O’Groats to Land’s End: 87 red dashes of ten miles each make 870.',
    draw: () => [K.sky('#f3bb45', '#f8dc8c', { steps: 5 }), K.foam([[20, 60, 34], [16, 150, 26], [230, 40, 40], [340, 60, 44], [214, 280, 40], [18, 250, 20]], C.white, 4, .7),
      `<g transform="translate(6 7)" opacity=".25">${p(curve(G.britain(170, 160, 31), true, .7), '#7a4a1c')}</g>`, form(curve(G.britain(170, 160, 31), true, .7), '#3d8a63', 'M150 0H260V300H120C160 200 140 100 150 0Z', C.greenDk, .3),
      s('M262 128C250 70 200 40 160 24C140 14 124 12 115 22', '#7a1f1a', 3),
      p('M115 20C96 30 74 44 82 66C92 86 124 60 126 82C126 104 92 92 96 114C102 136 134 116 142 136C148 156 116 154 124 176C132 194 162 178 168 198C172 220 136 208 126 228C116 248 104 250 92 260C82 268 74 274 67 283', 'none', 'stroke="#fff3cf" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".35"'),
      p('M115 20C96 30 74 44 82 66C92 86 124 60 126 82C126 104 92 92 96 114C102 136 134 116 142 136C148 156 116 154 124 176C132 194 162 178 168 198C172 220 136 208 126 228C116 248 104 250 92 260C82 268 74 274 67 283', 'none', 'stroke="#ff4a35" stroke-width="5" pathLength="87" stroke-dasharray=".62 .38"'),
      s('M115 22V-2M67 284V252', C.brownDk, 4), p('M117 2L142 9 117 17ZM69 252L42 260 69 269Z', C.red),
      // boot
      e(308, 264, 92, 10, '#8a5a1c', 'opacity=".35"'), form('M244 92C262 100 292 98 306 90L312 168C330 184 372 186 384 212C390 228 388 238 386 244H236C232 190 248 150 244 92Z', '#8a4a26', 'M286 80H320L312 168C330 184 372 186 392 214V250H230V226H360C330 214 296 200 292 170Z', '#2a120a', .3),
      p('M232 240H388L386 258H372V264H356V258H340V264H324V258H308V264H278V256H234Z', '#2b1c1a'), form('M238 82C262 74 290 74 312 82L310 100C290 106 262 106 242 100Z', '#e8dcc0', 'M284 70H320V110H284Z'), p('M304 180C330 186 370 190 384 212C360 214 330 206 312 200Z', '#a9643a'),
      s('M262 128L304 122M264 148L308 142M268 168L312 160', '#e2392b', 6), K.dots([[262, 128], [264, 148], [268, 168], [304, 122], [308, 142], [312, 160]], C.goldLt, 8)] },

  { id: U + 'town-country',
    alt: 'A red train crosses a huge empty green landscape. Every window is jammed with faces, while outside there are only fields, one tent, one walker with a rucksack and one angler by a pond.',
    look: 'Nearly everybody is squeezed into the train, which is the town. Outside, room to walk, camp and fish.',
    draw: () => [K.sky('#a8dbe0', '#e4f2d6', { to: 90 }), K.cloud(90, 34, .8, C.white), K.cloud(310, 26, .6, C.white), K.land([[0, 66], [90, 50], [200, 70], [300, 46], [400, 62]], '#9cc56a'), K.land([[0, 100], [120, 76], [240, 104], [400, 78]], '#7db356'), K.land([[0, 130], [140, 124], [260, 116], [400, 138]], '#5f9f49'),
      s('M20 96h30M150 96h26M250 88h34M350 106h26M40 136h30M160 146h24M250 124h20', '#4a8a3c', 3), repeat([[24, 72, .4], [150, 66, .3], [382, 74, .4]], K.oak(0, 0, 1, '#4a8340')),
      F.tent(96, 124, .5, '#f08a2c'), K.person(208, 128, 46, { dress: 'coat', c: '#c8362e', hat: 'cap', hatC: '#24476b', arms: [[[8, -74], [20, -58]]] }), p('M202 92h-7q-7 0-7 8v13h14Z', '#24476b'), s('M218 101V128', C.brownDk, 2.5),
      e(328, 138, 48, 12, '#4fa9bd'), e(328, 136, 42, 8, '#86cfd6'), at(286, 142, .42, p('M-8-40H-2V0H-8ZM4-40H10V0H4Z', C.ink)), K.person(288, 142, 42, { dress: 'coat', c: '#8a6a34', hat: 'wide', hatC: '#5d4a24', arms: [[[8, -74], [22, -64]]] }), s('M294 116L328 96V134', C.brownDk, 2),
      box(0, 262, 400, 38, '#8b7a5c'), s('M0 282H400', '#4a3d33', 6), repeat(range(17, i => [i * 25, 288]), box(-6, 0, 12, 10, '#5f4c3a')),
      form('M-10 166Q-10 156 0 156H352C380 160 396 196 398 256H-10Z', '#d3342c', 'M-10 236H400V260H-10Z', '#5a0f14', .4), box(-10, 156, 366, 8, '#f4e6c8'), box(-10, 230, 404, 5, '#f7d374'),
      p('M4 174H92V226H4ZM100 174H188V226H100ZM196 174H284V226H196ZM292 174H344V226H292Z', '#fbe7ae'), clip('M4 174H92V226H4ZM100 174H188V226H100ZM196 174H284V226H196ZM292 174H344V226H292Z', crowd(range(54, i => [6 + (i % 18) * 19.5 + (i / 18 | 0) % 2 * 10, 205 + (i / 18 | 0) * 14]), [['#2f7f86', C.skin], ['#e37a2b', C.skin2], ['#6d4b86', '#f3cfae'], ['#3f78ab', C.skin3], ['#1f3158', C.skin2], ['#cf5f6a', C.skin], ['#4f7f53', C.skin3]])),
      p('M352 174C366 182 376 200 380 224H352Z', '#a9dbe2'), c(386, 246, 5, C.goldLt), repeat([[30, 266], [66, 266], [226, 266], [262, 266], [340, 266], [374, 266]], c(0, 0, 13, '#27323a') + c(0, 0, 5, '#9fa7a6'))] },

  { id: U + 'capitals',
    alt: 'A great clock with a map of the United Kingdom for a face. Four round badges sit on it: a castle on a rock at the top, a clock tower with two stars at the lower right, a castle with a daffodil at the lower left, and a green-domed hall with a shamrock across the water on the left.',
    look: 'Read it like a clock: Edinburgh at twelve, London at four, with two stars for England and the UK, Cardiff at seven, Belfast across the water at nine.',
    draw: () => { const gb = curve(G.britain(262, 176, 25), true, .7), badge = (x, y, r, col, kid) => [c(x, y, r + 5, C.gold), c(x, y, r, col), clip(`M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0a${r} ${r} 0 0 1 ${-2 * r} 0Z`, kid)]; return [box(0, 0, 400, 300, '#4a2351'), K.rays(200, 150, 24, '#8a4a86', { opacity: .3 }), c(200, 150, 146, C.goldDk), c(200, 150, 140, C.gold), c(200, 150, 128, '#2f8f9c'), 
      s(range(12, i => { const a = i * Math.PI / 6; return `M${200 + 112 * Math.sin(a)} ${150 - 112 * Math.cos(a)}L${200 + 123 * Math.sin(a)} ${150 - 123 * Math.cos(a)}`; }).join(''), C.white, 6),
      form(gb, '#f3e2b4', 'M236 0H340V300H200Z', C.goldDk, .25), p(curve([[136, 142], [150, 134], [168, 140], [172, 158], [160, 166], [146, 164], [134, 160]], true), '#f3e2b4'),
      s('M214 127V90M258 238L296 220M214 238L136 236M176 161L98 160', C.redDk, 3.500), K.dots([[214, 127], [258, 238], [214, 238], [170, 160]], C.red, 12),
      badge(208, 48, 44, '#2a5fa3', [rockCastle(208, 94, .82, { rock: '#1b2b47', roof: '#8fa3b8' })]), badge(330, 212, 54, '#c8322c', [G.bigBen(330, 262, .43, { stone: '#f0cf8a' }), F.star(300, 206, 11, C.white), F.star(360, 206, 11, C.white)]),
      badge(96, 246, 44, '#3d8a53', [K.castle(96, 284, .52, '#f0e3c4', '#24503a'), G.daffodil(96, 266, 15)]),
      badge(62, 150, 44, '#f0ead8', [p('M30 184V158H94V184Z', '#c9d2cc'), p('M52 158V144H72V158ZM28 158V150H38V158ZM86 158V150H96V158Z', '#c9d2cc'), form('M48 145C48 116 76 116 76 145Z', '#3f9a72', 'M64 110H80V150H64Z'), p('M27 151C27 139 39 139 39 151ZM85 151C85 139 97 139 97 151Z', '#3f9a72'), s('M62 122V112', '#3f9a72', 3), s('M36 164V180M46 164V180M78 164V180M88 164V180', '#7b8c86', 3), emblem.shamrock(62, 172, 13)])]; } },

  { id: U + 'cities-celtic',
    alt: 'Two bead necklaces. The upper one, on red, has a daffodil clasp and three glass beads: a swan on the sea, a castle and a ship in a new harbour. The lower one, on blue, has a thistle and four beads: a castle on a rock, a shipyard crane, a fruit cake and an oil rig.',
    look: 'Wales, three beads from west to east: Swansea’s swan, Cardiff Castle, Newport’s port. Scotland, four: Edinburgh’s rock, Glasgow’s crane, Dundee cake, Aberdeen’s oil rig.',
    draw: () => { const bead = (x, y, r, bg, sea, kid) => [c(x, y, r + 5, C.white), clip(`M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0a${r} ${r} 0 0 1 ${-2 * r} 0Z`, box(x - r, y - r, 2 * r, 2 * r, bg), box(x - r, y + r * .45, 2 * r, r, sea), kid), s(`M${x - r * .75} ${y - r * .3}A${r * .82} ${r * .82} 0 0 1 ${x - r * .25} ${y - r * .76}`, C.white, 5, 'opacity=".8"')]; return [
      box(0, 0, 400, 152, '#c8322f'), box(0, 148, 400, 152, '#235a9c'), K.rays(200, -40, 20, '#e8604a', { opacity: .35, r: 192 }), K.rays(200, 340, 20, '#4a86c8', { opacity: .35, r: 192 }),
      s('M-6 18C100 100 300 100 406 18', C.goldLt, 4), s('M-6 172C100 252 300 252 406 172', C.goldLt, 4), K.dots([[14, 34], [32, 46], [368, 46], [386, 34], [12, 186], [388, 186]], C.gold, 13),
      bead(92, 72, 42, '#f8d9a0', '#2f8fa3', [at(5, 2, 1, form('M66 92C64 78 80 72 92 74C104 66 116 70 122 80C118 94 106 100 88 100C74 100 68 98 66 92Z', C.white, 'M60 90H130V110H60Z', '#6b8796', .3), s('M72 88C58 74 76 64 72 54C70 46 60 48 58 56', C.white, 8), p('M60 52L46 60 58 62Z', C.orange), c(65, 53, 1.8, C.ink))]),
      bead(200, 92, 42, '#fbe7ae', '#5a9a4c', K.castle(200, 118, .5, '#8f8a86', '#33282a')),
      bead(308, 72, 42, '#bfe3e6', '#2f8fa3', [p('M330 60H352V120H330Z', '#a9743f'), s('M332 60V110M342 60V110', '#7a4a2b', 3), form('M272 82H330L322 100H282Z', '#1f3158', 'M270 94H330V102H270Z'), box(284, 72, 30, 10, C.white), form('M290 52H300V72H290ZM304 52H314V72H304Z', '#e8622b', 'M296 40H300V72H296ZM310 40H314V72H310Z'), F.star(340, 48, 7, C.goldLt)]),
      bead(62, 212, 36, '#f6b76a', '#3d6b45', rockCastle(62, 246, .66)),
      bead(154, 232, 36, '#cfe4ea', '#4f86a0', [s('M156 262V206M168 262V206M156 256L168 242 156 228 168 214', '#d3342c', 3.500), p('M122 200H186V209H122Z', '#d3342c'), p('M176 200H190V218H176Z', '#7a1f1a'), s('M130 208V228', C.ink, 2.500), box(124, 228, 13, 10, C.gold)]),
      bead(246, 232, 36, '#f3c6cf', '#f4ead6', [form('M218 252V226Q246 214 274 226V252Q246 262 218 252Z', '#9a5a26', 'M254 210H280V262H254Z'), e(246, 226, 28, 9, '#c98440'), repeat([[230, 226], [240, 221.500], [252, 221.500], [262, 226], [252, 230], [240, 230], [246, 226]], e(0, 0, 3.800, 2.200, '#fbe7c4'))]),
      bead(338, 212, 36, '#f8cf7a', '#1f5f7a', [s('M322 244L326 214M354 244L350 214M322 236L352 222M354 236L324 222', C.ink, 3), box(312, 204, 52, 10, '#e0a22b'), box(316, 194, 14, 10, C.white), s('M340 204L346 174 352 204M342 194H350', C.ink, 2.500), s('M364 206L374 198', C.ink, 3), F.flame(375, 199, 14)]),
      G.daffodil(200, 22, 22), emblem.thistle(200, 176, 24, '#e39be6', '#7fc48a')]; } },

  { id: U + 'cities-england',
    alt: 'England seen from above on a dark night, with a clock tower in the south-east and eleven lit houses: one red house in the far north-east, five yellow in a cluster below it, two pink across the middle and three green along the south and west.',
    look: 'Count down the map, 1, 5, 2, 3: Newcastle; the northern five; Birmingham and Norwich; then Bristol, Southampton and Plymouth.',
    draw: () => { const X = lon => 252 + lon * 34, Y = lat => 88 - (lat - 54) * 52, pts = l => l.map(([a, b]) => [Math.round(X(a)), Math.round(Y(b))]), H = (col, list) => repeat(pts(list).map(([x, y]) => [x, y]), [c(0, -6, 21, col, 'opacity=".35"'), p('M-12 6V-9L0-21 12-9V6Z', col), p('M-16-6L0-23 16-6 12-4 0-16-12-4Z', C.white), box(-3.5, -5, 7, 11, '#2b2350')]);
      return [K.sky('#141a3c', '#2a2f66', { steps: 4 }), K.dots([[20, 30], [46, 74], [350, 40], [384, 90], [376, 20], [330, 90], [24, 130], [310, 24]], '#cfd6ff', 3), c(350, 58, 22, '#f8e7b0'), c(341, 52, 20, '#1a2047'),
      p(curve(pts([[-2, 55.8], [-1.5, 55], [-4, 58], [-9, 58], [-6, 55], [-3.1, 54.95]]), true, .5), '#3d4a8c'), p(curve(pts([[-2.7, 51.6], [-3.2, 51.4], [-4.2, 51.6], [-5.2, 51.8], [-4.1, 52.4], [-4.5, 52.85], [-4.4, 53.4], [-3.1, 53.35], [-3, 52.4]]), true, .7), '#3d4a8c'),
      form(curve(pts([[-2, 55.8], [-1.5, 55], [-1.1, 54.6], [-.1, 54], [.2, 53.4], [.3, 52.9], [1.3, 52.9], [1.7, 52.6], [1.4, 51.9], [.5, 51.5], [1.4, 51.3], [1, 50.9], [0, 50.75], [-1.3, 50.75], [-2, 50.6], [-3, 50.7], [-3.6, 50.25], [-4.2, 50.35], [-5.6, 50], [-4.9, 50.6], [-4.2, 51.1], [-3, 51.2], [-2.7, 51.6], [-3.1, 52.5], [-3, 53.2], [-3.1, 53.35], [-3, 53.8], [-2.8, 54.1], [-3.6, 54.5], [-3.1, 54.95]]), true, .7), '#7f73c4', 'M230 0H400V300H190Z', '#1a1440', .3),
      K.foam([[24, 180, 50], [330, 180, 44], [300, 262, 60], [40, 240, 30], [330, 130, 30]], '#7f88d0', 3, .5),
      G.bigBen(X(-.1), Y(51.35), .26, { stone: '#f7e3b0' }), H('#ff6b57', [[-1.65, 55]]), H('#ffd24a', [[-2.15, 54.12], [-1.05, 54.12], [-3.05, 53.5], [-2.05, 53.4], [-1.02, 53.42]]), H('#ff9ac0', [[-1.95, 52.4], [1.1, 52.55]]), H('#5fd39a', [[-2.5, 51.4], [-1.4, 50.95], [-4.1, 50.45]])]; } },

  { id: U + 'ageing',
    alt: 'A towering pink birthday cake in five tiers bristles with 85 lit candles. An old lady with white hair has climbed a ladder beside it to add one more.',
    look: 'Five tiers hold 9, 13, 17, 21 and 25 candles, 85 in all, and she is still adding: record numbers now reach 85 and over.',
    draw: () => { const n = [9, 13, 17, 21, 25], y = [104, 144, 184, 224, 264]; return [K.sky('#1f7a80', '#6fc2b4', { steps: 5 }), K.rays(160, 90, 22, '#c8f0d8', { opacity: .16 }), box(0, 284, 400, 16, '#17555e'), e(160, 286, 160, 10, '#0f3d46', 'opacity=".5"'),
      n.map((k, i) => { const w = k * 11 + 16; return [form(`M${160 - w / 2} ${y[i]}H${160 + w / 2}V${y[i] + (i < 4 ? 42 : 22)}H${160 - w / 2}Z`, i % 2 ? '#f7b6c6' : '#ec7f9d', `M${160 + w * .16} 0H400V300H${160 + w * .16}Z`, '#7a1f4a', .25), p(`M${160 - w / 2 - 1} ${y[i]}` + 'q0 9 5.500 9t5.500-9'.repeat(Math.round((w + 2) / 11)) + 'Z', C.white)]; }),
      [[12, '#fffaf0', 4.500, 10], [18, '#ffb43a', 7.500], [20, '#fff0a8', 4]].map(([up, col, w, down]) => beads(n.map((k, i) => [160 - (k - 1) * 5.5, y[i] - up, k]), 11, col, w, down)),
      s('M306 288L286 116M346 288L326 116M289 140H329M292 166H332M295 192H335M298 218H338M302 244H342M305 270H345', '#7a4a2b', 7),
      K.person(312, 190, 128, { dress: 'gown', c: '#7a4b9a', c2: '#e9d6f2', hair: C.white, arms: [[[-8, -76], [-28, -84], [-46, -100]], [[8, -74], [17, -56], [10, -42]]] }), c(312, 63, 8, C.white), s('M305 72h5M314 72h5', C.ink, 2.500), s('M254 60V40', C.white, 6), F.flame(254, 38, 18, '#ffb43a', '#fff0a8')]; } },

  { id: U + 'english-accents',
    alt: 'Four people in a bakery all talk about the same big floury bread roll. Each speech bubble has a different colour and a different line in it: a zigzag, a soft wave, loops and square steps.',
    look: 'One bread roll, four voices: a bap, a barm, a cob or a bun. Same language, very different sound.',
    draw: () => [box(0, 0, 400, 300, '#f2a541'), K.rays(200, 200, 22, '#ffd27a', { opacity: .4 }), box(0, 250, 400, 50, '#8a4a26'), box(0, 250, 400, 8, '#b56a34'),
      talker(56, 98, .62, '#3a6ea8', sideHair.short('#6b3a20')), at(344, 98, .62, talker(0, 0, 1, '#4f8a57', sideHair.tail('#2a1a14'), {}, { skin: C.skin3, dk: C.skin3Dk }), { flip: true }),
      talker(48, 222, .78, '#c2412f', sideHair.bun('#c9c3b8'), {}, { skin: '#f3cfae', dk: C.skinDk }), at(352, 222, .78, talker(0, 0, 1, '#6d4b86', sideHair.crop('#241812'), {}, { skin: C.skin2, dk: C.skin2Dk }), { flip: true }),
      K.bubble(146, 52, 92, 62, [84, 108], '#d9ecf7'), K.bubble(254, 52, 92, 62, [316, 108], '#dff0d6'), K.bubble(120, 150, 78, 56, [82, 226], '#fbdcd2'), K.bubble(280, 150, 78, 56, [318, 226], '#e8dcf2'),
      s('M118 60l9-18 9 18 9-18 9 18 9-18 9 18', '#3a6ea8', 5), s('M226 52q7-16 14 0t14 0 14 0 14 0', '#4f8a57', 5), s('M96 156c18 0 16-20 8-20s-8 20 8 20 16-20 8-20-8 20 8 20 16-20 8-20-8 20 12 20', '#c2412f', 4.500), s('M256 158h8v-16h10v16h10v-16h10v16h10', '#6d4b86', 5),
      e(200, 254, 96, 10, '#5a2c18', 'opacity=".5"'), box(118, 244, 164, 10, '#c98a4a'), roll(200, 240, .92)] },

  { id: U + 'welsh',
    alt: 'A red dragon works as a school crossing patrol, holding up a round sign with a daffodil. A big white snail is painted on the road. Beside it a two-part signpost shows a rose with straight strokes on one half and a daffodil with curly scrolls on the other.',
    look: 'The two halves of the sign look nothing alike: Welsh is its own language, taught at school. The painted snail means ARAF, slow.',
    draw: () => [K.sky('#bfe6d2', '#f4f5d8', { to: 170 }), K.land([[0, 120], [80, 86], [170, 116], [270, 78], [400, 110]], '#8fc07a'), K.land([[0, 160], [140, 140], [280, 150], [400, 136]], '#4f9a5a'), p('M0 190H400V300H0Z', '#4a5560'), box(0, 184, 400, 9, '#dcd8c8'),
      s('M66 206V52', '#8b979c', 7), form('M14 28H118V78H14Z', C.white, 'M100 20H120V80H100Z'), form('M14 82H118V132H14Z', '#2f8a4f', 'M100 80H120V134H100Z'), emblem.rose(38, 53, 15), s('M62 44H106M62 54H94M62 64H102', C.ink, 5), G.daffodil(38, 107, 19), s('M62 108c12-20 22 0 11 4s-4-20 12-8 16 4 8-3 14-12 14 8', C.white, 4.500),
      // snail on the road
      at(4, 62, .78, p('M22 278C40 256 60 270 90 270H150C164 262 160 240 176 240C190 240 190 256 182 264C176 276 160 284 140 284H40Z', C.white), c(104, 246, 33, C.white), s('M104 246q8-8 14 2t-12 16-26-14 22-28 34 20', '#4a5560', 6), s('M178 242L172 222M184 242L194 226', C.white, 5)), 
      // dragon with lollipop
      e(258, 268, 100, 10, '#1d2f38', 'opacity=".35"'), s('M298 270V80', C.ink, 10), s('M298 270V80', '#f5d23c', 6), s('M298 250V232M298 212V194M298 100V88', C.ink, 6), c(298, 46, 42, C.ink), c(298, 46, 38, '#f5d23c'), c(298, 46, 30, C.white), emblem.daffodil(298, 46, 26),
      G.dragon(238, 268, 1.08), s('M290 172L305 168M291 181L306 178', '#d1332c', 7),
      K.person(372, 286, 84, { dress: 'coat', c: '#24476b', c2: '#cfe0ee', hair: '#1c1512', skin: C.skin2, legs: C.ink, arms: [[[-8, -74], [-20, -56]]] }), K.person(334, 290, 92, { dress: 'gown', c: '#2f6db0', c2: '#cfe0ee', hair: '#5a3018', long: true, arms: [[[8, -74], [19, -56]], [[-8, -74], [-18, -54]]] }), box(310, 240, 16, 20, C.gold), box(310, 244, 16, 4, C.goldDk)] },

  { id: U + 'gaelic',
    alt: 'A small ferry crosses a narrow sea carrying one enormous speech bubble with a triple spiral in it. A golden harp stands on the green shore it left; purple mountains and a thistle rise on the shore ahead. People on both shores have the same spiral in their own bubbles.',
    look: 'Related languages on both shores: Gaelic in the Highlands and Islands, Irish Gaelic in Northern Ireland, a short ferry ride apart.',
    draw: () => [K.sky('#f3c7a0', '#fbeed0', { to: 190 }), p('M232 190L286 92 312 124 352 58 400 116V200H232Z', '#7b4f96'), p('M286 92L312 124 300 150 278 130ZM352 58L400 116V160L356 110Z', '#9c6fb4'), box(0, 186, 400, 114, '#2f93a0'), K.foam([[120, 210, 40], [240, 222, 30], [150, 288, 50], [250, 270, 40], [118, 258, 24]], '#a6dedb', 3.500),
      p('M0 150C40 140 84 156 98 190C104 230 80 270 96 300H0Z', '#3f9a52'), p('M0 214C30 210 50 240 46 300H0Z', '#2f7d43'), p('M400 150C360 150 318 170 312 200C304 236 330 262 316 300H400Z', '#5c7f4a'), K.dots([[330, 210], [346, 196], [366, 188], [384, 204], [352, 224], [336, 244], [388, 230], [328, 280]], '#c78ad0', 9),
      at(50, 150, 1.85, G.harp(0, 0, 1, '#f5b52e', '#3f9a52')), emblem.thistle(366, 262, 36, '#d58be0', '#8cc27a'),
      K.person(76, 270, 62, { dress: 'coat', c: '#e8622b', hair: '#8a3a1a' }), K.bubble(64, 184, 0, 0, [0, 0], 'none'), K.person(334, 190, 46, { dress: 'coat', c: '#24476b', hair: '#5a3018' }),
      K.bubble(108, 178, 50, 40, [84, 212], C.white), spiral(108, 178, 13, '#2f7d43', 4), K.bubble(306, 118, 48, 38, [328, 146], C.white), spiral(306, 118, 12, '#6b3f8a', 4),
      // ferry
      K.bubble(204, 88, 136, 116, [206, 190], '#4a2a63'), K.bubble(204, 86, 124, 104, [204, 168], '#fff3cf'), spiral(204, 87, 40, '#2f7d43', 9), 
      form('M132 212H282L266 246H150Z', C.white, 'M130 232H290V250H130Z', '#1f3158', 1), s('M136 218H278', '#d3342c', 5), box(156, 194, 92, 18, C.white), K.dots(range(6, i => [166 + i * 14, 203]), '#2f6f86', 7), form('M226 170H244V196H226Z', '#d3342c', 'M237 160H250V200H237Z'), box(226, 170, 18, 6, C.ink), p('M120 246Q136 238 152 246T184 246T216 246T248 246T280 246T300 246V256H120Z', '#2f93a0'), s('M126 248Q138 240 152 247T184 247T216 247T248 247T280 247', C.white, 4)] },

  { id: U + 'currency',
    alt: 'An open shop till. In the top tray lie four banknotes, blue-green, orange, purple and red, each bigger than the last. Below are eight coin cups from a tiny copper coin to a large two-coloured one. The till’s screen shows a hundred copper dots beside one gold coin.',
    look: 'Four notes, £5, £10, £20 and £50; eight coins from 1p to £2, the biggest round one. On the screen, 100 pence make one pound.',
    draw: () => { const hept = r => 'M' + range(7, i => { const a = i * Math.PI * 2 / 7 - Math.PI / 2; return `${r * Math.cos(a)} ${r * Math.sin(a)}`; }).join('L') + 'Z', X = i => 47 + i * 43.700; return [box(0, 0, 400, 300, '#1c6a5c'), K.rays(200, 60, 20, '#3f9a80', { opacity: .35 }),
      form('M70 6H330V96H70Z', '#e9dcc0', 'M70 84H330V98H70Z'), form('M84 16H316V80H84Z', '#173037', 'M84 16H316V20H84Z'), beads(range(5, i => [102, 28 + i * 10, 20]), 6.6, '#ef9a5a', 5), s('M242 48H258M252 41L259 48 252 55', C.white, 4), c(288, 48, 21, '#e0b040'), c(288, 48, 14, '#e6e9ea'), p('M279 55h18l3-14-7 6-5-9-5 9-7-6Z', '#8b979c'),
      form('M8 96H392V300H8Z', '#c9b68f', 'M8 270H392V300H8Z'), box(20, 104, 360, 170, '#5a4632'), box(20, 104, 360, 8, '#3a2b20'),
      [['#4fb3ad', 62, 90], ['#ef8a34', 68, 94], ['#8a5fb0', 74, 98], ['#d3413c', 80, 102]].map(([col, w, h], i) => { const x = 66 + i * 89.500, y = 214; return [form(`M${x - w / 2} ${y - h}H${x + w / 2}V${y}H${x - w / 2}Z`, col, `M${x + w * .22} 0H400V300H${x + w * .22}Z`), box(x - w / 2 + 5, y - h + 6, 7, h - 12, C.white, 'opacity=".45"'), e(x + 6, y - h * .58, 17, 23, C.white, 'opacity=".8"'), p(`M${x - 5} ${y - h * .5}h22l3-15-8 6-6-10-6 10-8-6Z`, mix(col, '#101820', .35))]; }),
      s('M110.500 112V212M200 112V212M289.500 112V212', '#3a2b20', 6), box(20, 212, 360, 62, '#3a2b20'), repeat(range(8, i => [X(i), 243]), e(0, 0, 20.500, 25, '#5a4632')),
      c(X(0), 243, 13, '#b5622f'), c(X(0), 243, 10, '#d98650'), c(X(1), 243, 17, '#b5622f'), c(X(1), 243, 14, '#d98650'), c(X(2), 243, 11.500, '#9aa6ab'), c(X(2), 243, 9, '#dfe6e8'), c(X(3), 243, 16, '#9aa6ab'), c(X(3), 243, 13, '#dfe6e8'),
      at(X(4), 243, 1, p(hept(14.500), '#9aa6ab') + p(hept(11.500), '#dfe6e8')), at(X(5), 243, 1, p(hept(19), '#9aa6ab') + p(hept(15.500), '#dfe6e8')), p(F.star(X(6), 243, 15.500, C.gold, 12, .94).match(/ d="([^"]*)"/)[1], '#dba52e'), c(X(6), 243, 10, '#e6e9ea'), c(X(7), 243, 20, '#dba52e'), c(X(7), 243, 13, '#e6e9ea'),
      box(170, 282, 60, 9, '#8a7550')]; } },

  { id: U + 'scottish-notes',
    alt: 'A shop cashier with one eyebrow raised holds a blue banknote with a big thistle up to a bright lamp. A green banknote with a shamrock waits on the counter, next to a till.',
    look: 'The thistle note and the shamrock note are real money everywhere in the UK, but the shop may still say no.',
    draw: () => [box(0, 0, 400, 300, '#8c2f3b'), s('M0 40H400M0 104H400', '#6e1f2c', 7), repeat([[24, 38], [54, 38], [296, 100], [330, 100], [364, 100], [24, 102], [54, 102]], form('M-11 0V-26Q-11-32-6-34V-42H6V-34Q11-32 11-26V0Z', '#c76a4a', 'M3-50H20V0H3Z') + box(-11, -22, 22, 12, C.cream)),
      p('M150 0H214L330 210H34Z', '#ffe9a6', 'opacity=".28"'), s('M182 0V18', C.ink, 4), p('M150 40C150 8 214 8 214 40Z', '#24333c'), e(182, 40, 32, 8, '#fff6c9'),
      at(290, 176, 1, F.bust(0, 0, 1, { c: '#2f7d74', down: 130, h: { hair: 'bob', hairC: '#3a2218', skin: C.skin2, dk: C.skin2Dk, turn: -1 }, collar: C.white })), s('M268 94Q276 87 286 94', '#3a2218', 4),
      // the note, lit from behind
      at(146, 104, 1, form('M-84-46H84V46H-84Z', '#3f86cc', 'M30-60H90V60H-20Z', '#123a6a', .22), box(-77, -39, 154, 78, 'none', 'stroke="#cfe6fa" stroke-width="3"'), c(-32, 0, 32, '#d8ecfb'), emblem.thistle(-32, -2, 28, '#8a4fa8', '#3d8a53'), s('M16 18Q34-22 52 18M52 18Q62-6 72 6M10 20H72', '#d8ecfb', 5), box(14, -30, 56, 6, '#d8ecfb'), { rot: -8 }),
      F.arm([[254, 202], [228, 208], [218, 160]], '#2f7d74', { w: 30, k: .85, pose: 'grip', cuff: C.white, skin: C.skin2, dk: C.skin2Dk }), F.arm([[336, 212], [352, 238], [368, 206]], '#256860', { w: 26, k: .75, skin: C.skin2, dk: C.skin2Dk, under: true }),
      box(0, 246, 400, 54, '#d9a55c'), box(0, 246, 400, 8, '#f0c583'), at(110, 274, 1, form('M-62-20L58-24 72 14-70 18Z', '#4fa565', 'M30-40H90V40H10Z', '#123a24', .22), p('M-54-14L52-18 63 9-61 12Z', 'none', 'stroke="#d3f0cf" stroke-width="2.500"'), e(-22, -2, 22, 13, '#d9f2d6'), emblem.shamrock(-22, -2, 13), s('M16-8H46M18 2H52', '#d3f0cf', 4))] },

  { id: U + 'women-work',
    alt: 'Two rows of desks, six women in front and six men behind, exactly the same length. The workers wear all sorts of hats: hard hats, chef’s hats, a pilot’s cap. Four of the women and three of the men have a graduation cap by their computer.',
    look: 'Six and six: the two rows are equally long, because women are about half the workforce. Count the graduation caps: four for the women, three for the men.',
    draw: () => { const hard = p('M-13-49C-13-66 13-66 13-49H17V-46H-13Z', '#f7c52e'), chef = p('M-10-52V-62C-20-64-14-78-6-74C-2-82 8-80 9-73C18-74 18-62 10-61V-52Z', C.white), pilot = p('M-14-54C-18-66 18-66 14-54L13-50H-13Z', '#1f3158') + p('M-13-51Q0-46 13-51L14-48Q0-42-14-48Z', C.ink) + c(0, -56, 3, C.gold), wig = p('M-14-38C-18-66 18-66 14-38L10-36 10-48Q0-54-10-48V-36Z', C.white);
      const row = y => [box(20, y, 360, 12, '#fbe9c9'), box(20, y + 12, 360, 6, '#d9a868'), s(`M30 ${y + 16}v42M370 ${y + 16}v42M148 ${y + 16}v42M252 ${y + 16}v42`, '#a86a3a', 7)], laptop = y => repeat(range(6, i => [50 + i * 60, y]), p('M-15 0L-13-18H13L15 0Z', '#5c6b78') + c(0, -9, 2.500, C.white)), cap = (list, y) => repeat(list.map(i => [79 + i * 60, y]), p('M-13-12L0-18 13-12 0-6Z', C.ink) + p('M-7-9L0-6 7-9V0H-7Z', '#3a3550') + s('M10-12V-2', C.gold, 2.500));
      return [box(0, 0, 400, 300, '#f0806a'), box(0, 0, 400, 148, '#e56a5c'), repeat([[40, 14], [120, 14], [200, 14], [280, 14], [360, 14]], box(-28, 0, 56, 34, '#ffd9a8') + s('M0 0V34', '#e56a5c', 3)), s('M20 60V292M380 60V292', C.white, 3, 'stroke-dasharray="7 8"'),
        [['#2f6db0', C.skin, '#5a3018', hard], ['#4f8a57', C.skin3, '#1c1512'], ['#e8dcc0', C.skin2, '#2a1a14', chef], ['#24476b', C.skin, '#b5652a', pilot], ['#6d4b86', C.skin, '#c9c3b8'], ['#1f7f8c', C.skin2, '#1c1512']].map(([a, b, h, k], i) => worker(50 + i * 60, 122, a, b, h, 0, k)), row(120), laptop(120), cap([0, 2, 4], 120),
        [['#f7c52e', C.skin2, '#1c1512'], ['#2f7f86', C.skin, '#c2612a', hard], ['#23262f', C.skin3, '#1c1512', wig], ['#e8dcc0', '#f3cfae', '#8a4f2a', chef], ['#24476b', C.skin2, '#3a2218', pilot], ['#7a4b9a', C.skin, '#e0b566']].map(([a, b, h, k], i) => worker(50 + i * 60, 240, a, b, h, 1, k)), row(238), laptop(238), cap([0, 1, 3, 4], 238)]; } },

  { id: U + 'home-equality',
    alt: 'A woman and a man stand side by side at one enormous kitchen sink full of bubbles. She scrubs a plate, he dries one with a striped towel. Both wear a work pass on a ribbon, and a baby peeps out of the carrier on his chest.',
    look: 'One washes, one dries, both wear a work pass: jobs, childcare and housework are shared.',
    draw: () => [box(0, 0, 400, 300, '#f4c95a'), s('M0 60H400M0 120H400M0 180H400M50 0V200M150 0V200M250 0V200M350 0V200', '#fbe3a0', 4), box(152, 14, 96, 84, C.white), box(159, 21, 82, 70, '#8fcfe0'), p('M159 74Q200 54 241 78V91H159Z', '#6aa84f'), c(222, 40, 10, '#fff3b0'), s('M200 21V91', C.white, 5),
      F.bust(116, 142, 1, { c: '#c8443a', down: 130, h: { hair: 'long', hairC: '#3a2018', skin: C.skin2, dk: C.skin2Dk, turn: 1, long: .7 } }), F.bust(286, 136, 1.04, { c: '#2f7d74', down: 130, h: { hair: 'short', hairC: '#8a4a22', beard: 'full', turn: -1 } }),
      s('M94 150L106 168 136 150', '#24476b', 6), box(92, 164, 25, 30, C.white), box(96, 169, 10, 11, '#8fcfe0'), s('M97 187H112', '#24476b', 3), s('M256 146L238 178M314 146L322 176', '#e8622b', 6), box(224, 174, 25, 32, C.white), box(228, 179, 10, 12, '#f7b6c6'), s('M228 197H245', '#e8622b', 3),
      // baby in the carrier
      p('M262 146L270 176M326 146L316 176', 'none', 'stroke="#4a3a6b" stroke-width="10"'), form('M262 184C262 168 324 168 324 184L320 236H266Z', '#5d4a86', 'M300 160H330V240H296Z'), c(293, 172, 19, C.skin), p('M275 168C274 146 312 146 311 168C300 158 286 158 275 168Z', '#8a4a22'), s('M285 173h.1M300 173h.1', C.ink, 4.500), s('M289 181Q293 184 297 181', '#a9483f', 2.500),
      e(146, 214, 35, 35, C.white), e(146, 214, 24, 24, '#cfdfe7'), F.arm([[62, 182], [52, 226], [90, 214]], '#a8322c', { w: 30, k: .8, pose: 'grip', cuff: C.white, skin: C.skin2, dk: C.skin2Dk }), form('M112 188h32v20h-32Z', '#ffe23a', 'M132 180h20v40h-20Z'), F.arm([[90, 214], [100, 205]], 'none', { w: 1, k: .8, pose: 'fist', skin: C.skin2, dk: C.skin2Dk }),
      e(262, 218, 32, 32, C.white), e(262, 218, 22, 22, '#cfdfe7'), form('M272 192C288 186 308 190 316 200L312 256 278 250Z', '#f7fafb', 'M302 180H330V270H300Z'), s('M275 212L314 217M277 228L313 233M278 243L312 248', '#d3342c', 5), F.arm([[346, 178], [364, 226], [326, 222]], '#256860', { w: 30, k: .8, pose: 'fist', cuff: C.white }),
      form('M20 250H380L360 300H40Z', '#e8eef0', 'M20 280H380V300H20Z'), box(12, 244, 376, 12, C.white),
      [[56, 250, 16], [92, 254, 14], [120, 252, 18], [150, 254, 20], [186, 246, 20], [214, 252, 24], [244, 256, 14], [344, 252, 14]].map(([x, y, q], i) => c(x, y, q, i % 2 ? '#d9f2f7' : '#ffffff')), K.dots([[52, 246], [144, 248], [208, 244]], '#a9dbe6', 7), c(190, 206, 9, '#ffffff', 'opacity=".8"'), c(208, 188, 6, '#ffffff', 'opacity=".8"'), c(70, 208, 6, '#ffffff', 'opacity=".8"')] },

  { id: U + 'religion-freedom',
    alt: 'Four doorways in a coral wall, all standing wide open: a big old stone church arch, a mosque arch with a hanging lamp, a carved temple doorway with a row of little lamps, and a plain garden door that leads out to a sunny park. A different person walks through each. An open padlock lies on the ground.',
    look: 'Every door is unlocked, and so is the last one, into the park: any religion, or none. The church door is the oldest and biggest.',
    draw: () => { const leaf = (x, top, w, col) => form(`M${x} ${top}L${x + w} ${top - 10}V252L${x} 240Z`, col, `M${x + w * .55} 0H${x + (w > 0 ? 60 : -60)}V300H${x + w * .55}Z`); return [box(0, 0, 400, 300, '#e67a5c'), s('M0 40H400M0 88H400M0 136H400M0 184H400', '#d4654b', 4), box(0, 240, 400, 60, '#f3dcae'),
      // church
      form(L.pointed(12, 22, 100, 218), '#cfc4ae', 'M70 0H120V250H70Z'), s('M14 100H28M14 140H28M14 180H28M14 218H28M97 100H110M97 140H110M97 180H110M97 218H110', '#8f8570', 3), p(L.pointed(28, 46, 68, 194), '#f8d98a'), K.cross(62, 134, 56, '#a8742a'), p('M28 240L48 190H76L96 240Z', '#c8322f'), leaf(28, 104, -22, '#6b3f26'), leaf(96, 104, 22, '#5a3420'),
      // mosque
      form('M128 240V84H204V240Z', '#2f8f7f', 'M172 80H210V244H172Z'), s('M136 92H196', '#a9dcc8', 4), p('M140 240V140C134 116 150 108 166 96C182 108 198 116 192 140V240Z', '#d8f2df'), s('M166 98V130', C.goldDk, 2.500), p('M158 130H174L178 146C176 156 156 156 154 146Z', C.gold), box(140, 214, 52, 26, '#4f9fb0'), leaf(140, 146, -15, '#1f5f56'), leaf(192, 146, 15, '#1a4f48'),
      // temple
      form('M224 240V96H232V84H240V72H280V84H288V96H296V240Z', '#e8983a', 'M264 70H300V244H264Z'), F.star(260, 66, 0, C.gold), s('M260 72V52', C.goldDk, 3), p('M260 50L276 56 260 62Z', '#c8322f'), s('M232 100H288', '#b5601c', 4), p('M236 240V116H284V240Z', '#fbe7ae'), repeat([[242, 122], [254, 122], [266, 122], [278, 122]], c(0, 0, 5, '#e8622b') + c(0, 9, 3.500, '#f7c52e')), repeat([[246, 206], [260, 206], [274, 206]], F.flame(0, 0, 16) + p('M-7 0H7Q5 8 0 8T-7 0Z', '#b4532a')), leaf(236, 128, -13, '#a3302a'), leaf(284, 128, 13, '#862622'),
      // park
      box(312, 84, 76, 156, C.white), box(320, 92, 60, 148, '#8fd0e6'), c(362, 112, 11, '#ffe57a'), p('M320 176Q350 158 380 172V240H320Z', '#6cb04e'), p('M340 240Q352 206 344 186L350 184Q366 206 368 240Z', '#f3dcae'), K.oak(336, 188, .42, '#3f8a45'), leaf(320, 98, -14, '#3a7fc0'),
      K.person(62, 262, 78, { back: true, dress: 'suit', c: '#24476b', hair: '#c9c3b8' }), K.person(166, 266, 78, { back: true, dress: 'cloak', c: '#f3ead6', hat: 'cap', hatC: C.white, hair: '#1c1512', skin: C.skin2 }), K.person(260, 266, 74, { back: true, dress: 'gown', c: '#c0397a', hair: '#1c1512', skin: C.skin2, long: true }), K.person(350, 262, 74, { back: true, dress: 'suit', c: '#7a4b9a', hair: '#b5552b', arms: [[[-8, -74], [-22, -96]], [[8, -74], [22, -96]]] }),
      s('M196 268V260a12 12 0 0 1 22-7', '#6b7678', 6), form('M186 268H224V292H186Z', C.gold, 'M210 260H230V296H210Z'), c(205, 278, 4, C.ink), p('M203 279H207L208 287H202Z', C.ink)]; } },

  { id: U + 'worship-places',
    alt: 'A folding card with five bright panels, each showing one doorway: a green dome with a crescent, a pink stepped tower, a gold-domed door with a tall orange flag in the middle, a door under a six-pointed star, and a red curved roof with an eight-spoked wheel.',
    look: 'From the left: mosque, Hindu temple, Sikh gurdwara with its orange flag, synagogue, Buddhist temple.',
    draw: () => [box(0, 0, 400, 300, '#2b2350'), p('M0 286H400V300H0Z', '#1a1536'),
      [['#bfe6cf', '#9fd0b6'], ['#ffd0dc', '#f0aabd'], ['#9fd4ee', '#9fd4ee'], ['#f8e3a4', '#e4c67c'], ['#cfe39a', '#b0cb78']].map(([a, b], i) => p(i === 2 ? 'M152 26H248V282H152Z' : `M${[8, 80, , 248, 320][i]} ${[60, 44, , 26, 44][i]}L${[80, 152, , 320, 392][i]} ${[44, 26, , 44, 60][i]}V${[272, 282, , 272, 264][i]}L${[8, 80, , 248, 320][i]} ${[264, 272, , 282, 272][i]}Z`, i % 4 ? a : b)),
      // mosque
      form('M18 262V160H72V266Z', C.white, 'M50 150H76V270H50Z'), form('M20 160C14 128 34 122 45 104C56 122 76 128 70 160Z', '#2f8f5f', 'M50 100H80V164H46Z'), s('M45 106V96', C.gold, 3), F.crescent(45, 86, 9, C.goldDk), box(16, 158, 58, 7, '#2f8f5f'), p('M32 264V204C30 190 40 186 45 178C50 186 60 190 58 204V265Z', '#1f5f56'), repeat([[26, 180], [64, 180]], c(0, 0, 5, '#4fb3ad')),
      // Hindu temple
      form('M90 272V196H142V278Z', '#f7f0e2', 'M120 190H146V284H120Z', '#a8325a', .3), form('M92 196L98 150 106 116 112 96H120L126 116 134 150 140 196Z', '#e8568a', 'M118 90H146V200H120Z', '#7a1f4a', .35), s('M95 180H137M98 160H134M102 140H130M106 120H126', '#ffd0dc', 4), c(116, 92, 7, C.gold), s('M116 86V66', C.goldDk, 2.500), p('M116 66L132 72 116 78Z', '#e8622b'), p('M106 275V224a10 10 0 0 1 20 0V276Z', '#7a1f3a'), s('M94 206H138', '#e8568a', 5),
      // gurdwara
      form('M160 282V170H240V282Z', C.white, 'M212 160H244V284H212Z', '#24476b', .25), form('M176 170C166 142 184 136 200 116C216 136 234 142 224 170Z', C.gold, 'M206 110H236V172H200Z', C.goldDk, .6), repeat([[168, 170], [232, 170]], p('M-9 0C-12-14-5-16 0-24C5-16 12-14 9 0Z', C.gold)), box(156, 168, 88, 8, C.goldDk), s('M200 118V106', C.gold, 3.500), p('M178 282V218Q178 200 200 192Q222 200 222 218V282Z', '#24476b'), s('M200 200V282', '#e5a52f', 3), s('M184 226H194V268H184ZM206 226H216V268H206Z', '#e5a52f', 2.500), repeat([[168, 206], [232, 206], [168, 236], [232, 236]], p('M-5 10V-4a5 5 0 0 1 10 0V10Z', '#9fd4ee')),
      s('M238 284V14', '#e8762b', 7), form('M236 10L166 34 188 46 170 64 236 62Z', '#f5821f', 'M200 0H240V70H214Z', '#a8420f', .3), p('M238 2L243 14H233Z', C.gold),
      // synagogue
      form('M258 281V136Q284 104 310 136V273Z', '#e7d6b4', 'M288 100H314V284H288Z'), c(284, 158, 19, '#2f5fa8'), s('M284 144L296 165H272ZM284 172L272 151H296Z', C.white, 3), repeat([[265, 206], [303, 206]], p('M-4 14V-6a4 4 0 0 1 8 0V14Z', '#2f5fa8')), p('M273 278V212a11 11 0 0 1 22 0V276Z', '#5a3420'), s('M284 202V277', C.gold, 2),
      // Buddhist temple
      form('M334 272V196H378V266Z', '#fbeed0', 'M358 190H380V274H358Z'), form('M322 198C332 194 338 184 340 174H372C374 184 380 194 390 198L388 204H324Z', '#d3342c', 'M358 160H396V210H358Z'), form('M340 174V158H372V174Z', '#fbeed0', 'M358 150H380V180H358Z'), form('M330 160C340 156 346 144 356 128C366 144 372 156 382 160L380 166H332Z', '#d3342c', 'M358 120H390V170H358Z'), s('M356 130V114', C.gold, 4), c(356, 96, 12, 'none', `stroke="${C.goldDk}" stroke-width="4"`), s('M356 84V108M344 96H368M347.500 87.500L364.500 104.500M364.500 87.500L347.500 104.500', C.goldDk, 2.500), p('M346 270V222H366V268Z', '#7a1f1a'), s('M339 206V270M373 206V267', '#d3342c', 4)] },

  { id: U + 'cofe',
    alt: 'Two enormous hands clasp in a firm handshake over the rooftops. The left sleeve is a bishop’s white linen with a red band and comes from a parish church; the right sleeve is dark and pinstriped and comes from the Houses of Parliament. A red rose blooms above them.',
    look: 'Church and state shake hands in England, under the English rose: the Church of England is the official state Church.',
    draw: () => [K.sky('#2f8a5f', '#cfe6a8', { steps: 5 }), K.rays(200, 60, 24, '#f3f7c0', { opacity: .3 }), K.land([[0, 262], [130, 246], [270, 258], [400, 244]], '#2a6a4a'), church(66, 280, 1.25), G.westminster(318, 286, .62), 
      emblem.rose(200, 46, 34),
      // right hand behind
      p('M298 118L250 112C220 108 190 116 176 134L172 176C190 194 230 196 252 190L298 186Z', C.skin2), p('M298 160L298 186 252 190C230 196 190 194 172 176L180 168C220 186 250 176 298 160Z', C.skin2Dk, 'opacity=".5"'),
      // left hand in front
      p('M102 116L150 110C176 104 200 108 214 122L222 150 206 186C190 198 164 194 146 190L102 188Z', C.skin), s('M206 126L250 138M212 143L256 156M206 160L248 173M194 175L230 188', C.skin, 19), s('M206 134.500L252 147M210 151.500L252 164.500M202 168L238 180', C.skinDk, 3), p('M102 164C140 176 170 180 190 176L206 186C190 198 164 194 146 190L102 188Z', C.skinDk, 'opacity=".5"'),
      s('M262 116C240 104 222 100 206 104L188 116', C.skin2, 20), s('M262 125C240 114 224 110 210 114L196 124', C.skin2Dk, 3), s('M186 112L192 118', '#e0b48c', 7),
      // sleeves
      form('M0 96C40 92 74 100 98 108L104 196C74 204 40 212 0 210Z', C.white, 'M0 166C40 170 80 164 110 158V220H0Z'), s('M10 116C40 112 70 116 88 122M10 140H88M12 186C40 184 66 178 88 172', '#c9cfd2', 3), form('M92 102L112 106 116 198 96 204Z', '#c8322f', 'M90 160H120V210H90Z'), repeat(range(6, i => [116, 112 + i * 16]), c(0, 0, 8, C.white)),
      form('M400 92C360 90 324 100 300 106V200C330 206 360 212 400 210Z', '#1f2f4c', 'M400 166C360 172 330 166 296 158V220H400Z', '#000000', .35), s('M400 112C360 110 330 116 308 120M400 134H308M400 156H308M400 180C360 180 330 176 308 172', '#5d7396', 2), form('M286 108H302V198H286Z', C.white, 'M280 164H310V204H280Z'), c(312, 186, 4, C.gold)] },

  { id: U + 'church-head',
    alt: 'A village church under a pink dawn sky. Instead of a weathercock, a huge jewelled royal crown sits on the very tip of its spire. Tiny villagers look up.',
    look: 'The crown is on top of the spire: whoever is monarch also heads the Church of England.',
    draw: () => [K.sky('#f08a9b', '#fde3c0', { steps: 5 }), c(200, 96, 92, '#fff0cf', 'opacity=".45"'), K.rays(200, 96, 24, '#fff6dd', { opacity: .4 }), K.cloud(50, 66, .7, '#fff3e6'), K.cloud(356, 96, .8, '#fff3e6'), K.land([[0, 240], [110, 226], [260, 236], [400, 222]], '#7fa35c'),
      form('M216 270V206H352V270Z', '#e8dcc4', 'M216 254H352V272H216Z'), p('M208 208L226 172H340L360 208Z', '#8a5a6b'), repeat([[236, 0], [264, 0], [292, 0], [320, 0]], p(L.pointed(0, 218, 14, 34), '#5b7fa8')),
      form('M160 274V196H240V274Z', '#f3e9d2', 'M208 190H244V276H208Z'), form('M154 198L200 112 246 198Z', '#9a6a7c', 'M200 100L250 200H214Z'), s('M172 170H228M184 146H216', '#c493a0', 3), box(152, 194, 96, 8, '#d9cbb0'), p(L.pointed(184, 210, 32, 0), C.ink), p(L.pointed(184, 224, 32, 50), '#6b3f26'), s('M200 228V274', '#3a2218', 2.500), c(200, 212, 9, '#5b7fa8'),
      K.crown('arched', 200, 124, 138, { cap: '#6d2f80' }), K.land([[0, 276], [140, 266], [270, 272], [400, 262]], '#4f8a4f'), K.oak(48, 274, .85, '#3f7a4a'), repeat([[110, 280], [376, 270], [300, 284]], L.bush(0, 0, .7, '#3a6f42')),
      K.person(120, 292, 42, { back: true, dress: 'gown', c: '#2f6db0', hair: '#5a3018' }), K.person(140, 292, 46, { back: true, dress: 'suit', c: '#1f3158', hair: '#2a1a14', arms: [[[8, -74], [20, -92]]] }), K.person(266, 294, 44, { back: true, dress: 'coat', c: '#8a3a2a', hair: '#c9c3b8' }), K.person(284, 294, 30, { back: true, dress: 'coat', c: '#f7c52e', hair: '#8a4a22' })] },

  { id: U + 'archbishop',
    alt: 'A black front door with a fanlight stands ajar, and an arm in a dark suit reaches out of it to lower a tall white and gold pointed hat onto a church leader’s head. He wears a gold cope and holds a shepherd’s crook. Through the arched window behind him rise the towers of a cathedral.',
    look: 'The hand from the black door is the Prime Minister’s; the pointed hat, the mitre, makes the Archbishop of Canterbury, the spiritual leader.',
    draw: () => [box(0, 0, 400, 300, '#5a2f6b'), K.brick(0, 0, 400, 300, 7, 5, '#6d3f80', 3), p(L.pointed(210, 14, 176, 236), '#3f2050'), p(L.pointed(222, 28, 152, 216), '#f8c47a'), clip(L.pointed(222, 28, 152, 216), box(222, 150, 152, 100, '#f3dcae'),
        form('M232 244V150H262V244Z', '#c9a27a', 'M250 100H270V250H250Z'), form('M334 244V150H364V244Z', '#c9a27a', 'M352 100H370V250H352Z'), p('M232 150V136L236 148 247 126 258 148 262 136V150ZM334 150V136L338 148 349 126 360 148 364 136V150Z', '#a87f58')), s('M298 30V240', '#3f2050', 5),
      G.blackDoor(74, 292, 1.32), p('M98 110L98 292H124V122Z', C.goldLt), p('M98 104L88 110V292H98Z', '#2c343c'),
      F.crozier(352, 300, 178), F.bust(276, 204, 1.02, { c: '#f3e6c4', down: 120, wide: 74, h: { hair: 'short', hairC: '#b9b4ab', old: true, eyes: 'down' }, front: s('M-34 12L-14 120M34 12L14 120', C.gold, 14) + K.cross(0, 78, 34, C.goldDk) }), F.arm([[336, 244], [330, 282], [346, 252]], '#e4d2a4', { w: 28, k: .8, pose: 'fist', cuff: C.gold }),
      F.mitre(276, 118, 88, C.white), F.arm([[112, 176], [168, 106], [214, 84]], '#1c2536', { w: 36, k: .95, pose: 'grip', cuff: C.white }), s('M118 176L174 110M108 166L164 98', '#44546f', 2)] },

  { id: U + 'kirk',
    alt: 'Men and women sit as equals around a big round table on a blue background with a white diagonal cross. The table top is a ring of twelve coloured slices, from winter white through green and gold. One person in black with white lace has just stood up from the tallest chair. A crown and a bishop’s hat hang unused on pegs behind.',
    look: 'No king and no bishop on top, just elders and ministers round a table. After twelve slices, one year, the Moderator gets up from the chair.',
    draw: () => { const q = (a, k = 1) => `${200 + 148 * k * Math.cos(a)} ${222 + 58 * k * Math.sin(a)}`; return [K.sky('#2a63ad', '#4a86c8'), s('M-20-15L420 315M420-15L-20 315', C.white, 40, 'opacity=".85"'), box(0, 20, 400, 7, '#5a3420'), s('M66 24V40M334 24V40', C.goldDk, 6), 
      at(66, 42, 1, K.crown('arched', 0, 34, 58), { rot: -8 }), F.mitre(334, 78, 48, C.white),
      box(156, 50, 88, 156, '#5a3420'), p('M150 54L200 26 250 54V64H150Z', '#7a4a2b'), box(166, 68, 68, 126, '#c8443a'),
      [[50, 206, '#3a4a6b', C.skin, '#c9c3b8', 0], [118, 184, '#7a3f6b', C.skin2, '#5a2f1a', 1], [282, 184, '#3d7a5a', C.skin3, '#1c1512', 0], [350, 206, '#b5652a', C.skin, '#e3ddd0', 1]].map(([x, y, col, sk, h, w]) => [box(x - 38, y - 100, 76, 110, '#6b4027'), box(x - 30, y - 92, 60, 100, '#8a5a33'), at(x, y, 1.45, worker(0, 0, col, sk, h, w)), K.dots([[x - 6, y - 68], [x + 6, y - 68]], C.ink, 4.500)]),
      F.bust(200, 122, .8, { c: '#1c2230', down: 120, h: { hair: 'bob', hairC: '#3a2218', skin: C.skin } }), p('M190 120H210L216 160 200 170 184 160Z', C.white), s('M188 136Q200 142 212 136M187 148Q200 154 213 148', '#c9cfd2', 2), F.arm([[164, 146], [140, 176], [152, 190]], '#1c2230', { w: 20, k: .5, cuff: C.white }), F.arm([[236, 146], [260, 176], [248, 190]], '#1c2230', { w: 20, k: .5, cuff: C.white }),
      `<g transform="translate(0 14)">${p(`M${q(0)}A148 58 0 0 1 ${q(Math.PI)}A148 58 0 0 1 ${q(0)}Z`, '#4a2a1c')}</g>`, ['#f4f7f8', '#d3e4ea', '#cfe8a8', '#9fd072', '#6fb84f', '#4fa556', '#f7dc5a', '#f5b83a', '#ee8f35', '#d9642c', '#b5472f', '#c9d6dc'].map((col, i) => p(`M200 222L${q(i * Math.PI / 6 - Math.PI / 2)}A148 58 0 0 1 ${q((i + 1) * Math.PI / 6 - Math.PI / 2)}Z`, col)), e(200, 222, 40, 16, '#6b4027'), e(200, 220, 40, 16, '#8a5a33'), form('M186 220L198 204 186 188H214L202 204 214 220Z', '#fbe7ae', 'M202 180H220V224H202Z'), s('M182 188H218M182 221H218', C.goldDk, 5),
      [[118, '#24476b', '#5a3018'], [282, '#8a5a33', '#c9c3b8']].map(([x, a, b]) => p(`M${x - 42} 300C${x - 40} 286 ${x - 20} 286 ${x} 286S${x + 40} 286 ${x + 42} 300Z`, a) + c(x, 268, 23, b))]; } },

  { id: U + 'no-established',
    alt: 'Four stone plinths in a dim museum hall. Two carry a model church under a bright spotlight, one marked with a rose and one with a thistle. The two marked with a daffodil and a shamrock are empty, with only a cobweb and dust.',
    look: 'England and Scotland each have a church on the plinth. The daffodil and the shamrock, Wales and Northern Ireland, have none.',
    draw: () => [box(0, 0, 400, 300, '#1d3b3f'), box(0, 214, 400, 86, '#142a2e'), s('M100 0V214M200 0V214M300 0V214', '#27494d', 3), p('M38 0H66L98 240H6ZM138 0H166L198 240H106Z', '#ffe59a', 'opacity=".5"'), p('M238 0H266L298 240H206ZM338 0H366L398 240H306Z', '#9fc4c4', 'opacity=".14"'), repeat([[52, 0], [152, 0], [252, 0], [352, 0]], p('M-12 0H12L16 14H-16Z', '#0d1a1c')),
      e(52, 284, 50, 8, '#000000', 'opacity=".4"'), plinth(52, 284, 82, 114), plinth(152, 284, 82, 114), plinth(252, 284, 82, 114, '#a9b8b4'), plinth(352, 284, 82, 114, '#a9b8b4'),
      church(56, 170, .84, { roof: '#b5473a' }), church(156, 170, .84, { wall: '#b9c3cc', roof: '#3f5f86', cross: false }), s('M132 80V66M125 73H139', C.gold, 3),
      emblem.rose(52, 230, 24), emblem.thistle(152, 228, 27, '#8f4fae', '#4f9a5a'), emblem.daffodil(252, 230, 27), emblem.shamrock(352, 230, 27, '#3f8f4f'),
      e(252, 173, 26, 3, '#7b8c88'), e(352, 173, 26, 3, '#7b8c88'), s('M311 170Q322 158 326 142M311 158Q320 150 322 144M311 170L311 140M311 170L334 154M311 148Q322 152 330 166', '#cfe0de', 1.500), repeat([[256, 170], [356, 170]], s('M-37 0V-58L-23-92-9-58M-9 0V-30M-14-28L-5-46H37L46-28M42-30V0', '#9fc4c4', 2.500, 'stroke-dasharray="2 7" opacity=".75"'))] },

  { id: U + 'other-christians',
    alt: 'A stained-glass window with one very large middle light and four small ones. The large one shows a great church dome above crossed keys and a string of prayer beads. The small ones show a splash of water, a songbook with notes, a round table with chairs, and a ring of empty chairs in a quiet blue room.',
    look: 'The biggest pane is the Roman Catholics. Around it: water for Baptists, hymns for Methodists, a table of elders for Presbyterians, a silent circle for Quakers.',
    draw: () => { const pane = (d, ...k) => [clip(d, k), s(d, '#2b2136', 7)], chair = p('M-7 0V-20H7V0H5V-8H-5V0Z', '#fbe7ae'); return [box(0, 0, 400, 300, '#e9dff0'), K.rays(200, -60, 20, '#ffffff', { opacity: .5, r: 600 }), p('M120 262H280L330 300H70Z', '#c98ab0', 'opacity=".5"'), p('M16 262H116L70 300H-40Z', '#7fb8d8', 'opacity=".5"'), p('M284 262H384L440 300H330Z', '#8fc49a', 'opacity=".5"'),
      pane(L.pointed(126, 10, 148, 250), box(120, 0, 160, 270, '#c8322f'), K.rays(200, 130, 16, '#f5a53a', { opacity: 1 }), c(200, 122, 62, '#ffd86a'), form('M152 150C152 96 176 78 200 74C224 78 248 96 248 150Z', '#4f8fc0', 'M208 60H260V160H208Z'), s('M176 150C176 110 186 90 200 78M224 150C224 110 214 90 200 78', '#d6e9f5', 4), form('M190 76V60H210V76Z', C.white, 'M202 50H214V80H202Z'), K.cross(200, 60, 28, C.goldDk), form('M142 150H258V164H250V186H150V164H142Z', C.white, 'M210 140H270V190H210Z'), s('M164 168V184M180 168V184M200 168V184M220 168V184M236 168V184', '#8b7a9a', 5),
        box(120, 188, 160, 80, '#6d2f80'), G.key(172, 200, .62, C.goldLt, { rot: -45 }), G.key(228, 200, .62, C.white, { rot: 45, dk: C.stone })),
      K.dots(range(17, i => { const a = Math.PI * (.08 + i * .0525); return [200 + 58 * Math.cos(a), 196 + 48 * Math.sin(a)]; }), '#ffd86a', 7), 
      pane('M18 48Q18 20 66 14Q112 20 112 48V132H18Z', box(10, 0, 110, 140, '#8fd6ea'), p('M10 102Q40 88 66 100T122 98V140H10Z', '#2f7fc0'), p('M42 102C36 80 28 72 22 58C40 66 50 74 54 90C54 66 60 48 66 34C72 48 78 66 78 90C82 74 92 66 110 58C102 72 96 80 90 102Q66 112 42 102Z', C.white), K.dots([[40, 48], [92, 44], [54, 30], [80, 26]], '#2f7fc0', 9)),
      pane('M18 142H112V260H18Z', box(10, 136, 110, 130, '#f5a53a'), p('M28 236L64 244 102 236V204L64 212 28 204Z', '#7a2f1a'), p('M30 230Q48 226 64 238Q82 226 100 230V198Q82 194 64 206Q48 194 30 198Z', C.white), s('M64 206V238M38 208l18 4M38 218l18 4M72 212l20-4M72 222l20-4', '#a8742a', 3), s('M44 182V160L62 156V178M80 184V160', '#5a1a2b', 4), K.dots([[40, 183], [58, 179], [76, 185]], '#5a1a2b', 11)),
      pane('M288 48Q288 20 334 14Q382 20 382 48V132H288Z', box(280, 0, 110, 140, '#5fae6a'), c(335, 74, 34, '#ffe08a'), repeat(range(8, i => [335 + 34 * Math.cos(i * Math.PI / 4 + .39), 76 + 26 * Math.sin(i * Math.PI / 4 + .39)]), c(0, 0, 9, '#1f3f6b')), e(335, 76, 26, 18, '#a8683a'), e(335, 73, 26, 18, '#d99a5a'), box(326, 66, 18, 12, C.white)),
      pane('M288 142H382V260H288Z', box(280, 136, 110, 130, '#2a4f86'), e(335, 214, 40, 28, '#3f6ca8'), repeat([[335, 192], [308, 202], [362, 202], [300, 224], [370, 224], [316, 244], [354, 244]], chair), box(322, 148, 26, 24, '#cfe0f2'))]; } },
];
