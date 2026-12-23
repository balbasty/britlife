// Who invaded Britain (contrast "invaders"): each has its own ships or shields, weather and direction of travel.
import * as K from '../kit.mjs';
import * as L from '../props/landmarks.mjs';
const { C, p, s, c, e, box, at, form, curve, range, dots, repeat } = K;

const romanShip = [s('M0-10V-104', C.brownDk, 5), form('M-40-96H40Q50-62 40-30Q0-20-40-30Q-28-62-40-96Z', '#a93527', 'M8-110H60V0H0Q20-60 8-110Z'), s('M-44-97H44', C.brownDk, 5), c(-2, -62, 13, C.goldLt), c(-2, -62, 8, '#a93527'),
  s('M-44 4L-58 22M-26 6L-38 24M-8 6L-20 24M10 6L-2 24M28 6L16 24M46 4L34 22', '#4a2a1c', 3), form('M-78-26C-84-14-88-6-98 0C-80 4-70 12-50 14H48C70 10 82-10 80-36C92-44 92-56 82-58C74-46 66-22 50-12H-54C-66-14-72-20-78-26Z', '#7a4a2b', 'M-100 0H100V20H-100Z'), s('M-66-4H56', C.gold, 3), c(-70, -8, 4, C.white)];

export default [
  { id: 'early-britain.caesar', cue: 'Came and went', quiz: true,
    alt: 'Two Roman ships with round-shouldered red sails turn their backs on tall white cliffs and row away through a storm. Warriors with spears cheer on the clifftop.',
    look: 'Two red sails go home through the storm: this Roman knocked, but did not get in.',
    draw: () => [K.sky('#37474f', '#9fb0ab', { to: 220 }), K.cloud(90, 40, 1.5, '#27353d'), K.cloud(250, 26, 1.7, '#2f3f47'), K.cloud(20, 76, 1, '#4a5c63'), p('M176 54L150 96H166L146 136 188 88H170L190 54Z', '#f7e3a0'), s('M20 100l-10 26M60 96l-10 26M110 104l-10 26M214 74l-10 26M236 100l-10 26M206 120l-8 20M84 130l-8 20', '#c9d6d4', 2, 'opacity=".6"'),
      box(0, 196, 400, 104, '#3c6a6e'), p('M400 74C370 70 330 76 292 92L286 130 294 160 280 200 288 232H400Z', '#f4efe0'), p('M330 82L322 120 334 160 324 232H350L356 170 346 120 356 78ZM384 74L376 130 388 190 380 232H400V74Z', '#c5c4b4'), p('M400 60C366 60 324 72 286 92L292 102C330 88 366 82 400 84Z', '#5d7f45'),
      [[312, 84, 40], [344, 74, 44], [380, 68, 48]].map(([x, y, h], i) => [s(`M${x - 13} ${y}V${y - h * 1.3}`, C.brownDk, 2.5), K.person(x, y, h, { dress: 'tunic', c: ['#3f78ab', '#e0a93a', '#4f7f53'][i], c2: C.brownDk, hair: '#c4682f', legs: '#6b4a32', long: true, arms: [[[-8, -76], [-20, -84]], [[8, -76], [20, -92], [24, -108]]] })]),
      p('M288 232C300 222 330 226 344 230C366 222 390 224 400 228V240H280Z', C.white), at(236, 206, .5, romanShip), p('M0 214C40 200 70 222 110 210C150 198 190 222 230 212C280 202 330 226 400 212V300H0Z', '#2f5a60'), at(112, 238, 1, romanShip),
      p('M0 250C30 236 60 258 100 248C140 238 170 262 210 250C260 238 300 262 340 250C366 242 390 250 400 252V300H0Z', '#24484f'), K.foam([[14, 270, 50], [120, 282, 70], [240, 268, 60], [330, 284, 40]], '#a9c4c1'), s('M6 246q14-10 28-2M182 248q14-8 26 0M276 246q14-8 26 0', C.white, 3.5)] },

  { id: 'early-britain.claudius', cue: 'Conquered and stayed', quiz: true,
    alt: 'A Roman emperor in a purple cloak and gold laurel wreath strides through a wide-open wooden gate, holding up an eagle standard. Rows of red shields follow him in along a straight road.',
    look: 'The gate stands open: this emperor walked in with his legions, and Rome stayed.',
    draw: () => [K.sky('#f5c55c', '#fbe9b8', { to: 170 }), K.land([[0, 150], [90, 128], [200, 140], [310, 124], [400, 146]], '#8aa65a'), K.land([[0, 176], [120, 160], [260, 168], [400, 158]], '#6a8c48'), p('M186 158H214L330 300H70Z', '#d9c49a'), p('M200 158L214 158 330 300H230Z', '#bfa677'),
      repeat([[172, 176, .3], [200, 174, .3], [228, 176, .3], [160, 200, .46], [240, 200, .46], [138, 238, .72], [262, 238, .72], [104, 296, 1.06], [296, 296, 1.06]], L.roman(0, 0, 1)),
      // open gate
      form('M0 300V40H34V300ZM366 300V40H400V300Z', '#6b4027', 'M22 30H40V300H22ZM388 30H400V300H388Z'), p('M-4 40L17 14 38 40ZM362 40L383 14 404 40Z', '#472a1e'), form('M34 74L82 100V276L34 300ZM366 74L318 100V276L366 300Z', '#8a5a34', 'M34 180L82 180V290L34 300ZM318 180H366V300L318 276Z'), s('M50 84V292M66 92V284M350 84V292M334 92V284M34 110L82 128M34 250L82 238M366 110L318 128M366 250L318 238', '#472a1e', 3),
      // the emperor
      e(200, 292, 56, 7, C.ink, 'opacity=".3"'), s('M262 292V60', '#6b4027', 5), p('M262 62C236 56 226 40 216 24C236 34 250 34 256 40C252 28 256 22 264 20C272 20 276 26 270 40C276 34 290 34 310 24C300 40 290 56 262 62Z', C.gold), p('M262 62C290 56 300 40 310 24C290 34 276 34 270 40Z', C.goldDk), box(240, 66, 44, 26, '#a93527'), s('M240 66H284M240 92H284', C.goldLt, 4),
      form('M200 126C160 128 146 150 142 200L132 286H268L258 200C254 150 240 128 200 126Z', '#6b3a86', 'M214 120H280V300H224Z'), s('M180 230h-8v52M214 230h8v52', C.skin, 12), s('M166 286H184M214 286H232', '#5a2a1a', 9),
      form('M176 134H224L228 198H172Z', '#d9a53a', 'M206 130H240V200H206Z', '#6b3a10', .4), s('M184 160Q200 172 216 160M200 146V190', '#a8701f', 3), form('M170 196H230L238 244H162Z', '#fbf3df', 'M206 190H250V250H210Z'), s('M178 200V240M192 200V242M206 200V242M220 200V240', '#a93527', 4),
      s('M174 142L152 176 172 190', C.skin, 15), s('M226 142L250 156 262 134', C.skin, 15), at(262, 134, .5, K.hand('fist'), { rot: -90 }), p('M170 134C176 122 190 128 200 132C210 128 224 122 230 134L216 146H184Z', '#8a52a6'),
      at(200, 92, .74, K.head({ hair: 'short', hairC: '#8d8478', old: true })), s('M174 76C174 54 188 52 200 56C212 52 226 54 226 76', C.gold, 4), repeat([[176, 70], [180, 61], [189, 56], [211, 56], [220, 61], [224, 70]], p('M0 0C-6-6-4-12 0-15C4-12 6-6 0 0Z', C.goldLt))] },

  { id: 'early-britain.anglo-saxons', cue: 'Three tribes', quiz: true,
    alt: 'Three bearded warriors from three tribes stand side by side on a misty beach, each with a different round shield: yellow, white and red. Three rowing boats are pulled up behind them and a broken Roman column lies in the grass.',
    look: 'Three shields for three tribes: Jutes, Angles and Saxons, stepping in past Rome’s broken column.',
    draw: () => { const man = (x, col, cloak, hair, sh, pattern, hat) => at(x, 296, 1, form('M-26-150C-44-120-46-60-44-6H44C46-60 44-120 26-150Z', cloak, 'M10-160H60V0H14Z'), form('M-24-152H24L30-88 34-28H-34L-30-88Z', col, 'M8-160H50V0H8Z'), s('M-31-84H31', '#3a2418', 7), p('M-28-150C-14-140 14-140 28-150L22-160H-22Z', C.cream), 
        s('M24-140L42-112 40-96', col, 15),
        at(0, -184, .68, K.head({ hair: 'long', long: .4, hairC: hair, beard: 'full' })), hat, c(-16, -78, 34, sh), pattern);
      const helm = p('M-25-190C-28-226 28-226 25-190L18-196H-18Z', '#9aa7ab') + s('M-25-191H25M0-216V-178', C.gold, 4);
      return [K.sky('#8fb8ae', '#e6e9cf', { steps: 5, to: 210 }), c(306, 62, 24, '#f7f2d8'), box(0, 170, 400, 60, '#6fa39c'), 
        repeat([[52, 206], [186, 200, .92], [330, 206]], form('M-66-40C-54-6-40 8-20 8H20C40 8 54-6 66-40C52-22 40-16 20-14H-20C-40-16-52-22-66-40Z', '#4d3324', 'M-70-6H70V10H-70Z') + ''),
        p('M0 222C100 206 300 208 400 224V300H0Z', '#b7ab7c'), p('M0 262C120 246 280 250 400 262V300H0Z', '#7c8f58'), at(374, 276, 1.1, form('M-16 0V-78L-6-70 2-84 10-72 18-76V0Z', '#efe9d8', 'M4-90H30V0H6Z')), 
        repeat([[64, 296], [184, 296], [304, 296]], [p('M-20-30H-4V0H-22ZM4-30H20L22 0H4Z', '#5a4030'), s('M-18-22l12 6M-20-12l14 6M6-16l12-6M6-6l14-6', C.cream, 2.5), s('M40 0V-196', '#472a1e', 4), p('M40-222L47-192 40-184 33-192Z', '#c9d3d6')]), man(64, '#d9a53a', '#5a6b3c', '#d9a441', '#efc14a', p('M-18-110H-14V-46H-18ZM-48-80H16V-76H-48Z', '#7a4a1c'), ''), man(184, '#e9e2cc', '#2f6f76', '#a4552a', C.white, p('M-16-78L-40-102A34 34 0 0 1 8-102ZM-16-78L-40-54A34 34 0 0 0 8-54Z', '#2f6f76'), helm), man(304, '#8f3a2a', '#3d3a52', '#4a2a1c', '#b93a2c', s('M-16-78m-22 0a22 22 0 1 0 44 0a22 22 0 1 0-44 0', C.goldLt, 4), p('M-26-176C-34-222 34-222 26-176L20-186C18-200-18-200-20-186Z', '#5e574a')),
        repeat([[64, 296], [184, 296], [304, 296]], [at(40, -98, .5, K.hand('fist'), { rot: -90 }), c(-16, -78, 34, 'none', 'stroke="#3a2418" stroke-width="4"'), c(-16, -78, 9, '#b9c4c8'), c(-18, -80, 4, C.white)])]; } },

  { id: 'early-britain.vikings', cue: 'Raiders by longship', quiz: true,
    alt: 'A carved dragon’s head looms out of a dark red dawn at the front of a longship lined with round shields. Two more striped sails follow. A small monastery with one lit window waits on the cliff.',
    look: 'One, two, three sails on the horizon, and a dragon’s head bearing down on the monastery.',
    draw: () => [K.sky('#2a1a33', '#d9563a', { steps: 6, to: 200 }), c(120, 176, 40, '#f6b05a'), box(0, 176, 400, 124, '#23293f'), s('M84 184H160M92 194H150M104 204H138', '#f6b05a', 4),
      form('M400 118L352 112 318 124 306 150 312 184H400Z', '#1a1424', 'M360 100H400V190H370Z', '#000000', .4), at(362, 114, 1, p('M-30 2V-20L-14-32 2-20V2ZM2 2V-44H18V2ZM0-44L10-58 20-44Z', '#0e0a16'), p('M-16 2v-10a4 4 0 0 1 8 0v10ZM6-34a4 4 0 0 1 8 0v8h-8Z', '#fbd774'), s('M10-58V-68M6-64H14', '#0e0a16', 2.5)),
      K.longship(46, 186, .42, { hull: '#140e1a', shields: ['#140e1a', '#d9563a'] }), K.longship(232, 188, .5, { hull: '#140e1a', shields: ['#140e1a', '#d9563a'], flip: true }), 
      p('M0 214C60 204 120 222 200 212C280 204 340 220 400 210V300H0Z', '#1b2036'),
      // big ship coming at us, bow to the right
      s('M96 232V40', '#1c1018', 8), form('M18 48Q96 36 178 48Q196 110 176 176Q96 160 20 176Q42 110 18 48Z', '#b03324', 'M120 30H200V190H110Q136 110 120 30Z', '#000000', .28), p('M50 44Q74 108 52 170L82 166Q102 104 80 42ZM112 42Q134 104 116 166L146 170Q166 108 144 44Z', '#f0dcb8'), s('M14 48Q96 34 182 48', '#1c1018', 6),
      form('M-10 226C60 246 170 250 226 220C258 200 268 160 266 122C264 92 276 66 304 58C332 52 356 62 372 80L350 82 374 94C360 104 340 102 328 98C314 94 308 104 310 122C314 180 296 262 230 300H-10Z', '#4a2b1e', 'M262 60C300 110 310 200 200 300H260L400 200V60Z', '#000000', .3),
      s('M-6 250C80 270 180 268 240 236C280 210 290 170 287 126M-6 274C80 292 180 290 236 262', '#7a4a2b', 4), s('M284 74C296 62 320 60 334 66M276 112h20M278 128h18M279 144h16', C.gold, 4.5), c(328, 78, 7, C.goldLt), c(330, 78, 3.5, C.ink), p('M344 90l5 10 5-9 5 8 4-8Z', C.white), p('M296 58C290 42 276 40 268 46C278 48 280 56 282 66ZM312 54C310 38 298 32 290 34C298 40 300 48 300 58Z', C.gold), s('M372 88C386 92 392 84 398 90', '#d9563a', 4),
      range(5, i => at(14 + i * 46, 240 + [0, 7, 8, 2, -12][i], 1, c(0, 0, 21, ['#e0a93a', '#e9e2cc', '#3f78ab', '#e0a93a', '#e9e2cc'][i]), p('M0 0L-15-15A21 21 0 0 1 15-15ZM0 0L-15 15A21 21 0 0 0 15 15Z', ['#7a2118', '#22315c', '#e9e2cc', '#7a2118', '#22315c'][i]), c(0, 0, 6, '#c9d3d6'))),
      p('M0 288C60 276 120 294 190 284C250 270 300 262 400 268V300H0Z', '#4a5f7e'), s('M210 282C260 268 300 258 360 262', C.white, 4)] },

  { id: 'early-britain.norman-impact', cue: 'French-speaking rulers', quiz: true,
    alt: 'An embroidered strip of linen. A knight in chain mail on horseback speaks a bubble full of fleurs-de-lis to a farmer with a hoe, whose own bubble already has one fleur-de-lis mixed in with acorns.',
    look: 'Stitched like the Bayeux Tapestry: the new Norman boss speaks French, and it leaks into everyone’s English.',
    draw: () => { const lis = (col) => p('M0-16C7-8 7 0 3 5H12C18 0 14-8 8-6C10-14 22-10 20 0C18 8 10 9 4 9L6 16H-6L-4 9C-10 9-18 8-20 0C-22-10-10-14-8-6C-14-8-18 0-12 5H-3C-7 0-7-8 0-16Z', col), acorn = p('M-7-2C-7 8-2 11 0 14C2 11 7 8 7-2Z', '#a86a32') + p('M-9-2C-9-10 9-10 9-2ZM-1-8V-13H1V-8Z', '#4f6b3a'), stitch = '#e9dcb9';
      return [box(0, 0, 400, 300, '#ecdfbf'), s(range(29, i => `M0 ${5 + i * 10.5}H400`).join(''), '#dccba3', 1.2, 'stroke-dasharray="7 3"'), 
        [0, 254].map(y => [box(0, y, 400, 46, '#e0cfa4'), s(`M0 ${y ? 256 : 44}H400`, '#8f3a2a', 5, 'stroke-dasharray="9 5"')]), 
        repeat([[24, 34], [104, 34], [184, 34], [264, 34], [344, 34], [64, 290], [144, 290], [224, 290], [304, 290], [384, 290]], s('M-12-2L10-24', '#2f5f6b', 5) + p('M12-8C18-20 30-22 38-14C40-22 48-24 52-18L58-15 51-13C48-4 36 0 28-2L10 2Z', '#b0562f') + s('M22-12Q30-14 34-8M30-2V4M36-3V4', '#5a3218', 2)),
        s('M0 250C60 240 120 252 200 244C280 238 340 250 400 244', '#5d7a45', 7), 
        // knight
        L.horse(132, 246, 1.18, { pose: 'trot', coat: '#2f6b78', mane: '#c2662f' }), s('M88 178C120 190 150 188 176 172', '#8f3a2a', 5), form('M112 132C122 124 144 124 152 134L158 182H146L150 214H134L128 188H108Z', '#8f8a78', 'M138 120H170V220H142Z'), s('M116 140H152M114 150H155M113 160H156M112 170H157M136 192H148M138 202H149', '#5c594e', 2.5, 'stroke-dasharray="3 3"'), s('M138 216h16', '#5a3218', 7),
        e(134, 114, 11, 13, '#e2b48a'), p('M118 110L132 80 150 110H138V122H133V110Z', '#8f8a78'), s('M130 102h.1M142 114h2', C.ink, 3), form('M88 134C98 126 114 128 120 136C120 164 112 190 102 206C92 188 86 160 88 134Z', '#c2662f', 'M104 120H130V210H104Z'), s('M104 134V200M90 152H119', stitch, 4), s('M150 142L182 142', '#8f8a78', 11), p('M178 137l12-1M178 142h13', 'none'), c(182, 142, 6, '#e2b48a'),
        K.bubble(206, 82, 122, 50, [154, 112], '#fffaf0'), repeat([[176, 83, .72], [206, 83, .72], [236, 83, .72]], lis('#2b4a8a')),
        // farmer
        s('M352 252L372 150M368 150L388 160', '#5a3218', 5), K.person(326, 250, 116, { dress: 'tunic', c: '#5d7a45', c2: '#8f3a2a', legs: '#c2902f', hair: '#7a4a2b', skin: '#e2b48a', flip: true, arms: [[[-9, -74], [-22, -60], [-34, -58]]] }), K.bubble(334, 88, 110, 46, [326, 122], '#fffaf0'), repeat([[306, 88, .95], [362, 88, .95]], acorn), at(334, 89, .72, lis('#2b4a8a')),
        s('M108 134C100 128 92 130 90 136M112 132C124 124 144 124 152 134M88 134C86 160 92 188 102 206', stitch, 1.6, 'stroke-dasharray="4 3"')]; } },
];
