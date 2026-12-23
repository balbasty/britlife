// Early Britain: the facts outside the contrast sets.
import * as K from '../kit.mjs';
import { flag, horse, pony, limb } from '../props/battles.mjs';
import { arm, crozier, halo, flame } from '../props/festivals.mjs';
import { bigBen, dove, britain, daffodil, shamrock } from '../props/government.mjs';
import { roman } from '../props/landmarks.mjs';
import { quill, wheel, openBook } from '../props/makers.mjs';
import { wheat, monk, rabbit, hen, pig, cow, timber } from '../props/early-britain.mjs';
const { C, p, s, c, e, box, at, form, curve, range, mix, clip, repeat, dots } = K;
const T = 'early-britain.';

export default [
  { id: T + 'land-bridge',
    alt: 'A slice through sea and land. A tall white cliff stands alone on the left with a person in furs and a dog on top, looking across at low land on the right. Between them roll four big round waves, and far below, on the drowned ground, a trail of footprints still joins the two sides.',
    look: 'One island standing alone, then four round waves: 10,000 years since the sea covered the path where people once walked.',
    draw: () => [K.sky('#f6d9a6', '#fdf1d2', { steps: 3, to: 150 }), c(256, 58, 26, '#f3a65a'), K.cloud(330, 44, .55, '#fffaf0'),
      p('M330 128C352 116 378 120 400 114V300H318Z', '#b98f55'), p('M326 130C352 114 378 118 400 112V126C376 130 350 128 326 142Z', '#7c9a4a'),
      box(120, 136, 214, 164, '#2b8a9c'), p('M120 200H400V300H120Z', '#1d6b80'),
      p('M0 300V250C60 244 110 252 150 256C210 262 270 250 318 236C330 200 324 160 328 134L400 128V300Z', '#c9a263'), p('M0 300V262C100 256 150 270 210 270C270 268 320 256 400 240V300Z', '#a57e45'),
      form('M34 300V92C60 84 110 84 142 94L136 140 146 190 138 232 160 262V300Z', '#fbf6e6', ['M104 80H170V300H112L118 240 108 180 116 130Z'], '#7f9aa4', .4), s('M50 130v40M72 112v60M60 200v44M88 190v30', '#cfd6cf', 4),
      p('M28 98C40 74 128 72 150 96C120 104 60 104 28 98Z', '#5f9148'),
      // round waves
      repeat([[166, 144], [211, 144], [256, 144], [301, 144]], [c(0, 0, 25, '#17566c'), s('M-24 8A25 25 0 1 1 24 8', C.white, 7), s('M-14 4C-14-14 10-18 14-2C14 10-2 12-4 2', '#8fd0d8', 5)]),
      s('M188 168C196 176 204 176 212 172M232 170C240 176 248 176 256 172', '#8fd0d8', 3),
      // footprints on the drowned ground
      p(range(9, i => { const x = 176 + i * 23, y = 268 - Math.max(0, i - 4) * 3 + (i % 2 ? 9 : -3); return `M${x} ${y}c4-6 14-6 15 0c0 5-6 4-9 3c-3 2-6 1-6-3Z`; }).join(''), '#5f4322'),
      s('M196 250V232M196 240l8-8M290 240V222M290 232l-8-8', '#5f4322', 5),
      at(78, 88, 1, K.person(0, 0, 66, { dress: 'cloak', c: '#8a5a34', c2: '#c99a62', hair: '#3a261c', long: true, arms: [[[8, -74], [28, -84]]], armC: '#8a5a34' }), s('M-12 0V-62', C.brownDk, 3)),
      at(116, 88, .5, s('M-16-12V0M-10-12V0M10-12V0M16-12V0', '#4a3226', 5), p('M-22-28L-34-40-26-18C-20-8 8-8 18-14L22-30 34-32 26-42 14-44 8-28Z', '#4a3226'))] },

  { id: T + 'first-farmers',
    alt: 'Six gigantic golden ears of wheat tower against an orange sky. In front of them a woman in a woven dress scatters seed from a basket and a man pushes a stick into brown soil. A goat waits in the small boat they came in.',
    look: 'Six giant ears of wheat for the first farmers, 6,000 years ago, stepping off the boat with seed and a goat.',
    draw: () => [K.sky('#e2703a', '#f9c877', { to: 230 }), K.rays(290, 210, 16, '#fff0b8', { opacity: .3 }), 
      box(0, 206, 160, 94, '#3f8c98'), K.foam([[8, 222, 34], [70, 216, 30], [10, 270, 40]], '#a8d8d4'),
      range(6, i => wheat(152 + i * 43, 236, 212 - (i % 2) * 22, { rot: (i - 2.5) * 2 })),
      p('M110 300C120 260 130 232 170 226C250 218 330 224 400 218V300Z', '#6b3f25'), s('M150 262C230 248 320 252 400 244M136 284C230 270 330 274 400 268', '#4a2a1a', 5), dots(range(14, i => [176 + i * 16, 254 + (i % 3) * 14]), C.goldLt, 5),
      // boat and goat
      at(62, 246, .9, s('M-16-28V-8M-8-28V-8M10-28V-8M16-28V-8', '#d8cdb8', 5), p('M-26-46H16L28-64 42-58 36-48 28-46 22-26H-22Z', C.paper), s('M26-64C22-74 14-76 8-74M32-64C30-74 26-80 20-82', '#6b5a48', 4), p('M34-48L36-38 40-48Z', C.paper), c(33, -57, 2, C.ink)),
      form('M8 236C30 246 92 246 118 230L108 262C90 274 34 274 20 262Z', '#7d5130', 'M0 256H130V280H0Z'), s('M14 240C40 250 90 248 114 234', '#a8764a', 4),
      // farmers
      K.person(176, 288, 118, { dress: 'gown', c: '#2f6d6a', c2: '#e6d3a4', hair: '#2b1a14', long: true, skin: C.skin2, arms: [[[-8, -72], [-18, -56], [-4, -46]], [[8, -74], [26, -64], [40, -52]]], armC: '#2f6d6a' }), form('M146 222H176L172 242H150Z', '#c99a62', 'M164 220H180V244H166Z'), s('M148 224C152 206 170 206 174 224', '#7a4a2b', 3), dots([[230, 232], [238, 240], [232, 248], [244, 250], [240, 260]], C.goldLt, 6),
      s('M318 288L330 196', '#3a261c', 6), K.person(294, 286, 122, { dress: 'tunic', c: '#a9402c', c2: '#e6d3a4', hair: '#2b1a14', skin: C.skin2, legs: '#5b4632', arms: [[[-8, -72], [10, -60], [26, -60]], [[8, -74], [20, -68], [30, -74]]], armC: '#c0533a' })] },

  { id: T + 'celtic-languages',
    alt: 'A long-haired, moustached man with a twisted gold neck ring opens his mouth and out curls a golden spiral. It grows like a vine into three branches, each ending in a speech bubble: one with a daffodil, one with a thistle, one with a shamrock.',
    look: 'One Iron Age voice branches into Wales (daffodil), Scotland (thistle) and Ireland (shamrock).',
    draw: () => [box(0, 0, 400, 300, '#17585a'), K.rays(150, 165, 16, '#4aa39a', { opacity: .22 }),
      s('M140 172C176 176 214 176 226 148C232 122 196 112 190 136C188 150 204 152 206 142', C.gold, 11), s('M196 174C240 178 262 120 300 74M214 172C250 176 270 156 320 154M196 175C240 184 256 220 296 236', C.gold, 9), s('M246 132C240 116 252 104 262 112M262 166C262 182 276 186 282 176M240 194C228 206 236 220 248 216', C.goldLt, 6),
      K.bubble(312, 58, 96, 80, [270, 104], '#fff6df'), K.bubble(340, 154, 96, 80, [282, 160], '#fff6df'), K.bubble(312, 246, 96, 80, [262, 212], '#fff6df'),
      daffodil(312, 58, 31), K.thistle(340, 186, .82, { stem: 28 }), shamrock(312, 240, 30, '#2f8f4f'),
      // man
      form('M-10 300C-8 250 30 230 74 230C120 232 148 256 156 300Z', '#3f7a3f', 'M90 220H170V310H100Z'), s('M10 262L40 300M44 240L90 300M86 234L130 296M130 246L60 300M90 232L10 300M50 238L0 274', '#7fae52', 4),
      at(82, 158, 1.42, p('M-10-50C-52-54-66-10-58 26C-54 50-62 62-66 74C-40 80-14 70-8 50L-14 0Z', '#a8562a'), K.profile(), e(24, 24.500, 8, 5.500, '#5a1a1c'), s('M4 20C12 12 20 14 28 17C30 28 26 38 24 46', '#c4703a', 6.500), p('M22-34C14-46-6-56-26-46C-50-34-50 6-46 34C-44 54-54 64-56 74C-36 70-22 50-18 30C-12 10-8-14-2-22C6-28 14-30 22-34Z', '#c4703a'), s('M-36-20C-42 6-36 30-42 54M-26-26C-32 0-26 20-30 40', '#8a4320', 3)),
      s('M36 238C50 262 100 262 112 238', C.goldDk, 13), s('M36 238C50 262 100 262 112 238', C.goldLt, 11, 'stroke-dasharray="1 9"'), c(38, 236, 9, C.gold), c(112, 236, 9, C.gold)] },

  { id: T + 'first-coins',
    alt: 'Sparks fly in a dark workshop as a hammer comes down on an enormous gold coin standing on a wooden block. The coin shows the head of a king with a leafy wreath. Small gold coins with a prancing horse lie around it.',
    look: 'Bang goes the hammer: the first coins made here, with an Iron Age king stamped on the front.',
    draw: () => [box(0, 0, 400, 300, '#1d2747'), c(170, 150, 170, '#2a3a66'), c(170, 150, 134, '#3d4f80'), K.rays(226, 66, 13, '#ffd976', { opacity: .28, r: 330 }),
      form('M60 262H290V300H60Z', '#6b4027', 'M200 250H300V310H210Z'), e(175, 262, 115, 12, '#8f5a36'),
      c(172, 158, 106, C.goldDk), c(166, 154, 104, C.gold), c(166, 154, 92, '#f0bd4b'), dots(range(36, i => [166 + 84 * Math.cos(i * Math.PI / 18), 154 + 84 * Math.sin(i * Math.PI / 18)]), C.goldDk, 6),
      at(160, 158, 1.16, K.profile({ skin: '#fbe08c', dk: '#d99a2b', lips: C.goldDk }), p('M20-28C14-44-4-54-22-46C-42-36-44-4-34 16C-20 10-14-6-10-16C-2-26 8-28 20-28Z', C.goldDk), s('M-34 16C-42-6-40-34-14-46C0-50 14-46 22-34', C.goldLt, 4), p(range(6, i => { const a = Math.PI * (.98 + i * .13), x = -8 + 34 * Math.cos(a), y = -10 + 36 * Math.sin(a); return `M${x} ${y}q-12-2-14-14q14 0 14 14Zq12-6 8-16q-10 4-8 16Z`; }).join(''), C.goldLt)),
      // hammer
      at(252, 62, 1, s('M8 0L150 36', '#7a4a2b', 13), form('M-26-30L20-42 34 14-12 26Z', '#9fb0b8', 'M-26 6L40-12V40H-20Z', C.ink, .35), { rot: 6 }), s('M392 112L374 108', '#b93a2c', 40), at(360, 104, 1.05, K.hand('grip'), { flip: true, rot: 14 }),
      s('M222 62L206 38M214 78L186 66M232 50L230 22M262 100l14 22M278 92l26 14M248 104l0 22', C.goldLt, 5),
      [[44, 272, 30], [330, 268, 32], [382, 284, 24]].map(([x, y, r]) => [c(x + 2, y + 3, r, C.goldDk), c(x, y, r, C.goldLt), c(x, y, r * .84, C.gold)]), repeat([[44, 274, .32], [330, 270, .34], [382, 285, .25]], pony(0, 0, 1, C.brownDk))] },

  { id: T + 'boudicca',
    alt: 'A queen with long red hair stands in a chariot on a stone plinth, spear high, behind two rearing bronze horses. They charge towards a tall clock tower and a palace with lit windows under a fiery sky.',
    look: 'Boudicca’s statue on Westminster Bridge: queen of the Iceni, still charging in bronze at the Houses of Parliament.',
    draw: () => [K.sky('#a92f2a', '#f7b35a', { to: 250 }), c(250, 170, 96, '#fbd07a', 'opacity=".7"'),
      p('M190 240V196l5-12 5 12h14l5-12 5 12h14l5-12 5 12h14l5-12 5 12h14l5-12 5 12h14l5-12 5 12h16v44Z', '#4a2230'), s('M206 212H330', '#ffdf86', 12, 'stroke-dasharray="8 16"').replace('stroke-linecap="round" ', ''), bigBen(362, 240, .92, { stone: '#7a3f3a', dark: '#4a2230', roof: '#38202e' }),
      box(0, 232, 400, 68, '#5a2a3a'), K.foam([[312, 262, 50], [330, 282, 60]], '#f0a35e'), 
      form('M0 250H296V300H0Z', '#d8c7a4', 'M0 284H300V300H0Z'), form('M-4 240H304V254H-4Z', '#efe2c2', 'M200 230H310V256H200Z'), 
      horse(214, 166, .88, { pose: 'rear', coat: '#2f5a52', mane: '#1d3a38', bridle: C.gold, rot: -12 }), horse(188, 176, .92, { pose: 'rear', coat: '#4f8a78', mane: '#285048', bridle: C.goldLt, hoof: '#1d3a38', rot: -10 }),
      s('M84 206H170', '#1d3a38', 6),
      // queen
      p('M84 98C56 100 34 120 10 112C22 134 20 150 4 166C34 172 56 196 78 200Z', '#c0322b'), p('M70 104C52 112 34 130 22 128C34 146 40 160 34 176L78 200Z', '#8c1f25'),
      form('M80 100C68 104 66 122 70 144L60 214H112L104 144C108 122 106 106 96 100Z', '#5f9a86', 'M90 90H120V220H94Z'), s('M68 146H106', C.goldLt, 6),
      s('M148 20L64 126', '#3a261c', 5), p('M156 8L152 28 140 18Z', C.snow), 
      p('M88 48C60 46 56 76 58 96C56 118 44 128 36 134C58 140 80 128 84 104Z', '#d8562a'), at(90, 74, .5, K.profile()), p('M100 52C88 42 66 46 64 70C62 90 66 104 58 122C74 118 82 98 84 82C86 70 92 62 102 60Z', '#e56a30'), s('M76 58Q92 62 102 52', C.goldLt, 5),
      arm([[84, 110], [106, 98], [110, 80]], '#79b39c', { w: 13, k: .34, pose: 'fist' }), arm([[92, 116], [112, 134], [134, 136]], '#79b39c', { w: 13, k: .32, pose: 'fist' }), s('M142 136L230 126M142 140L246 134', C.goldLt, 2.500),
      // chariot
      form('M42 172C60 164 104 164 124 156L118 214H52Z', '#a9702c', 'M90 150H130V220H94Z'), s('M42 172C60 164 104 164 124 156', C.goldLt, 6), wheel(80, 214, 32, 8, '#3a2417', C.gold, .2), c(80, 214, 7, C.gold)] },

  { id: T + 'roman-legacy',
    alt: 'A Roman in a white toga rolls out a paved road like a carpet across green land. A rabbit and a hen trot along behind him. Beside the road rise a columned building, a big stone tablet of rules and a tree full of apples.',
    look: 'Roads, rules and roots: the Romans roll out a road, with laws, buildings, new plants and new animals along it.',
    draw: () => [K.sky('#7cc7cf', '#e3f1dc', { steps: 3, to: 170 }), K.cloud(90, 44, .7, C.white), K.land([[0, 158], [90, 146], [200, 160], [300, 148], [400, 156]], '#9ab95a'), K.land([[0, 190], [120, 182], [260, 194], [400, 184]], '#6d9a48'),
      // building
      at(34, 4, .95, box(268, 170, 126, 12, '#d9c9a2'), box(280, 96, 104, 76, '#8f3a2c'), repeat(range(5, i => [287 + i * 22.500, 170]), form('M-6 0V-6H-4V-68H-7V-74H7V-68H4V-6H6V0Z', '#fbf3df', 'M1-80H9V4H1Z')), form('M270 96L332 58 394 96Z', '#e9dcba', 'M284 92L332 64 380 92Z', '#b0482f', .9), p('M264 98L332 52 400 98H384L332 62 280 98Z', '#c4552f')),
      // tablet
      at(38, -2, 1, form('M196 196V120C196 100 250 100 250 120V196Z', '#b9c2bf', 'M230 90H260V200H232Z'), s('M208 126H238M208 138H238M208 150H230M208 162H238M208 174H226', '#5f6c6e', 4), p('M190 192H256V202H190Z', '#8d9896')),
      // apple tree
      at(38, 206, .98, K.oak(0, 0, 1, '#4b8a3c')), dots([[4, 102], [28, 96], [54, 112], [14, 128], [68, 128], [44, 132], [32, 114]], '#d8382c', 12),
      // road
      form('M108 230H400V276H96Z', '#c9bfa8', 'M96 264H400V276H96Z'), s('M190 231L176 262M240 231L232 262M296 231L294 262M352 231L356 262M130 246H400M164 246L152 262M214 231L210 246M266 231L262 246M324 231L324 246M380 231L384 246', '#8d836f', 3), box(96, 274, 304, 10, '#7d6a4c'),
      p('M104 192A44 44 0 0 0 60 236L88 200Z', '#8d836f'), form('M94 190L130 176C156 178 170 200 168 222L136 268 94 278Z', '#b5aa92', 'M120 220H180V290H100Z'), c(94, 236, 45, '#c9bfa8'), c(94, 236, 45, 'none', `stroke="#7d6a4c" stroke-width="5"`), s('M94 236C94 226 108 226 108 238C108 254 80 254 80 236C80 212 122 212 122 238C122 262 104 266 94 266', '#7d6a4c', 5),
      // the Roman
      form('M196 128C178 132 176 150 178 172L174 256C190 262 212 262 226 256L218 170C220 148 214 130 200 128Z', '#fffaf0', 'M200 120H230V262H204Z'), p('M184 134C200 150 214 176 220 206L224 236C206 206 190 176 178 164Z', '#8c2f62'), p('M178 254h14v8h-18ZM206 254h14v8h-14Z', C.brownDk),
      arm([[196, 146], [174, 170], [158, 184]], '#efe6d2', { w: 15, k: .4, pose: 'palm' }), at(196, 104, .42, K.head({ hair: 'short', hairC: '#3a261c', turn: -1 })), s('M180 92C186 82 208 82 212 92', '#7fa84a', 5),
      rabbit(268, 256, 1.05), hen(330, 258, 1.05), rabbit(378, 262, .72, '#8a6a4c')] },

  { id: T + 'first-christians',
    alt: 'Night inside a dark blue Roman room. Three small oil lamps hang from the ceiling. Four people in tunics stand quietly with hands raised round a small gold cross. The mosaic floor in front of them shows a big fish.',
    look: 'Three lamps and four people: a quiet Christian meeting in a Roman house in the 3rd and 4th centuries.',
    draw: () => { const [f, g] = ['#f0dfb8', '#d0b98a'];
      return [box(0, 0, 400, 300, '#1f2558'), box(0, 0, 400, 18, '#141a40'), range(2, i => box(i * 340, 18, 60, 160, '#2b3370')), [30, 370].map(x => form(`M${x - 13} 178V24H${x + 13}V178Z`, '#a14b36', `M${x + 3} 10H400V190H${x + 3}Z`)),
      c(200, 96, 112, '#34408a'), c(200, 100, 80, '#5a5fa6', 'opacity=".7"'), c(200, 104, 50, '#e8b866', 'opacity=".55"'),
      s('M110 0V36M200 0V22M290 0V36', C.goldDk, 2.500), repeat([[110, 44], [200, 30], [290, 44]], [c(0, -4, 26, '#ffd97a', 'opacity=".25"'), p('M-15-4Q0 3 15-4L22-8C18 6 6 9 0 9C-8 9-14 4-15-4Z', '#c4703a'), flame(19, -8, 18)]),
      // people and cross
      K.cross(200, 176, 62, C.goldLt),
      [[90, '#7d9a8a', C.skin2, '#2b1a14', 1], [146, '#c97b5a', C.skin, '#6b4027', 1], [254, '#e6d3a4', C.skin2, '#1c1512', 0], [310, '#8f6aa0', C.skin, '#8a5a34', 0]].map(([x, col, skin, hair, l], i) => K.person(x, 192, 116, { dress: i % 3 ? 'cloak' : 'gown', c: col, c2: mix(col, '#ffffff', .45), skin, hair, long: i % 3 === 0, arms: [[[-8, -76], [-20, -70], [-24, -92]], [[8, -76], [20, -70], [24, -92]]] })),
      // mosaic floor
      p('M56 186H344L400 300H0Z', g), p('M70 192H330L376 290H24Z', '#2f6f86'), p('M84 198H316L356 284H44Z', f),
      s('M77 195H323L366 287H34Z', '#e0a13a', 4, 'stroke-dasharray="5 7"'),
      form('M92 242C130 206 220 204 262 238L304 214C298 232 298 250 312 270L262 248C220 278 130 278 92 242Z', '#2f8a94', 'M80 246C150 262 240 262 320 240V290H80Z'), s('M150 220C160 234 160 252 150 264', '#c4552f', 6), c(122, 236, 6, C.paper), c(121, 236, 3, C.ink), s('M174 226v30M196 223v36M218 226v32M238 232v18', '#9ed0cc', 5, 'stroke-dasharray="4 7"')]; } },

  { id: T + 'romans-leave',
    alt: 'Seen from inside a dark stone gateway with both heavy doors wide open. Ten soldiers in red march away down a straight road towards the sea, where four ships wait. One crested helmet has been left behind on the floor.',
    look: 'Four ships and ten soldiers: AD 410. The Romans march out, never come back, and nobody shuts the door.',
    draw: () => [box(0, 0, 400, 300, '#2b3036'), K.brick(0, 0, 400, 300, 8, 5, '#3b434a', 3),
      clip(K.arch(74, 26, 252, 274), K.sky('#93a9b4', '#f3ddb4', { steps: 4, to: 150 }), c(200, 142, 34, '#fbeec4'), box(70, 142, 260, 40, '#6d93a0'), K.foam([[96, 166, 30], [272, 160, 30]], '#cfe0df', 2),
        repeat([[122, 150, .8], [158, 146, .6], [246, 146, .6], [284, 150, .8]], [s('M0-4V-30', C.brownDk, 2.500), p('M-14-30H14Q19-20 14-10Q0-14-14-10Q-19-20-14-30Z', '#a93527'), p('M-22-6L20-6 28-14C26 2 12 4 0 4C-14 4-20 2-22-6Z', C.brownDk)]),
        p('M70 176C120 168 280 168 330 176V300H70Z', '#8f9a5a'), p('M186 172H214L292 300H108Z', '#d5c49a'), p('M200 172H214L292 300H214Z', '#b7a476'),
        // ten soldiers, five ranks of two
        repeat(range(5, i => { const y = 188 + i * i * 4 + i * 6, d = 9 + i * 6; return [[200 - d, y, .24 + i * .09], [200 + d, y, .24 + i * .09]]; }).flat(), roman(0, 0, 1, { back: true }))),
      // doors
      form('M74 300V150C74 100 78 74 84 60L20 40V320Z', '#6b4027', 'M20 180H90V320H20Z'), form('M326 300V150C326 100 322 74 316 60L380 40V320Z', '#533020', 'M310 180H380V320H310Z'),
      s('M36 46V300M54 52V300M364 46V300M346 52V300', '#3a2216', 3), s('M22 96L80 104M22 220H76M378 96L320 104M378 220H324', '#1b2026', 8), c(66, 176, 8, 'none', `stroke="${C.gold}" stroke-width="4"`), c(334, 176, 8, 'none', `stroke="${C.gold}" stroke-width="4"`),
      e(200, 292, 220, 16, '#1b2026'),
      // helmet left behind
      e(336, 288, 50, 6, '#0f1316'), at(334, 276, .95, p('M-40-34C-44-74 30-86 44-30L34-26C24-60-16-58-26-32Z', '#cf3328'), p('M-26-32C-16-58 24-60 34-26L28-24C20-48-10-48-20-30Z', '#8c1f25'), form('M-28-4C-34-50 32-54 32-8L42 4H-34Z', '#b9c6cc', 'M4-60H50V10H8Z', C.ink, .3), s('M-29-12H31', C.gold, 5), form('M-24 0H-4L-10 14H-20Z', '#93a3ab', 'M0 0Z'), { rot: -9 })] },

  { id: T + 'irish-missionaries',
    alt: 'An enormous white dove with a shamrock in its beak comes down over a tiny green island in a cold blue sea. Round stone huts and a ringed stone cross stand on the island. A monk in a small round-ended boat rows towards it.',
    look: 'Columba means dove: he brings Christianity over the cold sea from Ireland and lands on tiny Iona.',
    draw: () => [K.sky('#6fa9cc', '#dcebf0', { to: 190 }), p('M0 176L50 150 96 172 150 144 200 176H400V200H0Z', '#8fb2c4'), box(0, 184, 400, 116, '#1f5f8c'), box(0, 240, 400, 60, '#174a72'), K.foam([[20, 206, 50], [330, 204, 50], [10, 254, 40], [340, 262, 46], [170, 284, 60]], '#8fc3da'),
      p('M116 246C136 206 190 194 256 196C318 198 350 218 366 246C300 260 180 260 116 246Z', '#5f9a4a'), p('M116 246C180 258 300 258 366 246C360 260 330 262 240 264C160 264 126 260 116 246Z', '#c9b98f'),
      // huts and cross
      repeat([[172, 236, 1], [330, 236, .8]], [form('M-24 0C-24-30-10-44 0-46C10-44 24-30 24 0Z', '#a9aca4', 'M6-50H30V4H8Z'), s('M-22-12H22M-19-24H19M-13-36H13', '#7f857f', 2.500), p('M-6 0V-16h12V0Z', C.ink)]),
      c(216, 196, 13, 'none', 'stroke="#d7d5c8" stroke-width="5"'), p('M211 242L213 172H219L221 242ZM196 192H236V200H196Z', '#e9e6d8'),
      // dove
      at(262, 118, 1.72, dove(0, 0, 1, { rot: 8, flip: true, sprig: null })), shamrock(140, 98, 25, '#2f8f4f'),
      // boat and monk
      form('M30 256C52 268 116 268 138 252C136 276 122 284 84 284C46 284 34 276 30 256Z', '#6b4027', 'M20 272H150V290H20Z'), s('M30 256C52 268 116 268 138 252', '#a8764a', 5), monk(76, 266, 84, '#e6dcc0'), s('M94 220L134 290', '#3a261c', 5), box(0, 286, 400, 14, '#174a72'), K.foam([[36, 288, 104]], '#8fc3da', 3)] },

  { id: T + 'st-augustine',
    alt: 'Under a hot pink and orange sky a great carved stone chair stands empty on top of white cliffs, a red cushion on its seat and a golden shepherd’s crook beside it. A line of six monks climbs towards it from a ship on the beach, the first with a halo and a tall silver cross.',
    look: 'Monks from Rome land on the south coast. The first one up, Augustine, gets the archbishop’s chair.',
    draw: () => [K.sky('#e8606a', '#fbc78a', { to: 220 }), c(92, 96, 46, '#ffe6a8'), box(0, 190, 220, 110, '#b85a78'), K.foam([[10, 206, 40], [66, 216, 40], [30, 262, 30]], '#f7b8a8'),
      at(48, 240, .8, s('M0-4V-92', C.brownDk, 4), form('M-34-86H34Q44-62 34-38Q0-46-34-38Q-44-62-34-86Z', '#fbf0d4', 'M6-90H50V-30H8Z'), K.cross(0, -44, 34, '#b93a2c'), form('M-56-14C-30-6 30-6 56-18C54 8 34 14 0 14C-34 14-50 8-56-14Z', '#6b3040', 'M-60 2H60V20H-60Z')),
      p('M96 300L112 268 150 262 172 236 206 232 226 204 256 198 270 172H400V300Z', '#fff6e4'), p('M130 300L150 262 172 236 178 262 206 232 212 262 226 204 256 198 262 230 270 172 286 240 270 300Z', '#e3bfae'),
      p('M96 300L112 268 150 262 172 236 206 232 226 204 256 198 270 170H400V182H280L262 210 232 214 212 242 180 246 158 272 118 278 106 300Z', '#6f8f4a'),
      // chair
      p('M290 176L284 184H396L390 176Z', '#8d99a3'), form('M302 172V56L338 28 374 56V172Z', '#cfd6da', 'M344 20H390V180H344Z'), c(302, 52, 7, C.gold), c(374, 52, 7, C.gold), c(338, 25, 8, C.gold), p('M314 132V66L338 48 362 66V132Z', '#a3262f'), p('M338 48L362 66V132H338Z', '#7d1a28'), K.cross(338, 108, 40, C.goldLt),
      form('M286 178V112C280 100 296 94 302 104L310 132V178ZM390 178V112C396 100 380 94 374 104L366 132V178Z', '#e9eceb', 'M296 100H312V180H300ZM380 90H400V180H380Z'), box(308, 142, 60, 36, '#b4bfc6'), form('M300 130C300 124 376 124 376 130V144H300Z', '#c93a3a', 'M344 120H380V150H344Z'), 
      s('M286 184V80c0-20-26-20-26-4c0 12 13 12 13 3', C.gold, 6), 
      // monks
      [[122, 270, 58], [158, 256, 60], [186, 238, 62], [212, 226, 64]].map(([x, y, h], i) => monk(x, y, h, i % 2 ? '#3f2a33' : '#59394a')), monk(94, 292, 56, '#3f2a33'), 
      c(231, 137, 17, C.goldLt), monk(228, 208, 78, '#2b1d2c'), s('M246 208V92', '#f4f8fa', 5), s('M234 108H258', '#f4f8fa', 6)] },

  { id: T + 'danelaw',
    alt: 'A map of Britain on dark sea. A huge red and white striped ship’s sail has been spread like a blanket over the north and east of England and pinned down with four axes. A longship is moored off the east coast.',
    look: 'The Vikings spread their striped sail over the east and north of England and stayed: the Danelaw.',
    draw: () => { const D = curve(britain(206, 132, 37), true, .5), sail = 'M160 60L300 20 330 236 206 224 143 164 160 112Z';
      return [box(0, 0, 400, 300, '#4d97a3'), box(0, 150, 400, 150, '#3f8795'), K.foam([[20, 70, 50], [36, 150, 40], [20, 250, 50], [330, 40, 46], [340, 250, 40], [300, 280, 50]], '#a6d2d4'), at(8, 8, 1, p(D, '#1f5662')), p(D, '#dcc88f'),
        clip(D, p(sail, C.white), p(range(6, i => `M${166 + i * 32} 0h16l14 230h-16Z`).join(''), '#c0322b'), p('M250 0H340V230H262C270 150 262 60 250 0Z', C.ink, 'opacity=".2"'), s(sail, '#4a2d1f', 9)),
        [[128, 250], [160, 246], [112, 268], [128, 204], [120, 30], [134, 60]].map(([x, y]) => p(`M${x - 6} ${y}l6-9 6 9Z`, '#a98d50')),
        [[166, 74, -38], [147, 164, -70], [208, 222, 160], [222, 196, 42]].map(([x, y, r]) => at(x, y, .72, s('M0 2V-44', '#3a2217', 6), p('M-2-46C10-44 22-52 26-58C32-42 32-28 26-12C20-22 10-28-2-26Z', '#c6d2d6'), p('M26-58C32-42 32-28 26-12L22-16C26-30 26-42 22-52Z', C.white), { rot: r })),
        K.longship(318, 146, 1.02, { flip: true })]; } },

  { id: T + 'bayeux-tapestry',
    alt: 'A very long strip of embroidered linen unrolls from a fat wooden reel and winds across a teal room in three bends, like a comic strip. Stitched on it are a ship, a horseman, a comet, archers and a man with an arrow. A giant needle stands beside three balls of wool: blue, white and red.',
    look: 'A 70-metre comic strip in wool. Blue, white and red wool, because it is kept in France.',
    draw: () => { const run = 'M-40 58H312a40 40 0 0 1 0 80H92a40 40 0 0 0 0 80H330', wool = '#8c3a24', bl = '#2f5f8c', yl = '#d09a2f', gn = '#4a7a4a', horse1 = pony(0, 0, .42, bl, false, [s('M0-26V-44', yl, 13), c(0, -58, 7, C.skin), p('M-9-58L0-76 9-58Z', '#8f8a7a'), s('M-14-34L60-48', wool, 4)]);
      return [box(0, 0, 400, 300, '#218088'), box(0, 262, 400, 38, '#14545c'), s(run, '#0f4850', 66, 'transform="translate(7 8)"'), s(run, '#b8a273', 66), s(run, '#f1e3c0', 62), s(run, wool, 51), s(run, '#f1e3c0', 46),
        s(run, gn, 57, 'stroke-dasharray="3 15"').replace('stroke-linecap="round" ', ''), s(run, '#f1e3c0', 46),
        // first run: comet, ship, hall
        range(1, () => [p('M24 54l12-4 5-11 5 11 12 4-12 4-5 11-5-11Z', yl), s('M60 50l22-8M60 54h24M60 58l22 8', wool, 2.500)]),
        s('M150 66V38', wool, 3), p('M132 40Q150 34 168 40L162 58Q150 54 138 58Z', yl), p('M108 58C112 70 120 74 134 74H168C182 74 190 68 192 56C186 62 178 64 168 64H132C120 64 114 62 108 58Z', bl), dots([[136, 60], [150, 62], [164, 60]], C.skin, 8),
        p('M224 76V48L244 36 264 48V76Z', gn), p('M236 76V60a8 8 0 0 1 16 0V76Z', '#f1e3c0'), s('M220 48L244 34 268 48', wool, 4),
        // second run: three horsemen
        repeat([[124, 144], [198, 144], [272, 144]], horse1),
        // third run: archer, falling king
        s('M96 236V218l-5 18M96 218V206', gn, 9), c(97, 199, 6, C.skin), s('M98 210L116 210', gn, 5), s('M114 196C126 204 126 216 114 224', wool, 3.500), s('M104 210H150M150 210l-6-4M150 210l-6 4', wool, 2.500),
        s('M206 238V220l-6 18M206 220V208M206 210L196 222M206 210L216 200', yl, 9), c(207, 198, 7, C.skin), p('M200 194C200 186 214 186 214 194Z', wool), s('M172 184L204 197', wool, 3), p('M170 180l9 0-4 8Z', wool), K.crown('saxon', 234, 236, 20, { rot: 30 }),
        // reel
        e(338, 262, 52, 12, '#0f4850'), form('M308 180H368V256H308Z', '#f1e3c0', 'M340 170H380V260H340Z', '#8f7a4c', .4), s('M318 182V254M330 182V254M342 182V254M354 182V254', '#c9b482', 3), form('M298 168H378V182H298ZM298 254H378V268H298Z', '#8a5430', 'M344 160H380V270H344Z'), p('M326 146H350V168H326Z', '#6b4027'),
        // wool
        [[52, '#2b4f94'], [112, '#fffaf0'], [172, '#cf3328']].map(([x, col], i) => [c(x, 270, 25, col), s(`M${x - 20} 260Q${x} 246 ${x + 18} 254M${x - 24} 272Q${x} 254 ${x + 23} 264M${x - 20} 284Q${x - 2} 266 ${x + 22} 278M${x - 8} 249Q${x + 8} 266 ${x + 2} 293`, mix(col, '#101820', .28), 2.500)]),
        s('M194 282C220 296 236 284 240 262', '#cf3328', 4), at(240, 258, 1, p('M-4 0C-7-14-4-24 0-30C4-24 7-14 4 0L1 104-1 104Z', '#e8eef0'), s('M0-20V-8', '#14545c', 3), { rot: -64 })]; } },

  { id: T + 'domesday',
    alt: 'A giant open book with a village standing up out of its pages like a pop-up: a church, two houses, two oxen pulling a plough and three pigs in a row. A big hand with a feather pen ticks them off. A gold crown lies on the table.',
    look: 'King William’s great stocktake: every village, plough and pig is written into one book.',
    draw: () => [box(0, 0, 400, 300, '#5b1a2a'), c(180, 130, 160, '#74263a'), c(180, 130, 110, '#8c3547'), box(0, 214, 400, 86, '#3a2018'), box(0, 214, 400, 6, '#5b3426'),
      p('M20 288L66 176H318L372 288Z', '#7a2f22'), p('M196 288C150 268 80 268 32 282L76 180C120 168 170 170 194 184C220 170 270 168 312 180L360 282C310 268 240 268 196 288Z', '#fbf0d2'), p('M194 184C220 170 270 168 312 180L360 282C310 268 240 268 196 288Z', '#e4d0a0'), s('M194 184L196 286', '#b08a5a', 3),
      p('M66 214C110 200 160 204 194 214C240 200 290 200 326 212L336 236C290 224 240 226 196 240C150 226 100 226 56 238Z', '#6f9a4a'),
      // village
      box(108, 128, 44, 84, '#c9ccc4'), form('M150 212V166H214V212Z', '#e2e0d2', 'M196 160H220V216H196Z'), p('M146 168L160 140H206L220 168Z', '#8f5a3a'), p('M102 128L130 72 158 128Z', '#6b7678'), p('M130 72L158 128H140Z', C.ink, 'opacity=".25"'), K.cross(130, 74, 22, C.goldLt), p('M122 158a8 8 0 0 1 16 0v16h-16ZM164 192a7 7 0 0 1 14 0v20h-14ZM190 180h12v14h-12Z', C.ink),
      timber(92, 222, 46, { roof: '#c08a3a' }), timber(252, 208, 52, { roof: '#c08a3a' }), K.oak(306, 214, .52, '#4b7a3c'),
      // pigs, oxen
      repeat([[70, 258, .8], [118, 254, .8], [164, 258, .8]], pig(0, 0, 1)), cow(240, 262, .46), cow(284, 258, .46, { col: '#b5733f' }), s('M220 246L198 252 182 236M198 252L196 262', '#4a2d1f', 4), p('M188 258L208 260 200 270Z', '#8d9aa2'),
      s('M64 272l5 6 10-13M112 270l5 6 10-13M158 274l5 6 10-13', '#a3262a', 4),
      // hand with quill
      s('M420 300L368 250', '#2d5a3c', 46), s('M372 254L362 244', C.white, 38), at(352, 236, 1, K.hand('grip'), { flip: true, rot: 34 }), quill(318, 252, 132, 34, C.white, { shade: '#b9c2c8' }),
      K.crown('fleur', 34, 216, 54)] },
];
