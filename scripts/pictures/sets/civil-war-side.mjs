// Civil war sides (contrast "civil-war-side"). See ../kit.mjs.
import * as K from '../kit.mjs';
import * as B from '../props/battles.mjs';
const { C, p, s, c, e, box, at, form, curve, range, mix, clip } = K;
const T = 'tudors-stuarts.';

export default [
  { id: T + 'civil-war-sides', cue: 'Curls against round heads', quiz: true,
    alt: 'Two men glare at each other nose to nose. The left one, on red, has long curls, a wide feathered hat and lace, with a crown above. The right one, on grey, has a short round haircut and plain white collar, with a parliament hall behind.',
    look: 'Left, the Cavalier: curls and a feather, for the crown. Right, the Roundhead: a plain round haircut, for Parliament.',
    draw: () => [box(0, 0, 200, 300, '#a8262c'), box(200, 0, 200, 300, '#9fb0b4'), range(4, i => range(4, k => i === 3 && k % 2 ? '' : p(`M${20 + i * 52 + (k % 2) * 26} ${16 + k * 74}q12 14 0 30q-12-16 0-30Z`, '#8f1a24'))), box(196, 0, 4, 300, '#7d1620'),
      // parliament hall on the right
      at(4, -36, 1, p('M252 128V74L268 60 284 74V84H324V74L340 60 356 74V84H400V300H252Z', '#7f9298'), p('M284 84L304 50 324 84Z', '#6b7e85'), p('M296 110a8 12 0 0 1 16 0V150H296ZM262 92h12v20h-12ZM334 92h12v20h-12ZM366 100h12v24h-12Z', '#dfe8e6')), 
      K.crown('arched', 170, 46, 44, { cap: '#5f3b86' }),
      // cavalier
      form('M96 206C40 208 8 232 0 270V300H196L182 244C168 218 136 206 96 206Z', '#d9a03c', 'M0 200H70C40 240 40 270 44 300H0Z'), s('M150 230L166 300M128 226L140 300', '#a8262c', 5), 
      form('M54 206C70 190 150 190 164 208L172 232 158 226 150 240 138 230 126 244 112 232 98 244 84 232 70 242 62 230 46 234Z', C.white, 'M40 180H90V250H40Z', '#8f949a', .3), s('M66 224l6-10M90 228l4-12M118 228l2-12M144 226l0-12', '#b9b4a8', 2.5),
      at(122, 130, 1.42, K.profile(), p('M-14-50C6-56 22-44 18-28C8-34 0-22 2-6C4 14-4 30 0 48C4 66-6 78-18 76C-24 86-44 84-46 70C-60 62-58 44-50 34C-60 18-58 0-48-10C-54-34-34-54-14-50Z', '#7a4a2b'), s('M-36-22q12-12 26-2M-42 4q14-12 28 0M-40 30q14-12 30 0M-34 54q12-10 26 0M-4-26q8-6 14 0', '#b57a4b', 4.500), p('M14 20C22 14 30 20 38 12C38 24 26 30 14 24ZM8 34C16 32 22 36 26 34C24 46 18 54 10 56C6 48 4 40 8 34Z', '#7a4a2b')),
      p('M62 78C58 26 150 22 156 76Z', '#1f1a2a'), p('M24 84C52 60 160 58 206 66C196 88 160 92 120 88C84 86 50 100 24 84Z', '#1f1a2a'), s('M62 78Q110 64 157 76', C.gold, 6), p('M96 70C70 30 30 14 8 36C22 34 24 44 16 52C34 48 38 58 32 68C52 58 72 62 84 78Z', C.white), s('M88 70C68 46 44 38 24 40', '#c9b9a0', 2.500),
      // roundhead
      form('M306 206C352 208 390 230 400 266V300H212L224 246C236 218 268 206 306 206Z', '#2a3036', 'M330 200H400V300H350C360 260 354 230 330 200Z', '#000000', .4), clip('M306 206C352 208 390 230 400 266V300H212L224 246C236 218 268 206 306 206Z', p('M200 276L360 218 392 240 220 312Z', '#ee7f1e')),
      p('M286 176L330 170 336 230 280 226Z', '#dca27c'), at(286, 142, 1.42, K.profile({ skin: '#f3c9a6' }), p('M8-34C14-40 12-48 4-51C-20-62-54-44-50-10C-48 8-38 12-24 12L-20 0C-20-4-14-6-12 0C-4-10 2-22 8-34Z', '#a8733c'), s('M-40-6C-40-28-24-42-4-42M-30 2C-32-16-20-30 0-34', '#c99a5e', 3.500), p('M-20 0C-20-10-8-8-9 2C-10 12-18 12-20 0Z', '#e0ab84'), { flip: true }), p('M250 212C280 198 336 198 356 214L334 256 298 230 268 250 236 232Z', '#f4f6f2'), p('M334 256L356 214 372 232Z', '#cfd6d4')] },

  { id: T + 'lord-protector', cue: 'King in all but name', quiz: true,
    alt: 'A stern man in plain black with a broad white collar pushes away a crown offered on a purple cushion. A candle throws his giant shadow on the wall behind, and the shadow is wearing a crown. A small young man beside him lets a gold orb slip from his hands.',
    look: 'Cromwell says no to the crown, but his shadow wears one. Little Richard is already dropping the orb.',
    draw: () => [box(0, 0, 400, 300, '#c98a45'), c(40, 176, 210, '#e0a75a'), c(40, 176, 120, '#f3cd84'), s('M120 0V262M230 0V262M340 0V262', '#a86a30', 3, 'opacity=".5"'),
      // the shadow, crowned
      p('M400 300V206C388 178 366 164 344 158C356 156 366 148 362 136C356 96 356 62 312 62C268 62 268 96 262 136C258 148 268 156 280 158C250 164 228 182 218 210L206 300Z', '#8a5228'), K.crown('fleur', 312, 76, 104, { gold: '#8a5228', dark: '#8a5228', gem: '#c98a45', gem2: '#c98a45' }),
      p('M0 262H400V300H0Z', '#4a2a1c'), p('M0 262H400V268H0Z', '#7a4a2b'),
      // candle
      K.candle(28, 262, 56, { w: 13 }),
      // Cromwell
      form('M188 122C140 126 118 148 112 190L104 300H280L268 190C262 148 236 126 188 122Z', '#23262e', 'M206 110H290V300H216Z', '#000000', .4), s('M188 170V300', '#454b57', 3), K.dots(range(5, i => [188, 188 + i * 22]), '#8a929c', 7),
      p('M146 128L188 118 232 128 250 162 200 154 188 144 176 154 126 162Z', C.white), p('M188 144L200 154 250 162 232 128 200 121Z', '#d5dbd9'), 
      at(188, 82, .92, K.head({ hair: 'long', long: .42, hairC: '#6b5038', old: true })), c(205, 101, 2.6, '#a86a4a'), 
      B.limb([[246, 160, 36], [266, 210, 30], [232, 238, 20]], '#15171d'), at(232, 236, .64, K.hand('fist'), { flip: true, rot: -14 }), s('M242 233L236 237', C.white, 18),
      B.limb([[136, 160, 36], [112, 196, 28], [92, 186, 20]], '#353a45'), s('M98 188L92 184', C.white, 22), at(88, 182, .82, K.hand('palm'), { flip: true, rot: 14 }),
      // crown on its cushion, tipping away
      at(40, 208, 1, p('M-36 10C-46-6 34-10 48 6C52 18 40 26 30 22H-24C-34 26-44 20-36 10Z', '#6d3f86'), p('M-36 10C-20 18 30 16 48 6C52 18 40 26 30 22H-24C-34 26-44 20-36 10Z', '#4a2a5e'), K.crown('arched', 4, 6, 56, { cap: C.wine, rot: -10 }), { rot: -8 }),
      // Richard
      at(330, 296, 1.16, K.person(0, 0, 100, { dress: 'coat', c: '#7f9fa8', c2: C.white, legs: '#4a3a34', hair: '#a8733c', long: true, arms: [[[-9, -74], [-20, -60], [-30, -66]], [[9, -74], [20, -62], [28, -70]]] }), p('M-9-83L0-79 9-83 13-70 0-74-13-70Z', C.white)), at(284, 270, 1, c(0, 0, 14, C.gold), p('M4-14A14 14 0 0 1 2 14A20 20 0 0 0 4-14Z', C.goldDk), s('M-14 0H14M0 0V-14', C.goldLt, 3), K.cross(0, -13, 16, C.gold), { rot: 34 }), s('M276 238l3 10M288 232l2 12M300 240l-2 9', C.white, 3)] },
];
