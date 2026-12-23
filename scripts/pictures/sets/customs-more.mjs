// The customs facts outside every contrast set; the festivals themselves are in festivals.mjs.
import * as K from '../kit.mjs';
import * as F from '../props/festivals.mjs';
import * as L from '../props/law.mjs';
const { C, p, s, c, e, box, at, form, range, mix, dots, clip } = K;

export default [
  { id: 'customs.christmas-meal',
    alt: 'A huge golden roast turkey steams on a table with a red cloth. On one side stands a round dark pudding with white sauce, holly and a blue flame; on the other a plate of two little pies with star tops, the nearer one cut open to show fruit.',
    look: 'Turkey, a flaming Christmas pudding and mince pies. Look inside the cut pie: raisins and fruit, no meat.',
    draw: () => [box(0, 0, 400, 300, '#1f5a3f'), K.rays(200, 130, 20, '#2f7a52', { opacity: .6 }), s('M0 18Q100 58 200 22Q300 58 400 18', '#123a28', 10), dots([[36, 32], [84, 40], [132, 38], [268, 38], [316, 40], [364, 32]], '#d8262c', 15), dots([[60, 38], [108, 41], [164, 30], [236, 30], [292, 41], [340, 38]], '#ffd23f', 11),
      p('M0 206H400V300H0Z', '#c4282c'), p('M0 206H400V216H0Z', '#e04a44'), K.repeat(range(9, i => [i * 50, 300]), p('M0 0L25-22 50 0Z', C.white)),
      s('M150 78q-12-12 0-24t0-24M200 66q-12-12 0-24t0-24M250 78q-12-12 0-24t0-24', C.white, 5, 'opacity=".6"'),
      // turkey
      e(200, 232, 132, 17, '#8a979e'), e(200, 228, 132, 17, '#f4f6f4'), dots([[84, 224], [98, 230], [116, 232], [300, 230], [316, 224], [284, 234]], '#4f9a4c', 17), dots([[106, 222], [292, 222], [128, 232], [272, 232]], '#e8dcc0', 15),
      p('M108 196C76 186 64 164 72 156C82 150 100 160 124 174ZM292 196C324 186 336 164 328 156C318 150 300 160 276 174Z', '#b5641c'), s('M74 160L58 146M326 160L342 146', '#fff4e2', 9), c(54, 146, 6, '#fff4e2'), c(60, 139, 6, '#fff4e2'), c(346, 146, 6, '#fff4e2'), c(340, 139, 6, '#fff4e2'),
      form('M100 206C96 140 138 92 200 92C262 92 304 140 300 206C290 230 110 230 100 206Z', '#d9862c', 'M214 80H320V240H190C250 210 256 140 214 80Z', '#6b2a00', .35), s('M132 150C142 126 160 112 182 108', '#ffd08a', 9), s('M150 214C132 200 130 176 150 160C166 150 180 160 178 178M250 214C268 200 270 176 250 160C234 150 220 160 222 178', '#a8561a', 6), 
      // pudding
      e(64, 278, 54, 10, '#e8edf0'), form('M22 266C20 224 40 206 64 206C88 206 108 224 106 266C100 280 28 280 22 266Z', '#4a2416', 'M72 200H112V284H66Z', '#000', .35), p('M30 232C32 212 48 204 64 204C80 204 96 212 98 232C94 246 88 232 82 238C78 252 70 248 66 238C60 232 56 246 48 242C42 232 34 246 30 232Z', C.white), dots([[38, 256], [56, 262], [78, 258], [94, 262]], '#d9862c', 6), p('M64 204C50 206 42 198 36 200C40 190 54 188 64 200C74 188 88 190 92 200C86 198 78 206 64 204Z', '#2f8a4a'), dots([[59, 197], [68, 197], [64, 190]], '#d8262c', 9), F.flame(64, 186, 26, '#4fa8ff', '#e2f4ff'),
      // mince pies
      e(312, 284, 84, 11, '#e8edf0'), at(258, 280, 1.15, p('M-26-14H26L19 6H-19Z', '#c9873a'), e(0, -14, 27, 9, '#f0bf6a'), F.star(0, -15, 10, '#fff1cc', 5, .5)),
      e(346, 256, 50, 5, '#8a1a20'), at(12, 0, 1,
      form('M286 256H382L370 290H298Z', '#d9963f', 'M350 250H390V294H342Z'), p('M326 254H378L366 284H332Z', '#4a1a1c'), dots([[340, 262], [362, 276]], '#f08a24', 8), dots([[352, 270], [368, 260], [340, 278]], '#c4304a', 8), dots([[356, 260], [346, 270], [354, 280]], '#e8c04a', 6), p('M282 256C282 238 312 234 334 236L326 246 336 252 328 262H286Z', '#f7cf80'), F.star(308, 248, 11, '#fff1cc', 5, .5))] },

  { id: 'customs.father-christmas',
    alt: 'By firelight, a white-bearded man in a red suit and fur-trimmed hat slips a wrapped present into an enormous striped stocking hanging from a mantelpiece. The stocking is already lumpy. Outside the window are a moon and stars, and a child is fast asleep.',
    look: 'Night before Christmas: while the child sleeps, Father Christmas fills the empty stocking until it is lumpy.',
    draw: () => [box(0, 0, 400, 300, '#24376b'), range(7, i => box(i * 60, 0, 28, 300, '#294078')), 
      box(20, 18, 118, 96, '#6b3f2a'), box(27, 25, 104, 82, '#0f1c44'), c(104, 50, 16, '#fff3c4'), dots([[42, 40], [60, 62], [76, 38], [46, 86], [118, 88], [88, 84]], C.white, 5), s('M79 25V107M27 66H131', '#6b3f2a', 5), p('M20 114H138V122H20Z', C.white),
      // child in bed
      box(0, 176, 16, 90, '#8a4d2c'), form('M8 214C30 196 80 196 96 214V240H8Z', C.white, 'M8 226H96V240H8Z'), at(54, 206, .5, K.head({ hair: 'short', hairC: '#c9762e', eyes: 'shut', neck: false }), { rot: -14 }), form('M0 232C40 216 100 220 132 236V300H0Z', '#d8a03a', 'M90 210H140V300H80Z'), s('M0 246C40 232 96 234 130 250', C.white, 10), dots([[24, 274], [60, 268], [98, 280], [44, 292]], '#f7d37a', 11),
      // fireplace and stocking
      box(312, 88, 88, 212, '#9a4a36'), K.brick(312, 100, 88, 200, 9, 2, '#7a3526', 3), p('M340 300V190Q340 170 360 170H400V300Z', '#2a100c'), F.flame(382, 298, 70), box(180, 80, 220, 16, '#7a4a2b'), box(180, 80, 220, 5, '#b9743f'), K.candle(384, 80, 26, { w: 8, stick: C.gold }),
      // Father Christmas
      F.bust(236, 200, 1.12, { c: '#d8262c', dark: '#4a0a14', front: [p('M-10 30H10V170H-10Z', C.white)], h: { hair: 'none' } }), at(236, 135, 1.12, p('M-35-12C-42 20-34 34-26 44L-22 0Z', C.white), p('M35-12C42 20 34 34 26 44L22 0Z', '#d8dfe2'), form('M-32-2C-36 40-28 78 0 92C28 78 36 40 32-2C24 14 14 10 0 8C-14 10-24 14-32-2Z', C.white, 'M4-10H50V100H4Z', '#7f97a5', .3), p('M0 10C-10 2-20 12-30 8C-22 24-8 22 0 16C8 22 22 24 30 8C20 12 10 2 0 10Z', '#f1f4f4'), s('M-6 24Q0 28 6 24', '#a9483f', 4), form('M-38-20C-34-60-10-74 14-78C34-74 52-58 60-30L46-26C40-40 38-20 38-20Z', '#d8262c', 'M14-90H70V-10H20Z', '#4a0a14', .35), c(54, -24, 11, C.white), p('M-42-14C-44-32 44-32 42-14C44-4-44-4-42-14Z', C.white)),
      // the stocking
      form('M296 104H352V190C352 204 366 208 376 220C388 236 378 254 358 254H334C306 254 296 240 296 216Z', '#2f9a5c', 'M334 96H400V262H346C360 230 334 210 334 190Z', '#0a2f1c', .3), s('M298 142H350M298 174H350M304 236L340 204M330 252L362 212', C.white, 9), form('M288 98H360V122H288Z', C.white, 'M334 90H366V126H334Z'), s('M352 98V88', C.brownDk, 4), dots([[300, 200], [348, 226]], '#5fc48a', 0.1), F.gift(304, 98, 28, 24, '#ffd23f', '#d8262c'),
      s('M192 222L212 270 272 214', '#b81c24', 0.1), F.arm([[284, 232], [272, 190], [294, 104]], '#c4202a', { w: 32, k: .01 }), s('M290 120L294 104', C.white, 34), at(299, 90, .9, K.hand('grip', {}), { rot: -50 })] },

  { id: 'customs.easter-eggs',
    alt: 'A yellow chick bursts out of a giant chocolate egg, throwing up its wings, while pieces of chocolate fly away. Torn pink foil lies round the bottom of the egg among spring flowers and new grass.',
    look: 'Crack! A chick steps out of the chocolate shell: new life in spring.',
    draw: () => [box(0, 0, 400, 300, '#a8dc6a'), K.rays(200, 140, 22, '#c4ec8c', { opacity: .8 }), p('M0 250C100 236 300 236 400 250V300H0Z', '#4f9a3c'),
      // chick
      form('M120 130C108 72 146 26 200 26C254 26 292 72 280 130L268 200H132Z', '#ffd934', 'M216 10H300V210H200C240 160 246 80 216 10Z', '#b56a00', .28), p('M192 28C184 12 194 4 200 14C204 2 216 8 208 28Z', '#ffd934'), form('M130 128C96 120 74 92 70 66C92 70 122 82 138 106Z', '#f7bf1e', 'M60 90L140 130H60Z', '#b56a00', .2), form('M270 128C304 120 326 92 330 66C308 70 278 82 262 106Z', '#e8a818', 'M340 90L260 130H340Z', '#b56a00', .25), c(172, 84, 9, C.ink), c(228, 84, 9, C.ink), c(169, 81, 3.5, C.white), c(225, 81, 3.5, C.white), p('M184 96L200 88 216 96 200 122Z', '#f07a14'), p('M184 96L200 102 216 96 200 122Z', '#c4520a'), e(154, 104, 10, 6, '#ffa04a'), e(246, 104, 10, 6, '#f08a34'),
      // egg shell
      form('M92 166L116 140 138 164 162 138 186 166 210 140 236 166 260 140 284 162 306 146C318 214 270 280 200 280C130 280 82 230 92 166Z', '#6b3418', 'M214 120H330V290H190C260 260 276 210 262 140Z', '#1a0804', .4), s('M108 184Q116 236 156 260', '#a8643a', 9), s('M118 196L150 222 182 200 214 226 246 202 276 224', '#f7e3c4', 7), dots([[134, 206], [166, 204], [198, 208], [230, 208], [262, 206]], '#f59ab8', 11),
      K.repeat([[76, 122, 1], [326, 130, 1, ' rotate(40)'], [104, 60, .8, ' rotate(80)'], [306, 48, .9, ' rotate(-30)'], [48, 176, .7, ' rotate(20)'], [354, 176, .7]], [p('M-14-8L6-14 14 6-6 12Z', '#6b3418'), p('M-14-8L6-14 4-8-12-3Z', '#a8643a')]),
      form('M106 238L132 252 150 240 176 262 200 248 228 264 250 244 272 254 296 234C296 276 258 296 200 296C142 296 106 276 106 238Z', '#e8408a', 'M212 230H310V300H200Z', '#5a0a3a', .3), s('M126 262L148 280M170 272L180 288M238 270L230 288M274 262L258 280', '#ffa0c8', 4),
      F.daffodil(44, 252, .56), F.daffodil(358, 250, .6), s('M44 274V300M358 276V300', '#2f7a34', 6), K.repeat([[82, 282], [324, 284], [16, 288], [388, 284]], [s('M0 0V18', '#2f7a34', 4), dots(range(5, i => [8 * Math.cos(i * 1.257), 8 * Math.sin(i * 1.257)]), '#ffffff', 10), c(0, 0, 4, C.goldLt)])] },

  { id: 'customs.silence',
    alt: 'A great clock face fills a pale gold sky, its hands at eleven, with a thin red slice of two minutes marked beside the top. To its left two people stand straight and still side by side with bowed heads, a poppy on each coat. A red bus has stopped behind.',
    look: 'Eleven o’clock, and a red slice of two minutes. Two people stand as straight as the ones in 11, and even the bus stops.',
    draw: () => { const cx = 262, cy = 116, R = 106, to = (a, r) => `${cx + r * Math.sin(a * Math.PI / 180)} ${cy - r * Math.cos(a * Math.PI / 180)}`;
      return [K.sky('#d9b978', '#f2e4c2', { steps: 4, to: 250 }), c(cx, cy, R + 8, '#6b5a48'), c(cx, cy, R, '#fbf6e8'), p(`M${cx} ${cy}L${to(0, R - 6)}A${R - 6} ${R - 6} 0 0 1 ${to(12, R - 6)}Z`, '#cf2a27'), s(range(60, i => i % 5 ? `M${to(i * 6, R - 6)}L${to(i * 6, R - 11)}` : '').join(''), '#6b5a48', 2.2), s(range(12, i => `M${to(i * 30, R - 8)}L${to(i * 30, R - 24)}`).join(''), '#3a322c', 7), s(`M${cx} ${cy}L${to(330, 56)}`, '#3a322c', 11), s(`M${cx} ${cy}L${to(0, 90)}`, '#3a322c', 6), c(cx, cy, 9, '#3a322c'),
        p('M0 214H40V196H76V214H120V204H150V250H0ZM250 250V204H290V192H330V210H400V250Z', '#b59a6e'), box(0, 246, 400, 54, '#8a7a66'), box(0, 246, 400, 6, '#a8967c'),
        // bus
        form('M268 168Q268 158 278 158H410V262H268Z', '#a8322c', 'M268 236H410V264H268Z'), p('M278 168H304V188H278ZM312 168H342V188H312ZM350 168H380V188H350ZM388 168H410V188H388ZM278 206H304V232H278ZM312 206H342V232H312ZM350 206H380V232H350ZM388 206H410V232H388Z', '#f7e8c4'), box(268, 194, 142, 5, '#f2dca8'), c(312, 262, 13, '#2b2622'), c(312, 262, 5, '#b5a890'),
        // the two
        [[62, '#33405a', '#dcdcd6', C.skin, C.skinDk], [136, '#4a3a4e', '#2a1a14', C.skin3, C.skin3Dk]].map(([x, col, hair, sk, sd], i) => [p(`M${x - 20} 250H${x - 3}V296H${x - 21}ZM${x + 3} 250H${x + 20}L${x + 21} 296H${x + 3}Z`, '#26242a'), form(`M${x - 13} 146C${x - 32} 150 ${x - 36} 170 ${x - 36} 200L${x - 33} 268H${x + 33}L${x + 36} 200C${x + 36} 170 ${x + 32} 150 ${x + 13} 146Z`, col, `M${x + 6} 130H${x + 60}V280H${x + 10}Z`), s(`M${x - 27} 176L${x - 28} 246M${x + 27} 176L${x + 28} 246M${x} 172V266`, mix(col, '#101820', .4), 3), p(`M${x - 12} 146L${x} 172 ${x + 12} 146Z`, C.white), box(x - 7, 132, 14, 18, sd), at(x, 116, .56, K.head({ hair: i ? 'bob' : 'short', hairC: hair, skin: sk, dk: sd, eyes: 'down', neck: false, old: !i })), F.poppy(x + 18, 176, 10)])]; } },

  { id: 'customs.poppies',
    alt: 'A huge scarlet poppy is pinned to the lapel of a dark blue coat. Its green stem runs down out of the buttonhole and roots itself in a strip of churned brown mud, where small poppies grow round a rusting coil of wire and a soldier’s helmet.',
    look: 'The poppy on the coat grows out of the battlefield: red flowers sprang up where the soldiers fell.',
    draw: () => [box(0, 0, 400, 300, '#22335c'), p('M0 0H90L150 220H0Z', '#1b294c'), form('M96 0L250 0 330 96 268 126 300 172 176 260Z', '#2f4678', 'M190 0H260L330 96 268 126 300 172 176 260 230 130Z', '#0c1530', .3), s('M96 0L176 250M250 0L330 96 268 126 300 172 176 256', '#162140', 4), p('M0 0H96L30 0Z', C.white), p('M0 0H88L128 118 0 60Z', '#e8edf0'), p('M0 0H40L78 80 30 70Z', '#8a2a34'),
      s('M250 150H282', '#162140', 6), s('M214 118C222 170 206 200 214 258', '#4f9a4c', 10), p('M212 206C184 190 164 194 150 180C154 206 180 224 212 220ZM214 188C236 172 258 178 272 162C272 190 246 206 214 204Z', '#4f9a4c'),
      p('M0 252C50 236 90 250 140 242C200 232 260 252 310 240C350 232 380 244 400 238V300H0Z', '#6b452c'), p('M0 276C70 262 120 280 200 268C280 260 340 280 400 266V300H0Z', '#4e2f1e'), s('M214 256L196 280M214 256L222 288M214 256L240 272', '#7fae6a', 4),
      s('M276 262a13 11 0 1 1 20 0a13 11 0 1 1 20 0a13 11 0 1 1 20 0a13 11 0 1 1 20 0', '#a8806a', 3), at(92, 268, 1, form('M-26-4C-26-34 26-34 26-4Z', '#8a9460', 'M4-50H50V20H8Z'), form('M-40 0C-32-10 32-10 40 0C28 8-28 8-40 0Z', '#a0aa74', 'M0-10H50V20H0Z'), { rot: -12 }),
      s('M34 274V240M58 284V256M140 282V248M170 290V264M372 280V240M344 290V262', '#4f8a44', 4), K.repeat([[34, 236], [58, 254, .8], [140, 244], [170, 260, .8], [372, 236, 1.1], [344, 258, .8]], [p('M0 10C-16 14-20-8-8-10C-4-18 12-16 10-8C20-4 14 14 0 10Z', '#d8302c'), c(0, 0, 4, '#1c1720')]),
      F.poppy(214, 90, 76, '#d8262c'), s('M120 128L148 116M282 76L322 60', '#dfe7ea', 5), c(324, 59, 7, '#f4f6f4')] },

  { id: 'customs.bank-holidays',
    alt: 'A grand bank with columns has its metal shutter pulled down. On its steps, turned into a beach, stand three empty striped deckchairs: two green ones under a blossoming tree and one orange one under a blazing sun. A bowler hat and a bucket and spade lie in the sand.',
    look: 'The bank is shut, so out come the deckchairs: two in spring, by the blossom, and one under the August sun.',
    draw: () => { const chair = (a, b) => [s('M-26 0L18-62M-4-62L26 0M-15-16H20', '#8a5a2c', 6), form('M-4-66L20-62C10-40-4-26-24-10L-32-20C-18-32-8-46-4-66Z', a, 'M20-70L20-40-20-4H40V-70Z', C.ink, .1), s('M3-62C0-46-14-28-28-16M13-61C6-42-6-28-22-12', b, 4)];
      return [K.sky('#2fb4d8', '#aee8ea', { steps: 3, to: 230 }), c(352, 50, 34, '#ffe04a'), K.rays(352, 50, 14, '#ffe04a', { r: 62, opacity: .8 }), 
        // bank
        box(94, 208, 212, 12, '#e8dcc0'), form('M106 96H294V210H106Z', '#f7efdc', 'M240 90H300V214H240Z', '#6b5a3a', .2), form('M88 96L200 28 312 96Z', '#f7efdc', 'M206 20L320 100H214Z', '#6b5a3a', .25), p('M118 88L200 42 282 88Z', '#d9c9a4'), L.piggy(196, 86, .28, '#e8a03a'), box(92, 94, 216, 9, '#cfbf98'),
        form('M158 112H242V208H158Z', '#8a979e', 'M206 104H250V210H214Z'), s(range(9, i => `M158 ${120 + i * 10}H242`).join(''), '#66737b', 3), box(154, 106, 92, 10, '#59626b'), at(200, 200, 1, box(-9, -12, 18, 14, C.gold), s('M-5-12V-17A5 5 0 0 1 5-17V-12', '#59626b', 4)),
        K.repeat([[122, 0], [146, 0], [254, 0], [278, 0]], [box(-8, 106, 16, 100, C.white), box(2, 106, 6, 100, '#d8cdb0'), box(-11, 102, 22, 7, '#e8dcc0'), box(-11, 203, 22, 7, '#e8dcc0')]),
        p('M0 226C100 212 300 212 400 226V300H0Z', '#f7d98a'), p('M0 262C120 250 280 262 400 250V300H0Z', '#efc868'),
        // blossom tree
        s('M26 262C32 200 24 170 40 120M32 180L64 140M30 190L6 150', '#6b3f2a', 11), dots([[10, 140], [34, 112], [64, 128], [50, 90], [22, 84], [80, 104], [0, 110], [44, 142]], '#f7a8c4', 44), dots([[20, 120], [48, 104], [70, 118], [30, 92], [6, 128]], '#ffd3e2', 14),
        K.repeat([[88, 284, 1.3], [164, 288, 1.3]], chair('#3fa85a', C.white)), at(300, 286, 1.4, chair('#f0641e', '#ffe04a')),
        dots([[40, 276], [120, 292], [16, 288], [128, 262]], '#f7a8c4', 6), at(232, 286, 1, p('M-14-14C-14-34 14-34 14-14Z', C.ink), p('M-24-14Q0-6 24-14Q18-4 0-5Q-18-4-24-14Z', C.ink)), at(368, 288, 1, form('M-14-24H14L9 0H-9Z', '#d8262c', 'M4-30H20V4H4Z'), s('M-13-24A13 14 0 0 1 13-24', C.white, 3), s('M18 0L26-30', '#2f6fd0', 5))]; } },

  { id: 'customs.public-hol-easter',
    alt: 'Two books stand on a lilac shelf, held up between two heavy bookends. The left bookend is a dark stone hill with a cross on it; the right one is a bright painted egg with a rabbit. One book has a crescent moon on its spine and the other a rising sun.',
    look: 'The bookends are the holidays: Good Friday on the left, Easter Monday on the right, with the two weekend days between them.',
    draw: () => [box(0, 0, 400, 300, '#cdb4ec'), K.rays(200, 130, 20, '#dccaf4', { opacity: .7 }), box(0, 252, 400, 48, '#6b4a8e'), box(0, 246, 400, 10, '#8f6cb5'),
      // Friday
      form('M20 248V222C50 190 62 178 88 176C116 178 128 192 144 214V248Z', '#5a5468', 'M96 170H150V250H90Z'), box(126, 96, 18, 152, '#46404f'), K.cross(80, 182, 128, '#3a2f3a'), box(80, 54, 9, 128, '#241c26'), c(80, 90, 62, '#fff4d8', 'opacity=".22"'), box(16, 238, 128, 12, '#46404f'),
      // weekend
      form('M146 74H200V248H146Z', '#2f4f9a', 'M182 60H204V250H182Z'), box(146, 90, 54, 6, C.goldLt), box(146, 226, 54, 6, C.goldLt), F.crescent(174, 158, 19, C.goldLt), F.star(184, 126, 6, C.white), F.star(162, 194, 6, C.white),
      form('M200 60H256V248H200Z', '#f0a02c', 'M238 50H260V250H238Z'), box(200, 78, 56, 6, C.white), box(200, 226, 56, 6, C.white), clip('M200 100H256V172H200Z', K.rays(228, 172, 14, C.white, { from: 180, sweep: 180, r: 52, opacity: .9, w: .4 }), c(228, 172, 20, '#fff3b8')), box(206, 172, 44, 5, C.white),
      // Monday
      box(258, 96, 18, 152, '#3f9a5c'), box(258, 238, 128, 12, '#3f9a5c'), form('M322 92C288 92 276 158 276 188C276 222 296 240 322 240C348 240 368 222 368 188C368 158 356 92 322 92Z', '#ff6f9c', 'M332 80H380V250H318C346 220 350 140 332 80Z', '#7a0a3a', .28), clip('M322 92C288 92 276 158 276 188C276 222 296 240 322 240C348 240 368 222 368 188C368 158 356 92 322 92Z', s('M270 140L288 126 306 140 324 126 342 140 360 126 378 140', '#ffe04a', 9), s('M270 208Q284 196 298 208T326 208T354 208T382 208', '#5fd0c8', 9), dots(range(6, i => [280 + i * 17, 172]), C.white, 12)),
      at(366, 238, .9, form('M-22 0C-34-26-18-44 0-44C20-44 28-22 20 0Z', C.white, 'M4-50H30V4H4Z', '#7f97a5', .3), p('M-12-66C-22-92-14-108-8-106C0-102-2-84-2-68ZM4-68C4-88 14-106 20-102C26-96 18-78 12-64Z', C.white), p('M-10-74C-14-90-11-98-9-98C-5-94-6-82-6-72Z', '#f7a8c4'), c(0, -56, 17, C.white), dots([[-6, -58], [7, -58]], C.ink, 4.5), p('M-3-51H4L0-47Z', '#e8708a'))] },
];
