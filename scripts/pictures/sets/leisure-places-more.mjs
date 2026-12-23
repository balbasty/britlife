// Every other fact in "Leisure and places": food, shops, film, comedy, television, pubs, pets, countryside.
import * as K from '../kit.mjs';
import * as F from '../props/festivals.mjs';
import * as G from '../props/government.mjs';
import * as L from '../props/landmarks.mjs';
import * as M from '../props/makers.mjs';
import * as B from '../props/battles.mjs';
import * as P from '../props/leisure-places.mjs';
const { C, p, s, c, e, box, at, form, range, mix, clip, repeat, dots } = K;
const I = 'leisure-places.';

export default [
  { id: I + 'gardening',
    alt: 'Tiny garden plots lie side by side like a stitched patchwork quilt, each with rows of plants or a little shed, between blocks of flats and a passing train. In the front patch a small gardener heaves an enormous carrot out of the soil.',
    look: 'No garden at the flat? Rent one square of the patchwork, an allotment, and pull up your own carrot.',
    draw: () => { const q = (u, v) => { const y = [128, 164, 214, 304][v], w = [440, 540, 680, 930][v]; return [200 + (u / 4 - .5) * w, y]; };
      const cols = ['#7a5232', '#8fbf4f', '#c98a4a', '#5f9a48', '#a9c95a', '#6b4630', '#4f8a4a', '#8a5c36', '#5a8f45', '#c4a24a', '#6e4526', '#93bd55'];
      const cells = range(12, i => { const u = i % 4, v = Math.floor(i / 4), a = q(u, v), b = q(u + 1, v), d = q(u + 1, v + 1), f = q(u, v + 1); return p(`M${a.join(' ')}L${b.join(' ')} ${d.join(' ')} ${f.join(' ')}Z`, cols[i]); });
      const shed = (x, y, k, col) => at(x, y, k, form('M-16 0V-26L0-38 16-26V0Z', col, 'M4-40H20V0H4Z'), s('M-20-24L0-40 20-24', '#3b2b24', 5), box(-5, -18, 10, 18, '#3b2b24'));
      return [K.sky('#9fd0dc', '#f4ecd2', { to: 130 }), repeat([[14, 100], [92, 100, .8], [318, 100, .9], [362, 100, 1.15]], [form('M0 0V-70H46V0Z', '#b9a99a', 'M30-80H50V0H30Z'), p('M6-62h9v9h-9ZM19-62h9v9h-9ZM32-62h9v9h-9ZM6-46h9v9h-9ZM19-46h9v9h-9ZM32-46h9v9h-9ZM6-30h9v9h-9ZM19-30h9v9h-9ZM32-30h9v9h-9Z', '#f7d980')]),
        box(0, 98, 400, 34, '#5f7d4a'), box(0, 112, 400, 5, '#3a4038'), form('M96 112V88H300C318 88 328 98 332 112Z', '#c4302b', 'M90 102H340V114H90Z'), p('M104 93h20v8h-20ZM132 93h20v8h-20ZM160 93h20v8h-20ZM188 93h20v8h-20ZM216 93h20v8h-20ZM244 93h20v8h-20ZM272 93h20v8h-20ZM300 93h10l10 8h-20Z', '#e8f3f2'),
        cells, 
        shed(66, 156, .85, '#4f86a8'), shed(268, 154, .85, '#d9673a'), shed(40, 200, 1.1, '#e0b13a'), shed(352, 202, 1.15, '#8a4f7a'),
        // rows of beans and cabbages
        repeat([[128, 158, .8], [150, 158, .8], [172, 158, .8], [328, 158, .8], [352, 158, .8], [246, 206, 1.1], [276, 206, 1.1]], [s('M-7 0L0-26 7 0', '#5a3a20', 2.5), p('M-6-4C-12-14-4-20 0-26C6-18 10-10 5-2Z', '#2f6b3a'), dots([[-3, -9], [3, -14]], '#e2453a', 4)]),
        repeat([[106, 186], [134, 186], [100, 204], [130, 204], [218, 184, .9], [40, 262, 1.6], [84, 246, 1.5], [30, 290, 1.7]], [c(0, 0, 9, '#3f8a4a'), c(-1, -1, 6, '#8fd06a')]),
        s('M180 176L170 206M196 176L190 206', '#c98a4a', 4, 'stroke-dasharray="1 8"'),
        // stitches
        s([1, 2].map(v => `M0 ${q(0, v)[1]}H400`).join('') + range(5, u => 'M' + range(4, v => q(u, v).join(' ')).join('L')).join(''), C.white, 2.5, 'stroke-dasharray="7 7"'),
        // carrot
        e(268, 284, 72, 14, '#3b2417'), at(268, 280, 1, s('M-8-104C-40-120-62-128-96-124M-2-108C-20-146-52-158-82-148M6-108C6-150-14-172-40-176M12-104C28-140 26-160 14-182', '#3f9a4a', 9), s('M-60-148l-6-14M-76-126l-12-8M-30-160l-14 0M20-150l14-8M-40-128l-4-14', '#3f9a4a', 6), form('M-44-84C-40-112 40-114 48-84C54-54 38-20 24 4H-20C-34-20-50-54-44-84Z', '#f07f22', 'M12-120H70V20H4C22-20 24-80 12-120Z', '#8a2f0c', .35), s('M-40-70Q-24-62-14-66M44-50Q28-42 18-48M-32-34Q-18-28-10-32M34-20Q24-14 16-18', '#c45a12', 4), { rot: 8 }), p('M196 288Q214 274 232 284 250 272 272 284 294 272 312 284 330 278 342 290V300H196Z', '#53331f'),
        at(166, 288, 1.3, K.person(0, 0, 100, { dress: 'coat', c: '#2f6fa8', c2: '#f4d35e', legs: '#2b3a4a', hat: 'wide', hatC: '#e0c078', arms: [[[-8, -76], [10, -84], [26, -94]], [[8, -76], [24, -78], [32, -86]]] }), { rot: -14 })]; } },

  { id: I + 'food-england', cue: 'Roast beef, Yorkshire pudding', quiz: true,
    alt: 'Brown gravy pours from a silver jug into an enormous crisp golden cup of batter, filling it like a swimming pool. A little white flag with a red cross stands on its rim. Around it lie pink slices of beef, roast potatoes, carrots and peas, with a paper cone of fish and chips behind.',
    look: 'Roast beef with a Yorkshire pudding big enough to swim in, gravy not custard, and England’s flag on the rim.',
    draw: () => [box(0, 0, 400, 300, '#2f86a8'), K.rays(200, 180, 22, '#6fc0d4', { opacity: .35 }), box(0, 236, 400, 64, '#1f5f80'), e(200, 262, 196, 34, '#174a64'), e(200, 254, 192, 34, C.white), e(200, 252, 164, 25, '#dfe9ea'),
      // fish and chips
      at(56, 176, 1.15, repeat([[-22, -50, 1, ' rotate(-24)'], [-10, -58, 1, ' rotate(-8)'], [20, -56, 1, ' rotate(16)'], [28, -48, 1, ' rotate(30)']], box(-4, -26, 8, 40, '#f7cf5a')), form('M-6-40C-20-66-8-92 6-100L-6-116H22L14-100C30-86 26-60 14-40Z', '#d9902f', 'M8-120H40V-30H8Z'), form('M-38-46H40L6 46H-6Z', '#f0ead8', 'M8-50H50V60H4Z'), s('M-26-36H22M-22-26H10M-18-16H16', '#a9a898', 2.5)),
      // beef
      repeat([[82, 254], [66, 252], [50, 250]], [form('M-26 0C-40-34-24-66 4-68C32-68 44-34 30 0Z', '#7a3f26', 'M0 0Z'), p('M-20-4C-32-32-18-58 4-60C26-60 34-30 24-4Z', '#d9685c'), p('M-8-16C-14-34-4-46 8-48C2-36 2-26-8-16Z', '#eda193')]),
      // pudding
      form('M96 176C84 150 108 132 128 142C140 122 172 126 184 136C204 120 236 126 246 138C268 126 300 136 304 158C318 176 300 190 296 206C290 240 262 262 200 262C140 262 112 238 106 206C102 192 88 188 96 176Z', '#eeb04a', ['M230 100H340V280H170C230 262 262 230 262 190Z'], '#8a4a12', .38), s('M124 214Q134 236 156 246M146 206Q152 222 166 232M112 186Q108 178 116 172', '#ffe09a', 6),
      e(200, 170, 88, 24, '#b5702a'), e(200, 174, 80, 19, '#6e3414'), s('M150 172Q168 164 186 168M216 182Q234 184 250 176', '#a35c2c', 4),
      // jug
      at(306, 62, 1, s('M44-14C78-26 78 26 40 20', '#b9c6cc', 8), form('M-62-26C-46-20-30-22-10-26H46C52 6 34 30 6 32C-24 32-34 6-62-14Z', '#dfe8ea', 'M10-40H60V40H-6C22 20 20-10 10-40Z', C.ink, .3), p('M-10 32H22L30 42H-16Z', '#b9c6cc'), e(4, -25, 42, 6, '#6e3414'), { rot: -26 }), form('M246 68C230 76 226 100 224 172H242C244 120 246 92 262 80Z', '#6e3414', 'M236 60H270V180H236Z'), e(233, 174, 20, 5, '#a35c2c'),
      // potatoes, carrots, peas
      repeat([[318, 246], [352, 250], [334, 226]], form('M-20 6C-28-10-8-24 8-18C24-14 24 8 8 12C-4 14-14 14-20 6Z', '#eebf5a', 'M2-30H30V20H2Z', '#8a4a12', .35)), p('M262 268l34-10-28 20ZM282 274l34-8-28 18Z', '#f08228'), dots([[118, 268], [132, 272], [146, 268], [138, 262], [160, 274], [126, 278], [152, 280], [172, 268]], '#58a045', 13),
      // flag
      s('M128 146V62', C.brownDk, 4), at(130, 62, 1, box(0, 0, 62, 38, C.white), box(26, 0, 10, 38, '#cf2a2e'), box(0, 14, 62, 10, '#cf2a2e'))] },

  { id: I + 'food-wales', cue: 'Welsh cakes, hot or cold', quiz: true,
    alt: 'In a rainy green valley a red dragon breathes fire under a flat iron pan. Little round cakes dotted with raisins sit on top: over some rises steam, over the others fall snowflakes.',
    look: 'The Welsh dragon does the baking. Steam on one side, snowflakes on the other: good hot or cold.',
    draw: () => [K.sky('#7f9aa0', '#cfdcd2', { to: 200 }), K.land([[0, 150], [80, 96], [170, 150], [270, 90], [400, 160]], '#5f9a72'), K.land([[0, 190], [120, 168], [240, 196], [400, 176]], '#3f8250'), K.land([[0, 262], [200, 250], [400, 262]], '#2c6340'), 
      P.rain([[30, 30], [90, 60], [150, 20], [210, 70], [40, 110], [130, 100], [20, 170], [60, 70], [180, 50], [110, 30]], '#eef5f2'),
      F.dragon(92, 288, .95, { flip: true }),
      p('M186 190C220 196 236 214 300 232C330 250 330 284 296 290C262 292 238 262 222 236C212 218 200 204 186 198Z', '#e2562a'), p('M192 194C222 202 240 224 284 242C304 256 300 278 282 280C258 276 244 250 230 232C218 214 206 204 192 197Z', '#f7c14a'),
      // griddle on stones
      B.fire(292, 292, .62), B.fire(258, 292, .5), B.fire(326, 292, .5), form('M196 208H392V222Q294 240 196 222Z', '#2b2f36', 'M310 200H400V250H310Z', '#000', .4), e(294, 208, 99, 20, '#4a505a'), s('M202 208C210 60 378 60 386 208', '#2b2f36', 6), 
      repeat([[232, 206], [262, 214], [262, 196], [292, 205], [324, 215], [324, 196], [354, 206]], [form('M-17-8V0A17 8 0 0 0 17 0V-8Z', '#c98a42', 'M4-20H20V20H4Z'), e(0, -8, 17, 8, '#f0c675'), dots([[-7, -8], [2, -11], [7, -6], [-1, -5]], '#5a2a2a', 3.6)]),
      P.steam([[232, 186, 46], [252, 180, 60], [276, 180, 50]], C.white, 7, .9), F.flake(320, 162, 13), F.flake(350, 142, 11), F.flake(356, 178, 9), F.flake(318, 126, 9)] },

  { id: I + 'food-scotland', cue: 'Haggis', quiz: true,
    alt: 'Against a wall of blue and green tartan, a man in a kilt holds a silver dish above his head. On it a gigantic round steaming parcel, tied at both ends, has been cut open to show the oaty filling. Onions and oats lie beside it, and a sheep looks up in surprise.',
    look: 'The haggis arrives like a king: oats and onions inside, and the sheep would rather not know about the outside.',
    draw: () => [box(0, 0, 400, 300, '#1f4a6b'), p(range(4, i => `M${20 + i * 104} 0h44v300h-44Z`).join(''), '#1f6b55', 'opacity=".75"'), p(range(3, i => `M0 ${14 + i * 104}h400v44H0Z`).join(''), '#1f6b55', 'opacity=".75"'), s(range(4, i => `M${94 + i * 104} 0V300`).join('') + range(3, i => `M0 ${88 + i * 104}H400`).join(''), '#e8c04a', 3, 'opacity=".8"'), s(range(4, i => `M${42 + i * 104} 0V300`).join('') + range(3, i => `M0 ${36 + i * 104}H400`).join(''), '#c93a34', 3, 'opacity=".8"'), c(200, 104, 128, '#fff3cf', 'opacity=".22"'), box(0, 284, 400, 16, '#3b2417'),
      P.steam([[120, 44, 40], [200, 30, 30], [280, 44, 40]], C.white, 9, .8),
      // man
      at(200, 288, 1.08, s('M-9-20V-2M9-20V-2', C.white, 8), p('M-17 0H-3V-7H-13ZM17 0H3V-7H13Z', C.ink), K.person(0, 0, 100, { dress: 'tunic', c: '#23303c', c2: '#23303c', legs: 'none', hair: '#b5562a', arms: [[[-9, -78], [-28, -84], [-44, -104]], [[9, -78], [28, -84], [44, -104]]] }), 
        form('M-14-52H14L21-18H-21Z', '#c93a34', 'M5-60H30V0H5Z'), s('M-15-44H15M-17-34H17M-19-25H19M-7-52L-9-18M0-52V-18M7-52L9-18', '#f2d06a', 1.6), p('M-5-44H5V-32L0-26-5-32Z', C.white), p('M-4-82H4L0-66Z', C.white), p('M-7-88C-6-76 6-76 7-88L3-86H-3Z', '#b5562a'), p('M-11-98C-10-108 10-108 11-98Z', '#24407a'), c(0, -106, 2.6, '#f2d06a')),
      at(0, -10, 1,
      // platter and haggis
      e(200, 172, 176, 20, '#8f9ea6'), e(200, 166, 176, 19, '#e4ecee'), s('M50 164Q100 176 150 178', C.white, 4),
      form('M72 122C64 80 120 46 198 46C278 46 336 80 328 122C322 158 264 170 200 170C134 170 78 158 72 122Z', '#a8714a', 'M250 30H350V180H180C260 160 290 100 250 30Z', '#3b1a10', .4), p('M74 118L44 98 40 118 50 140ZM326 118L356 98 360 118 350 140Z', '#a8714a'), s('M70 102V138M330 102V138', '#f0e2c0', 6), s('M104 96Q124 70 160 64', '#d9a47a', 7),
      p('M150 88C180 62 232 66 256 94C262 128 238 152 204 154C168 152 144 126 150 88Z', '#5b3320'), p('M160 92C184 74 226 76 246 98C250 124 230 142 204 144C176 142 156 122 160 92Z', '#8a5a34'), dots([[176, 100], [194, 90], [214, 96], [232, 104], [184, 118], [204, 112], [224, 122], [196, 132], [214, 134], [172, 112], [238, 114]], '#f2dba0', 8), dots([[186, 104], [208, 104], [222, 110], [192, 122], [210, 124], [204, 90]], '#4a2616', 6)),
      // onion, oats, sheep
      at(332, 286, 1, form('M-22-6C-26-30-8-34 0-50C8-34 26-30 22-6C16 2-16 2-22-6Z', '#d98a3a', 'M4-60H30V10H4Z'), s('M-10-4Q-14-22-2-38M8-4Q14-22 2-38', '#a85f1e', 2.5)), at(370, 288, .8, form('M-22-6C-26-30-8-34 0-50C8-34 26-30 22-6C16 2-16 2-22-6Z', '#e3a052', 'M4-60H30V10H4Z')),
      F.sheep(62, 290, .56, { flip: true })] },

  { id: I + 'food-ni', cue: 'Ulster fry, two breads', quiz: true,
    alt: 'A giant black frying pan seen from above, crammed to the edge: two fried eggs, two sausages, two rashers of bacon, slices of black and white pudding, mushrooms, tomato halves and two pieces of fried bread, one golden and round-edged, one flat and pale. It lies on a green checked cloth with shamrocks.',
    look: 'A full pan from Northern Ireland: two eggs, two puddings, black and white, and two breads, potato and soda.',
    draw: () => [box(0, 0, 400, 300, '#eaf3dc'), p(range(6, i => `M${i * 72} 0h36v300h-36Z`).join(''), '#4fa564', 'opacity=".55"'), p(range(5, i => `M0 ${i * 72 - 12}h400v36H0Z`).join(''), '#4fa564', 'opacity=".55"'), F.shamrock(36, 46, 24, { leaf: '#1f7a42' }), F.shamrock(362, 52, 24, { leaf: '#1f7a42', rot: 20 }), F.shamrock(30, 236, 22, { leaf: '#1f7a42', rot: -14 }),
      c(204, 158, 134, C.ink, 'opacity=".22"'), at(196, 150, 1, p('M96 78L190 158L212 134L120 50Z', '#4a2a1e'), s('M140 100L186 140', '#7a4a2b', 6), c(0, 0, 136, '#23262c'), c(0, 0, 124, '#3b4048'), 
        // potato bread (flat farl) and soda bread (tall farl)
        form('M-10-6L-14-112A113 113 0 0 0-104-44Z', '#f4dfa6', 'M-10-6L-60-26-104-44-112-20Z', '#b5822f', .4), dots([[-34, -76], [-56, -64], [-30, -46], [-70, -48], [-48, -40]], '#c4893a', 11),
        form('M-104-32C-120 4-104 40-92 58L-22 6Q-14-2-26-6Z', '#d9983f', 'M-92 60L-22 6 -60 10-112 20Z', '#7a3f10', .4), s('M-92-16L-60 34M-66-18L-44 16', '#f7cf82', 5),
        // eggs
        repeat([[42, -66], [80, -10, .92]], [p('M-38 2C-46-22-22-38-2-34C20-42 44-20 36 2C44 24 14 38-4 30C-24 38-42 22-38 2Z', C.white), c(0, 0, 16, '#f7a81f'), c(-5, -5, 5, '#ffe08a')]),
        // bacon
        repeat([[0, 0], [18, 22]], [p('M-6 6C8-6 14 14 30 4S48 20 62 14L56 36C44 40 40 26 26 30S4 22-12 28Z', '#c94a40'), s('M-6 16C8 6 14 24 30 14S46 30 58 24', '#f7c9b0', 5)]),
        // sausages
        repeat([[-54, 74, 1, ' rotate(24)'], [-36, 50, 1, ' rotate(24)']], [s('M-30 0Q0 10 32 0', '#8a4422', 23), s('M-28-5Q0 4 28-5', '#c97a48', 5)]),
        // puddings
        repeat([[14, 74], [38, 92]], [c(0, 0, 18, '#1a1214'), c(0, 0, 15, '#3a2426'), dots([[-6, -4], [4, -7], [6, 4], [-3, 6]], '#a98a80', 4)]), repeat([[56, 64], [76, 82, .92]], [c(0, 0, 18, '#a87a4a'), c(0, 0, 15, '#f0dcb4'), dots([[-6, -4], [4, -7], [6, 4], [-3, 6]], '#b58a58', 4)]),
        // tomatoes, mushrooms
        repeat([[96, 42, .95], [-6, -92, .9]], [c(0, 0, 17, '#d8322a'), c(0, 0, 11, '#f0705a'), s('M0-9V9M-9 0H9', '#ffd8b0', 4)]), repeat([[8, -30, 1], [106, -44, .85], [-4, 100, .85]], [p('M-14 0C-16-20 16-20 14 0H6V12H-6V0Z', '#a87a52'), p('M-10-3C-10-14 0-14 2-14', 'none', 'stroke="#dcb48a" stroke-width="3"')]))] },

  { id: I + 'shopping',
    alt: 'A street of seven little shops in a row. Six have bright awnings and open doors. The seventh is still half hidden behind its metal shutter, with a small, low sun above it. In front, a striped market stall is piled with fruit.',
    look: 'Seven shops for seven days. The last one is Sunday: shutter up late, down early.',
    draw: () => { const col = ['#d8453a', '#2f8f8a', '#e8a02c', '#6d4b96', '#4f8f4a', '#d9659a', '#5f7f9a']; return [K.sky('#f58f86', '#ffd9a8', { to: 190 }), c(372, 62, 15, '#fff0b8'), 
        range(7, i => { const x = i * 57 + 1, h = [150, 134, 158, 140, 154, 136, 132][i]; return [box(x, 214 - h, 56, h, mix(col[i], '#fff3dc', .62)), p(`M${x - 1} ${214 - h}L${x + 28} ${194 - h} ${x + 57} ${214 - h}Z`, '#6b3a3a'), box(x + 10, 226 - h, 14, 20, '#4a5a74'), box(x + 32, 226 - h, 14, 20, '#4a5a74'),
          i < 6 ? [box(x + 5, 140, 46, 74, '#ffe9a8'), box(x + 30, 156, 17, 58, '#4a2f2a'), c(x + 34, 186, 1.8, C.gold), at(x + 17, 200, .9, [c(0, 0, 8, col[(i + 2) % 6]), box(-9, -20, 18, 8, col[(i + 3) % 6])]), form(`M${x} 122H${x + 56}L${x + 60} 146H${x - 4}Z`, col[i], 'M0 0Z'), p(range(3, j => `M${x + 8 + j * 18} 122h9l2 24h-10Z`).join(''), C.white)]
            : [box(x + 5, 126, 46, 88, '#2b2f3a'), box(x + 5, 176, 46, 38, '#ffe9a8'), box(x + 30, 180, 17, 34, '#4a2f2a'), form(`M${x + 2} 118H${x + 54}V178H${x + 2}Z`, '#a9b4bd', `M${x + 32} 100H${x + 60}V190H${x + 32}Z`), s(range(6, j => `M${x + 3} ${126 + j * 9}H${x + 53}`).join(''), '#6b7884', 2.5), c(x + 28, 172, 3.5, '#3a4450')]]; }),
        box(0, 214, 400, 86, '#8a7a86'), box(0, 214, 400, 9, '#d9cdc4'),
        // market stall
        e(140, 294, 130, 10, C.ink, 'opacity=".25"'), s('M44 292V204M236 292V204', '#5a3420', 7), form('M30 250H250V288H30Z', '#a86a3c', 'M170 240H260V300H170Z'), s('M30 268H250', '#7a4426', 3), 
        dots(range(7, i => [46 + i * 13, 244]), '#e2453a', 15), dots(range(6, i => [52 + i * 13, 233]), '#f0655a', 15), dots(range(8, i => [146 + i * 13, 244]), '#f7b22c', 15), dots(range(7, i => [152 + i * 13, 233]), '#8fc04a', 15),
        form('M34 176H246L262 212H18Z', C.white, 'M150 170H270V220H160Z', C.ink, .12), p(range(5, i => `M${34 + i * 47} 176h23l${(i - 2) * 1.8 + 2} 36h-26Z`).join(''), '#2f7fb0'), p(range(9, i => `M${18 + i * 27.100} 211a13.500 9 0 0 0 27 0Z`).join(''), '#2f7fb0'),
        K.person(296, 292, 104, { dress: 'gown', c: '#c43a6a', c2: '#e58aa8', hair: '#2b1d1a', skin: C.skin2, long: true, arms: [[[-9, -74], [-18, -62], [-32, -58]]] }), K.person(340, 294, 112, { dress: 'coat', c: '#2f5f7a', c2: C.white, hair: '#8a4a24', arms: [[[9, -74], [15, -56], [15, -40]]] }), p('M346 252h20v22h-20Z', '#f7c948'), s('M350 252q6-10 12 0', '#a8761e', 2.5)]; } },
  { id: I + 'first-films',
    alt: 'A dark hall lit by one bright sheet. On it a black and white steam train rushes straight at the audience, who throw up their arms in top hats and feathered bonnets. A portrait of a crowned old lady hangs on the wall.',
    look: 'Victoria is still on the wall when a train of pure light makes the first film audience jump.',
    draw: () => [box(0, 0, 400, 300, '#2a1712'), K.curtain(0, 0, 66, 250, '#5a2a1e', 3), K.curtain(334, 0, 66, 250, '#5a2a1e', 3), p('M70 14Q200 24 336 12L340 214Q200 204 66 216Z', '#e9dcbc'), clip('M78 22Q200 30 328 20L332 206Q200 196 74 208Z', box(60, 0, 300, 220, '#d8ccae'), p('M60 118L190 96 360 130V220H60Z', '#a99f86'), p('M60 60L170 92V100L60 112Z', '#8f8670'), p('M78 220L176 96H188L330 220Z', '#7d755f'), s('M108 220L180 100M300 220L186 100M120 200H280M140 172H250M156 148H226M166 128H210', '#4a4438', 4),
        // carriages
        p('M96 74L190 84V130L96 128Z', '#5d5647'), p('M100 82l20 2v16l-20-1ZM128 85l18 2v14l-18-1ZM152 87l14 2v13l-14-1Z', '#e9dcbc'),
        // steam
        M.puffs([[212, 54, 19], [186, 48, 16], [162, 56, 13], [142, 52, 10], [234, 46, 13]], '#f7efda', '#b3a88c'),
        // engine
        p('M206 50H228L224 76H210Z', '#2b2722'), form('M166 116A52 52 0 1 1 270 116A52 52 0 1 1 166 116Z', '#38332c', 'M236 50H280V180H220C256 150 258 90 236 50Z', '#000', .4), c(218, 116, 40, '#6d6656'), c(218, 116, 33, '#4a4438'), s('M218 88V144M190 116H246', '#8f8670', 4), c(218, 116, 8, '#e9dcbc'), c(218, 72, 11, '#fffbe8'), box(158, 164, 120, 14, '#2b2722'), c(174, 171, 10, '#e9dcbc'), c(262, 171, 10, '#e9dcbc'), p('M164 178H272L292 206H146Z', '#4a4438'), s('M178 180L168 204M198 180L194 204M218 180V204M238 180L242 204M258 180L268 204', '#8f8670', 4)),
      K.rays(218, 118, 16, '#fff3cf', { r: 330, opacity: .14 }),
      // the Queen's portrait
      e(33, 82, 24, 30, C.gold), e(33, 82, 19, 25, '#f0e2c0'), p('M22 106C20 92 28 92 28 84C22 70 44 66 44 80C46 90 40 92 44 98L46 104Q34 110 22 106Z', '#3b2b2b'), p('M26 78C28 70 42 70 44 82L38 80C36 88 32 92 24 94Z', C.white), K.crown('small', 35, 70, 14),
      // audience
      ...[[40, 300, 1.1, 0], [104, 296, 1.05, 1], [168, 304, 1.1, 2], [236, 298, 1.1, 0], [300, 302, 1.05, 1], [364, 298, 1.1, 2]].map(([x, y, k, t], i) => at(x, y, k, i % 2 ? s('M-22-6L-36-34-30-58M22-6L36-34 30-58', '#160b09', 10) + dots([[-30, -62], [30, -62]], '#a8714a', 10) : '', p('M-30 10C-30-22-14-26 0-26C14-26 30-22 30 10Z', '#160b09'), c(0, -38, 13, '#2b1712'), 
        t === 0 ? p('M-22-46H22V-41H-22ZM-14-44L-15-74H15L14-44Z', '#0d0605') : t === 1 ? [p('M-18-34C-24-62 24-62 18-34Z', '#4a2a4a'), s('M8-54C16-72 30-70 32-60', '#b98ab0', 6)] : [p('M-24-44Q0-54 24-44Q0-36-24-44Z', '#3b2b1c'), p('M-13-46C-13-62 13-62 13-46Z', '#3b2b1c'), dots([[-6, -54], [2, -57], [9, -53]], '#d9705a', 8)]))] },

  { id: I + 'chaplin',
    alt: 'An old black and white picture closing in a circle. A little man seen from behind waddles away down an empty road in a bowler hat, tight jacket, baggy trousers and huge turned-out shoes, twirling a cane. Palm trees and a sunny hill wait at the end of the road. Film holes run down both sides.',
    look: 'Bowler, cane and wobbly walk, all in black and white and not one word: the tramp sets off for Hollywood.',
    draw: () => [box(0, 0, 400, 300, '#0e0e10'), repeat(range(8, i => [14, 10 + i * 36]), box(0, 0, 20, 22, '#e8e6df')), repeat(range(8, i => [366, 10 + i * 36]), box(0, 0, 20, 22, '#e8e6df')), c(200, 150, 148, '#4a4a4c'), 
      clip('M58 150A142 142 0 1 1 342 150A142 142 0 1 1 58 150Z', K.sky('#c9c8c4', '#f4f2ea', { to: 180 }), c(200, 108, 60, '#fffdf4'), p('M40 180C90 110 130 150 170 164C230 130 290 120 360 176V200H40Z', '#9a9994'), s('M296 154V146M302 154V142M308 153V145', '#f4f2ea', 4), box(40, 176, 320, 130, '#7c7b78'), p('M186 176H214L300 300H100Z', '#d5d3cb'), s('M200 182V190M200 200V212M200 226V244', '#8d8c88', 5), B.palm(112, 200, .9, { leaf: '#3a3a3c', trunk: '#55534f' }), B.palm(276, 194, .72, { leaf: '#3a3a3c', trunk: '#55534f', flip: true }), 
        e(204, 272, 78, 9, '#1a1a1c', 'opacity=".35"')),
      // the little man, from behind
      s('M262 158C286 172 292 214 300 262', '#1a1a1c', 5), s('M262 158C252 146 240 160 248 168', '#1a1a1c', 5),
      form('M168 176H234C240 210 246 236 236 262H208L202 214 194 262H164C154 236 162 210 168 176Z', '#6b6a68', 'M216 170H250V270H216Z'), s('M172 236Q180 242 190 236M212 238Q222 244 232 236', '#4a4a4c', 3), p('M168 262H196L198 274C170 280 134 282 122 272C122 260 146 262 168 262ZM206 262H234C256 262 280 260 280 272C268 282 232 280 204 274Z', '#141416'),
      s('M168 122L142 158 152 184', '#232325', 17), s('M236 122L262 138 262 156', '#19191b', 17), c(152, 190, 9, '#d5d3cb'), c(260, 162, 9, '#d5d3cb'),
      form('M170 108Q202 96 234 108L240 188H222L202 176 184 188H164Z', '#28282a', 'M212 90H250V196H212Z', '#000', .4), s('M202 128V176', '#4a4a4c', 2.5), box(192, 88, 20, 16, '#b9b7b0'), form('M178 74C176 40 228 40 226 74C224 98 180 98 178 74Z', '#2f2f31', 'M208 40H230V100H208Z', '#000', .4), e(178, 76, 5, 8, '#d5d3cb'), e(226, 76, 5, 8, '#b9b7b0'), 
      form('M172 60C168 18 236 18 232 60Z', '#141416', 'M0 0Z'), s('M160 60Q202 72 244 60', '#141416', 9), s('M172 54Q202 62 232 54', '#6b6a68', 4), s('M184 32Q190 26 198 26', '#6b6a68', 4)] },

  { id: I + 'hitchcock',
    alt: 'A spiral staircase seen from the very top, turning down and down through sickly green light into blackness. It has exactly thirty-nine steps. A man in a hat stands on the top step, his long shadow falling ahead of him, and far below one small door glows.',
    look: 'Count them if you dare: 39 steps winding down into the dark, one creak each.',
    draw: () => { const X = 206, Y = 150, R = i => 146 * .9595 ** i, q = (r, a) => `${X + r * Math.cos(a)} ${Y + r * Math.sin(a)}`, A = i => (i * 30 - 170) * Math.PI / 180;
      return [box(0, 0, 400, 300, '#10201c'), K.rays(X, Y, 26, '#2f5a48', { opacity: .5 }), c(X, Y, 152, '#0a1210'),
        range(39, i => p(`M${q(R(i), A(i))}A${R(i)} ${R(i)} 0 0 1 ${q(R(i), A(i + 1))}L${q(R(i + 12), A(i + 1))}A${R(i + 12)} ${R(i + 12)} 0 0 0 ${q(R(i + 12), A(i))}Z`, mix(i % 2 ? '#c9d98a' : '#8fae62', '#0d1c18', i / 62))),
        s(range(39, i => `M${q(R(i), A(i))}L${q(R(i + 12), A(i))}`).join(''), '#0a1210', 2.5), s(range(39, i => `M${q(R(i) - 1, A(i))}A${R(i)} ${R(i)} 0 0 1 ${q(R(i) - 1, A(i + 1))}`).join(''), '#eef0b4', 2, 'opacity=".55"'),
        c(X, Y, 22, '#050908'), box(X - 6, Y - 9, 12, 18, '#f7b733'),
        // the man and his shadow
        p('M62 148C80 120 96 96 120 82C130 72 146 66 152 76C156 88 144 94 134 98C112 112 90 132 72 156Z', '#050908', 'opacity=".72"'),
        at(52, 164, 1.02, K.person(0, 0, 100, { dress: 'coat', c: '#23262e', c2: '#d9d3bf', hat: 'wide', hatC: '#17181d', arms: [[[-9, -74], [-14, -56], [-12, -40]], [[9, -74], [14, -56], [12, -40]]] }))]; } },

  { id: I + 'lean',
    alt: 'A small grey station tea room, all in black and white, with two teacups on a table, a clock and a train at the window. Its big door stands open on to a blazing orange desert in full colour, where one rider on a camel crosses the horizon under a giant sun.',
    look: 'One director, two films: open the door of a grey station tea room and walk out into the endless desert with a camel.',
    draw: () => [box(0, 0, 400, 300, '#6f7377'), range(8, i => box(i * 50, 0, 25, 300, '#787c80')), box(0, 246, 400, 54, '#3f4347'), 
      p('M150 22H372V262H150Z', '#2b2e32'), clip('M162 34H360V262H162Z', K.sky('#f0702a', '#ffd06a', { to: 200, steps: 5 }), c(262, 128, 58, '#fff1b8'), p('M150 178Q220 160 270 172T370 166V270H150Z', '#e8963a'), p('M150 206Q230 176 370 214V270H150Z', '#d97a2a'), p('M150 236Q250 210 370 240V270H150Z', '#c05f1e'), s('M176 226Q230 204 300 216M220 246Q270 232 330 242', '#f2ad55', 3),
        // camel
        at(264, 170, 1.1, s('M-20-18L-24 0M-12-18L-10 0M10-18L8 0M18-18L22 0', '#4a1f14', 4.5), p('M-26-24C-24-34-14-34-8-30C-4-46 6-46 10-32C20-32 26-34 30-44C32-52 38-54 46-52L52-46 40-42C36-26 30-14 16-14H-18C-26-14-28-18-26-24Z', '#4a1f14'), s('M-26-26L-32-12', '#4a1f14', 2.5), p('M-6-38C-8-52-6-62 2-64C10-62 12-52 8-38Z', '#fffaf0'), c(2, -67, 6, '#fffaf0'), p('M-4-66C-12-56-14-48-16-42L-4-50Z', '#e9dcc0'))),
      form('M372 22L400 6V292L372 262Z', '#53575c', 'M0 0Z'), p('M379 40L394 32V150L379 146Z', '#a9adb0'), c(380, 172, 4, '#d5d7d8'),
      // small window with train
      box(20, 78, 104, 74, '#2b2e32'), clip('M27 85H117V145H27Z', box(20, 80, 100, 70, '#c9ccce'), M.puffs([[62, 98, 12], [80, 94, 10], [96, 100, 8]], '#f4f5f5'), p('M20 146V124H52V110H58V124H88V104H118V146Z', '#3a3e42'), box(94, 110, 14, 12, '#c9ccce')), s('M72 82V148', '#2b2e32', 4), 
      F.dial(72, 40, 25, 200, 90, { face: '#f1f2f2', rim: '#2b2e32' }),
      // table
      e(92, 236, 92, 17, '#d5d7d8'), p('M0 236H184L172 262Q92 280 12 262Z', '#b9bcbe'), repeat([[52, 234, 1], [122, 238, 1.12]], [e(0, 0, 30, 7, '#8d9195'), form('M-20-28H20C20-8 12 0 0 0C-12 0-20-8-20-28Z', '#f4f5f5', 'M6-34H30V6H2Z'), s('M20-24C34-26 32-8 16-8', '#d5d7d8', 5), e(0, -28, 20, 5, '#4a4e52')]), P.steam([[52, 200, 34], [122, 202, 34]], '#f4f5f5', 5, .8)] },

  { id: I + 'film-titles',
    alt: 'Four frames of film. Three runners in white splash along a beach. Tiny figures with bundles cross rice fields under a smoky red sky. Four wedding cakes stand beside one black top hat. A climber hangs from a rope over an icy drop.',
    look: 'Run on a beach, flee through the fields, four weddings and one funeral, dangle over the void.',
    draw: () => { const runner = [s('M-2-30L-16-18-28-24M-2-30L8-14 0-2', '#2b2b33', 0), s('M0-28L12-16 6 0M0-28L-10-14-26-16', C.skin, 6), form('M-6-58H8L6-26H-8Z', C.white, 'M2-60H12V-20H2Z', C.ink, .15), p('M-9-32H7L9-20H-10Z', C.white), s('M-2-54L-14-42-6-34M4-54L16-46 22-56', C.skin, 5), c(4, -67, 7.5, C.skin), p('M-4-68C-4-80 12-78 12-70L4-71 0-64Z', '#6b3f22')];
      const mini = [p('M-5-22H5L8 0H-8Z', '#2b1420'), c(0, -27, 4.5, '#2b1420'), c(-8, -20, 5.5, '#4a2030')];
      return [box(0, 0, 400, 300, '#17181d'), repeat(range(9, i => [6, 8 + i * 33]), box(0, 0, 16, 18, C.paper)), repeat(range(9, i => [378, 8 + i * 33]), box(0, 0, 16, 18, C.paper)),
        clip('M30 8H196V146H30Z', K.sky('#8fd0e0', '#e4f1ea', { to: 80 }), box(30, 74, 170, 24, '#3f98ac'), box(30, 96, 170, 60, '#ecd9a4'), s('M30 98Q60 92 90 98T150 98 200 96', C.white, 5), repeat([[72, 134], [120, 128, .95], [166, 136, 1.05]], runner), s('M44 138l-8-6M50 142l4-10M140 136l-8-8M96 134l-6-8', C.white, 4)),
        clip('M204 8H370V146H204Z', K.sky('#5a1f2a', '#e8743a', { to: 100 }), c(330, 74, 17, '#ffd08a'), B.smoke(238, 86, .62, '#2f1620', 'opacity=".8"'), B.smoke(296, 84, .44, '#2f1620', 'opacity=".7"'), box(200, 84, 180, 70, '#5f7a3a'), p('M200 100L380 92V97L200 106ZM200 122L380 112V118L200 130Z', '#e8a05a'), s('M250 84L220 146M300 84L310 146M350 84L372 130', '#e8a05a', 3), repeat([[232, 136, 1.15], [256, 138, .85], [280, 134, 1.2], [304, 136, .95], [328, 132, 1.1]], mini)),
        clip('M30 154H196V292H30Z', box(30, 150, 170, 150, '#f3a0b4'), K.rays(112, 226, 18, '#fbd0da', { opacity: .7 }), box(30, 238, 170, 58, '#c9607a'), repeat([[52, 252], [86, 274], [120, 252], [152, 274]].map(([x, y]) => [x, y, .78]), [box(-19, -20, 38, 20, C.white), box(-13, -38, 26, 18, '#fbe9ee'), box(-8, -54, 16, 16, C.white), s('M-19-14H19M-13-32H13', '#e8a02c', 3), c(0, -60, 7, '#d8315b')]), M.confetti([[44, 170], [70, 184], [104, 168], [124, 180], [150, 166], [180, 178], [60, 204], [138, 200], [186, 206]], [C.white, '#f7d374', '#7fd0c8']), at(180, 250, .74, p('M-24 0Q0 8 24 0L22-6H-22Z', '#17181d'), p('M-15-4L-17-38H17L15-4Z', '#23262e'), box(-16, -14, 32, 8, '#6b6470'))),
        clip('M204 154H370V292H204Z', K.sky('#2f6fa8', '#bfe0ee'), p('M200 150H300L276 178 288 196 262 224 270 250 244 300H200Z', C.white), p('M276 178L288 196 262 224 270 250 244 300H226L246 250 240 220 262 190Z', '#a9cbe0'), p('M380 240L350 270 360 300H380Z', '#e4f1f6'), s('M284 154V170L318 196V218', '#d8315b', 3), at(318, 238, 1, s('M0-6L-8 10-4 24M2-6L12 8 8 22', '#23405a', 7), s('M-2-14L-12-4M2-16L2-30', '#e8742c', 6), p('M-8-20H8L6-2H-7Z', '#e8742c'), c(-2, -26, 6.5, '#f7c948')), s('M340 262v14M224 274v12', C.white, 3, 'opacity=".6"'))]; } },

  { id: I + 'film-franchises',
    alt: 'Two raised arms meet in the middle, side by side. One, in a wide black robe with a striped cuff, holds a wand that throws golden sparks into a starry purple sky. The other, in a dinner jacket and white cuff, lifts a martini glass with an olive. Below them lies a hill of gold coins.',
    look: 'A wand in one hand and a martini in the other: the boy wizard and Ian Fleming’s spy, sitting on a pile of ticket money.',
    draw: () => [box(0, 0, 400, 300, '#4a2f78'), p('M230 0H400V300H140Z', '#d9dfe2'), K.rays(104, 52, 20, '#b58ae0', { r: 330, opacity: .28 }), p('M230 0H400V300H140Z', '#c9d3d8'), range(4, i => p(`M${262 + i * 46} 0h23L${225 + i * 46} 300h-23Z`, '#dfe6e8')), s('M230 0L140 300', C.gold, 6), dots([[30, 40], [60, 110], [180, 30], [150, 90], [24, 160], [90, 180], [196, 74], [46, 220], [128, 26]], '#f7e3a0', 5), F.crescent(40, 74, 20, '#f7d374', 200),
      // spark
      F.star(112, 48, 40, '#f7b733', 8, .4), F.star(112, 48, 24, C.white, 8, .4), dots([[70, 30], [84, 84], [148, 72], [146, 24], [64, 58], [120, 96]], '#ffd34d', 8),
      // wizard arm from lower left... crossing to the right hand side stays on its own half
      s('M112 48L172 152', '#6b3f22', 8), s('M112 48L140 96', '#a8714a', 3), p('M20 300C60 250 110 214 152 176L200 216C176 250 160 270 150 300Z', '#1d1a26'), p('M60 300C90 262 130 236 168 192L200 216C176 250 160 270 150 300Z', '#0e0c14', 'opacity=".6"'), p('M146 182L160 168 210 208 196 222Z', '#c4302b'), p('M151 177L156 172 206 212 201 217Z', '#f7c948'), at(182, 186, 1.22, K.hand('grip'), { rot: -112 }),
      // spy arm
      p('M400 300H270C256 270 246 254 232 236L272 196C320 224 370 250 400 262Z', '#17181d'), p('M400 300H300C286 270 272 246 254 214L272 196C320 224 370 250 400 262Z', '#2b2e38'), p('M228 234L272 192 262 182 216 224Z', C.white), c(250, 208, 4, C.gold), at(238, 196, 1.22, K.hand('grip', { skin: C.skin, dk: C.skinDk }), { rot: -62, flip: false }),
      at(255, 152, 1.15, s('M0 26V-22', '#8fa6b0', 5), p('M-46-80H46L0-20Z', '#ffffff', 'opacity=".55"'), p('M-35-66H35L0-20Z', '#e4ecc0'), s('M-46-80H46L0-20Z', '#8fa6b0', 3.5), s('M-26-88L22-48', '#a8714a', 3), e(8, -58, 10, 7.5, '#7f9a3a', 'transform="rotate(30 8 -58)"'), c(14, -55, 2.6, '#d8315b')),
      // money
      p('M60 300Q200 236 340 300Z', C.goldDk), K.hoard([[96, 304, 1], [130, 306, 2], [164, 306, 3], [200, 306, 4], [236, 306, 3], [270, 306, 2], [304, 304, 1]], 32, 6)] },

  { id: I + 'nick-park',
    alt: 'On a film-maker’s table under a lamp, a clay man in a bobble hat and a clay dog with a clever look sit on a giant wedge of yellow cheese. A real hand reaches in to adjust the dog’s ear. Four gold prizes stand in a row, and three of them each have their own piece of cheese.',
    look: 'Clay, patience and cheese: four Oscars, and the three with cheese are for Wallace and Gromit.',
    draw: () => [box(0, 0, 400, 300, '#1f7f86'), c(230, 120, 150, '#4fb3b0', 'opacity=".5"'), c(230, 120, 96, '#a8e0d0', 'opacity=".4"'), box(0, 238, 400, 62, '#7a4a2b'), box(0, 232, 400, 10, '#a8703c'), 
      // prizes
      ...[24, 68, 112].map(x => [P.prize(x, 234, 104), at(x + 12, 246, .5, p('M-24 0V-18L22-26V0Z', '#f7c23a'), p('M-24-18L22-26 8-34Z', '#ffe08a'))]), P.prize(374, 234, 104),
      // cheese
      form('M150 262V196L342 160V262Z', '#f5b82e', 'M150 262V244L342 236V262Z', '#a8621a', .4), p('M150 196L342 160 292 142 236 148Z', '#ffe08a'), [[186, 222, 13], [232, 236, 9], [262, 206, 16], [312, 226, 13], [310, 188, 8], [220, 204, 7]].map(([x, y, r]) => [c(x, y, r, '#c4831c'), c(x + 2, y + 2, r * .75, '#a8621a')]),
      // clay man
      s('M212 172L198 206M228 170L226 206', '#3f5f9a', 13), dots([[194, 210], [224, 212]], '#7a3f22', 17), form('M198 178C194 146 200 128 220 126C240 128 246 146 242 174Q220 184 198 178Z', '#8a4f9a', 'M224 120H250V190H224Z'), s('M200 140L184 158 196 168M240 140L254 154', '#8a4f9a', 11), c(198, 168, 6.5, '#efb58a'), c(256, 158, 6.5, '#efb58a'), form('M200 100C198 78 242 78 240 100C244 126 230 134 220 134C210 134 196 126 200 100Z', '#f2bd92', 'M224 70H250V140H228Z', '#a85f3a', .35), c(213, 100, 6.5, C.white), c(229, 100, 6.5, C.white), c(214, 101, 2.6, C.ink), c(228, 101, 2.6, C.ink), c(221, 110, 6, '#e09a70'), s('M210 119Q221 128 232 118', '#8a3a2a', 3), p('M198 92C196 64 244 64 242 92Q220 84 198 92Z', '#e2553a'), s('M199 90Q220 82 241 90', C.white, 6), c(220, 68, 7, C.white), s('M206 152q6-6 12 0M224 160q6-6 10 0', '#6b3a7a', 2),
      // clay dog
      form('M268 168C262 138 272 120 288 122C308 122 316 146 310 166Q290 176 268 168Z', '#e8dcc0', 'M292 110H320V180H294Z'), s('M278 150V172M296 152V170', '#d5c6a4', 10), form('M262 100C260 80 300 76 304 98C308 118 294 128 282 128C268 128 260 118 262 100Z', '#f4ead2', 'M288 70H314V130H290Z'), p('M264 92C250 92 246 112 252 126C262 124 268 110 270 98Z', '#8a5630'), p('M300 88C312 82 322 92 324 106C314 110 306 104 302 98Z', '#8a5630'), c(276, 98, 5.5, C.white), c(291, 97, 5.5, C.white), c(277, 99, 2.4, C.ink), c(290, 98, 2.4, C.ink), s('M269 88L281 91M286 90L298 85', '#8a5630', 3.5), e(284, 110, 7, 5, C.ink),
      // hand
      F.arm([[410, 20], [372, 50], [346, 78]], '#d9455a', { w: 34, k: .8, pose: 'open', cuff: C.white, turn: 0 })] },

  { id: I + 'bafta',
    alt: 'Searchlights cross a midnight blue sky. On the left, on a plinth draped with a British flag, shines a gigantic golden theatre mask. On the right, across a stretch of water, a small golden man stands on an equal plinth beside a palm tree.',
    look: 'Britain gives a golden mask where Hollywood gives a golden man: the BAFTAs are our Oscars.',
    draw: () => [K.sky('#101a4a', '#2f4a9a'), p('M40 300L-20 0H60ZM150 300L230 0H300ZM330 300L250 0H300ZM380 300L380 0H440Z', '#8fa8f0', 'opacity=".22"'), dots([[20, 40], [250, 60], [230, 24], [330, 30], [380, 70], [262, 110], [300, 84], [8, 120]], C.white, 4),
      box(0, 262, 400, 38, '#0f3a5a'), K.foam([[236, 276, 40], [250, 288, 30], [212, 284, 20]], '#7fb8d8', 3), p('M0 256H208L190 300H0Z', '#2b2447'), p('M286 262H400V300H270Z', '#5a3a3a'), c(118, 122, 108, '#ffd98a', 'opacity=".16"'),
      // plinths
      form('M56 214H180V284H56Z', '#d9d3e4', 'M140 200H190V290H140Z'), box(46, 206, 144, 12, '#f4f0fa'), F.unionFlag(72, 218, 92), form('M308 214H372V276H308Z', '#d9d3e4', 'M350 200H380V290H350Z'), box(300, 206, 80, 12, '#f4f0fa'),
      // mask
      form('M34 40C60 20 176 20 202 40C212 110 196 190 118 208C40 190 24 110 34 40Z', C.gold, 'M118 10H220V220H118Z', C.goldDk, .6), s('M44 52C42 100 50 138 72 168', C.goldLt, 7), form('M112 78C112 110 104 124 98 132C106 142 130 142 138 132C132 124 124 110 124 78Z', C.goldLt, 'M118 60H150V150H118Z', C.gold, 1),
      p('M54 88C64 70 90 70 100 88C90 82 64 82 54 88ZM136 88C146 70 172 70 182 88C172 82 146 82 136 88Z', '#8a5316'), p('M56 106C66 92 88 92 98 106C88 114 66 114 56 106ZM138 106C148 92 170 92 180 106C170 114 148 114 138 106Z', '#101a4a'), p('M72 152Q118 166 164 152C158 188 78 188 72 152Z', '#101a4a'), p('M80 158Q118 168 156 158L152 166Q118 176 84 166Z', C.goldLt),
      s('M34 60C10 70 22 96 4 112M202 60C224 72 208 96 226 112', '#e2453a', 7),
      B.palm(380, 262, 1, { leaf: '#2f8a6a' }), P.prize(338, 208, 96)] },

  { id: I + 'oscar-actors',
    alt: 'Five actors seen from behind walk up a long red carpet between flashing cameras, each holding up a small gold prize: a king in crown and fur cape, a man in white overalls holding up a fork, a queen in a red wig and wide ruff, a lady in a huge Edwardian hat, and a lawyer in a sharp grey suit with a briefcase.',
    look: 'Five backs, five gold prizes: a stammering king, a cannibal, a queen, the woman from the Titanic and an ice-cool lawyer.',
    draw: () => { const A = (...a) => ({ back: true, ...a[0] });
      return [box(0, 0, 400, 300, '#1b1526'), K.rays(200, 60, 12, '#6b4a7a', { opacity: .35, r: 300 }), box(0, 176, 400, 124, '#3a2b45'), p('M140 120H260L400 262V300H0V262Z', '#c4242c'), p('M140 120H148L20 300H0V262ZM260 120H252L380 300H400V262Z', '#8a1520'), p('M160 64H240V124H160Z', '#f7d98a'), s('M160 64H240V124M160 64V124', C.gold, 6),
        repeat([[52, 60, 1.3], [120, 34, .8], [342, 66, 1.3], [286, 32, .8], [20, 124, .7], [382, 124, .7]], p('M0-20L3-6 14-14 6-3 20 0 6 3 14 14 3 6 0 20-3 6-14 14-6 3-20 0-6-3-14-14-3-6Z', C.white)),
        // king
        at(46, 292, 1.62, K.person(0, 0, 100, A({ dress: 'cloak', c: '#7a2438', hair: '#8a5630', hat: 'arched', arms: [[[8, -76], [20, -80], [22, -100]]] })), p('M-11-84Q0-78 11-84L16-68Q0-60-16-68Z', C.white), p('M-23 0Q0 6 23 0L22-8Q0-2-22-8Z', C.white), dots([[-9, -73], [0, -71], [9, -73]], C.ink, 3)),
        // the hungry doctor
        at(124, 288, 1.55, K.person(0, 0, 100, A({ dress: 'coat', c: '#f0eee4', c2: '#f0eee4', legs: '#dcd8c8', hair: '#a9a29a', arms: [[[-9, -76], [-20, -70], [-20, -86]], [[9, -76], [20, -82], [21, -100]]] })), s('M-7-82L7-50M7-82L-7-50', '#b9b3a0', 3), s('M-20-82V-104M-25-114V-107Q-25-103-20-103T-15-107V-114M-20-104V-114', C.stone, 2)),
        // queen
        at(200, 292, 1.64, p('M-8-54C-34-50-40-20-38 0Q0 8 38 0C40-20 34-50 8-54Z', '#e0b13a'), p('M0-54C18-54 40-40 38 0Q20 6 4 4Z', C.ink, 'opacity=".18"'), s('M-16-46L-24 2M-6-52L-8 4M6-52L8 4M16-46L24 2', '#a8761e', 2.5), K.person(0, 0, 100, A({ dress: 'gown', c: '#c98f24', hair: '#c4502a', arms: [[[9, -76], [20, -80], [23, -98]]] })), K.ruff(0, -84, 17, 7, 9), c(0, -94, 9, '#c4502a'), K.crown('fleur', 0, -101, 14)),
        // the lady from the ship
        at(280, 288, 1.55, K.person(0, 0, 100, A({ dress: 'gown', c: '#3f8fb0', hair: '#b5502a', long: true, arms: [[[9, -76], [21, -76], [25, -92]]] })), p('M-13-50H13V-45H-13Z', C.white), e(0, -99, 24, 7, '#2b3a6b'), p('M-12-100C-12-112 12-112 12-100Z', '#2b3a6b'), p('M-12-102H12V-99H-12Z', C.white), c(-9, -106, 5, '#e9a9b8'), c(-3, -109, 4, C.white)),
        // the lawyer
        at(352, 292, 1.62, K.person(0, 0, 100, A({ dress: 'suit', c: '#8fa3b0', c2: '#8fa3b0', legs: '#5f7482', hair: '#e8c890', arms: [[[-9, -76], [-15, -58], [-15, -42]], [[9, -76], [19, -80], [20, -98]]] })), form('M-28-42H-4V-24H-28Z', '#3a2a26', 'M-12-50H0V-20H-12Z'), s('M-20-42v-3h8v3', '#3a2a26', 2)),
        repeat([[82, 127], [157, 130], [238, 128], [319, 142], [384, 130]], P.prize(0, 0, 47))]; } },
  { id: I + 'satire',
    alt: 'A giant eye peers through the keyhole of a turquoise door, and a jester’s cap with bells sits on top of the brass plate. On the left a little king on his throne blushes, eyes shut, as his crown slips. On the right a hook-nosed puppet with a hump shakes with laughter and waves a stick.',
    look: 'Three ways to laugh at a king: the jester’s bells, Mr Punch, and a private eye at the keyhole.',
    draw: () => [box(0, 0, 400, 300, '#1f8a8c'), p('M16 14H112V170H16ZM288 14H384V130H288Z', '#17706f'), p('M24 22H104V162H24ZM296 22H376V122H296Z', '#2a9d9c'), c(200, 176, 122, '#7fe0d0', 'opacity=".25"'),
      // key plate and eye
      form('M136 100H264V276Q200 306 136 276Z', C.gold, 'M212 90H270V310H212Z', C.goldDk, .6), s('M146 112V268', C.goldLt, 5), dots([[150, 270], [250, 270]], C.goldDk, 10), p('M200 122A44 44 0 0 1 224 203L240 274H160L176 203A44 44 0 0 1 200 122Z', '#1b1526'), clip('M200 122A44 44 0 0 1 224 203L240 274H160L176 203A44 44 0 0 1 200 122Z', p('M140 168Q200 116 260 168Q200 222 140 168Z', C.white), c(200, 168, 23, '#3f8fd0'), c(200, 168, 12, '#101018'), c(207, 160, 5, C.white), p('M140 120H260V160Q200 124 140 160Z', '#efc19a'), s('M150 154Q200 124 250 154', '#7a4a2b', 4), p('M150 200Q200 216 250 200V290H150Z', '#efc19a')),
      // cap
      form('M146 104C130 60 104 50 84 70C96 24 150 20 176 58C172 30 186 8 206 6C220 22 226 40 224 58C250 20 304 24 316 70C296 50 270 60 254 104Q200 88 146 104Z', '#d9314f', ['M200 0H330V110H200Z'], '#f7c52f', 1), p('M176 58C184 72 186 84 186 95L214 95C214 84 218 72 224 58C226 40 220 22 206 6C186 8 172 30 176 58Z', '#6d3f9a'), dots([[84, 74], [207, 10], [316, 74]], '#ffe08a', 19), dots([[84, 78], [207, 14], [316, 78]], '#8a5316', 5), s('M146 104Q200 88 254 104', '#ffe08a', 7),
      // little king
      form('M22 292V196L64 172 106 196V292Z', '#8a1f33', 'M72 160H120V300H72Z'), dots([[22, 194], [64, 170], [106, 194]], C.gold, 11), p('M36 292C32 252 44 240 64 238C84 240 96 252 92 292Z', '#5b3a8a'), p('M52 240H76L70 292H58Z', C.white), dots([[60, 254], [67, 266], [60, 278]], C.ink, 3.5), at(64, 222, .44, K.head({ hair: 'bob', hairC: '#a8622a', beard: 'full', eyes: 'shut', neck: false })), c(54, 226, 4.5, '#e2553a', 'opacity=".7"'), c(74, 226, 4.5, '#e2553a', 'opacity=".7"'), K.crown('fleur', 68, 211, 38, { rot: 16 }), s('M44 262L38 276M84 262L90 276', '#46296e', 9), c(38, 280, 5, C.skin), c(90, 280, 5, C.skin),
      // the hook-nosed puppet
      form('M300 300C296 250 306 226 336 220C372 216 392 246 392 300Z', '#d9314f', 'M350 210H400V300H350Z'), c(368, 232, 20, '#b0203c'), p('M308 236L322 254 330 236 342 256 352 236 340 224H318Z', '#f7c52f'), form('M318 164C328 150 358 152 362 182C364 206 350 224 334 226C322 232 306 234 296 224C302 222 308 218 310 212L300 210 310 204C296 206 282 200 278 186C290 192 304 188 312 182Z', '#f0b48a', 'M344 140H370V240H330C344 214 350 180 344 140Z', '#a85f3a', .35), c(326, 180, 4, C.ink), s('M318 170Q326 164 334 170', '#6b3a22', 3.5), c(340, 200, 8, '#e2553a', 'opacity=".6"'), s('M308 214Q318 216 326 206', '#8a1520', 3), p('M314 166C320 142 352 134 372 152C384 164 386 178 376 184C370 164 340 156 314 166Z', '#f7c52f'), c(378, 186, 7, '#d9314f'), s('M308 262L286 252', '#d9314f', 15), c(282, 250, 8, '#f0b48a'), s('M290 292L272 206', '#7a4a2b', 8)] },

  { id: I + 'music-hall',
    alt: 'A gaslit theatre stage with magenta curtains. In the spotlight stands an enormous television set taking the applause, while a comedian in a loud checked suit is dragged off sideways by a hooked stick round his middle, his little round hat flying off.',
    look: 'The comic made them laugh for a century, then the television walked on and stole the show.',
    draw: () => [box(0, 0, 400, 300, '#3a0f33'), K.rays(236, 30, 22, '#7a2a66', { opacity: .5 }), p('M200 0H262L372 262H120Z', '#ffe9a8', 'opacity=".3"'), box(0, 238, 400, 62, '#a8623a'), s('M0 256H400M0 276H400', '#8a4a2a', 3), e(244, 262, 128, 13, '#3a1a14', 'opacity=".4"'),
      P.tv(236, 160, 1.42, { wood: '#c97a3a', glass: '#7fe6e0', screen: [p('M-60 20V-30L-20-46H20Z', C.white, 'opacity=".35"'), c(-20, -8, 5, C.ink), c(20, -8, 5, C.ink), s('M-26 12Q0 34 26 12', C.ink, 5)] }),
      // comedian
      at(76, 258, 1.5, p('M-10-32L-22 0H-12L0-26 10-2 20-6 8-32Z', '#e8b83a'), p('M-24 0H-10V-5H-20ZM10-2L22-8 20-12 10-8Z', C.ink), s('M-8-74L-24-90M8-74L24-92', '#e8b83a', 8), c(-27, -93, 4.5, C.skin), c(27, -95, 4.5, C.skin), form('M-11-82H11L14-58 13-28H-13L-14-58Z', '#e8b83a', 'M3-90H20V0H3Z'), s('M-12-70H12M-13-58H13M-13-46H13M-13-34H13M-6-82V-28M6-82V-28', '#a8323a', 1.8), p('M-6-82H6L0-66Z', C.white), p('M-8-82L0-78 8-82V-74L0-78-8-74Z', '#2f8f8a'), at(0, -96, .24, K.head({ hair: 'short', hairC: '#7a3f22', eyes: 'open', neck: false }), e(0, 26, 9, 8, '#5a1520')), { rot: 12 }),
      at(118, 84, 1, p('M-20 0Q0 6 20 0L18-4H-18ZM-13-3C-14-22 14-22 13-3Z', '#5a2f1c'), { rot: 24 }),
      // the hook
      s('M0 214H58C110 214 112 180 84 176', '#4a2716', 11), s('M0 211H58', '#a8714a', 3), s('M32 226l-16 2M36 240l-20 4', C.white, 3),
      K.curtain(0, 0, 40, 300, '#c42a78', 2), K.curtain(364, 0, 36, 300, '#c42a78', 2), form('M0 0H400V34Q366 62 333 34 300 62 266 34 233 62 200 34 166 62 133 34 100 62 66 34 33 62 0 34Z', '#d9348a', 'M0 0Z'), s('M0 34Q33 62 66 34 100 62 133 34 166 62 200 34 233 62 266 34 300 62 333 34 366 62 400 34', C.gold, 5), p('M0 206H22V222H0Z', '#4a2716'),
      box(0, 288, 400, 12, '#2a0b25'), repeat(range(9, i => [24 + i * 44, 290]), [p('M-10 0A10 10 0 0 1 10 0Z', C.gold), F.flame(0, -8, 16)])] },

  { id: I + 'python',
    alt: 'An enormous bare pink foot comes down out of a cloud and squashes a television studio desk flat. Papers fly; a little man in a bowler hat jumps clear with his umbrella. In the pale sky behind hangs a big moon with a footprint on it.',
    look: 'Splat! A silly giant foot lands on the desk in 1969, the same year as that other foot on the Moon.',
    draw: () => [K.sky('#6fc0a8', '#f3efc8'), c(68, 72, 46, '#f7f3e0'), c(50, 54, 8, '#dcd6bc'), c(92, 96, 6, '#dcd6bc'), form('M58 60C58 48 78 48 78 60C78 70 76 74 76 80H60C60 74 58 70 58 60ZM60 84H76V92Q68 100 60 92Z', '#a8a08a', 'M0 0Z'), s('M60 58H76M60 65H76M61 72H75M61 89H75', '#f7f3e0', 2.2),
      box(0, 246, 400, 54, '#d9743a'), box(0, 246, 400, 7, '#f0a05a'), e(230, 268, 156, 16, '#6b2f1c', 'opacity=".45"'),
      // squashed desk
      p('M92 262L108 244H356L376 262Z', '#5a3a8a'), p('M86 262H380V274H86Z', '#46296e'), s('M84 252L58 240M90 270L60 278M382 250L396 238', C.white, 5), s('M120 262l-10 10M200 264l12 9M300 263l-9 10', '#2b1748', 3),
      // foot
      form('M196 -10H298C296 40 296 80 306 120C318 158 352 176 372 206C384 226 376 246 352 248H140C112 248 108 226 126 214C160 200 186 170 194 128C202 84 198 40 196-10Z', '#f2a58e', ['M262-20H310C306 60 304 110 330 160L390 230V260H300C330 220 270 150 262-20Z'], '#a84a3a', .3), 
      // toes, big one on the left
      [[118, 232, 25, 21], [160, 238, 16, 14], [190, 240, 14, 12], [216, 241, 13, 11], [240, 242, 12, 10]].map(([x, y, a, b]) => [e(x, y, a, b, '#f2a58e'), e(x - a * .25, y + 1, a * .5, b * .55, '#fbd9c8')]), s('M143 224Q140 236 143 248M176 228Q173 240 176 250M203 230Q201 240 203 250M228 232Q226 242 228 251', '#c9705a', 3), s('M290 126C282 134 284 146 294 148M214 100Q206 150 176 184', '#c9705a', 4),
      K.cloud(246, 14, 1.5, C.white), K.cloud(180, 4, 1.1, '#e9f0e6'), 
      // flying papers and the man
      repeat([[100, 146, .8, ' rotate(30)'], [366, 120, 1, ' rotate(18)'], [338, 74, .8, ' rotate(-24)']], [box(-10, -13, 20, 26, C.white), s('M-6-7H6M-6-1H6M-6 5H3', C.stone, 2)]),
      at(46, 236, .82, s('M-6-34L-24-14-34-22M6-34L18-12 32-6', '#23262e', 9), s('M-9-74L-26-86M9-74L26-90', '#23262e', 8), c(-28, -88, 4.5, C.skin), form('M-11-82H11L14-56 12-30H-12L-14-56Z', '#23262e', 'M4-90H30V0H4Z', '#000', .3), p('M-5-82H5L0-62Z', C.white), s('M0-79V-66', '#d9314f', 3), at(0, -95, .22, K.head({ hair: 'short', hairC: '#3a2a22', neck: false }), e(0, 26, 8, 8, '#5a1520')), p('M-16-102Q0-96 16-102L12-105C12-120-12-120-12-105Z', '#17181d'), s('M28-92L36-128', '#5a3420', 3), p('M12-124Q34-152 62-114Q48-120 38-118Q24-128 12-124Z', '#d9314f'), { rot: -10 })] },

  { id: I + 'double-acts',
    alt: 'Inside a big orange television two men in matching suits skip in step, arms and legs in the air, one with his big glasses sitting crooked. Beside the set, on a bare dark stage, one single woman stands at a microphone in a spotlight.',
    look: 'Two on the telly, one at the mike: a double act skips out of the set, and stand-up needs just one.',
    draw: () => { const m = (x, glasses, hair) => at(x, 214, 1.22, s('M-2-32L-4-14-14 2M2-32L20-26 22-6', '#3a4a7a', 9), p('M-20 4H-8V-2H-16ZM18-6L32-8 30-2 18-1Z', C.ink), s('M-9-74L-24-84-20-102M9-74L26-82 32-98', '#4f64a0', 8), c(-19, -106, 5, C.skin), c(33, -102, 5, C.skin), form('M-11-82H11L14-56 12-28H-12L-14-56Z', '#4f64a0', 'M4-90H30V0H4Z'), p('M-6-82H6L0-60Z', C.white), s('M0-79V-64', '#d9314f', 3.5), at(0, -98, .3, K.head({ hair, hairC: glasses ? '#7a6a5a' : '#4a2f22', neck: false }), s('M-9 26Q0 34 9 26', '#8a2a2a', 4), glasses && at(0, -4, 1, c(-14, 0, 12, 'none', `stroke="${C.ink}" stroke-width="5"`), c(14, 0, 12, 'none', `stroke="${C.ink}" stroke-width="5"`), s('M-2 0H2M-26-2L-34-6M26-2L34-6', C.ink, 5), { rot: 17 })), { rot: glasses ? -6 : 6 });
      return [box(0, 0, 400, 300, '#f2a22e'), range(12, i => c((i % 4) * 100 + (Math.floor(i / 4) % 2 ? 50 : 0) + 20, Math.floor(i / 4) * 100 + 40, 38, '#e8842a') + c((i % 4) * 100 + (Math.floor(i / 4) % 2 ? 50 : 0) + 20, Math.floor(i / 4) * 100 + 40, 20, '#f7c95a')), 
        s('M60 40L20-6M190 40L230-6', C.ink, 4), s('M44 262L30 300M226 262L240 300', C.brownDk, 12), form('M16 36H268Q280 36 280 48V252Q280 264 268 264H16Q4 264 4 252V48Q4 36 16 36Z', '#7a3f22', 'M240 20H290V280H240Z'), p('M20 50H232V250H20Z', '#2b1712'), clip('M28 62Q126 50 224 62Q230 150 224 238Q126 250 28 238Q22 150 28 62Z', box(20, 50, 212, 200, '#bfe8e4'), K.rays(126, 220, 20, '#7fd0c8', { opacity: .6 }), e(126, 236, 110, 18, '#d9a45a'), m(80, true, 'swept'), m(172, false, 'short')), c(256, 84, 13, C.cream), c(256, 122, 13, C.cream), s('M256 84V74M256 122L264 116M244 160H268M244 172H268M244 184H268M244 196H268', C.ink, 3.5),
        // stand-up
        p('M292 0H400V300H292Z', '#231a3a'), p('M340 0H362L398 276H304Z', '#ffe9a8', 'opacity=".4"'), e(350, 278, 44, 9, '#ffe9a8', 'opacity=".75"'), K.person(354, 278, 118, { dress: 'coat', c: '#d9314f', c2: '#2b2440', legs: '#2f5f8a', hair: '#1d1715', skin: C.skin3, long: true, arms: [[[-9, -74], [-20, -64], [-24, -72]], [[9, -74], [22, -82], [25, -98]]] }), s('M322 278V188', '#8fa0b0', 4), s('M312 279H332', '#8fa0b0', 5), s('M322 190L328 182', '#8fa0b0', 7), c(330, 178, 7, '#17181d'), box(289, 0, 5, 300, C.paper)]; } },

  { id: I + 'bbc',
    alt: 'A giant golden 1920s microphone glows in a deep blue room and sends rings of sound out in every direction. A big suited arm with a crown on its sleeve holds the door open, but a red velvet rope keeps it from the microphone. Coins stream towards it from the rooftops of three little houses.',
    look: 'The state holds the door open but may not touch the mike. The money comes from the viewers’ homes.',
    draw: () => [box(0, 0, 400, 300, '#16235a'), range(5, i => c(222, 128, 250 - i * 42, ['#1b2b6b', '#213680', '#294296', '#3350ac', '#4a68c4'][i])), s('M284 66q26 30 26 62t-26 62M160 66q-26 30-26 62t26 62M310 44q38 40 38 84t-38 84', '#f7d374', 5), box(0, 262, 400, 38, '#101a44'), e(222, 270, 90, 12, '#080d26', 'opacity=".6"'),
      // houses and coins
      K.house(300, 262, 40, 32, '#e8b0a0', '#8a3a3a'), K.house(350, 262, 42, 40, '#f0d8a8', '#5a3a6a'), K.house(262, 262, 32, 24, '#a8d0c8', '#2f5f6a'), repeat([[286, 212], [318, 200], [368, 196], [270, 226], [342, 176], [308, 178]], [c(0, 0, 8, C.goldDk), c(-1, -1, 6, C.goldLt)]),
      // microphone
      box(214, 196, 16, 56, '#8a5a1c'), form('M172 268Q176 246 206 246H238Q268 246 272 268Z', '#b5731f', 'M230 240H280V270H230Z'), form('M168 66H276Q286 66 286 76V180Q286 190 276 190H168Q158 190 158 180V76Q158 66 168 66Z', C.gold, 'M236 50H290V200H236Z', C.goldDk, .6), c(222, 128, 47, '#5a3410'), c(222, 128, 40, C.goldLt), s('M190 104H254M184 116H260M182 128H262M184 140H260M190 152H254M222 88V168M204 92V164M240 92V164', '#8a5316', 3), dots([[170, 78], [274, 78], [170, 178], [274, 178]], '#8a5316', 9), s('M190 66Q222 38 254 66', C.goldDk, 7),
      // door and arm of the state
      p('M0 0H92V300H0Z', '#0c1233'), form('M92 0L66 22V286L92 300Z', '#7a2f3a', 'M0 0Z'), p('M0 0H66V300H0Z', '#4f7f8a'), p('M0 0H66V300H0Z', '#d9cfae'), form('M66 22L20 8V300H66Z', '#a83a44', 'M0 0Z'), p('M30 34L58 42V130L30 128ZM30 152L58 152V262L30 270Z', '#7a2430'), c(60, 142, 0, C.gold),
      F.arm([[-14, 214], [22, 190], [48, 168]], '#23262e', { w: 40, k: .8, pose: 'grip', cuff: C.white }), K.crown('small', 14, 198, 22, { rot: -38 }), c(62, 146, 7, C.gold),
      // rope
      box(104, 190, 7, 84, C.gold), c(107, 186, 8, C.goldLt), box(94, 270, 28, 6, C.goldDk), box(166, 200, 6, 76, C.gold), c(169, 196, 7, C.goldLt), box(157, 272, 25, 6, C.goldDk), s('M109 200Q138 244 168 206', '#d9314f', 10)] },

  { id: I + 'soaps',
    alt: 'Foam spills out of a pink television and two huge soap bubbles float up from it. In one is a straight cobbled street of brick terraced houses under a grey sky; in the other a city square of tall houses round a green garden with railings. In the foam below stand two half-full beer glasses, with angry zigzags flying between them.',
    look: 'Two soap bubbles: one street in the north, one square in east London, and always a row in the pub.',
    draw: () => [box(0, 0, 400, 300, '#f6a5c0'), K.rays(200, 250, 24, '#fbd0de', { opacity: .7 }), dots([[24, 30], [196, 20], [382, 180], [30, 190], [206, 176], [370, 26]], '#ffffff', 0),
      // street bubble
      clip('M12 98A90 90 0 1 1 192 98A90 90 0 1 1 12 98Z', K.sky('#7f8fa3', '#cfd6da', { to: 120 }), p('M0 44L104 92V140L0 190Z', '#b5523a'), p('M0 44L104 92V84L0 26Z', '#4a3a44'), p('M210 44L104 92V140L210 190Z', '#9a4430'), p('M210 44L104 92V84L210 26Z', '#3a2f38'), p('M20 78l16 5v22l-16 2ZM48 90l12 4v18l-12 1ZM72 100l8 2v14l-8 1ZM190 78l-16 5v22l16 2ZM162 90l-12 4v18l12 1ZM138 100l-8 2v14l8 1Z', '#ffe08a'), p('M26 122l14-1v48l-14 7ZM54 120l10-1v38l-10 5ZM78 120l7-1v29l-7 3ZM184 122l-14-1v48l14 7ZM156 120l-10-1v38l10 5ZM132 120l-7-1v29l7 3Z', '#2f6f8a'), p('M26 122l14-1v48l-14 7ZM156 120l-10-1v38l10 5Z', '#d8453a'), p('M104 138L0 192V200H210V192Z', '#6b6f7a'), s('M104 140V200M94 146L50 200M114 146L160 200M80 156H128M60 170H150M40 184H170', '#8d929c', 2.5), p('M34 34h12v-16h-12ZM66 48h9v-13h-9ZM166 34h12v-16h-12ZM136 48h9v-13h-9Z', '#7a3a2c'), M.puffs([[44, 12, 6], [54, 8, 7]], '#e8ecee')),
      // square bubble
      clip('M206 104A92 92 0 1 1 390 104A92 92 0 1 1 206 104Z', K.sky('#5fb0d8', '#d9eef2', { to: 110 }), range(6, i => [box(206 + i * 32, 56 + (i % 2) * 6, 31, 80, ['#e8dcc0', '#c97a5a'][i % 2]), box(204 + i * 32, 50 + (i % 2) * 6, 35, 7, '#5a4a54'), p(`M${211 + i * 32} ${66 + (i % 2) * 6}h8v14h-8ZM${225 + i * 32} ${66 + (i % 2) * 6}h8v14h-8ZM${211 + i * 32} ${90 + (i % 2) * 6}h8v14h-8Z`, '#4a5a74'), box(224 + i * 32, 104, 9, 24, ['#2b3a5a', '#1f5f4a'][i % 2])]), p('M196 128H400V200H196Z', '#8d8f98'), p('M238 138H358L386 184H210Z', '#5fae52'), K.oak(270, 164, .4, '#2f7a42'), K.oak(330, 166, .44, '#3a8a4a'), s('M238 138H358L386 184H210ZM238 128V138M358 128V138', '#23262e', 2.5), s(range(15, i => `M${212 + i * 12.300} 184v-12`).join('') + 'M208 174H388', '#23262e', 2.5)),
      ...[[102, 98, 90], [298, 104, 92]].map(([x, y, r]) => [c(x, y, r, '#ffffff', 'opacity=".12"'), c(x, y, r, 'none', 'stroke="#ffffff" stroke-width="5"'), c(x, y, r - 5, 'none', 'stroke="#7fe0ea" stroke-width="4" opacity=".7"'), s(`M${x - r * .76} ${y - r * .3}A${r * .82} ${r * .82} 0 0 1 ${x - r * .3} ${y - r * .76}`, C.white, 8)]),
      // television and foam
      form('M110 212H290V300H110Z', '#d8315b', 'M258 200H300V310H258Z'), p('M122 222H246V300H122Z', '#5a1a34'), c(268, 236, 8, C.cream), c(268, 260, 8, C.cream),
      M.puffs([[94, 288, 26], [128, 270, 22], [158, 284, 26], [190, 262, 22], [218, 282, 26], [246, 272, 18], [270, 292, 24], [60, 298, 20], [304, 298, 20], [184, 296, 28]], C.white, '#bfe4ec', .22), P.pint(166, 292, 40), P.pint(222, 292, 40), s('M184 262l6 6-6 6 6 6M204 262l-6 6 6 6-6 6', '#d8315b', 3.5), c(196, 208, 9, 'none', 'stroke="#fff" stroke-width="3"'), c(214, 194, 5, 'none', 'stroke="#fff" stroke-width="2.5"'), c(36, 238, 13, 'none', 'stroke="#fff" stroke-width="3.5"'), c(362, 236, 16, 'none', 'stroke="#fff" stroke-width="3.5"')] },
  { id: I + 'tv-licence',
    alt: 'Two houses cut open like dolls’ houses. The left one has a single front door and four rooms with four televisions, and just one golden paper pinned up by the door. In the right one each of the four rooms has its own door and lock, its own television, and its own golden paper.',
    look: 'Count front doors, not televisions: one home, four sets, one licence. Four rented rooms, four licences.',
    draw: () => { const set = [s('M-6-24L-14-36M-2-24L8-38', C.ink, 2.5), box(-22, -26, 44, 30, '#3a2520'), box(-18, -22, 30, 22, '#8fe6ee'), dots([[17, -16], [17, -8]], C.cream, 4), s('M-14 4V9M14 4V9', '#3a2520', 3.5)], lic = [box(-10, -14, 20, 27, '#f7b52c'), box(-10, -14, 20, 27, 'none', 'stroke="#fff6d8" stroke-width="3"'), c(0, -4, 4.5, '#c4302b'), s('M-5 4H5M-5 8H3', '#8a5316', 1.8)];
      const door = (x, y, w, h, col) => [box(x, y - h, w, h, col), c(x + w * .8, y - h * .45, 2, C.goldLt)];
      return [K.sky('#5a4a94', '#e9a0b0', { to: 260 }), F.crescent(200, 40, 16, '#ffe9a8', 200), dots([[150, 20], [60, 26], [240, 60], [370, 34], [22, 60], [180, 74]], C.white, 4), box(0, 272, 400, 28, '#3a5a4a'),
        // family home
        p('M4 100L98 34 192 100Z', '#7a2f3a'), box(12, 98, 172, 176, '#f6e2bd'), box(20, 106, 76, 72, '#7fc4bc'), box(100, 106, 76, 72, '#e8a7a0'), box(20, 184, 76, 88, '#f0c66a'), box(100, 184, 76, 88, '#a9b8e0'), repeat([[58, 160], [138, 160], [48, 254]], set), repeat([[134, 254, .85]], set), door(154, 272, 28, 60, '#c4302b'), repeat([[136, 206, 1.05]], lic),
        s('M20 169H96M100 169H176', '#8a5a3a', 4), s('M30 264H70', '#8a5a3a', 4), s('M118 263H148', '#8a5a3a', 4),
        // shared house
        p('M208 82L302 26 396 82V96H208Z', '#2f4a5f'), box(214, 92, 176, 182, '#b5583f'), K.brick(214, 92, 176, 182, 14, 7, '#9a4530', 1.5), ...[[222, 98, '#6fb58a'], [306, 98, '#e8a85a'], [222, 186, '#d98fb0'], [306, 186, '#7fb0dc']].map(([x, y, col], i) => [box(x, y, 78, 82, col), box(x, y + 76, 78, 6, '#5a3a2a')]),
        repeat([[246, 164, .88], [330, 164, .88], [246, 252, .88], [330, 252, .88]], set), repeat([[274, 174], [358, 174], [274, 262], [358, 262]], [box(0, -58, 24, 58, '#5a2a4a'), box(4, -53, 16, 22, '#7a4066'), c(19, -26, 3.2, C.goldLt)]), repeat([[250, 118, .95], [334, 118, .95], [250, 206, .95], [334, 206, .95]], lic)]; } },

  { id: I + 'pubs',
    alt: 'A huge dartboard hangs on a burgundy pub wall like a clock. Two darts stick out of it as clock hands, pointing to eleven o’clock. On the bar below stand two foaming pints, a quiz sheet with ticks and one stubby pencil, and coloured pool balls.',
    look: 'The darts are clock hands: eleven o’clock, the pub is open. Two pints, one pencil, let the quiz begin.',
    draw: () => { const cx = 200, cy = 112, q = (r, a) => `${Math.round(cx + r * Math.sin(a * Math.PI / 180))} ${Math.round(cy - r * Math.cos(a * Math.PI / 180))}`, ring = (r1, r2, odd) => range(20, i => i % 2 === odd ? `M${q(r1, i * 18 - 9)}A${r1} ${r1} 0 0 1 ${q(r1, i * 18 + 9)}L${q(r2, i * 18 + 9)}A${r2} ${r2} 0 0 0 ${q(r2, i * 18 - 9)}Z` : '').join('');
      const dart = (len, rot) => at(cx, cy, 1, s(`M0 0V${-len * .3}`, '#e4ecef', 4), s(`M0 ${-len * .3}V${-len * .62}`, C.goldDk, 10), s(`M-1.500 ${-len * .32}V${-len * .6}`, C.goldLt, 3), s(`M0 ${-len * .62}V${-len * .8}`, C.white, 5), p(`M0 ${-len * .72}L16 ${-len * .84}V${-len}L0 ${-len * .92}-16 ${-len}V${-len * .84}Z`, '#3f9fd8'), p(`M0 ${-len * .72}L16 ${-len * .84}V${-len}L0 ${-len * .92}Z`, '#2a6f9f'), { rot });
      return [box(0, 0, 400, 300, '#6b1a30'), range(9, i => box(i * 48, 0, 22, 236, '#7d2139')), c(206, 118, 111, '#2b0a14', 'opacity=".55"'), c(cx, cy, 108, '#17181d'), s(range(12, i => `M${q(98, i * 30)}L${q(i % 3 ? 103 : 104, i * 30)}`).join(''), C.white, 6), 
        c(cx, cy, 90, '#f0deb0'), p(ring(90, 14, 0), '#23262b'), p(ring(90, 82, 0) + ring(58, 50, 0), '#c9302c'), p(ring(90, 82, 1) + ring(58, 50, 1), '#2f8a4f'), c(cx, cy, 14, '#2f8a4f'), c(cx, cy, 7, '#c9302c'), dart(74, -30), dart(100, 0), c(cx, cy, 5, C.white),
        box(0, 236, 400, 64, '#8a4f28'), box(0, 230, 400, 10, '#c9803f'), s('M0 268H400', '#6b3a1c', 3),
        P.pint(60, 276, 122), P.pint(336, 276, 122, '#6b3216'), 
        at(196, 262, 1, form('M-62-20H50L66 26H-70Z', C.white, 'M20-30H80V40H30Z', C.ink, .1), s(range(3, i => `M${-44 - i * 3} ${-10 + i * 13}l4 5 9-10`).join(''), '#2f8a4f', 4), s('M-22-9H8M-24 4H4M-26 17H10', C.stone, 3.5), s('M26-10H42M28 3H46M30 16H50', '#c9302c', 3.5), { rot: -3 }), at(258, 264, 1, p('M0-5H46V5H0L-14 0Z', '#f7b52c'), p('M0-5L-14 0 0 5Z', '#f0deb0'), p('M-9-2L-14 0-9 2Z', C.ink), box(42, -5, 8, 10, '#e9a0a8'), { rot: -24 }),
        ...[[112, 288, '#f2c02c'], [132, 290, '#2f5fb0'], [122, 274, '#d8322c'], [288, 292, '#17181d']].map(([x, y, col]) => [c(x, y, 11, col), c(x - 4, y - 4, 3.2, C.white)])]; } },

  { id: I + 'pet-cruelty',
    alt: 'A stern judge in a curled white wig and red robe leans over a high bench and frowns down at an empty red food bowl. In front of the bench, seen from behind, a thin cat and a small dog wait side by side.',
    look: 'An empty bowl lands you in front of the judge: being cruel to a pet, or neglecting it, is a crime.',
    draw: () => [box(0, 0, 400, 300, '#4a3a78'), repeat([[20, 20], [300, 20]], [box(0, 0, 80, 150, '#5b4a90'), box(9, 10, 62, 130, '#43336e')]), c(200, 80, 104, '#8a74c4', 'opacity=".4"'), form('M118 176V24Q200 -24 282 24V176Z', '#6b3f2a', 'M230 -20H300V180H230Z'), 
      F.bust(200, 126, 1.12, { c: '#c4242f', down: 80, wide: 72, h: { hair: 'powdered', hairC: '#dcdad2', hairLt: '#ffffff', eyes: 'none', old: true }, collar: null }), G.bands(200, 126, 1), at(200, 61, 1.12, e(-13, -3, 3.4, 4, C.ink), e(13, -3, 3.4, 4, C.ink), s('M-24-15L-7-9M24-15L7-9', '#6b7678', 4.500), s('M-9 27Q0 20 9 27', '#8a3a34', 4), s('M-3-14V-9M3-14V-9', C.skinDk, 2.5)),
      F.arm([[126, 160], [104, 184], [150, 176]], '#a81a26', { w: 32, k: .66, pose: 'fist', cuff: C.white }), F.arm([[274, 160], [300, 184], [250, 176]], '#8f1420', { w: 32, k: .66, pose: 'fist', cuff: C.white }),
      box(24, 176, 352, 14, '#c98a4a'), form('M36 190H364V300H36Z', '#8a5230', 'M260 180H380V300H260Z'), repeat([[52, 204], [156, 204], [260, 204]], [box(0, 0, 88, 100, '#7a4426'), box(8, 8, 72, 100, '#965c38')]), 
      P.petBowl(200, 177, .82, '#e8b02c'), P.bone(200, 168, .7),
      // cat and dog from behind
      form('M112 304C106 268 118 246 130 236C120 214 120 200 122 186L136 200H150L164 186C166 200 166 214 156 236C168 246 180 268 174 304Z', '#e88a3a', 'M146 180H190V310H150Z'), s('M130 204L128 194M156 204L158 194', '#f7c9a0', 3), s('M126 258H140M124 270H138M124 282H138M160 258H150M164 270H152M164 282H154M137 212V222M143 210V220M149 212V222', '#a8521c', 3.5), s('M172 298C196 300 198 276 188 266', '#e88a3a', 9),
      form('M234 304C228 272 238 254 250 248C240 236 240 216 252 210C262 204 280 204 290 210C302 216 302 236 292 248C304 254 314 272 308 304Z', '#f3ead8', 'M276 200H320V310H278Z'), p('M250 212C236 212 230 230 236 246C248 244 254 230 256 216ZM292 212C306 212 312 230 306 246C294 244 288 230 286 216Z', '#6b4630'), s('M308 298Q330 296 330 278', '#f3ead8', 9), s('M250 250H292', '#c4242f', 6)] },

  { id: I + 'dog-collar',
    alt: 'A big friendly brown dog looks straight at us, tongue out. From its red collar hangs an oversized shiny gold disc engraved with a little person and a house with a front door.',
    look: 'Read the tag: who I belong to, and where I live. The dog’s own name is not what the law asks for.',
    draw: () => [box(0, 0, 400, 300, '#ffd23f'), K.rays(200, 110, 20, '#ffe58a', { opacity: .75 }), 
      form('M96 300C100 236 130 196 200 196C270 196 300 236 304 300Z', '#9a5a30', 'M236 180H320V300H236Z'), 
      // ears behind, head
      form('M140 34C100 22 70 60 66 112C64 140 82 152 98 140C118 124 132 92 146 70Z', '#6b3a20', 'M110 20H150V150H96Z', '#2b120a', .25), form('M260 34C300 22 330 60 334 112C336 140 318 152 302 140C282 124 268 92 254 70Z', '#5a2f1a', 'M0 0Z'),
      form('M128 74C128 30 162 14 200 14C238 14 272 30 272 74C274 108 268 122 258 140C250 180 226 192 200 192C174 192 150 180 142 140C132 122 126 108 128 74Z', '#b56c3a', 'M206 0H290V200H200Q216 120 206 0Z', '#4a200c', .25), p('M188 16C184 50 178 84 160 118C140 148 160 184 200 186C240 184 260 148 240 118C222 84 216 50 212 16Z', '#fbeeda'),
      e(162, 82, 11, 13, '#2b1712'), e(238, 82, 11, 13, '#2b1712'), c(158, 77, 4, C.white), c(234, 77, 4, C.white), s('M146 60Q158 50 172 58M228 58Q242 50 254 60', '#6b3a20', 6), p('M174 112C174 98 226 98 226 112C226 126 210 136 200 136C190 136 174 126 174 112Z', '#1d1412'), e(190, 108, 8, 4, '#6b5a58'), p('M182 154H218V170C218 196 182 196 182 170Z', '#e8637a'), s('M200 156V178', '#b53a55', 3), s('M200 136V150M160 146Q184 162 200 150Q216 162 240 146', '#2b1712', 5),
      // collar and tag
      s('M126 202Q200 238 274 202', '#d8262c', 22), s('M130 197Q200 232 270 197', '#f0655a', 4), dots([[142, 212], [160, 218], [240, 218], [258, 212]], C.goldLt, 7), c(200, 222, 9, 'none', `stroke="${C.goldDk}" stroke-width="5"`),
      at(200, 262, .98, c(3, 4, 42, C.ink, 'opacity=".25"'), c(0, 0, 42, C.goldDk), c(0, 0, 38, C.gold), p('M12-37A38 38 0 0 1 14 35C30 14 30-16 12-37Z', C.goldDk, 'opacity=".5"'), s('M-31-8A32 32 0 0 1-8-31', '#fff0b8', 5), c(-15, -8, 7, '#5a3410'), p('M-27 18C-28 2-2 2-3 18Z', '#5a3410'), p('M4-2L17-14 30-2V18H4Z', '#5a3410'), box(13, 6, 8, 12, C.goldLt))] },

  { id: I + 'dog-control',
    alt: 'A gigantic grey dog sits perfectly still on a park path, taller than the trees. Beside it stands its tiny owner, a woman in a pink coat, holding the tight red lead in one hand and a little tied-up bag in the other. A bin waits next to her.',
    look: 'However big the dog: lead in one hand, little bag in the other.',
    draw: () => [K.sky('#4fc0c0', '#f2f0cf', { to: 230 }), c(66, 60, 24, '#fff6c4'), K.cloud(330, 50, .8, C.white), K.land([[0, 210], [140, 190], [280, 206], [400, 190]], '#7fc46a'), L.bush(30, 212, 1.1, '#3f8f5a'), K.oak(344, 212, .7, '#3f8f5a'), K.oak(388, 216, .56, '#4fa060'), p('M0 246Q200 222 400 246V300H0Z', '#f0d9a4'), s('M0 246Q200 222 400 246', '#fff3cf', 4),
      e(150, 284, 118, 12, '#8a6a3a', 'opacity=".4"'),
      // dog, sitting, facing right
      s('M70 268C36 272 20 252 26 232', '#5f6f80', 15), form('M78 282C56 250 72 190 104 160C120 142 132 130 138 108L206 116C210 142 206 160 200 180L202 282H166L160 226C150 250 152 262 156 282Z', '#7a8b9c', ['M150 90H230V300H190C196 230 190 160 150 90Z', 'M78 282C84 240 120 232 140 270L146 282Z'], '#23303c', .28), p('M112 282C108 268 122 262 158 266C168 268 170 276 168 282ZM166 282C166 270 180 268 200 268C214 270 218 276 216 282Z', '#93a4b4'), 
      p('M184 146C200 150 206 170 200 196C188 186 180 168 184 146Z', '#e8eef2'), s('M132 128Q166 150 208 136', '#d8262c', 13), c(206, 142, 7, C.goldLt),
      form('M126 78C120 40 150 22 186 28C202 30 210 42 216 56L262 66C274 72 272 94 258 100L216 106C200 128 160 132 140 114C130 104 128 92 126 78Z', '#7a8b9c', 'M120 96C160 110 220 96 270 84V140H120Z', '#23303c', .25), p('M150 30C128 20 108 44 104 82C104 104 120 112 130 100C144 82 152 56 162 40Z', '#4f5f70'), e(262, 72, 11, 9, '#1d2329'), c(200, 58, 6.5, '#1d2329'), c(202, 56, 2, C.white), s('M190 44Q200 38 210 44', '#4f5f70', 5), s('M262 84Q244 100 220 92', '#1d2329', 4),
      // owner
      s('M206 144Q256 190 280 216', '#d8262c', 5), K.person(306, 284, 98, { dress: 'coat', c: '#e8408a', c2: '#fbd0de', legs: '#2b3a5a', hair: '#3a2018', skin: C.skin2, long: true, arms: [[[-9, -74], [-18, -66], [-25, -70]], [[9, -74], [20, -66], [27, -54]]] }), at(334, 236, 1, p('M-4-4C-16 6-14 24 0 25C14 24 16 6 4-4Z', '#2b2e36'), p('M-3-2L-9-11 0-7 9-11 3-2Z', '#2b2e36'), s('M-6 8Q-8 14-4 18', '#7a828f', 2.5)),
      form('M354 236H390L385 284H359Z', '#2f7a4f', 'M376 230H400V290H374Z'), box(350, 229, 44, 9, '#1f5a3a'), s('M364 246V276M372 246V276M380 246V276', '#1f5a3a', 2.5)] },

  { id: I + 'vets',
    alt: 'On a mint green treatment table sits a giant hamster with a bandaged ear, bravely holding out one coin. A gloved hand in a white sleeve brings a syringe from the right. On the left a stethoscope hangs, and a kind hand drops coins into a charity tin with a paw print on it.',
    look: 'No NHS for hamsters: the vet has to be paid. If you cannot, a charity’s tin may help.',
    draw: () => [box(0, 0, 400, 300, '#a8e0cc'), p(range(7, i => `M${i * 62} 0h3v220h-3Z`).join('') + range(4, i => `M0 ${i * 58 + 20}h400v3H0Z`).join(''), '#c4eedd'), box(0, 232, 400, 68, '#e8f1f0'), box(0, 226, 400, 12, '#8fb0b0'), box(0, 262, 400, 38, '#b9cfce'), c(212, 142, 116, '#d9f6ea'),
      // hamster
      e(212, 238, 96, 9, '#5f8a86', 'opacity=".5"'), form('M118 236C100 180 128 140 156 112C158 74 180 58 212 58C244 58 266 74 268 112C296 140 324 180 306 236Z', '#e59a4c', 'M236 40H330V240H226C250 170 256 100 236 40Z', '#7a3a10', .28), p('M148 236C140 184 170 158 212 158C254 158 284 184 276 236Z', '#fff3df'), 
      c(166, 70, 19, '#e59a4c'), c(166, 71, 11, '#f0a9a0'), c(258, 70, 19, '#c97f38'), p('M241 60L272 46 284 66 266 88Z', C.white), s('M250 58L266 82M262 52L278 72', '#cfdedd', 3),
      p('M150 122C146 100 170 96 186 104L212 96 238 104C254 96 278 100 274 122C274 148 250 158 212 158C174 158 150 148 150 122Z', '#fff3df'), c(184, 98, 9.5, '#1d1412'), c(240, 98, 9.5, '#1d1412'), c(181, 95, 3.2, C.white), c(237, 95, 3.2, C.white), s('M174 80Q182 74 192 80M232 80Q242 74 250 80', '#a8622a', 4), p('M203 112H221L212 122Z', '#d8637a'), s('M212 122V128M200 130Q206 136 212 128Q218 136 224 130', '#5a2a1c', 3.5), p('M207 133H217V143H207Z', C.white), s('M164 120L132 114M164 128L132 132M260 120L292 114M260 128L292 132', '#8a5a34', 2.5),
      // paws and coin
      s('M170 178Q160 192 146 192', '#e59a4c', 20), dots([[138, 186], [136, 193], [140, 200]], '#f0a9a0', 9), c(120, 184, 19, C.goldDk), c(118, 182, 16, C.goldLt), s('M110 178A10 10 0 0 1 118 171', C.white, 3.5), s('M254 178Q258 196 244 202', '#c97f38', 20), dots([[238, 200], [240, 208], [248, 211]], '#f0a9a0', 9), e(176, 236, 24, 9, '#f0a9a0'), e(248, 236, 24, 9, '#f0a9a0'),
      // charity tin
      form('M22 286V214H88V286Z', '#d8262c', 'M66 200H100V290H66Z'), e(55, 214, 33, 8, '#f0655a'), box(42, 211, 26, 5, '#5a0f14'), dots([[42, 244], [51, 236], [61, 236], [70, 244]], C.white, 9.500), p('M56 246C66 246 72 264 62 267C58 266 54 266 50 267C40 264 46 246 56 246Z', C.white), repeat([[55, 198], [48, 176]], [c(0, 0, 8, C.goldDk), c(-1, -1, 6, C.goldLt)]), F.arm([[-14, 116], [14, 130], [30, 150]], '#7a4f9a', { w: 26, k: .62, pose: 'grip', cuff: C.white, skin: C.skin3, dk: C.skin3Dk }),
      // vet
      F.arm([[412, 210], [376, 196], [362, 180]], C.white, { w: 42, k: .86, pose: 'grip', cuff: '#4fa8c4', skin: '#5fc0d8', dk: '#2f86a0', turn: -14 }), at(330, 158, 1, box(-26, -8, 48, 16, '#f4fbfc'), box(-26, -8, 26, 16, '#f08ab0'), box(-30, -11, 5, 22, '#6b8a94'), s('M-30 0H-52', '#8fa6b0', 3), s('M22 0H38M38-9V9', '#6b8a94', 5), s('M-14-8V-3M-4-8V-3M6-8V-3', '#6b8a94', 2), { rot: 24 }),
      s('M340 0C330 60 382 60 372 0M356 45V84', '#2f4a5f', 6), c(356, 92, 11, '#8fa6b0'), c(356, 92, 6, '#d9e6ea')] },

  { id: I + 'footpaths',
    alt: 'A wooden waymark post stands large in front with a round disc and a big yellow arrow. Behind it an open gate lets a sandy path wind through green fields, past a walker with a stick and a mountain biker, up to grey crags where a small climber hangs on a rope.',
    look: 'The yellow arrow says yes, you may walk through this field: on foot, on a mountain bike, or up a rope.',
    draw: () => [K.sky('#8fc4ea', '#f7efd4', { to: 170 }), K.cloud(90, 40, .9, C.white), form('M170 170L262 44 300 74 338 30 420 170Z', '#7f8798', ['M262 44L250 96 276 120 258 180H310L300 74ZM338 30L330 90 356 130 344 180H420Z'], '#2b3350', .32), p('M338 30L322 52 334 60 342 50 352 62 356 54Z', C.white), s('M320 58L306 84V116', '#d8262c', 3), at(306, 122, .8, s('M0-4L-8 10M2-4L8 6 4 16', '#23405a', 6), p('M-6-18H7L5-2H-5Z', '#f7b52c'), c(0, -24, 6, '#d8262c'), s('M0-14L0-28', '#f7b52c', 4)),
      p('M0 160C80 130 160 150 220 160S340 150 400 164V300H0Z', '#8fc458'), p('M0 196C100 170 180 200 260 190S360 182 400 196V300H0Z', '#6fae4a'), p('M0 246C120 224 260 250 400 232V300H0Z', '#4f9040'), s('M0 178Q90 156 190 172M250 176Q330 164 400 178', '#3f7a3a', 5),
      p('M236 300C200 262 330 252 316 224C300 200 216 216 226 190C236 172 290 176 292 158L298 158C300 182 250 180 248 194C246 208 352 196 356 226C358 256 276 260 330 300Z', '#f0d59a'),
      // walkers and biker
      at(238, 206, .62, K.person(0, 0, 100, { dress: 'tunic', c: '#d8453a', c2: '#8a1f1f', legs: '#3a3a5a', hat: 'cap', hatC: '#2f6f8a', arms: [[[9, -74], [20, -62], [24, -58]]] }), box(-20, -80, 11, 30, '#f7b52c'), s('M24-70L28 0', '#6b4027', 4)),
      at(334, 232, .84, c(-18, -10, 10, 'none', 'stroke="#23262e" stroke-width="3.5"'), c(20, -10, 10, 'none', 'stroke="#23262e" stroke-width="3.5"'), s('M-18-10L-6-24 14-24 20-10M-6-24L2-10 14-24M14-24L12-32', '#e8408a', 3.5), s('M-6-30L4-20 2-10', '#2b3a5a', 5.5), s('M-6-32L4-48', '#2f8fc4', 10), s('M4-46L14-34', '#2f8fc4', 5), c(9, -56, 6, C.skin), p('M2-57C2-66 16-66 16-57Z', '#f7f3e6')),
      // gate
      s('M186 268V206M186 214L120 196M186 230L120 216M186 246L120 236M186 260L120 254M186 256L122 200', '#8a5a34', 6), s('M120 260V190', '#8a5a34', 6), s('M388 296V220M370 230H400M370 246H400', '#8a5a34', 7),
      // post
      form('M40 300V86L74 66 108 86V300Z', '#a8713f', 'M82 60H120V300H82Z'), s('M52 250V300M94 220V270M50 100V84', '#7a4a26', 3), c(74, 150, 47, '#1f4a35'), c(74, 150, 42, C.white), at(74, 150, 1, p('M-30-9H4V-25L34 0 4 25V9H-30Z', '#f7b900', 'stroke="#b57a00" stroke-width="3"'), { rot: -28 }), dots([[74, 98], [74, 202]], '#5a3420', 6), p('M20 300C24 280 32 276 36 300ZM104 300C108 274 118 280 122 300Z', '#3f7a3a')] },

  { id: I + 'national-trust',
    alt: 'Three small Victorian figures, two women and a man, gather round a glowing acorn in the ground, one with a spade and one with a watering can. Above them grows a gigantic golden-green oak whose crown is thick with thousands of leaves, sheltering a stately house on one side and white sea cliffs on the other.',
    look: 'Three friends plant one acorn; today the oak has leaves by the thousand, like the 61,000 volunteers, and shelters coast and country houses.',
    draw: () => { const lf = range(9, i => { const a = i * 2.4, r = 9 * Math.sqrt(i); return [r * Math.cos(a) * 1.2, r * Math.sin(a)]; });
      const spots = [[70, 78], [106, 46], [146, 26], [192, 18], [240, 22], [286, 38], [322, 66], [346, 98], [50, 108], [92, 104], [130, 78], [172, 58], [216, 56], [260, 72], [300, 100], [140, 112], [186, 94], [230, 100], [264, 116]];
      return [K.sky('#fbe9c0', '#fdf6e2', { to: 220 }), box(0, 176, 210, 60, '#4fa3b8'), K.foam([[8, 190, 24], [40, 200, 20], [4, 212, 16]], C.white, 3), form('M-6 236V186L30 180 46 192 66 186 84 200 104 196 118 236Z', C.white, 'M30 180L40 210 34 240H52L46 192ZM84 200L88 240H120L104 196Z', '#8fa6b0', .5), p('M-6 188L30 176 46 188 66 182 84 196 104 192 124 214 60 196Z', '#6fa04a'),
        p('M0 236Q100 212 200 222T400 214V300H0Z', '#7fae4a'), p('M0 268Q200 246 400 268V300H0Z', '#5a3a24'), p('M0 262Q200 240 400 262V270Q200 248 0 270Z', '#4f8a3a'),
        at(334, 216, .8, form('M-62 0V-52H62V0Z', '#d98f5a', 'M30-60H70V0H30Z'), box(-66, -58, 132, 7, '#f4e6c8'), form('M-22 0V-62L0-78 22-62V0Z', '#e8a873', 'M6-90H30V0H6Z'), p('M-54-44h9v14h-9ZM-38-44h9v14h-9ZM29-44h9v14h-9ZM45-44h9v14h-9ZM-54-22h9v14h-9ZM-38-22h9v14h-9ZM29-22h9v14h-9ZM45-22h9v14h-9ZM-12-46h9v14h-9ZM3-46h9v14h-9Z', '#4a5a74'), box(-6, -20, 12, 20, '#5a2f2a'), p('M-48-58h8v-14h-8ZM40-58h8v-14h-8Z', '#b56c42')),
        // tree
        form('M170 262C186 226 186 190 176 160L120 116 128 108 180 136 186 90H204L212 130 262 100 270 110 222 158C212 190 214 226 232 262C214 254 190 254 170 262Z', '#6b4226', 'M206 80H280V270H212C200 220 200 160 206 80Z'),
        form('M52 126C20 116 24 78 56 72C62 40 100 24 124 28C144 4 190 -4 212 6C246 -4 284 10 294 32C330 36 356 66 348 88C376 104 366 134 340 134C322 146 292 140 280 130C262 142 236 132 226 120C210 128 188 124 180 114C164 134 134 132 122 124C104 142 70 142 52 126Z', '#7f9a2c', 'M200 0H400V160H230C280 110 290 50 200 0Z', '#2f4a14', .28), repeat(spots, [dots(lf, '#b9c23a', 6.500), dots(lf.map(([x, y]) => [x + 5, y + 6]), '#e0b52c', 5)]),
        // acorn
        c(200, 282, 19, '#ffe9a0', 'opacity=".5"'), p('M191 280C191 292 197 297 200 300C203 297 209 292 209 280Z', '#e8a52c'), p('M188 281C188 270 212 270 212 281Z', '#8a5a2c'), s('M200 272V262', '#8a5a2c', 3),
        K.person(150, 262, 74, { dress: 'gown', c: '#7a3f8a', c2: '#b98ac4', hair: '#6b3f22', hat: 'wide', hatC: '#4a2458', arms: [[[9, -74], [20, -64], [30, -58]]] }), form('M172 216h14v14h-14Z', '#5f8fa8', 'M0 0Z'), s('M186 224L196 216M172 218c-8 0-6 10 0 10', '#5f8fa8', 3.5), s('M198 220l1 8M194 222l-1 8M202 222l3 8', '#4fa3d8', 2),
        K.person(250, 264, 82, { dress: 'coat', c: '#2b3a4a', c2: C.white, hat: 'tall', arms: [[[-9, -74], [-18, -60], [-27, -56]]] }), s('M228 212V252', '#a8713f', 4), p('M222 250H234V260Q228 268 222 260Z', '#8fa0a8'),
        K.person(288, 262, 72, { dress: 'gown', c: '#c4502f', c2: '#f0b08a', hair: '#2b1d1a', hat: 'hood', hatC: '#7a2a1c', arms: [[[-9, -74], [-18, -62], [-22, -70]]] })]; } },
];
