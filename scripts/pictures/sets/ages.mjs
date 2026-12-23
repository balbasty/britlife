// Age limits, and the ages of history (contrast "ages"). Numbers are things you can count: candles, dice, peas, bubbles, jurors.
import * as K from '../kit.mjs';
import * as F from '../props/festivals.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const W = 'law.', P = 'leisure-places.', M = 'community.', E = 'early-britain.';
/** Small plain head for crowds, about 40 tall. */
const face = (x, y, k, skin, hair, style = 'M-15-2C-18-28 18-28 15-2C10-14-10-14-15-2Z', extra = '') => at(x, y, k, p('M-14-6C-14-26 14-26 14-6C14 12 6 20 0 20C-6 20-14 12-14-6Z', skin), p('M2-20L4 4 2 20C8 19 14 10 14-6C14-14 10-20 2-20Z', C.ink, 'opacity=".16"'), p(style, hair), K.dots([[-6, 0], [6, 0]], C.ink, 3.6), s('M-4 10Q0 12 4 10', '#8a3a34', 2), extra);
const wheel = (x, y, r) => c(x, y, r, '#17181d') + c(x, y, r * .55, C.stone) + c(x, y, r * .2, '#17181d');

export default [
  { id: M + 'jury-age', cue: 'Jury, 18 to 70', quiz: true,
    alt: 'Twelve people of all ages sit in two rows inside a gigantic opened envelope as if it were a jury box, from a teenager with headphones at the left end to a white-haired woman with glasses at the right.',
    look: 'The envelope is a call to the jury: 12 people, youngest 18 at one end, oldest 70 at the other.',
    draw: () => { const hs = 'M-15-2C-18-28 18-28 15-2C10-14-10-14-15-2Z', lg = 'M-17 16C-22-32 22-32 17 16L11 14C14-8 8-14 0-16C-8-14-14-8-11 14Z', bald = 'M-16 4C-18-6-14-8-13-10L-12 2ZM16 4C18-6 14-8 13-10L12 2Z', turban = 'M-16-4C-22-32 22-32 16-4Q0-16-16-4Z', scarf = 'M-18 22C-26-34 26-34 18 22L10 20C16-4 10-14 0-14C-10-14-16-4-10 20Z';
      const back = [[C.skin, '#c98b3e', hs], [C.skin3, '#1d1715', lg], [C.skin, '#8a3a22', lg], [C.skin2, '#2b55a8', turban], [C.skin, '#9a8f86', hs], [C.skin3, '#8f8a86', hs]], front = [[C.skin, '#5b3a26', hs, s('M-17-2C-20-30 20-30 17-2', '#e8408a', 4) + K.dots([[-16, 0], [16, 0]], '#e8408a', 9)], [C.skin2, '#1d1715', hs], [C.skin2, '#2f9a8e', scarf], [C.skin, '#7a4a2b', bald], [C.skin2, '#a9a29a', hs], [C.skin, '#f1efe8', 'M-19 8C-26-34 26-34 19 8C16-8 10-14 0-14C-10-14-16-8-19 8Z', s('M-10 0a4.500 4.500 0 0 0 9 0a4.500 4.500 0 0 0-9 0M1 0a4.500 4.500 0 0 0 9 0a4.500 4.500 0 0 0-9 0', C.ink, 1.6)]];
      const cols = ['#2f7f86', '#d9732a', '#7a4f9a', '#c4302b', '#4f8a4a', '#2f5f9a'];
      return [box(0, 0, 400, 300, '#6b1a2c'), K.rays(200, 130, 20, '#a8384a', { opacity: .5 }), p('M30 132L200 6 370 132Z', '#d9c08a'), p('M200 6L370 132H200Z', '#c2a468'), c(200, 56, 21, '#c4302b'), K.crown('small', 200, 66, 24, { gold: C.goldLt }), box(38, 116, 324, 90, '#a8894e'),
        back.map(([a, b, d], i) => { const x = 72 + i * 51; return [p(`M${x - 24} 180V148Q${x} 128 ${x + 24} 148V180Z`, cols[(i + 3) % 6]), face(x, 118, 1.02, a, b, d)]; }), 
        front.map(([a, b, d, z], i) => { const x = 58 + i * 57; return [p(`M${x - 28} 230V194Q${x} 172 ${x + 28} 194V230Z`, cols[i]), face(x, 164, 1.2, a, b, d, z)]; }),
        form('M22 190L200 232 378 190V290H22Z', '#f6e6bf', 'M200 190H390V300H60Z', '#8a6a3a', .2), s('M22 190L200 232 378 190', '#c2a468', 4), s('M22 290L150 222M378 290L250 222', '#d9c08a', 4), K.repeat([[330, 262]], [box(-20, -16, 36, 24, '#c4302b')]), s('M250 256q8-8 14 0t14 0 14 0M250 266q8-8 14 0t14 0 14 0', '#8a6a3a', 2.5)]; } },

  { id: M + 'governor-age', cue: 'From 18, no upper limit', quiz: true,
    alt: 'A flight of steps climbs from the gate of a red-brick school up through the clouds and out of the picture. A schoolchild waits behind the gate; adults stand on the steps, older and older, up to a very old woman with a stick, and the steps still go on.',
    look: 'The gate opens at 18, but the stairs have no top: a school governor can be any age above that.',
    draw: () => [K.sky('#4fb0df', '#d6eff2'), K.cloud(90, 40, 1, C.white), K.cloud(236, 40, .8, C.white), 
      // school
      box(0, 176, 126, 124, '#b5462f'), p('M-6 178L60 132 132 178Z', '#6b2a24'), K.brick(0, 176, 126, 124, 8, 6, '#a33c28', 1.5), box(52, 106, 16, 34, C.white), p('M48 108L60 90 72 108Z', '#6b2a24'), c(60, 122, 5.5, C.gold), K.repeat([[10, 192], [50, 192], [90, 192]], [box(0, 0, 26, 34, '#ffe6a0'), s('M13 0V34M0 17H26', C.white, 3)]),
      // steps
      form('M126 300V268H160V244H194V220H228V196H262V172H296V148H330V124H364V100H392V76H400V300Z', '#e8dcc0', 'M126 300L400 110V300Z', '#8a6a4a', .3), s('M126 268H160V244H194V220H228V196H262V172H296V148H330V124H364V100H392V76H400', C.white, 6), 
      K.person(178, 244, 88, { dress: 'suit', c: '#2f7f86', c2: C.white, hair: '#7a3f22', skin: C.skin, arms: [[[8, -76], [18, -62], [14, -48]]] }),
      K.person(246, 196, 88, { dress: 'gown', c: '#d9732a', c2: '#f0b36a', hair: '#1d1715', skin: C.skin3, long: true, arms: [[[-9, -74], [-16, -58], [-10, -44]]] }),
      K.person(312, 148, 88, { dress: 'coat', c: '#4a5a86', c2: C.cream, hair: '#a9a29a', skin: C.skin2, arms: [[[9, -76], [18, -60], [14, -46]]] }),
      // the oldest
      s('M350 124V58l-8-4', C.brownDk, 4), at(374, 100, 1, K.person(0, 0, 86, { dress: 'gown', c: '#a8328a', c2: '#c95fb0', hair: C.white, arms: [[[-9, -72], [-18, -60], [-26, -48]]] }), c(0, -88, 5, C.white)),
      // pupil behind the gate
      face(92, 252, .92, C.skin, '#c98b3e'), p('M74 300V278Q92 262 110 278V300Z', '#2f5f3a'), p('M88 270L92 292 97 270Z', '#ffd34d'), s('M66 300V250M78 300V246M118 300V246M130 300V250M66 262H130M66 288H130M92 300V262M104 300V262', '#1f3a4a', 4)] },

  { id: M + 'ncs', cue: 'Aged 16 and 17', quiz: true,
    alt: 'Two teenagers in bright T-shirts, one slightly taller than the other, paint a dull grey village hall turquoise. One swings a giant paint roller, leaving a wide wet stripe. Two small tents stand on the hill behind.',
    look: 'Exactly two teenagers, 16 and 17: a summer of tents, teamwork and painting the village hall.',
    draw: () => [K.sky('#ffb27a', '#ffe9c0', { to: 200 }), p('M280 190C320 160 370 156 400 160V300H260Z', '#8fbf5a'), F.tent(330, 180, .42, '#d8315b'), F.tent(376, 182, .42, '#f7b733'),
      // hall
      box(0, 92, 300, 208, '#a9aaa6'), p('M-20 94L150 6 320 94Z', '#6b4a44'), p('M150 6L320 94H150Z', '#573a38'), c(150, 62, 13, C.goldLt), s('M0 128H300M0 164H300M0 200H300M0 236H300M0 272H300', '#94958f', 2.5),
      p('M0 92H74V120H58V148H92V300H0Z', '#27b0b5'), p('M92 100H252V166H92Z', '#27b0b5'), p('M252 100H262V112H254V128H266V140H256V156H262V166H252Z', '#27b0b5'), s('M110 166v18M150 166v30M196 166v14', '#27b0b5', 7), s('M100 112H244M100 124H210', '#7fdcdc', 3), 
      // giant roller
      s('M270 134H290V190L246 214', '#4a4a55', 6), form('M232 98H268V168H232Z', '#f7f3e6', 'M252 90H280V180H252Z', '#27b0b5', .7),
      // teens
      F.bust(148, 238, .8, { c: '#f7c52f', h: { hair: 'long', long: .5, hairC: '#2b1d1a', skin: C.skin3, dk: C.skin3Dk, lips: '#6b1f24' }, front: [F.star(0, 58, 18, '#d8315b')] }), F.arm([[178, 272], [222, 258], [238, 222]], '#f7c52f', { w: 24, k: .66, pose: 'grip', skin: C.skin3, dk: C.skin3Dk }), F.arm([[110, 262], [92, 292], [120, 300]], '#e0a72f', { w: 24, k: .6, pose: 'fist', skin: C.skin3, dk: C.skin3Dk }),
      F.bust(338, 220, .86, { c: '#e8408a', h: { hair: 'swept', hairC: '#c4602a', lips: '#b93a2c' }, front: [c(0, 58, 16, C.white)] }), F.arm([[298, 248], [276, 272], [288, 288]], '#c42e70', { w: 25, k: .6, pose: 'fist' }), 
      // paint tin and brush
      form('M250 262H296V304H250Z', '#d9dfe2', 'M280 250H300V310H280Z'), e(273, 262, 23, 6, '#27b0b5'), p('M250 262C256 276 260 288 264 270C270 280 272 274 276 266Z', '#27b0b5'),
      s('M178 226l-2 6M116 200l10 4', '#27b0b5', 5)] },

  { id: 'democracy.standing-mp', cue: 'Candidate at 18, not soldiers', quiz: true,
    alt: 'A young woman with a huge rosette speaks from a bright green doorway. Left outside in the grey rain stand a soldier, an office man with a bowler hat and briefcase, a lord in red and white fur with a little crown, and a man in prison stripes.',
    look: 'From 18 you can stand. The soldier, the civil servant, the peer and the convict are left standing outside the door.',
    draw: () => [box(0, 0, 400, 300, '#8d99a3'), K.brick(0, 0, 200, 240, 6, 4, '#7d8994', 3), box(0, 240, 400, 60, '#5f6b76'), 
      // doorway
      box(192, 0, 208, 270, '#d9c9a0'), p(K.arch(206, 14, 180, 256), '#0e3b2a'), clip(K.arch(214, 22, 164, 248), box(210, 20, 180, 260, '#1f7a4a'), K.rays(296, 120, 18, '#6fc48a', { opacity: .45 }), box(210, 226, 180, 50, '#175c38'), s('M210 226H380', '#5fae7a', 5)), p('M206 36V270L174 292V20Z', '#14523a'), p('M200 60V130L182 136V56ZM200 156V244L182 256V160Z', '#0e3b2a'), c(184, 150, 4, C.gold),
      // candidate
      F.bust(296, 162, .92, { c: '#2b3a6b', down: 150, h: { hair: 'bob', hairC: '#5a2a1c', skin: C.skin2, dk: C.skin2Dk, lips: '#a9333f' }, collar: C.white }), F.arm([[342, 190], [370, 160], [360, 118]], '#33447c', { w: 26, k: .7, pose: 'open', skin: C.skin2, dk: C.skin2Dk }),
      at(266, 216, 1, p('M-12 14L-20 58-8 50 0 60 4 14ZM12 14L20 58 8 50 0 60-4 14Z', '#f7b733'), F.star(0, 0, 33, '#f7b733', 14, .82), F.star(0, 0, 23, C.white, 14, .82), c(0, 0, 13, '#f7b733')),
      p('M240 260H352L364 300H228Z', '#7a4a2b'), box(234, 252, 124, 12, '#a8703c'),
      // left outside
      K.person(30, 270, 128, { dress: 'coat', c: '#5b6b45', c2: '#46543a', legs: '#46543a', arms: [[[-9, -74], [-14, -56], [-13, -40]], [[9, -74], [14, -56], [13, -40]]] }), p('M17 151C16 132 44 132 43 151Z', '#3d4a35'),
      K.person(76, 280, 128, { dress: 'suit', c: '#23262e', c2: C.white, arms: [[[9, -74], [14, -56], [15, -42]]] }), p('M58 163Q76 169 94 163L92 159H88C88 142 64 142 64 159H60Z', '#17181d'), form('M84 222H110V242H84Z', '#8a5630', 'M98 215H115V250H98Z'), 
      K.person(122, 274, 128, { dress: 'cloak', c: '#b8242c', c2: '#d9b36a', hair: '#dcdcd6' }), p('M106 176C108 162 136 162 138 176L142 194H102Z', C.white), K.dots([[110, 186], [122, 180], [134, 186], [116, 172], [128, 172]], C.ink, 3.500), K.crown('coronet', 122, 151, 24),
      K.person(162, 284, 122, { dress: 'coat', c: '#e4e4dc', c2: '#e4e4dc', legs: '#e4e4dc', hair: '#3a2a22', arms: [[[-9, -74], [-14, -56], [-5, -46]], [[9, -74], [14, -56], [5, -46]]], armC: '#e4e4dc' }), s('M148 196H176M146 208H178M144 220H180M144 232H180M146 244H178M150 256H174M150 268H174', '#3a3f48', 5),
      s('M20 20l-8 24M60 50l-8 24M110 16l-8 24M150 60l-8 24M40 100l-8 24M90 100l-8 24M160 110l-8 24M10 140l-8 24M126 110l-8 24', '#d3dde3', 3, 'opacity=".8"')] },

  { id: E + 'hunter-gatherers', cue: 'Stone Age, follow the herd', quiz: true,
    alt: 'A cave wall in ochre and firelight, painted in the style of prehistoric art. A great yellow horse with a black mane and running deer with branching antlers cross the rock; small stick figures with spears follow on foot. There are hand prints beside them.',
    look: 'Painted like a cave wall: no farms, no fences, just people walking after deer and horses.',
    draw: () => { const deer = [p('M-44-46C-30-54 10-52 26-54L40-74 38-84 58-78 62-72 48-68C44-54 40-42 28-34L-36-30C-46-34-48-42-44-46Z', '#8a2f1c'), s('M-38-34L-52-14-60-6M-30-34L-34-14-46 0M22-36L36-18 50-14M16-34L20-14 34-4', '#8a2f1c', 5), s('M42-82C34-98 38-112 28-122M38-98L24-104M37-108L48-120M46-82C50-96 60-100 62-114M54-98L66-102', '#3a1a12', 3.5), s('M-44-46l-8 4', '#8a2f1c', 5)];
      const man = [s('M0-26L-12 0M0-26L12-2M0-26L4-50M3-46L20-40M3-46L-12-36', '#2b1712', 5.5), c(6, -58, 7, '#2b1712'), s('M-14-22L40-52', '#2b1712', 3), p('M38-56L50-58 43-47Z', '#2b1712')];
      const print = [c(0, 0, 25, '#b5492a', 'opacity=".55"'), s('M-8-2L-14-18M-2-4L-4-23M4-3L6-22M9 0L15-15M8 8L19 4', '#efc98a', 6), c(0, 6, 10, '#efc98a')];
      return [box(0, 0, 400, 300, '#d99a4e'), c(190, 140, 210, '#e6b066'), c(180, 130, 140, '#efc27c'), p('M0 0H400V34C340 18 310 46 250 26C190 8 150 40 90 24C50 14 30 60 0 70ZM0 300V262C60 282 120 262 190 278C260 290 330 258 400 270V300ZM400 60C372 100 392 160 370 210C380 240 400 250 400 260Z', '#7a4426'), s('M60 90C100 80 120 96 160 88M300 90C320 120 350 110 370 130M40 200C60 210 70 230 100 232', '#c98a42', 3),
        F.horse(238, 206, 1.12, { col: '#e8a32c', dark: '#9a4f1c', mane: '#2b1712', hoof: C.ink, face: false }), c(334, 63, 3.2, '#2b1712'), s('M168 108C200 96 240 100 270 94', '#2b1712', 4), K.dots([[196, 130], [214, 122], [230, 134], [204, 146], [246, 124], [222, 148]], '#9a4f1c', 8),
        K.repeat([[86, 150, .82], [334, 266, .72], [232, 272, .72]], deer), K.repeat([[40, 266, 1], [92, 262, 1.1], [150, 268, .95]], man), K.repeat([[52, 78, .9], [366, 178, .7]], print)]; } },

  { id: E + 'bronze-age', cue: 'Stone, then bronze', quiz: true,
    alt: 'A winners’ podium by firelight. On the first block lies a grey stone axe; on the tallest, in a burst of light, a gleaming bronze sword with a gold neck ring; on the last, in the shadows, a dark iron spearhead still waiting.',
    look: 'A podium of metals: after stone comes bronze, about 4,000 years ago, and iron is next.',
    draw: () => [box(0, 0, 400, 300, '#33180f'), c(200, 130, 190, '#4f2413'), c(200, 120, 140, '#7a3a18'), c(200, 110, 92, '#b5601f'), K.rays(200, 110, 24, '#ffb84a', { opacity: .35, r: 300 }), 
      p('M0 262C80 252 320 252 400 262V300H0Z', '#1d0d08'),
      form('M34 214H142V286H34Z', '#8a8f8f', 'M110 200H150V300H110Z'), form('M142 172H262V286H142Z', '#c9782c', 'M224 160H270V300H224Z', '#5a2408', .5), form('M262 226H370V286H262Z', '#3d434a', 'M336 220H380V300H336Z', '#000', .4), box(34, 214, 108, 8, '#b9bfbe'), box(142, 172, 120, 9, '#f0a850'), box(262, 226, 108, 8, '#59626b'),
      // stone axe
      at(88, 212, 1, s('M-34-4L30-66', '#6b4027', 9), form('M6-84C20-90 44-66 42-50C34-42 22-44 14-50C6-58 2-72 6-84Z', '#aab0b0', 'M20-44L44-70V-40H16Z', C.ink, .35), s('M16-60L30-46M10-54L24-40', C.cream, 4)),
      // bronze sword and torc
      at(12, 10, .94, form('M200 0C212 20 216 60 209 96L206 128H194L191 96C184 60 188 20 200 0Z', '#f2ab4c', 'M200-4H230V130H200Z', '#8a3f10', .55), s('M200 14V124', '#ffe0a0', 2.500), form('M178 126C186 118 214 118 222 126L218 136H182Z', '#d98a34', 'M202 110H230V140H202Z', '#5a2408', .5), box(194, 136, 12, 24, '#8a4a1c'), e(200, 164, 13, 7, '#f2ab4c')),
      s('M168 160A32 17 0 1 0 232 160', C.goldDk, 10), s('M168 159A32 17 0 1 0 232 159', C.goldLt, 6, 'stroke-dasharray="4 7"'), K.dots([[168, 157], [232, 157]], C.goldLt, 14),
      // iron, waiting
      form('M316 140C330 158 334 178 324 194L322 224H310L308 194C298 178 302 158 316 140Z', '#59626b', 'M316 136H340V230H316Z', '#000', .45), 
      K.dots([[40, 60], [80, 130], [330, 50], [360, 110], [120, 40], [286, 96], [30, 180], [376, 180], [250, 30], [146, 100]], '#ffb84a', 5)] },

  { id: E + 'round-barrows', cue: 'Round houses, round tombs', quiz: true,
    alt: 'Two matching round shapes side by side. On the left by day, a round house with a pointed thatched roof, smoke and a warm doorway under a full sun. On the right by night, a round grassy mound under a full moon, cut open to show a clay beaker laid inside.',
    look: 'Round in life, round in death: the house by day, the grassy burial mound by night.',
    draw: () => [box(0, 0, 200, 300, '#8fd0e0'), box(200, 0, 200, 300, '#28305c'), c(100, 108, 88, '#ffe9a0'), c(300, 108, 88, '#cfd6ea'), c(326, 78, 11, '#b3bcd6'), c(280, 60, 7, '#b3bcd6'), 
      p('M0 214C60 204 140 206 200 210V300H0Z', '#7fb84f'), p('M200 210C260 204 340 206 400 214V300H200Z', '#2f5a48'), e(100, 248, 92, 20, '#6aa040'), e(300, 248, 92, 20, '#234838'),
      // house
      s('M102 72C92 56 116 48 104 30C96 16 112 10 108-4', C.white, 8, 'opacity=".85"'), form('M36 190H164V240Q100 258 36 240Z', '#c49a63', 'M112 180H170V260H112Z'), s('M46 194V240M58 194V244M70 194V246M130 194V246M142 194V244M154 194V240', '#8a6238', 3), p('M82 250V206Q100 194 118 206V250Z', '#3a2013'), p('M88 250V214Q100 204 112 214V250Z', '#ffb84a'),
      form('M100 70C76 118 44 160 16 196Q100 222 184 196C156 160 124 118 100 70Z', '#d9a441', 'M104 60C116 130 130 180 126 220H200V60Z', '#6b3a10', .35), s('M92 100L64 196M100 96V204M108 100L138 196M84 122L40 192M116 122L162 190', '#a8752a', 2.500), p('M100 62L88 86H112Z', '#8a5c22'),
      // mound
      form('M208 240C212 160 250 122 300 120C350 122 388 160 392 240Q300 262 208 240Z', '#5f9a4a', 'M316 110H400V260H330C346 210 340 150 316 110Z', '#10302a', .45), s('M236 176l4-9M262 150l3-9M344 152l-3-9M368 184l-3-9M226 214l4-9M376 220l-3-9', '#8fc46a', 4),
      p('M256 246C252 206 272 180 300 180C328 180 348 206 344 246Q300 254 256 246Z', '#6b4630'), p('M264 244C262 212 278 190 300 190C322 190 338 212 336 244Q300 250 264 244Z', '#2b1a14'), form('M284 242C278 226 292 218 288 204H312C308 218 322 226 316 242Z', '#d98a4a', 'M302 200H330V250H302Z'), s('M287 230H313M289 222H311M290 210H310', '#7a3f1c', 2.500), box(278, 241, 44, 5, '#8a6a4a'),
      K.repeat([[214, 246], [386, 246], [244, 258], [356, 258]], form('M-9 4C-11-6-5-12 1-11C8-10 11-2 9 4Z', '#a9b0c0', 'M2-14H14V8H2Z')), K.dots([[214, 30], [384, 26], [388, 90], [212, 100], [226, 60], [372, 56]], '#e8ecf8', 4), box(197, 0, 6, 300, C.paper)] },

  { id: W + 'smoking-alcohol', cue: 'Shop says no, smoke outside', quiz: true,
    alt: 'A shopkeeper in an apron holds up a flat palm to say stop, one arm guarding a bottle and a packet of cigarettes on the counter. Through the window beside her, two people huddle under one umbrella in pouring rain, smoking.',
    look: 'The shopkeeper’s hand says no: not under 18. And the smokers must stand outside in the rain.',
    draw: () => [box(0, 0, 400, 300, '#52728a'), box(0, 0, 230, 240, '#3f5a70'), s('M0 62H226M0 124H226M0 186H226', '#7a4a2b', 8),
      K.repeat([[24, 58, .48], [80, 58, .48], [198, 58, .48], [24, 120, .48], [198, 120, .48]], F.bottle(0, 0, 100, '#7fae8a', C.cream)), K.repeat([[52, 58], [40, 120], [62, 120], [170, 58]], [box(-9, -30, 18, 30, C.white), box(-9, -30, 18, 11, '#c4302b')]),
      // window
      box(236, 14, 152, 190, '#24384a'), clip('M244 22H380V196H244Z', box(240, 20, 150, 180, '#8fa3b0'), p('M240 170H390V200H240Z', '#5f7482'), 
        K.person(292, 194, 96, { dress: 'coat', c: '#7a3f5a', c2: '#a86a86', hair: '#5a3420', arms: [[[8, -76], [18, -82], [12, -90]]] }), K.person(336, 194, 102, { dress: 'coat', c: '#4a5a3a', c2: '#7f8f63', hair: '#1d1715', skin: C.skin3, arms: [[[-8, -76], [-18, -80], [-11, -88]]] }),
        s('M305 107l9-3M325 104l-9-3', C.white, 3), s('M314 70V160', '#24384a', 3), form('M250 78C262 34 366 34 378 78Q362 68 346 78 330 68 314 78 298 68 282 78 266 68 250 78Z', '#d8315b', 'M316 30H390V90H316Z'), s('M302 98c-6-8 4-12-2-20M328 98c6-8-4-12 2-20', C.white, 3),
        s('M250 30l-6 18M276 26l-6 18M346 24l-6 18M374 40l-6 18M256 100l-6 18M258 140l-6 18M372 100l-6 18M368 140l-6 18M274 160l-6 18M360 176l-6 18', '#e4eef3', 3)), s('M312 22V34M244 196H380', '#24384a', 4),
      // shopkeeper
      F.bust(120, 176, 1.02, { c: '#e8a03c', down: 120, h: { hair: 'bob', hairC: '#8f8a86', old: true, lips: '#a9333f' }, front: [p('M-34 40H34L40 124H-40Z', '#1f6b52'), s('M-34 40L-20 4M34 40L20 4', '#1f6b52', 7)] }),
      box(0, 246, 400, 54, '#7a4a2b'), box(0, 240, 400, 12, '#a8703c'),
      F.arm([[174, 210], [214, 236], [226, 182]], '#d98a2a', { w: 30, k: .1, pose: 'fist' }), at(226, 176, 1.32, K.hand('palm'), { rot: -90 }),
      F.bottle(58, 288, 106, '#2f6b3f'), at(98, 288, 1, form('M-15 0V-46H15V0Z', C.white, 'M4-60H20V4H4Z'), box(-15, -46, 30, 16, '#c4302b'), s('M-8-46V-56M0-46V-60M8-46V-54', C.white, 5), s('M-8-56V-58M0-60V-62M8-54V-56', '#e09a4a', 5)), F.arm([[68, 212], [24, 246], [30, 272], [110, 276]], '#e8a03c', { w: 27, k: .7, pose: 'grip' })] },

  { id: W + 'youth-court', cue: 'Court for ages 10-17', quiz: true,
    alt: 'Two hands hold up a big newspaper. The boy’s photo on the front page is blurred into large coloured squares. Behind it, heavy courtroom doors are shut and a rope hangs across them.',
    look: 'A blurred face in the paper and a closed door: a young person’s mistake stays private.',
    draw: () => { const m = { b: '#a9bcc6', d: '#8ba1ad', h: '#3a2a26', i: '#5a4034', s: '#efc19a', t: '#dba77c', u: '#c08a62', r: '#c4684a', g: '#4f7f8a', k: '#3a6470' };
      const rows = ['bbbhhbbd', 'bbhhihbd', 'bhisstid', 'bhsststd', 'bbutsutd', 'bbssttdd', 'bbtrrudd', 'bbbtuddd', 'bggttkkd', 'ggggkkkk'];
      return [box(0, 0, 400, 300, '#4b2e3a'), box(60, 0, 280, 300, '#6e3f33'), box(196, 0, 8, 300, '#3a1f1c'), K.repeat([[74, 14], [214, 14]], [box(0, 0, 112, 96, '#5a3029'), box(8, 8, 96, 80, '#7d4a3b')]), box(48, 0, 12, 300, '#a8764a'), box(340, 0, 12, 300, '#a8764a'), c(20, 60, 0, 'none'),
        s('M30 112Q200 190 370 112', '#c4302b', 11), box(22, 92, 14, 208, C.gold), box(364, 92, 14, 208, C.gold), c(29, 88, 12, C.goldLt), c(371, 88, 12, C.goldLt),
        at(200, 176, 1, box(-136, -124, 278, 260, '#000', 'opacity=".25"'), form('M-142-130H142V140H-142Z', '#f1ede2', 'M4-140H150V150H4Z', '#8a8272', .16), box(-126, -116, 252, 20, '#2b2d33'), s('M-126-86H126', '#2b2d33', 3), 
          box(-126, -74, 136, 170, '#2b2d33'), Object.entries(m).map(([k, col]) => p(rows.map((r, y) => [...r].map((q, x) => q === k ? `M${-122 + x * 16} ${-70 + y * 16.200}h16.300v16.400h-16.300Z` : '').join('')).join(''), col)),
          s(range(12, i => `M26 ${-68 + i * 14}H${i % 4 === 3 ? 88 : 124}`).join(''), '#9a9486', 5), s('M-126 112H124M-126 126H60', '#9a9486', 5), { rot: -3 }),
        at(52, 236, 1.05, K.hand('fist', {}), { rot: 6 }), at(352, 222, 1.05, K.hand('fist', {}), { flip: true, rot: -10 }), s('M0 256L48 238', '#2f7f86', 40), s('M400 240L356 224', '#2f7f86', 40), s('M38 241L48 238M366 228L356 224', C.white, 34)]; } },

  { id: W + 'ni-number', cue: 'Arrives just before 16', quiz: true,
    alt: 'A two-tier birthday cake with fifteen lit candles; a hand is about to add the sixteenth. In front leans a blue card with a gold crown and a row of nine shapes: two triangles, six dots, one triangle.',
    look: 'The sixteenth candle is just going in. The card shows two letters, six numbers, one letter: yours for life.',
    draw: () => [box(0, 0, 400, 300, '#7ec9c0'), range(9, i => box(i * 48, 0, 24, 300, '#8fd4cb')), s('M0 20Q100 74 200 26 300 74 400 20', C.white, 2.500), K.repeat([[34, 34], [92, 46], [154, 38], [246, 38], [308, 46], [366, 34]], p('M-14-4H14L0 22Z', '#e8408a')), box(0, 254, 400, 46, '#b5673a'), box(0, 250, 400, 8, '#d98d55'),
      e(190, 254, 136, 13, '#e6eef0'),
      form('M72 250V184Q72 176 80 176H300Q308 176 308 184V250Z', '#f3a0b8', 'M232 170H320V260H232Z', '#8a2f55', .35), form('M110 178V130Q110 122 118 122H262Q270 122 270 130V178Z', '#fbe3ec', 'M212 116H280V184H212Z', '#8a2f55', .25), p('M108 126Q108 118 116 118H264Q272 118 272 126V138Q264 152 254 138 244 154 232 138 222 152 210 138 200 154 188 138 178 150 166 138 156 154 144 138 134 150 124 138 114 150 108 138Z', C.white), p('M70 182Q70 172 80 172H300Q310 172 310 182V194Q300 210 288 194 276 212 264 194 252 208 240 194 L142 194Q130 210 118 194 106 212 94 194 82 208 70 194Z', C.white),
      // sixteen candles: eleven on top, four below, one arriving
      F.candles(range(6, i => [116 + i * 26, 120]), 24, 6, '#3f78ab'), F.candles([...range(5, i => [129 + i * 26, 120]), [82, 174], [98, 174], [282, 174], [298, 174]], 24, 6, '#e8408a'),
      s('M265 116V88', '#3f78ab', 7), F.arm([[410, 14], [330, 40], [291, 74]], '#f7b733', { w: 30, k: .74, pose: 'grip', cuff: C.white }),
      // the card
      at(196, 246, 1, form('M-108-52H108V34H-108Z', '#1f4f8f', 'M30-60H120V40H-10Z', '#0a1c3a', .3), K.crown('small', 0, -16, 34, { gold: C.gold, light: C.goldLt }), p('M-90 16L-80-6-70 16ZM-64 16L-54-6-44 16ZM70 16L80-6 90 16Z', C.white), K.dots(range(6, i => [-28 + i * 17, 6]), C.white, 13), { rot: -3 })] },

  { id: W + 'driving-age', cue: 'Moped 16, car 17', quiz: true,
    alt: 'Two roads, one above the other. On the top road a rider on a little turquoise moped passes a row of sixteen candles. On the bottom road a red car passes seventeen candles, and a big car key hangs over the last one.',
    look: 'Sixteen candles for the moped. One more candle and you get the car keys.',
    draw: () => [box(0, 0, 400, 150, '#ffd44a'), box(0, 150, 400, 150, '#f08a5a'), p('M0 92Q100 66 200 88T400 80V150H0Z', '#f5bf2e'), p('M0 240Q100 214 200 236T400 226V300H0Z', '#e0733f'), box(0, 116, 400, 34, '#4a4f5c'), box(0, 266, 400, 34, '#3a3f4c'), box(0, 146, 400, 8, C.white),
      // moped
      at(196, 124, 1.1, wheel(-34, -12, 13), wheel(36, -12, 13), form('M-52-26C-40-42-14-40-8-28L-4-16H18L28-46 34-44 30-22C28-10 20-8 14-8H-10C-16-22-38-26-50-20Z', '#2fa8a8', 'M-60-14H40V0H-60Z'), s('M28-44L22-60M16-62L30-58', C.ink, 4), box(-46, -44, 34, 7, C.ink), 
        p('M-34-50L-8-52 8-34 8-14H18V-8H-2L-4-28-20-34H-34Z', C.navy), form('M-34-48C-36-74-26-84-14-84C-4-82-6-60-10-46Z', '#e8408a', 'M-18-90H0V-40H-18Z'), s('M-18-76L-2-62 18-62', '#c42e70', 8), c(20, -62, 4, C.skin), c(-10, -98, 14, C.white), p('M-6-104H6C6-94 4-90-2-88H-8Z', C.ink), p('M-24-98C-24-116 2-118 4-102Z', '#e8408a')),
      // car
      at(186, 272, 1.2, form('M-88-14C-92-34-80-42-58-44L-36-68C-32-72 20-74 28-68L52-44C78-42 90-36 88-14Z', '#d8262c', 'M-100-24H100V0H-100Z'), p('M-48-44L-30-63H-6V-44ZM2-44V-63H22L42-44Z', '#c9e6ee'), c(-14, -52, 7, C.skin), p('M-22-54C-22-64-6-64-7-54Z', C.brownDk), c(18, -52, 7, C.skin2), p('M10-54C10-64 26-64 25-54Z', '#1d1715'), s('M-2-44V-16M-88-28H88', '#8f1218', 2.500), c(80, -30, 5, '#ffe08a'), wheel(-50, -10, 16), wheel(50, -10, 16)),
      F.candles(range(16, i => [18 + i * 22.700, 147]), 17, 6, C.white), F.candles(range(17, i => [18 + i * 22.700, 298]), 17, 6, C.white),
      // the key
      at(370, 214, 1.1, c(0, -12, 13, 'none', `stroke="${C.ink}" stroke-width="7"`), s('M0 2V38M0 26H10M0 36H12', C.ink, 7)), F.star(340, 196, 9, C.white, 4, .3), F.star(388, 180, 7, C.white, 4, .3)] },

  { id: W + 'licence-70', cue: 'After 70, every 3 years', quiz: true,
    alt: 'A white-haired driver in a scarf and glasses steers an old open-top green car along a road that winds over orange autumn hills. Three red post boxes stand along the road, with three white stones before each one.',
    look: 'After 70 the road has a rhythm: three milestones, one for each year, then a form to post.',
    draw: () => { const post = [[90, 203, .66], [262, 150, .46], [356, 92, .32]], stones = [[10, 219, .95], [33, 214, .9], [56, 209, .85], [158, 184, .75], [190, 172, .7], [222, 162, .65], [288, 134, .5], [308, 122, .46], [328, 110, .42]];
      return [K.sky('#f7c98a', '#fdeccb', { to: 170 }), c(70, 54, 26, '#fff6dc'), p('M200 120C260 60 340 60 400 70V200H160Z', '#e08a3a'), p('M0 170C60 120 160 110 230 140C300 160 360 140 400 130V300H0Z', '#d9702c'), p('M0 200C100 170 200 160 270 170C330 180 380 170 400 164V300H0Z', '#c4562a'),
        p('M400 60C372 84 330 92 312 112C290 134 262 146 220 162C160 182 60 196 0 212V300H400V270C300 264 240 230 262 196C280 172 330 146 346 120C358 104 380 92 400 86Z', '#6b5a5e'), s('M0 252C100 236 180 216 232 184C280 156 320 134 334 112C346 98 376 82 398 74', '#f7e6c0', 3.500, 'stroke-dasharray="16 14"'),
        K.repeat([[330, 214, 1.1], [376, 236, 1.3], [300, 252, .9], [30, 160, .6], [206, 130, .5]], [box(-3, -26, 6, 28, C.brownDk), c(0, -42, 20, '#e8a02c'), c(9, -36, 14, '#c9761c'), c(-9, -34, 12, '#f2b94c')]),
        K.repeat(stones, [form('M-8 2V-14C-8-24 8-24 8-14V2Z', C.white, 'M2-26H12V4H2Z', '#7d6a5a', .4)]), K.repeat(post, F.pillbox(0, 0, 1)),
        // car
        at(182, 286, 1.18, e(0, 0, 110, 7, '#3a2f35', 'opacity=".5"'), form('M-104-18C-108-44-92-54-60-54H10L30-52C70-54 100-48 104-22L100-12H-100Z', '#1f6b52', 'M-120-30H120V0H-120Z'), p('M-54-54C-54-62-6-62-4-54Z', '#5a2c1c'), s('M26-54L16-84', C.stone, 4), p('M22-54L13-82 20-84 32-54Z', '#d5ecf0', 'opacity=".8"'), s('M-100-34H96', C.goldLt, 3), c(98, -34, 8, '#ffe9a0'), s('M20-20V-50', '#124535', 2.500),
          form('M-50-54C-50-76-40-82-28-82C-14-82-8-74-8-54Z', '#8a2f55', 'M-26-90H0V-50H-26Z'), s('M-22-72L-4-62 8-66', '#a8426c', 10), s('M12-58L4-74', C.ink, 4), c(8, -67, 5, C.skin),
          at(-26, -104, .5, K.profile({}), p('M-22-52C6-62 26-46 22-32C6-40-4-30-4-10C-10 10-30 14-40 0C-50-20-40-46-22-52Z', C.white), s('M4-8a9 9 0 1 0 18 0a9 9 0 1 0-18 0M4-8L-14-12', C.ink, 3.500)), form('M-44-84C-34-76-20-76-14-82L-12-74C-20-68-36-68-44-74ZM-42-80C-60-90-72-78-92-86C-86-76-88-72-94-66C-74-64-60-70-42-72Z', '#ffd34d', 'M-100-74H-40V-60H-100Z'),
          [-66, 62].map(x => [c(x, -8, 20, '#17181d'), c(x, -8, 11, C.cream), c(x, -8, 4, '#17181d')]))]; } },

  { id: P + 'tv-concessions', cue: 'Free over 75, blind half', quiz: true,
    alt: 'An old wooden television against swirly purple wallpaper. On top blazes a cake crowded with seventy-five tiny candles. Leaning on the set are a white cane and dark glasses, and beside them lies a gold coin cut in half.',
    look: 'Seventy-five candles: a free licence. White cane and dark glasses: half price, like the cut coin.',
    draw: () => [box(0, 0, 400, 300, '#5b2f66'), K.repeat(range(24, i => [28 + (i % 6) * 70 + ((i / 6 | 0) % 2) * 34, 24 + (i / 6 | 0) * 62]), [c(0, 0, 22, '#73407f'), c(0, 0, 13, '#5b2f66'), c(0, 0, 6, '#c9723a')]), box(0, 250, 400, 50, '#c98a4b'), box(0, 244, 400, 8, '#8a5630'),
      // TV
      s('M124 262L112 290M284 262L296 290', '#3a2013', 9), form('M92 130H316Q326 130 326 140V256Q326 266 316 266H92Q82 266 82 256V140Q82 130 92 130Z', '#a8622f', 'M250 120H330V270H250Z'), p('M104 144H252Q262 144 262 154V242Q262 252 252 252H104Q94 252 94 242V154Q94 144 104 144Z', '#2b1c18'), form('M112 152H244Q254 152 254 162V234Q254 244 244 244H112Q102 244 102 234V162Q102 152 112 152Z', '#5fc4c9', 'M178 140H260V250H150Z', '#123a4a', .25), p('M112 160H150L122 200H112Z', C.white, 'opacity=".45"'), c(294, 164, 14, C.cream), c(294, 200, 14, C.cream), s('M294 164V154M294 200L302 194', '#3a2013', 4), s('M280 226H308M280 236H308M280 246H308', '#5a3018', 3),
      // cake with 75 candles in five rows of fifteen
      e(204, 129, 108, 8, '#e6eef0'), form('M110 128V88Q204 104 298 88V128Q204 136 110 128Z', '#f3a0b8', 'M230 80H310V140H230Z', '#8a2f55', .3), e(204, 86, 94, 26, C.white), s('M110 106Q204 122 298 106', '#e8408a', 5, 'stroke-dasharray="0.1 11"'),
      c(204, 60, 70, '#ffd97a', 'opacity=".22"'), ...range(5, r => { const y = 72 + r * 8, w = [116, 146, 158, 146, 116][r], q = range(15, i => [204 - w / 2 + i * w / 14, y]); return [s(q.map(([x]) => `M${x} ${y}v-15`).join(''), ['#3f78ab', '#e8408a', '#2f9a8e', '#7a4f9a', '#d9732a'][r], 3.600), K.dots(q.map(([x]) => [x, y - 20]), '#f0641e', 6.500), K.dots(q.map(([x]) => [x, y - 19]), '#fff0a0', 3)]; }),
      // cane, glasses, half coin
      s('M352 292L330 110c-2-20 24-22 24-4', '#3a2a35', 9), s('M352 292L330 110c-2-20 24-22 24-4', C.white, 6), s('M351 284L352 292', '#d8262c', 7), 
      p('M150 272C150 266 190 266 190 274C190 290 154 292 150 272ZM204 274C204 266 244 266 244 272C240 292 204 290 204 274Z', '#17181d'), s('M150 270L140 262M190 274Q197 268 204 274M244 270L256 262', '#17181d', 4), s('M160 274l8-2M214 274l8-2', '#7a8a96', 3),
      at(52, 270, 1, p('M4-30A30 30 0 0 0 4 30L-2 18 6 8-2-4 6-16Z', '#8a5a10', 'transform="translate(3 3)"'), p('M4-30A30 30 0 0 0 4 30L-2 18 6 8-2-4 6-16Z', C.gold), s('M-2-20A21 21 0 0 0-3 19', C.goldLt, 4))] },

  { id: P + 'alcohol-18', cue: 'Buying alcohol: 18', quiz: true,
    alt: 'On a pub bar a tall slim dark bottle stands next to two round glasses of beer balanced one on top of the other.',
    look: 'The bottle is a 1 and the two stacked round glasses make an 8: eighteen to buy a drink.',
    draw: () => { const gob = [c(0, 0, 47, '#fbf3df'), clip('M-60-12H60V60H-60Z', c(0, 0, 39, '#eda02a')), clip('M8-12H60V60H-14Q14 30 8-12Z', c(0, 0, 39, '#c4731a')), p('M-38-12C-34-24-24-20-20-26C-10-32-4-24 4-28C14-34 20-24 26-24C34-24 38-16 38-10C20-4-20-4-38-12Z', C.white), K.dots([[-16, 10], [-6, 24], [10, 8], [16, 24], [-24, 0], [2, 0]], '#ffe08a', 5), s('M-28-20C-34-8-34 8-28 20', '#ffffff', 5, 'opacity=".8"')];
      return [box(0, 0, 400, 300, '#1b3b2f'), K.rays(200, 130, 18, '#2f6b4a', { opacity: .7 }), box(0, 0, 400, 22, '#7a4a2b'), K.repeat([[44, 22], [100, 22], [300, 22], [356, 22]], [s('M0 0V10', C.goldDk, 4), p('M-14 10H14L10 42Q0 50-10 42Z', '#a8c9b8', 'opacity=".55"')]), c(212, 146, 122, '#ffd97a', 'opacity=".22"'), box(0, 256, 400, 44, '#8a4a24'), box(0, 250, 400, 11, '#c47a3a'), box(0, 276, 400, 3, '#5a2c14'),
        // the 1
        form('M108 252V120C108 96 122 92 122 72V20H150V72C150 92 164 96 164 120V252Q136 260 108 252Z', '#5a1626', 'M142 10H170V260H148Z', '#1c0510', .5), box(118, 10, 36, 34, C.gold), box(138, 10, 16, 34, C.goldDk), s('M118 34H154', C.goldLt, 3), box(108, 150, 56, 64, C.cream), box(146, 150, 18, 64, '#d3bd8c'), F.star(134, 182, 16, '#c4302b', 5, .5), s('M118 128V140M118 112V116', '#d98a94', 5),
        // the 8
        K.repeat([[258, 204], [258, 108]], gob), p('M236 248H280V255H236Z', '#fbf3df')]; } },

  { id: P + 'meal-16', cue: 'Beer with a meal: 16', quiz: true,
    alt: 'A restaurant table with a red checked cloth seen from above. On the plate are a pie, chips and exactly sixteen green peas. A teenager’s hands in a yellow hoodie hold a fork beside a small glass of beer; an adult’s hands in a dark suit rest on the other side.',
    look: 'Sixteen peas, a small beer and a grown-up across the table. Take one away and it is not allowed.',
    draw: () => [box(0, 0, 400, 300, '#fbf0dc'), range(9, i => box(i * 48, 0, 24, 300, '#d8362f', 'opacity=".55"')), range(7, i => box(0, i * 48 + 6, 400, 24, '#d8362f', 'opacity=".55"')),
      e(206, 158, 106, 104, '#8a2a24', 'opacity=".35"'), c(200, 150, 104, C.white), c(200, 150, 82, '#e9edee'), c(200, 150, 78, '#f7f9f8'),
      // pie
      form('M150 128C146 96 176 82 204 86C234 88 246 112 238 134C228 156 196 162 176 156C160 152 152 142 150 128Z', '#d9963f', 'M200 80H260V170H190C220 140 220 110 200 80Z', '#7a3f10', .45), s('M172 104l12 10M192 98l4 14M214 102l-8 12M168 128l14-2M186 134l2 12M210 132l8 8', '#8a4f1c', 4), 
      s('M150 172l22 28M164 168l16 34M142 184l26 26M178 172l6 34M136 168l10 26', '#f2c04a', 10), s('M150 172l22 28M164 168l16 34M142 184l26 26M178 172l6 34', '#ffe08a', 3),
      K.dots([[214, 172], [230, 166], [246, 160], [208, 187], [224, 182], [240, 176], [256, 171], [202, 202], [218, 197], [234, 192], [250, 187], [263, 183], [212, 212], [228, 207], [244, 202], [228, 221]], '#3f8a3a', 13), K.dots([[212, 169], [228, 163], [244, 157], [206, 184], [222, 179], [238, 173], [254, 168], [200, 199], [216, 194], [232, 189], [248, 184], [261, 180], [210, 209], [226, 204], [242, 199], [226, 218]], '#9ad06a', 4),
      // small beer from above, and the grown-up's glass
      c(338, 158, 30, '#8a2a24', 'opacity=".35"'), c(334, 152, 29, '#fbf3df'), c(334, 152, 24, '#eda02a'), c(334, 152, 18, '#fff3cf'), K.dots([[328, 146], [340, 150], [332, 160]], C.white, 8),
      c(74, 74, 33, '#fbf3df'), c(74, 74, 28, '#dfe6e6'), c(74, 74, 20, '#7a1f3a'), p('M60 66A20 20 0 0 1 78 55', 'none', 'stroke="#c46a84" stroke-width="4"'),
      // adult, top
      F.arm([[66, -40], [94, -8], [120, 14]], '#23283a', { w: 40, k: .92, pose: 'open', cuff: C.white, skin: C.skin2, dk: C.skin2Dk }), F.arm([[344, -40], [308, -6], [286, 12]], '#23283a', { w: 40, k: .92, pose: 'open', cuff: C.white, skin: C.skin2, dk: C.skin2Dk }), 
      // teenager, bottom
      s('M126 246L158 206', C.stoneDk, 6), F.arm([[60, 330], [86, 290], [108, 262]], '#f7c52f', { w: 40, k: .9, pose: 'fist', cuff: '#e0a020' }), s('M158 206l10-18M152 202l12-16M164 211l12-15M152 202Q156 212 164 211', C.stoneDk, 3), F.arm([[370, 330], [352, 288], [340, 246]], '#f7c52f', { w: 40, k: .9, pose: 'open', cuff: '#e0a020', under: true })] },

  { id: P + 'pub-14', cue: 'Bar at 14, lemonade only', quiz: true,
    alt: 'A landlord with a ginger moustache nods and slides over a gigantic glass of lemonade with a straw, a lemon slice and fourteen bubbles. A teenager’s eyes just peep over the counter; an adult stands beside.',
    look: 'The landlord nods at the 14-year-old: come in, but it’s lemonade. Count the 14 bubbles.',
    draw: () => [box(0, 0, 400, 300, '#7d3f22'), range(10, i => box(i * 42, 0, 21, 240, '#8a4a28')), box(0, 0, 400, 16, '#4a2213'), box(0, 74, 400, 8, '#4a2213'), K.repeat([[24, 72, .5], [52, 72, .5], [80, 72, .5], [330, 72, .5], [358, 72, .5], [386, 72, .5]], F.bottle(0, 0, 100, '#c9a03a', C.cream)),
      // landlord
      F.bust(118, 158, 1, { c: C.white, down: 120, h: { hair: 'short', hairC: '#c4602a', beard: 'moustache', eyes: 'shut' }, front: [p('M-40 24H40L46 120H-46Z', '#2f7f86'), s('M-40 24L-22 2M40 24L22 2', '#2f7f86', 8), s('M-22 2L0 20 22 2', '#c4302b', 5)] }),
      // adult
      F.bust(364, 176, .74, { c: '#6b3b78', down: 150, h: { hair: 'parted', hairC: '#1d1715', skin: C.skin2, dk: C.skin2Dk, lips: '#a9333f' } }),
      box(0, 236, 400, 64, '#4a2213'), box(0, 228, 400, 14, '#d9964a'), range(5, i => box(i * 84 + 8, 252, 68, 60, '#5e2e1a')),
      // teenager peeping
      at(296, 226, .66, K.head({ hair: 'swept', hairC: '#e0a83a', neck: false })), box(262, 228, 72, 14, '#d9964a'), box(262, 242, 72, 22, '#4a2213'), at(268, 230, .5, K.hand('fist'), { rot: 90 }), at(326, 230, .5, K.hand('fist'), { rot: 90, flip: true }),
      // lemonade
      s('M232 60L212 226', C.white, 8), s('M232 60L250 40', C.white, 8), s('M228 92L212 226M241 50l4-5', '#e8408a', 3, 'stroke-dasharray="9 9"'), form('M170 72H250L240 230H180Z', '#fbeb7a', 'M220 60H260V240H214Z', '#c9a01a', .4), p('M170 72H250L249 88Q210 96 171 88Z', '#fffce0'), s('M166 70L178 230H242L254 70', C.white, 5),
      K.dots([[190, 112], [212, 106], [232, 116], [198, 132], [222, 134], [188, 152], [210, 154], [234, 152], [198, 174], [222, 176], [190, 196], [210, 200], [230, 198], [204, 216]], C.white, 10),
      c(168, 66, 25, '#f2b91e'), c(168, 66, 20, '#fff6b8'), s('M168 66V48M168 66V84M168 66L152 57M168 66L184 75M168 66L152 75M168 66L184 57', '#f2b91e', 3), K.dots([[166, 66]], '#f2b91e', 4),
      F.arm([[70, 188], [92, 226], [146, 212]], C.white, { w: 28, k: .74, pose: 'open' })] },

  { id: P + 'betting', cue: 'Gambling and Lottery: 18', quiz: true,
    alt: 'Three giant red dice, each showing six, tumble across green casino cloth. Behind them a doorman in black with dark glasses folds his arms in front of a closed golden door, with coloured lottery balls floating on either side.',
    look: 'Three sixes make 18, the age on the door for betting shops, gambling clubs and the Lottery.',
    draw: () => { const die = [form('M-40-52H40Q52-52 52-40V40Q52 52 40 52H-40Q-52 52-52 40V-40Q-52-52-40-52Z', '#d8262c', 'M-60 24Q10 40 34-60H70V70H-60Z', '#5a0812', .35), s('M-42-34V-20M-32-42H-28', '#ff8a86', 5), K.dots([[-25, -28], [25, -28], [-25, 0], [25, 0], [-25, 28], [25, 28]], C.white, 22)];
      const ball = [c(0, 0, 20, '#fff'), form('M-20 0A20 20 0 1 1 20 0A20 20 0 1 1-20 0Z', 'none', 'M4-22H24V22H-8Q14 4 4-22Z')];
      return [box(0, 0, 400, 300, '#0f5a3f'), box(0, 0, 400, 190, '#2b1226'), range(9, i => box(i * 48, 0, 24, 190, '#371830')), box(118, 0, 164, 190, C.goldDk), box(126, 0, 148, 190, '#e0a83a'), box(198, 0, 4, 190, C.goldDk), box(202, 0, 72, 190, '#c98a2a'),
        ...[['#f7d34d', 42, 44], ['#e8408a', 90, 88], ['#3fa0dc', 34, 128], ['#8fd04a', 316, 90], ['#f08a24', 362, 44], ['#b98ad0', 368, 134]].map(([col, x, y]) => [c(x, y, 24, col), c(x, y, 12, C.white), s(`M${x - 15} ${y - 10}A18 18 0 0 1 ${x - 6} ${y - 17}`, C.white, 4), p(`M${x + 8} ${y - 22.500}A24 24 0 0 1 ${x - 6} ${y + 23}Q${x + 20} ${y + 6} ${x + 8} ${y - 22.500}Z`, C.ink, 'opacity=".2"')]),
        // doorman
        F.bust(200, 104, .98, { c: '#17181f', down: 110, wide: 74, h: { hair: 'short', hairC: '#17181f', skin: C.skin3, dk: C.skin3Dk, eyes: 'none' }, front: [p('M-15-4L0 40 15-4Z', C.white), p('M-4 4H4L6 34 0 42-6 34Z', '#d8262c')] }), p('M174 42H198V52C196 60 178 60 175 52ZM202 42H226L225 52C222 60 204 60 202 52Z', '#0a0b0f'), s('M172 43H228', '#0a0b0f', 3), 
        s('M132 146L142 178 232 166', '#2b2d38', 30), s('M268 146L260 180 168 186', '#20222b', 30), at(236, 164, .6, K.hand('fist', { skin: C.skin3, dk: C.skin3Dk }), { rot: -8 }), at(162, 187, .6, K.hand('fist', { skin: C.skin3, dk: C.skin3Dk }), { flip: true }),
        p('M0 190H400V300H0Z', '#12784f'), p('M0 190H400V198H0Z', '#7a4a2b'), s('M0 214C120 240 280 240 400 214', C.goldLt, 3), e(76, 288, 60, 8, '#0a4630'), e(204, 292, 60, 8, '#0a4630'), e(332, 288, 60, 8, '#0a4630'),
        K.repeat([[72, 236, .96, ' rotate(-14)'], [202, 240, .98, ' rotate(5)'], [330, 236, .96, ' rotate(16)']], die)]; } },

  { id: 'middle-ages.middle-ages-dates', cue: 'Hastings to Bosworth', quiz: true,
    alt: 'A shelf of old books held between two stone bookends. The left bookend carries a crown pierced by an arrow and a pointed Norman shield; the right one a crown caught in a thorn bush. The book spines between show swords, a castle, shields and a cross.',
    look: 'Two dead kings as bookends: Harold’s crown with the arrow at one end, Richard III’s crown in the thorn bush at the other. War fills every book between.',
    draw: () => { const bk = [[92, 34, 150, '#8a2a2c'], [126, 26, 128, '#2f5f7a'], [152, 38, 164, '#b5731f'], [190, 28, 138, '#4a6b3c'], [218, 36, 156, '#5b3b76'], [254, 26, 132, '#a8432f'], [280, 30, 146, '#27566b']];
      return [box(0, 0, 400, 300, '#eadcb8'), K.rays(200, 150, 18, '#f7eed4', { opacity: .7 }), box(0, 0, 400, 26, '#b5432f'), s(range(17, i => `M${i * 26 - 8} 24l13-20 13 20`).join(''), C.goldLt, 4), box(0, 250, 400, 50, '#6b4027'), box(0, 244, 400, 12, '#a8703c'),
        bk.map(([x, w, h, col]) => [box(x, 246 - h, w, h, col), box(x + w * .7, 246 - h, w * .3, h, C.ink, 'opacity=".22"'), s(`M${x + 1.500} ${246 - h + 14}h${w - 3}M${x + 1.500} 226h${w - 3}`, C.goldLt, 4)]),
        K.sword(171, 134, 76, 0), at(109, 178, .95, p('M-13-20H13V-2C13 12 4 18 0 22C-4 18-13 12-13-2Z', C.goldLt), s('M0-20V20M-13-4H13', '#8a2a2c', 4)), K.cross(139, 196, 44, C.goldLt), K.castle(236, 190, .24, C.goldLt, '#5b3b76'), s('M196 146l16 42M212 146l-16 42M193 176l9 5M215 176l-9 5', C.goldLt, 4), at(267, 176, .8, c(0, 0, 13, C.goldLt), s('M0-13V13M-13 0H13', '#a8432f', 4)), s('M295 138V200M288 150L295 134 302 150M287 188H303', C.goldLt, 4),
        // Hastings
        form('M14 246V216H26V92H78V216H90V246Z', '#9fa7a6', 'M58 80H100V250H58Z'), box(20, 82, 64, 14, '#b9c0be'), form('M52 118C66 118 74 128 74 142C74 170 60 196 52 206C44 196 30 170 30 142C30 128 38 118 52 118Z', '#c4302b', 'M54 110H80V210H54Z'), s('M52 122V200M32 146H72', C.goldLt, 6), K.crown('saxon', 52, 80, 58), s('M6 20L96 92', '#5a3424', 5), p('M96 92l12 8-4-14Z', C.stoneDk), p('M96 92l14 11-18-3Z', C.stoneDk), s('M6 20l-4 12M6 20l12-2M14 27l-4 12M14 27l12-2', C.white, 4),
        // Bosworth
        form('M312 246V216H324V122H378V216H390V246Z', '#7d8786', 'M356 110H400V250H356Z'), box(318, 112, 66, 14, '#9fa7a6'), K.rose(351, 172, 17, C.white, '#4a6b3c'),
        p('M306 114C296 84 318 56 350 58C386 54 402 86 392 114Z', '#3f6b3a'), K.crown('arched', 350, 78, 56, { rot: 12, cap: '#6b2430' }), s('M308 112C320 84 340 106 352 82M392 110C378 84 366 108 344 92M316 90l-8-8M332 98l2-12M372 96l8-10M386 88l10-4M356 92l8 10M322 104l-10 2', '#2b3a20', 4.500)]; } },
];
