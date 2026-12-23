// Reformers and the laws they won (contrast "reformers"). See ../kit.mjs and ../props/battles.mjs.
import * as K from '../kit.mjs';
import * as B from '../props/battles.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const { limb } = B;
const G = 'global-power.', S = 'since-1945.';

export default [
  { id: G + 'abolition-1807', cue: 'Slave trade ships stopped', quiz: true,
    alt: 'Five campaigners, Black and white, men and women, two of them in plain Quaker grey, stand on a harbour wall. The giant petition they hold unrolls right across the water like a barrier, with a red seal, and a sailing ship has to stop in front of it.',
    look: 'Quakers, freed Africans and Wilberforce hold one endless petition, and it stops the ships. The trade ends first; slavery itself comes later.',
    draw: () => [K.sky('#3f86a8', '#cfe3d2', { steps: 5, to: 200 }), K.cloud(90, 40, 1, '#dcebe0'), K.cloud(260, 30, .8, '#dcebe0'), box(0, 194, 400, 106, '#24607a'), K.foam([[240, 280, 60], [320, 290, 60]], '#8fc0c9', 3),
      K.galleon(346, 236, 1.2, { hull: '#4a3428', sail: '#c9bda6', flag: '#5d6b75', flip: true }), s('M280 246Q320 238 396 246', '#8fc0c9', 4),
      // the petition
      box(0, 246, 192, 54, '#7f8580'), s('M30 252V300M80 252V276M120 252V300M160 252V276M0 276H192', '#666c68', 3), at(40, 0, 1, form('M-26 168H150C190 168 196 210 236 214V292C190 288 184 246 146 246H-26Z', '#fbf0d2', 'M150 160C196 168 200 206 240 210V300C196 290 190 250 150 250Z', '#8a6a3a', .22), form('M236 206C262 206 266 246 262 268C258 296 232 298 230 282C240 288 246 270 244 250C242 230 236 222 226 220Z', '#e6d3a0', 'M250 200H270V300H246Z'),
      s(range(4, i => `M-14 ${186 + i * 13}h36M36 ${186 + i * 13}h26M76 ${186 + i * 13}h54`).join('') + 'M150 186q24 6 34 22M150 200q22 6 32 22M150 214q22 6 34 24M196 232q12 8 26 10M196 248q12 8 26 10', '#8a7a5a', 3), c(208, 270, 13, '#a81f28'), c(206, 268, 8, '#d0453f')), p('M0 240H200V252H0Z', '#aab0a8'),
      // campaigners behind it
      [[26, '#8a939a'], [66, '#8f2f2a'], [107, '#2a3350'], [147, '#6f7a80'], [186, '#b07a3a']].map(([x, col], i) => at(x, i % 2 ? 132 : 138, 1.28, form('M-20 34C-20 0-12-10 0-10C12-10 20 0 20 34Z', col, 'M4-20H30V40H6Z'), p('M-6-10L0 6 6-10Z', C.white))),
      K.repeat([[26, 100, .48], [107, 100, .48], [147, 94, .48]], K.head({ hair: 'none', hairC: '#6b5a4a' })), K.repeat([[66, 94, .48], [186, 100, .48]], K.head({ hair: 'none', hairC: C.ink, skin: C.skin3, dk: C.skin3Dk, lips: '#7a3030' })),
      [[66, 94, C.ink], [107, 100, '#a8a59c'], [147, 94, C.brownDk]].map(([x, y, col]) => at(x, y, .48, p('M-34 0C-42-62 42-62 34 0L29-8C28-26 20-32 0-32C-20-32-28-26-29-8Z', col))),
      at(26, 138, 1.28, p('M-14-20C-22-58 22-58 14-20L11-26C12-44-12-44-11-26Z', '#f4f4ee')), at(147, 131, 1.28, p('M-26-42Q0-34 26-42Q12-47 0-47T-26-42ZM-12-43C-12-62 12-62 12-43Z', '#33383d')), at(186, 138, 1.28, p('M-14-30C-18-58 18-58 14-30L10-38H-10ZM10-50l12-6-4 12Z', '#e0a93f')),
      s('M20 171h11M102 171h11M142 171h11', C.skin, 11), s('M61 171h11M180 171h9', C.skin3, 11)] },

  { id: G + 'emancipation-1833', cue: 'Slavery itself abolished', quiz: true,
    alt: 'A giant iron chain stretched across a Caribbean hillside has snapped in the middle. Through the gap a Black family, father, mother and child, walk forward hand in hand with heads high, in front of a huge rising sun, with sugar cane on both sides.',
    look: 'First the ships stopped, now the chain itself is broken, and the family walks free.',
    draw: () => [K.sky('#e8694a', '#fbd58a', { steps: 5, to: 210 }), c(200, 150, 112, '#fbc25a'), c(200, 150, 90, '#fde3a0'), K.rays(200, 150, 24, '#fff0c0', { opacity: .3 }), box(0, 196, 400, 30, '#2f8a96'), s('M150 206H250M166 214H234', '#fde3a0', 4),
      p('M0 214C60 190 100 196 130 212C180 222 220 222 270 212C310 194 350 192 400 212V300H0Z', '#4f8a4a'), p('M140 300C160 260 180 236 186 218H214C220 236 240 260 262 300Z', '#f0c67a'),
      // cane
      [0, 1].map(j => at(j * 400, 0, 1, s('M14 250V120M40 262V140M66 256V160M92 250V176', '#6f9a3f', 6), p('M14 124C-2 110-10 112-20 124C-6 122 4 126 14 134C24 116 38 112 48 120C36 122 24 128 14 134ZM40 144C28 128 18 128 8 138C22 138 32 144 40 154C50 138 62 134 74 142C60 144 50 148 40 154ZM66 164C56 150 48 150 38 158C50 158 58 164 66 172C74 158 86 156 96 164C84 164 74 168 66 172ZM92 180C84 168 76 168 68 176C78 176 86 180 92 188C98 178 108 176 116 182C106 182 98 184 92 188Z', '#8fb84a'), { flip: !!j })),
      // giant broken chain
      [0, 1].map(j => at(j * 400, 0, 1, [[-6, 232, 8], [44, 240, 12], [92, 252, 18]].map(([x, y, r], i) => at(x, y, 1, i % 2 ? p('M-34-8H34V8H-34Z', '#5d6b75') + p('M-34 1H34V8H-34Z', '#3a444d') : p('M-22-20H22C38-20 38 20 22 20H-22C-38 20-38-20-22-20ZM-20-7C-27-7-27 7-20 7H20C27 7 27-7 20-7Z', '#7f8e98', 'fill-rule="evenodd"') + p('M-34 2C-34 14-30 20-22 20H22C30 20 34 14 34 2H25C25 6 22 7 20 7H-20C-22 7-25 6-25 2Z', '#4c5a66'), { rot: r })), p('M112 268H138C146 270 148 276 146 284L134 280C134 276 132 276 128 276H112Z', '#7f8e98'), { flip: !!j })), 
      s('M158 240l8-10M150 232l2-12M242 240l-8-10M250 232l-2-12', C.white, 4),
      e(200, 292, 78, 7, C.ink, 'opacity=".25"'),
      // family
      at(166, 292, 1.62, K.person(0, 0, 100, { dress: 'coat', c: C.white, c2: '#f0e0bc', legs: '#3f6b8a', skin: C.skin3, hair: C.ink, armC: C.white, arms: [[[-9, -74], [-20, -58], [-22, -42]], [[9, -74], [17, -58], [18, -44]]] })),
      at(236, 292, 1.54, K.person(0, 0, 100, { dress: 'gown', c: '#c8382f', c2: '#f3c14e', skin: C.skin3, hair: C.ink, armC: '#c8382f', arms: [[[-9, -74], [-19, -58], [-22, -44]], [[9, -74], [22, -86], [30, -104]]] }), p('M-9-92C-10-108 10-108 9-92L6-97H-6ZM6-103l10-4-3 9Z', '#f3c14e')),
      at(200, 292, .98, K.person(0, 0, 100, { dress: 'gown', c: '#f3c14e', c2: C.white, skin: C.skin3, hair: C.ink, armC: C.skin3, arms: [[[-8, -74], [-12, -80]], [[8, -74], [12, -80]]] })),
      [[166, 143, 1.62], [236, 150, 1.54], [200, 202, .98]].map(([x, y, k]) => at(x, y, k, s('M-2.500-.5v.6M2.500-.5v.6', C.ink, 1.500), s('M-2 4.200Q0 5.600 2 4.200', '#3a1c18', 1.100)))] },

  { id: G + 'corn-laws', cue: 'Cheap bread rolls in', quiz: true,
    alt: 'At a quay, a red and white striped barrier has swung up. An enormous round loaf rolls through it, bigger than the people cheering beside it, its white crumb showing, with ears of wheat stuck in its crust. Grain ships wait behind.',
    look: 'The barrier that kept foreign grain out is lifted, and a giant cheap loaf rolls in.',
    draw: () => [K.sky('#f3c65a', '#fbeec4', { steps: 4, to: 190 }), K.cloud(120, 36, .9, C.white), K.cloud(250, 62, .6, C.white), box(0, 180, 400, 120, '#3f94a0'), K.foam([[10, 196, 40], [90, 200, 30]], '#cfe9e2', 3), K.repeat([[44, 192, .62], [120, 186, .44]], K.galleon(0, 0, 1, { flag: '#2f6f86' })),
      p('M0 216C120 208 280 206 400 210V300H0Z', '#c9a877'), p('M0 216C120 208 280 206 400 210V218C280 214 120 216 0 224Z', '#e6cda0'), s('M30 224L10 300M120 218L112 300M210 215L214 300M300 215L320 300M0 256H400', '#a88656', 2.500),
      // barrier: post on the right, pole up
      at(340, 236, 1, at(0, -52, 1, p('M-8-9H8V9H-8Z', '#5d6b75'), clip('M-9 26V-190H9V26Z', box(-10, -200, 20, 240, C.white), range(8, i => p(`M-10 ${-190 + i * 32}l20 10v16l-20-10Z`, '#d0342c'))), { rot: -24 }), form('M-16 14V-58C-16-70 16-70 16-58V14Z', '#33475a', 'M4-80H30V20H4Z'), c(0, -52, 7, C.gold), p('M-24 12H24V22H-24Z', '#22303c')),
      // giant loaf
      e(206, 281, 110, 10, C.ink, 'opacity=".28"'), form('M170 84C190 76 226 74 240 78C296 90 316 130 316 180C316 232 294 270 240 280H170Z', '#c0742c', 'M270 60C300 140 290 230 230 300H330V60Z', '#6b3614', .5), s('M262 92Q282 100 290 114M288 150Q304 158 306 172M292 214Q302 214 306 206M264 262Q276 256 282 246', '#f3cf8c', 9),
      c(176, 181, 100, '#d98d3d'), c(176, 181, 87, '#fbeac2'), p('M206 99A87 87 0 0 1 176 268A110 110 0 0 0 206 99Z', '#eacf96'), p(range(17, i => { const a = i * 2.4, q = 18 * Math.sqrt(i + .6), x = 176 + q * Math.cos(a), y = 181 + q * Math.sin(a), k = 5 + i % 3 * 2; return `M${x - k} ${y}c0-${k} ${2 * k}-${k} ${2 * k} 0c0 ${k * .7}-${2 * k} ${k * .7}-${2 * k} 0Z`; }).join(''), '#dcb878'), s('M92 160Q100 116 134 98', '#f3bd74', 6),
      
      K.repeat([[236, 84, 1.1, ' rotate(20)'], [206, 82, 1, ' rotate(-12)']], [s('M0 0V-52', '#b5862a', 3), p(range(4, i => `M0 ${-14 - i * 11}q-14-2-12-14q12 2 12 14ZM0 ${-14 - i * 11}q14-2 12-14q-12 2-12 14Z`).join('') + 'M0-52q-7-8 0-18q7 10 0 18Z', '#e0a92f')]),
      // people
      K.person(36, 290, 92, { dress: 'gown', c: '#2f6f86', c2: C.white, hair: '#8a5a2c', hat: 'cap', hatC: C.white, arms: [[[-9, -74], [-20, -92], [-22, -110]], [[9, -74], [20, -92], [24, -110]]] }), K.person(74, 296, 62, { dress: 'coat', c: '#a8433a', c2: C.cream, arms: [[[-9, -74], [-18, -94]], [[9, -74], [18, -94], [22, -108]]] }), K.person(372, 292, 96, { dress: 'suit', c: '#5a4030', legs: '#3a3a44', c2: C.white, hat: 'cap', hatC: '#4a3a30', arms: [[[-9, -74], [-22, -90], [-24, -108]], [[9, -74], [18, -56], [10, -50]]] })] },

  { id: G + 'ten-hour-day', cue: 'Ten fingers, ten hours', quiz: true,
    alt: 'Two big hands are held up, palms out, all ten fingers spread, in front of a brick mill. On the round mill clock between them ten slices glow gold and the last two are dark. Below, a woman and a girl walk home out of the gate.',
    look: 'Count the fingers: ten hours in the mill, then stop. The clock’s last slices belong to the women and children.',
    draw: () => { const hand = [limb([[0, 150, 50], [0, 90, 44]], '#e9dcc0'), p('M-26 104H26V118H-26Z', '#c9b68f'), s('M-20 48L-32-10M-7 40L-11-34M8 40L12-32M22 48L34-8', C.skin, 15.500), s('M-22 74L-54 40', C.skin, 16), form('M-29 44C-24 32 24 32 30 44L27 86C24 104-22 104-26 88C-34 76-34 56-29 44Z', C.skin, 'M6 20H50V110H12C24 80 20 50 6 20Z', C.skinDk, .55), s('M-20 60Q0 70 22 58M-16 82Q-8 66-14 50', C.skinDk, 2.500), s('M-26 20l6-1M-14 2l7 0M5 2l7 0M22 20l6 1', C.skinDk, 2)];
      return [K.sky('#33506b', '#a8b8b4', { steps: 4, to: 160 }), box(24, 40, 22, 120, '#7a3a2a'), box(354, 30, 22, 130, '#7a3a2a'), K.cloud(66, 32, .8, '#5d6f7c'), K.cloud(330, 22, .7, '#5d6f7c'), box(0, 120, 400, 180, '#a34a33'), K.brick(0, 120, 400, 180, 9, 9, '#8c3a28', 2), p('M120 120L200 20 280 120Z', '#7a3022'), box(120, 118, 160, 130, '#b5573b'), box(112, 112, 176, 10, '#e0c49a'),
        [[10, 150], [54, 150], [306, 150], [350, 150]].map(([x, y]) => box(x, y, 34, 52, '#f3cf7a') + s(`M${x + 17} ${y}v52M${x} ${y + 26}h34`, '#6b2a1e', 3)),
        // clock with ten golden hours
        c(200, 118, 78, '#4a1e18'), c(200, 118, 72, '#e9d3a0'), c(200, 118, 66, '#3a3f48'), p(range(10, i => { const q = d => `${200 + 64 * Math.sin(d * Math.PI / 180)} ${118 - 64 * Math.cos(d * Math.PI / 180)}`; return `M200 118L${q(i * 30 + 2)}A64 64 0 0 1 ${q(i * 30 + 28)}Z`; }).join(''), '#f5b93a'), c(200, 118, 26, '#fbf0d2'), s('M200 118L170 101M200 118V64', C.ink, 6), c(200, 118, 6, C.ink),
        p(K.arch(170, 200, 60, 100), '#3a1a16'), p('M176 300V232A24 24 0 0 1 224 232V300Z', '#f3cf7a'), p('M150 300L176 280H224L250 300Z', '#e0b76a'),
        K.person(190, 296, 74, { dress: 'gown', c: '#3f6f7a', c2: '#e9dcc0', hair: '#5a3420', hat: 'hood', hatC: '#8a3a4a', arms: [[[9, -74], [16, -58], [20, -48]]] }), K.person(214, 296, 50, { dress: 'gown', c: '#c98a3a', c2: '#e9dcc0', hair: '#8a5a2c', arms: [[[-9, -74], [-14, -68]]] }),
        at(74, 150, 1.420, hand, { rot: -6, flip: true }), at(326, 150, 1.420, hand, { rot: 6 })]; } },

  { id: G + 'nightingale', cue: 'Lady with the lamp', quiz: true,
    alt: 'Night in a long hospital ward. A nurse in a dark dress, white cap and apron walks between rows of beds holding up a glowing lamp. Patients sleep under grey blankets, and domes and minarets show in the moonlit window.',
    look: 'One lamp in the dark ward, as in the famous Victorian pictures of her. The minarets outside are Turkey.',
    draw: () => [box(0, 0, 400, 300, '#16213f'), c(226, 118, 190, '#22305a'), c(226, 118, 130, '#3f4468'), c(226, 118, 86, '#8a6a5a'), c(226, 118, 52, '#e0a452'), c(226, 118, 32, '#fbe08a'),
      // window
      p(K.arch(26, 24, 96, 120), '#0d152b'), clip(K.arch(34, 32, 80, 106), box(30, 30, 90, 110, '#4a6a9a'), c(92, 58, 11, '#f4f0d0'), p('M30 138V112H44V80l3-10 3 10V112H54C54 92 84 92 84 112H94V74l3-10 3 10V112H118V138Z', '#1a2444'), s('M69 97V88', '#1a2444', 2.500)), s('M74 32V138M34 92H114', '#0d152b', 4),
      p('M0 214H400V300H0Z', '#2a2f4c'), p('M150 214H290L350 300H80Z', '#5a4a4a'), p('M180 214H262L300 300H130Z', '#8a6a52'),
      // beds
      [[118, 206, .6, 0], [72, 232, .86, 0], [6, 274, 1.200, 0], [310, 206, .6, 1], [350, 232, .86, 1]].map(([x, y, k, f]) => at(x, y, k, s('M-54-34V20M46-20V20', '#0d152b', 5), p('M-54-8H48V8H-54Z', '#c9cede'), form('M-28-14C-10-30 30-26 48-12V10H-28Z', '#6f7f9c', 'M10-30H60V20H14Z'), p('M-52-8C-52-22-28-24-26-8Z', '#e9ecf2'), e(-36, -20, 10, 9, C.skin), p('M-47-22C-46-34-28-34-26-23C-34-26-40-26-47-22Z', '#4a3428'), s('M-34-19h5', C.ink, 1.800), { flip: !!f })),
      // nurse
      e(270, 292, 60, 7, '#0d152b', 'opacity=".6"'),
      form('M284 108C262 108 252 118 250 138L256 176C240 210 224 250 218 292H338C336 250 324 208 308 176L314 138C312 118 304 108 284 108Z', '#3f4a6b', 'M292 100H350V300H300C300 240 296 200 292 100Z', '#0d152b', .5), form('M262 176H304C314 210 322 250 324 288H240C244 250 252 210 262 176Z', '#f4efe2', 'M290 170H330V300H296Z', '#3f4a6b', .35), p('M264 116L284 132 304 116 312 176H258Z', '#f4efe2'), p('M290 130L304 116 312 176H292Z', '#c3c6cf'), box(257, 172, 54, 8, '#2a3150'),
      limb([[304, 124, 26], [326, 160, 22], [306, 186, 14]], '#2f3858'), at(306, 184, .5, K.hand('fist'), { flip: true }), limb([[260, 124, 26], [242, 146, 21], [230, 112, 14]], '#5a6488'), s('M231 116L229 108', C.white, 15), at(229, 106, .5, K.hand('fist'), { rot: -96 }),
      at(278, 78, .7, K.head({ hair: 'parted', hairC: '#7a4a2b', eyes: 'open', turn: -1 })), p('M250 68C246 32 308 30 308 70C306 88 312 98 316 106L302 104C300 90 302 74 296 62C286 48 266 48 256 60Z', C.white), p('M286 42C304 46 310 56 308 70C306 88 312 98 316 106L302 104C300 90 302 74 296 62Z', '#c9cdd8'), p('M264 112L278 122 294 112 290 126 278 132 266 126Z', C.white),
      // lamp
      s('M218 86Q227 70 236 86', C.goldLt, 3.500), p('M214 88H240L236 80H218Z', C.gold), p('M216 88H238V116H216Z', '#fff3c4'), p('M227 92C234 102 232 112 227 112C222 112 220 102 227 92Z', C.orange), s('M216 88V116M238 88V116', C.goldDk, 3), p('M210 114H244L240 124H214Z', C.gold)] },

  { id: G + 'married-womens-property', cue: 'Wives keep their money', quiz: true,
    alt: 'A Victorian bride stands inside a gigantic gold wedding ring, hugging a huge open purse with a little house, banknotes and coins in it. Beside the ring a man in a top hat turns out his empty pockets.',
    look: 'The ring stays on, and now the purse stays hers: house, wages and all. His pockets are empty.',
    draw: () => [box(0, 0, 400, 300, '#e39aa4'), range(6, i => box(i * 72, 0, 36, 300, '#e8a9b0')), p('M0 262H400V300H0Z', '#a8505f'), p('M0 262H400V268H0Z', '#c9717c'), 
      c(160, 146, 126, '#fbe9dc'), c(160, 146, 126, 'none', `stroke="${C.goldDk}" stroke-width="28"`), c(158, 144, 126, 'none', `stroke="${C.gold}" stroke-width="20"`), s('M50 88A126 126 0 0 1 130 20', '#fdf0c0', 8), p('M160-8L140 10 160 34 180 10Z', '#dff4f6'), p('M160-8L180 10 160 34Z', '#a9d8e2'),
      // bride
      form('M160 116C136 118 126 130 126 150L134 184C104 206 84 246 80 290H240C236 246 216 206 186 184L194 150C194 130 184 118 160 116Z', '#7a2a48', 'M172 110H250V300H190C190 250 184 200 172 110Z'), s('M84 268Q160 288 236 268M90 246Q160 264 230 246', '#c9717c', 4), p('M146 118L160 138 174 118Z', C.white),
      at(160, 82, .68, K.head({ hair: 'parted', hairC: '#8a4a26' })), p('M136 64C128 44 146 34 160 38C174 34 192 44 184 64C188 72 192 78 188 86C180 78 178 62 160 56C142 62 140 78 132 86C128 78 132 72 136 64Z', '#8a4a26'), c(160, 36, 12, '#8a4a26'), 
      // purse
      at(160, 212, 1, at(-6, -46, 1, box(-20, -22, 40, 40, '#f4ead2'), p('M-26-20L0-46 26-20Z', '#b5442f'), box(-13, -14, 9, 10, '#5fa0b5'), box(5, -14, 9, 10, '#5fa0b5')), at(34, -36, 1, box(-12, -26, 24, 42, '#8fb58a'), c(0, -8, 6, '#dfeeda'), { rot: 18 }), at(-44, -34, 1, box(-11, -22, 22, 40, '#a9c9a0'), c(0, -6, 6, '#dfeeda'), { rot: -18 }), K.dots([[-26, -34], [20, -34], [-52, -26], [48, -26], [4, -30]], C.goldLt, 15),
        form('M-58-24C-30-14 30-14 58-24C78 10 72 56 40 62H-40C-72 56-78 10-58-24Z', '#2f7f7a', 'M16-30H90V70H10C40 40 40 0 16-30Z'), s('M-58-24C-30-14 30-14 58-24', C.gold, 8), c(0, -14, 7, C.goldLt), s('M-44 0Q0 12 44 0', '#5fb0a6', 3, 'stroke-dasharray="7 6"')),
      limb([[130, 138, 26], [92, 176, 22], [112, 222, 14]], '#93385a'), at(112, 220, .56, K.hand('open'), { rot: 24 }), limb([[190, 138, 26], [228, 176, 22], [208, 222, 14]], '#5f1f3a'), at(208, 220, .56, K.hand('open'), { rot: -24, flip: true }), c(192, 230, 4, 'none', `stroke="${C.goldLt}" stroke-width="3"`),
      // husband
      at(346, 290, 1.640, K.person(0, 0, 100, { dress: 'suit', c: '#33343f', c2: C.white, legs: '#5a5560', hair: '#4a2f22', arms: [[[-9, -74], [-22, -58], [-16, -44]], [[9, -74], [22, -58], [16, -44]]] }), p('M-13-98Q0-94 13-98Q0-101-13-98ZM-8-99L-7-116H7L8-99Z', '#1d1e26'), p('M-12-46L-24-40-20-28-13-34ZM12-46L24-40 20-28 13-34Z', C.white), s('M-2.500-92.500v.6M2.500-92.500v.6', C.ink, 1.500), s('M-2-87Q0-88.500 2-87', '#8a3a30', 1.100), p('M-6-90C-4-88 4-88 6-90C4-86.500-4-86.500-6-90Z', '#4a2f22'))] },

  { id: G + 'pankhurst', cue: 'Suffragettes, chained to railings', quiz: true,
    alt: 'A woman in a white dress and a big flowered hat, with a purple, white and green sash, has chained herself to black iron railings and raises her fist. Behind the railings two more women carry purple, white and green banners.',
    look: 'Purple, white and green, a chain and a padlock: she will not be moved until women can vote.',
    draw: () => [K.sky('#6a3f8c', '#c9a3d6', { steps: 5, to: 260 }), p('M0 236H400V300H0Z', '#8f8798'), p('M0 236H400V246H0Z', '#b8b0c0'), 
      // others behind
      [[64, 250, '#4f7f63'], [338, 250, '#5a4a7a']].map(([x, y, col], i) => [s(`M${x + (i ? 24 : -24)} ${y}V34`, C.brownDk, 5), at(x + (i ? 24 : -24), 38, 1, clip('M0 0H76V88L57 78 38 88 19 78 0 88Z', box(0, 0, 26, 90, '#5a2a86'), box(26, 0, 26, 90, C.white), box(52, 0, 26, 90, '#2f8a55')), { flip: !!i ? true : false }), K.person(x, y, 128, { dress: 'gown', c: col, c2: C.white, hair: '#5a3420', hat: 'wide', hatC: '#2a2036', arms: [[[i ? 9 : -9, -74], [i ? 20 : -20, -62], [i ? 19 : -19, -84]]] })]),
      // railings
      s('M0 150H400M0 262H400', '#1a1722', 8), range(11, i => s(`M${14 + i * 37.200} 120V300`, '#1a1722', 7)), p(range(11, i => `M${14 + i * 37.200} 98l8 16-8 10-8-10Z`).join(''), '#e0a93f'),
      // the woman
      form('M200 128C168 130 154 146 152 172L158 214C140 244 134 272 132 300H268C266 272 260 244 242 214L248 172C246 146 232 130 200 128Z', '#fdf9ee', 'M212 120H280V300H226C230 250 226 180 212 120Z', '#8a7a9a', .4), 
      clip('M160 138L186 128 254 226 246 256 236 262Z', p('M150 130L190 120 264 240 230 280Z', C.white), s('M158 132L240 262', '#5a2a86', 15), s('M186 122L262 238', '#2f8a55', 15)), s('M160 140L238 262M186 128L254 228', '#d5cbe0', 1.500),
      p('M184 128H216L210 142H190Z', '#fdf9ee'), at(200, 88, .78, K.head({ hair: 'swept', hairC: '#7a4a2b', neck: true })), 
      p('M170 66C168 26 232 26 230 66Z', '#3a2050'), p('M134 66C160 44 240 44 266 66C244 80 156 80 134 66Z', '#4a2a66'), p('M134 66C156 80 244 80 266 66C240 72 160 72 134 66Z', '#2a1540'), s('M170 58Q200 66 230 58', C.white, 6), K.rose(166, 50, 11, '#e9d3f0', '#2f8a55'), K.rose(182, 40, 9, C.white, '#2f8a55'),
      // arms
      limb([[236, 146, 30], [280, 128, 24], [286, 78, 16]], '#e9e0ec'), at(286, 76, .84, K.hand('fist'), { rot: -88 }), limb([[164, 146, 30], [132, 188, 25], [168, 216, 16]], '#fdf9ee'), at(166, 214, .66, K.hand('fist'), { rot: 10 }),
      // chain round waist and railing
      p('M88 232C130 214 160 216 200 222S280 216 312 232', 'none', 'stroke="#2f3540" stroke-width="13" stroke-dasharray="13 6" stroke-linecap="round"'), p('M88 232C130 214 160 216 200 222S280 216 312 232', 'none', 'stroke="#aab4be" stroke-width="6" stroke-dasharray="13 6" stroke-linecap="round"'), s('M190 232v-8a10 10 0 0 1 20 0v8', '#7f8a94', 5), form('M182 230H218V260H182Z', C.gold, 'M204 220H230V270H204Z'), c(200, 242, 4.500, C.ink), s('M200 244V252', C.ink, 3.500)] },

  { id: S + 'beveridge', cue: 'Beaver against five giants', quiz: true,
    alt: 'A busy beaver in round glasses and a bow tie builds a dam of logs in front of a green valley of little houses. Behind the dam five huge gloomy giants wade through dark water: one with an empty bowl, one spotty, one blindfolded, one under a heap of rubbish, one fast asleep.',
    look: 'Beveridge the beaver walls out five giants: Want with an empty bowl, spotty Disease, blindfolded Ignorance, dirty Squalor, sleepy Idleness.',
    draw: () => { const giant = (x, col, y = 0) => at(x, 128 + y, 1, form('M-44 90C-46 40-34 22-14 18V4H14V18C34 22 46 40 44 90Z', col, 'M8-10H60V100H12Z'), form('M-26-20C-28-54 28-54 26-20C28 8 14 18 0 18C-14 18-28 8-26-20Z', mix(col, '#ffffff', .16), 'M4-60H40V30H4Z')), eyes = (x, y) => [s(`M${x - 15} ${y - 9}l10 5M${x + 15} ${y - 9}l-10 5`, C.ink, 3), c(x - 9, y, 3, C.ink), c(x + 9, y, 3, C.ink), s(`M${x - 8} ${y + 17}q8-6 16 0`, C.ink, 3)];
      return [K.sky('#39424f', '#8a9096', { steps: 4, to: 180 }), K.cloud(80, 30, 1.4, '#2c343f'), K.cloud(310, 26, 1.700, '#2c343f'), 
        giant(40, '#6b6a78'), eyes(40, 108), p('M18 146H62C60 164 52 170 40 170C28 170 20 164 18 146Z', '#c9b68f'), e(40, 146, 22, 5, '#5a4a3a'), c(20, 152, 7, '#83828f'), c(61, 152, 7, '#6b6a78'),
        giant(120, '#6f8a5a', -14), eyes(120, 94), K.dots([[102, 104], [136, 110], [112, 74], [130, 80], [98, 150], [118, 146], [142, 154], [106, 172], [134, 176]], '#c8463c', 8),
        giant(200, '#5f6a8f', -28), s('M192 98q8-6 16 0', C.ink, 3), p('M174 74H226V90H174ZM226 78l18-6-6 12 8 8-20-4Z', '#e9e4d6'),
        giant(280, '#7a6248', -14), eyes(280, 94), p('M246 76C250 60 262 66 266 54C276 40 290 52 298 50C308 56 304 66 314 76Z', '#4a4036'), p('M262 62l-8-14 12-2ZM292 54l10-14 6 12Z', '#a8b0a0'), box(272, 44, 12, 14, '#9c4a3a'), s('M246 40l4 4M320 60l5-3M312 38l4-4', C.ink, 3), s('M262 118l10 6M296 122l-8 4M250 150l16 8', '#4a4036', 5),
        giant(360, '#7a5f86', 4), s('M344 112q7 5 13 0M364 112q7 5 13 0', C.ink, 3), e(361, 128, 6, 7, '#3a2a40'), c(336, 74, 5, '#dfe6ee'), c(326, 58, 7, '#dfe6ee'),
        // water and dam
        p('M0 186Q20 178 40 186T80 186 120 186 160 186 200 186 240 186 280 186 320 186 360 186 400 186V240H0Z', '#24465a'), 
        p('M0 232C100 220 300 220 400 232V300H0Z', '#6fae52'), p('M0 262C120 246 280 250 400 262V300H0Z', '#8cc45f'),
        s('M-6 216H190M150 216H406M-6 236H120M100 238H300M282 236H406', '#7a4a2b', 19), s('M-6 211H190M150 211H406M-6 231H120M100 233H300M282 231H406', '#a86f42', 5), K.repeat([[190, 216], [120, 237], [300, 237], [60, 216], [348, 216]], [c(0, 0, 9.5, '#e0b57a'), c(0, 0, 5, 'none', 'stroke="#a86f42" stroke-width="2"')]), s('M30 250L46 200M90 252L80 200M330 250L318 200M376 252L384 200', '#5a3420', 8),
        [[14, 290, '#e9d3a8', '#b5442f'], [56, 296, '#f4ead2', '#8a3a4a'], [320, 292, '#f4ead2', '#b5442f'], [362, 296, '#e9d3a8', '#3f6f86']].map(([x, y, a, b]) => K.house(x, y, 28, 24, a, b)),
        // beaver
        at(200, 222, 1, form('M42 56C70 40 104 36 112 54C118 72 86 82 44 74Z', '#5a3a2a', 'M40 64H120V90H40Z'), s('M62 54L84 72M80 47L102 64M62 72L82 50M82 74L102 48', '#3f281d', 2.500), form('M0-14C-40-12-50 30-46 76H46C50 30 40-12 0-14Z', '#a8683a', 'M10-20H60V80H16Z'), e(0, 48, 26, 30, '#dba86e'), e(-24, 74, 18, 7, '#5a3a2a'), e(24, 74, 18, 7, '#5a3a2a'),
          c(-28, -62, 9, '#8a5230'), c(28, -62, 9, '#8a5230'), form('M0-74C-34-74-42-46-36-26C-30-8-14-2 0-2C14-2 30-8 36-26C42-46 34-74 0-74Z', '#b5733f', 'M8-80H50V0H12Z'), e(0, -22, 21, 14, '#e6bd84'), e(0, -32, 8, 5.500, C.ink), box(-7, -14, 14, 13, C.white), s('M0-14V-1', '#b9b4a8', 1.500), c(-15, -46, 11, '#eef6f4'), c(15, -46, 11, '#eef6f4'), s('M-26-46a11 11 0 1 0 22 0a11 11 0 1 0-22 0M4-46a11 11 0 1 0 22 0a11 11 0 1 0-22 0M-4-47H4', C.ink, 3), c(-13, -45, 4, C.ink), c(13, -45, 4, C.ink),
          p('M0 4L-18-4V14ZM0 4L18-4V14Z', '#c3302a'), c(0, 4, 4, '#8c1f22'), at(0, 30, 1, form('M-66-8H66V10H-66Z', '#8a5430', 'M-70 2H70V14H-70Z'), e(66, 1, 6, 9, '#e0b57a'), { rot: -8 }), limb([[-34, 10, 20], [-48, 30, 18], [-30, 34, 15]], '#8a5230'), limb([[34, 10, 20], [48, 24, 18], [30, 28, 15]], '#74431f'))]; } },

  { id: S + 'nhs', cue: 'Free for everyone', quiz: true,
    alt: 'A cream 1940s ambulance van drives through wide open hospital gates, with a cheerful man in a dark suit at the wheel. In front, a nurse gently pushes back the coin that an old man holds out to her; a mother with a baby waits behind him.',
    look: 'Bevan drives the van, the gates stand open, and the nurse says keep your money: it is free.',
    draw: () => [K.sky('#5fb4e0', '#dff1f4', { steps: 4, to: 180 }), K.cloud(60, 34, .8, C.white), 
      // hospital
      box(96, 60, 304, 130, '#dfe9ee'), box(96, 52, 304, 10, '#2f6fae'), form('M216 60V28L250 10 284 28V60Z', '#f4f8f8', 'M252 0H290V70H252Z'), p('M245 24h10v9h9v10h-9v9h-10v-9h-9V33h9Z', '#2f6fae'), range(9, i => box(108 + i * 34, 76, 20, 28, '#7fb6d6')), range(9, i => box(108 + i * 34, 120, 20, 28, '#7fb6d6')),
      p('M0 178H400V300H0Z', '#7fbf6a'), p('M60 300L150 186H400V262L330 300Z', '#a9b4ba'), p('M0 268H400V300H0Z', '#c3ccd0'), p('M0 264H400V270H0Z', '#e6ecec'),
      // gates
      box(128, 92, 16, 110, '#b5573b'), box(124, 84, 24, 10, '#f4ead2'), c(136, 78, 8, C.goldLt), box(376, 92, 16, 110, '#b5573b'), box(372, 84, 24, 10, '#f4ead2'), c(384, 78, 8, C.goldLt), s('M126 112L76 100V222L126 200M126 140L76 138M114 109V204M101 106V210M88 103V216', '#1f4f86', 5),
      // ambulance
      e(268, 230, 118, 9, C.ink, 'opacity=".25"'), form('M160 214V176C162 164 176 160 196 158L216 116C220 108 226 106 236 106H372C382 106 386 112 386 122V214Z', '#fbf3df', ['M150 190H400V230H150Z', 'M240 106H246V214H240Z'], '#8a7a5a', .3), p('M160 192H386V200H160Z', '#2f6fae'), p('M208 158L224 124C226 120 230 118 236 118V158Z', '#bfe0ea'), box(246, 118, 36, 40, '#bfe0ea'), box(300, 118, 70, 34, '#bfe0ea', 'opacity=".55"'), p('M328 160h12v10h10v12h-10v10h-12v-10h-10v-12h10Z', '#2f6fae'), c(168, 186, 8, C.goldLt), s('M156 212H178', '#8795a0', 7), [204, 346].map(x => c(x, 218, 21, '#23262e') + c(x, 218, 10, '#c3ccd0')), p('M292 98H312V108H292Z', '#e8a93a'),
      // the driver
      clip('M247 119H281V157H247ZM209 157L224 124C226 120 230 118 236 118V157Z', p('M236 160C238 146 276 146 282 160Z', '#2a3040'), at(258, 138, .33, K.head({ hair: 'swept', hairC: '#8f949a', turn: -1 }))), 
      // people in front
      K.person(26, 292, 116, { dress: 'gown', c: '#c8553f', c2: C.cream, hair: '#6b4027', hat: 'cap', hatC: '#7a2f3a' }), at(26, 292, 1.16, s('M-10-72L-14-54 10-52', '#a84030', 8), p('M-12-62C-6-72 12-68 14-58C12-48-10-48-12-62Z', C.white), c(8, -62, 5, C.skin)),
      at(92, 294, 1.340, s('M20-60L26 0', '#6b4027', 3.500), K.person(0, 0, 100, { dress: 'suit', c: '#6b5a48', c2: C.white, legs: '#4a4a52', hair: '#d8d5cc', arms: [[[-9, -74], [-18, -56], [-12, -46]], [[9, -74], [22, -62], [36, -66]]] }), B.hat.flat('#4a4038'), s('M1-92v.6M5-92v.6', C.ink, 1.400), s('M-1-86.500Q2-85 4-87', '#8a3a30', 1.100)),
      at(192, 294, 1.400, K.person(0, 0, 100, { dress: 'gown', c: '#4f8fd0', c2: C.white, legs: C.ink, hair: '#8a4a26', armC: '#4f8fd0', arms: [[[9, -74], [18, -58], [10, -48]], [[-9, -74], [-22, -64], [-34, -68]]] }), p('M-7-52H7L12-10H-12ZM-6-80H6L7-52H-7Z', C.white), p('M-9-96C-10-108 10-108 9-96Z', C.white), s('M-5-92v.6M-1-92v.6', C.ink, 1.400), s('M-4-87Q-2-85.500 0-87', '#8a3a30', 1.100), p('M-34-74h-3v14h3Z', C.skin)),
      c(142, 203, 9, C.goldDk), c(141, 202, 7, C.goldLt), s('M138 184l-4-9M146 184l3-9', C.gold, 3)] },

  { id: S + 'butler-act', cue: 'Free secondary school', quiz: true,
    alt: 'A butler in a black tailcoat and white gloves bows and holds open a tall green school door, balancing a silver tray with books and a school cap. Children with satchels stream in towards the golden light, under a school bell.',
    look: 'The butler opens the school door to every child: “Do come in, no charge.”',
    draw: () => [K.sky('#e8c9a0', '#f6e8cc', { steps: 3, to: 300 }), box(0, 0, 400, 262, '#a84a35'), K.brick(0, 0, 400, 262, 9, 7, '#93392a', 2.500), box(0, 262, 400, 38, '#8f8a80'), box(0, 258, 400, 7, '#c9c2b2'),
      // windows, bell
      [[16, 60], [330, 60]].map(([x, y]) => [box(x - 6, y - 6, 66, 98, '#f0dfb8'), box(x, y, 54, 86, '#5f8fa6'), s(`M${x + 27} ${y}v86M${x} ${y + 29}h54M${x} ${y + 58}h54`, '#f0dfb8', 4)]), 
      p('M100 262V92A92 92 0 0 1 284 92V262Z', '#f0dfb8'), clip('M112 262V94A80 80 0 0 1 272 94V262Z', box(100, 0, 190, 270, '#f8cf6a'), c(192, 170, 92, '#fce6a0'), c(192, 170, 56, '#fffae0'), p('M112 262L160 200H224L272 262Z', '#e0a94f')), 
      p('M184 0H200V10H184Z', '#4a3428'), p('M174 34C178 28 178 10 192 10C206 10 206 28 210 34Z', C.gold), p('M194 10C206 10 206 28 210 34H198Z', C.goldDk), c(192, 37, 4.500, C.goldDk),
      // open door leaf
      form('M272 262V94C290 84 304 78 316 76V286Z', '#1f6b4a', 'M290 60H330V300H294Z'), p('M280 116L308 106V170L280 172ZM280 188L308 188V256L280 246Z', '#2f8a60'), c(306, 180, 5, C.goldLt),
      // children
      e(150, 284, 60, 6, C.ink, 'opacity=".2"'),
      [['#33475f', '#5a3420', C.skin, 1, 0, [[120, 284, .96], [176, 226, .62]]], ['#8c2f3a', C.ink, C.skin3, 0, 0, [[166, 280, .9], [206, 230, .6]]], ['#4f5f4a', '#c9803a', C.skin, 1, 1, [[210, 286, .94]]]].map(([col, hair, skin, boy, wave, places]) => K.repeat(places, [K.person(0, 0, 100, { dress: boy ? 'tunic' : 'gown', c: col, c2: col, legs: skin, skin, hair, back: true, arms: [[[-9, -74], [-15, -56], [-13, -46]], [[9, -74], wave ? [22, -88] : [15, -56], wave ? [26, -104] : [13, -46]]] }), s('M-9-80L10-52', '#6b4027', 2.500), p('M-10-66H12V-46H-10Z', '#a8683a'), box(-10, -56, 22, 3, '#6b4027'), boy ? p('M-9-94C-9-106 9-106 9-94Z', '#23304a') : s('M-6-92L-11-78M6-92L11-78', hair, 4)])),
      // butler
      e(334, 290, 56, 7, C.ink, 'opacity=".28"'), limb([[322, 190, 26], [320, 238, 19], [318, 284, 14]], '#2f323c'), limb([[344, 190, 26], [348, 238, 19], [350, 284, 14]], '#23252e'), p('M300 292C300 284 310 280 326 282V292ZM336 292C336 284 342 280 358 282V292Z', '#101218'),
      form('M322 98C346 92 364 102 368 122L366 186L382 246 362 250 344 198 310 196 304 132C304 112 310 102 322 98Z', '#1d1f28', 'M346 90H390V260H350Z', '#000000', .5), p('M308 104L322 98 334 112 322 176 308 170Z', C.white), p('M312 108l10 4-10 6Z', '#1d1f28'), p('M322 104l8 4-8 6Z', '#1d1f28'),
      at(318, 70, .66, K.head({ hair: 'swept', hairC: '#6f7378', eyes: 'down', turn: -1, neck: true })), limb([[356, 118, 26], [380, 146, 21], [372, 178, 14]], '#2f323c'), at(372, 176, .5, K.hand('fist', { skin: C.white, dk: '#b9b4a8' }), { rot: 100 }),
      limb([[314, 118, 26], [280, 138, 20], [252, 128, 14]], '#2f323c'), at(254, 128, .56, K.hand('open', { skin: C.white, dk: '#b9b4a8' }), { flip: true, rot: 10 }),
      e(234, 122, 38, 6, '#8f9ba3'), e(234, 119, 38, 5.500, '#e6ecee'), box(214, 104, 40, 13, '#2f6f9a'), box(218, 92, 36, 12, '#c3392f'), box(214, 107, 40, 3, C.white), box(218, 95, 36, 3, C.white), p('M218 92C216 72 250 72 250 92Z', '#23304a'), p('M218 92H206Q210 86 220 86Z', '#23304a'), c(234, 76, 3, C.goldLt)] },

  { id: S + 'social-laws', cue: 'Same job, same pay', quiz: true,
    alt: 'A woman and a man in identical blue overalls stand side by side in a bright orange and brown seventies pattern, each holding up a tray with exactly the same stack of coins. Above them hang two separate rings, no longer linked.',
    look: 'Same overalls, same pile of coins: equal pay. The two separate rings are the new divorce law.',
    draw: () => [box(0, 0, 400, 300, '#e8792f'), K.repeat(range(20, i => [40 + (i % 5) * 80, 30 + (i / 5 | 0) * 80]), [c(0, 0, 38, '#f3a83f'), c(0, 0, 27, '#8a3a1f'), c(0, 0, 16, '#fbd98a')]), box(0, 250, 400, 50, '#5a2a1c'), box(0, 246, 400, 8, '#fbd98a'),
      // the two rings
      p('M96 0H304V66C304 82 292 90 280 90H120C108 90 96 82 96 66Z', '#fbeccb'), K.ring(156, 44, 27, null), K.ring(244, 44, 27, null), s('M200 18V30M200 40V52M200 62V74', '#c9803a', 4),
      // workers
      K.repeat([[112, 0], [288, 0]], [form('M0 176C-46 178-58 200-60 232V300H60V232C58 200 46 178 0 176Z', C.cream, 'M10 170H70V300H16Z'), form('M-34 214H-26V184H-16V208H16V184H26V214H34L46 300H-46Z', '#2f6f9a', 'M8 180H60V300H12Z'), box(-14, 220, 28, 20, '#23567a'), K.dots([[-21, 208], [21, 208]], C.goldLt, 8)]),
      at(112, 140, .84, K.head({ hair: 'long', long: .5, hairC: '#5a2a1c', skin: C.skin2, dk: C.skin2Dk })), p('M80 120C78 92 146 92 144 120C130 108 94 108 80 120ZM140 112l18-10-4 16Z', '#d0342c'), at(288, 140, .84, K.head({ hair: 'bob', hairC: '#8a5a2c', beard: 'moustache' })),
      // identical pay
      K.repeat([[112, 0], [288, 0]], [limb([[-48, 206, 30], [-66, 252, 25], [-34, 274, 17]], '#f0dfb8', .12), limb([[48, 206, 30], [62, 252, 25], [30, 274, 17]], '#dcc794')]), [[112, { skin: C.skin2, dk: C.skin2Dk }], [288, {}]].map(([x, o]) => K.repeat([[x - 34, 272, .66, ' rotate(6)'], [x + 34, 272, .66, ' scale(-1 1) rotate(6)']], K.hand('open', o))),
      K.hoard([[96, 268, 3], [128, 268, 3], [272, 268, 3], [304, 268, 3]], 30, 7), p('M70 266H154L148 278H76ZM246 266H330L324 278H252Z', '#8795a0'), p('M70 266H154L153 270H72ZM246 266H330L329 270H248Z', '#dfe6e8')] },
];
