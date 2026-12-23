// The countries, capitals and islands: facts without look-alike sets. One oversized object and one dominant colour each; see ../kit.mjs.
import * as K from '../kit.mjs';
import * as G from '../props/government.mjs';
import * as F from '../props/festivals.mjs';
import * as B from '../props/battles.mjs';
import * as L from '../props/landmarks.mjs';
import * as V from '../props/values.mjs';
const { C, p, s, c, e, box, at, form, curve, range, repeat, mix, clip, dots } = K;
const SK = V.SK;
/** Irish flag, w wide, from the staff at x, y. */
const irish = (x, y, w) => at(x, y, w / 60, clip('M0 0Q15-8 30 0T60 0V32Q45 40 30 32T0 32Z', box(0, -10, 20, 60, '#169b62'), box(20, -10, 20, 60, C.white), box(40, -10, 20, 60, '#ff883e')));
const brooch = (x, y, r, art) => c(x, y, r, C.white) + art;

export default [
  { id: 'uk-countries.four-countries',
    alt: 'A map of the United Kingdom made as a patchwork on purple cloth: a blue patch with a thistle at the top, a cream patch with a red rose below, a green patch with a daffodil in the west and an orange patch with a shamrock across the water. A huge needle with gold thread is sewing them together.',
    look: 'Four patches sewn into one: Scotland on top, England below, Wales in the west, Northern Ireland across the water. SEWN!',
    draw: () => { const x = 256, y = 160, k = 34, gb = curve(G.britain(x, y, k), true, .7), n = curve(V.ni(x - 10, y, k), true, .7), q = V.spot(x, y, k), L2 = a => a.map(([u, v]) => q(u, v).join(' ')).join('L');
      const bor = [[-3.3, 54.9], [-2.7, 55.1], [-2.3, 55.5], [-1.9, 55.85]], wal = [[-3.05, 53.5], [-2.9, 53.1], [-3.1, 52.7], [-3, 52.2], [-2.65, 51.8], [-2.6, 51.45]];
      return [box(0, 0, 400, 300, '#5b2f6e'), s(range(11, i => `M${-280 + i * 62} 300L${20 + i * 62} 0M${20 + i * 62} 300L${-280 + i * 62} 0`).join(''), '#6d3f82', 3, 'stroke-dasharray="9 8"'),
        `<g transform="translate(6 7)">${p(gb + n, '#2f1540')}</g>`,
        clip(gb, box(0, 0, 400, 300, '#f6e8c6'), p(`M${L2([[-8, 54.9], ...bor, [3, 55.85], [3, 60], [-8, 60]])}Z`, '#2f6fc4'), p(`M${L2([[-7, 53.5], ...wal, [-7, 51.3]])}Z`, '#3f9f52'), p('M262 0H400V300H290C300 200 270 90 262 0Z', C.ink, 'opacity=".1"'), s(`M${L2(bor)}M${L2(wal)}`, '#2f1540', 3)),
        p(n, '#f08a3c'), s(gb, C.white, 3, 'stroke-dasharray="7 5"'), s(n, C.white, 3, 'stroke-dasharray="7 5"'),
        K.thistle(172, 90, .62, { stem: 14, flower: '#e3a4e8', leaf: '#a8dcb0' }), K.rose(227, 208, 18, '#d2303a', '#2f7f45'), G.daffodil(181, 226, 13), G.shamrock(121, 142, 15, C.white),
        // stitches along the borders
        [bor, wal].map(l => l.slice(1).map((b, i) => { const [x1, y1] = q(...l[i]), [x2, y2] = q(...b), mx = (x1 + x2) / 2, my = (y1 + y2) / 2, d = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / d * 9, ny = (x2 - x1) / d * 9; return s(`M${mx - nx} ${my - ny}L${mx + nx} ${my + ny}`, C.gold, 5); })),
        s('M136 158Q152 186 168 174', C.gold, 4), s('M197 128C240 150 280 60 306 86S330 190 352 172', C.gold, 4), at(352, 168, 1, form('M-5 0L0-124 5 0Q4 14 0 14-4 14-5 0Z', C.snow, 'M0-130H10V20H0Z', '#4a5a7a', .6), e(0, 2, 2, 7, '#5b2f6e'), { rot: 14 })]; } },

  { id: 'uk-countries.official-name',
    alt: 'A picture sum on an orange background: the big island of Great Britain, a plus sign, the small green shape of Northern Ireland, an equals sign, and a large dark blue passport with a gold crown, shield, lion and unicorn on its cover.',
    look: 'The name is a sum: Great Britain plus Northern Ireland makes the United Kingdom on your passport.',
    draw: () => { const gb = curve(G.britain(114, 160, 28), true, .7), n = curve(V.ni(392, 180, 48), true, .7);
      return [box(0, 0, 400, 300, '#f2793a'), K.rays(320, 150, 20, '#f79055', { opacity: .9 }),
        `<g transform="translate(6 7)">${p(gb, '#a8431a')}${p(n, '#a8431a')}</g>`, form(gb, '#ffe39a', 'M96 0H200V300H110C120 200 70 100 96 0Z', C.goldDk, .35),
        s('M152 104V136M136 120H168', C.white, 12), form(n, '#3fae62', 'M214 80H400V200H200Z', C.greenDk, .3),
        s('M249 142H273M249 160H273', C.white, 11),
        // passport
        at(338, 150, 1, p('M-46-82H56V92H-46Z', '#a8431a'), form('M-52-90H42Q50-90 50-82V78Q50 86 42 86H-52Z', '#1c2b5a', 'M20-100H60V100H28Z', '#000000', .25), box(-52, -90, 7, 176, '#0f1a3d'), K.crown('arched', 0, -32, 40, { cap: '#1c2b5a', gem: C.goldDk, gem2: C.goldDk }), form('M-16-20H16V4Q14 18 0 24-14 18-16 4Z', C.gold, 'M2-30H30V30H2Z', C.goldDk, .5), s('M0-19V22M-15 0H15', '#1c2b5a', 2.5),
          s('M-24 22C-34 10-34-4-28-12M-28-2L-20-6M-30 10L-21 8', C.gold, 5), c(-28, -17, 7, C.gold), s('M24 22C34 10 34-4 28-12M28-2L20-6M30 10L21 8', C.gold, 5), p('M22-14L30-24 36-14 30-8ZM30-22L35-38 34-20Z', C.gold), s('M-28 30Q0 42 28 30', C.gold, 5), box(-14, 56, 28, 18, C.gold), c(0, 65, 5, '#1c2b5a'))]; } },

  { id: 'uk-countries.great-britain',
    alt: 'One long green island carries three flowers as tall as towers: a purple thistle, a red rose and a yellow daffodil, with tiny houses at their feet. Far off to the left, across a stretch of sea with a ferry on it, lies a small separate island with a shamrock.',
    look: 'Three flowers grow on the big island: Scotland, England and Wales. The shamrock stands outside, a ferry ride away.',
    draw: () => [K.sky('#ffb3a0', '#ffe9cf', { steps: 4, to: 190 }), c(66, 78, 26, '#fff6dd'), K.cloud(330, 40, .6, '#fff6ee'), box(0, 186, 400, 114, '#2f8fb0'), box(0, 186, 400, 7, '#7fd0dc'),
      // the shamrock's island
      form('M4 200C14 172 40 164 58 168C80 166 94 184 98 200Z', '#8aa58f', 'M50 150H110V204H56Z'), F.shamrock(50, 134, 28, { leaf: '#7f9f86', vein: '#b9cfba', dark: '#5f7f6a' }),
      // big island
      p('M136 262C120 226 150 204 190 206C250 190 330 196 410 190V282C330 296 170 292 136 262Z', '#1c6480'), form('M136 252C120 216 150 196 190 198C250 182 330 188 410 182V268C330 284 170 284 136 252Z', '#4fa84f', 'M136 246C200 262 320 260 410 244V300H130Z', '#123f2a', .4), s('M140 248C200 272 320 268 404 256', '#f0d9a0', 6),
      s('M182 214C186 170 178 130 182 104', '#3f8f4a', 11), p('M180 190C150 186 138 160 136 146C156 150 174 164 180 180ZM184 176C210 170 220 150 222 134C204 140 188 150 184 166Z', '#5fae5a'), at(182, 126, 1.12, K.thistle(0, 0, 1, { stem: 12, leaf: '#4f9a55', flower: '#8f55b5' })),
      s('M274 208C270 160 278 120 274 84', '#2f7f45', 11), p('M272 176C244 176 232 156 232 142C252 144 268 156 272 168ZM276 160C300 158 312 140 312 126C294 128 280 140 276 150Z', '#3f9a50'), K.rose(274, 66, 34, '#d2303a', '#2f7f45'),
      s('M360 206C356 176 362 140 360 116', '#3f8f4a', 11), p('M356 204C336 180 334 150 340 130C352 150 358 180 360 202ZM364 204C384 184 386 160 382 144C370 160 364 180 362 200Z', '#5fae5a'), F.daffodil(360, 92, .74),
      [[214, 224, '#f6efdc', '#b5452f'], [244, 236, '#e9c98a', '#31405f'], [306, 222, '#f6efdc', '#2f7f86'], [330, 236, '#e2a08a', '#7a2a2a']].map(([a, b, w, r]) => K.house(a, b, 18, 13, w, r)),
      // ferry
      at(72, 250, 1, form('M-52-14H50L40 8H-44Z', C.white, 'M-60-4H60V20H-60Z', '#1f3158', 1), form('M-38-14V-28H26V-14Z', C.white, 'M8-30H40V-10H8Z'), box(-26, -38, 40, 10, C.white), form('M-8-38V-54H8V-38Z', '#e4573f', 'M2-60H20V-30H2Z'), dots([[-30, -21], [-20, -21], [-10, -21], [0, -21], [10, -21]], '#2f7fb5', 5), p('M-44 8H40L60 14H-60Z', '#dff3f7')), K.foam([[10, 224, 30], [100, 216, 24], [20, 280, 40], [230, 292, 50], [340, 290, 40]], '#bfe6f2', 4)] },

  { id: 'uk-countries.rest-of-ireland',
    alt: 'The island of Ireland from above on a violet sea. The large green part flies a green, white and orange flag. A small golden corner in the north-east flies the Union Flag. A dotted line of stones runs between them.',
    look: 'One island, two flags: only the golden corner is in the UK, the big green part is an independent country.',
    draw: () => { const k = 61, q = V.spot(462, 117, k), ir = curve([[-7.4, 55.38], [-6.95, 55.2], [-6.1, 55.2], [-5.95, 54.85], [-5.6, 54.7], [-5.45, 54.4], [-5.9, 54.15], [-6.3, 54], [-6.1, 53.6], [-6.05, 53.2], [-6, 52.9], [-6.2, 52.5], [-6.35, 52.2], [-7, 52.15], [-7.6, 51.95], [-8.3, 51.75], [-9, 51.5], [-9.8, 51.45], [-9.6, 51.65], [-10.15, 51.65], [-9.8, 51.9], [-10.35, 51.95], [-9.9, 52.12], [-10.4, 52.2], [-9.8, 52.35], [-9.6, 52.65], [-9.3, 52.9], [-9.1, 53.2], [-10, 53.4], [-10.1, 53.7], [-9.6, 53.85], [-10.05, 54.2], [-9.2, 54.28], [-8.6, 54.3], [-8.4, 54.55], [-8.75, 54.7], [-8.4, 55], [-7.9, 55.2]].map(a => q(...a)), true, .8),
        pts = [[-7.2, 55.4], [-7.4, 55], [-7.9, 54.7], [-8.1, 54.45], [-7.5, 54.15], [-7.1, 54.35], [-6.7, 54.1], [-6.25, 53.95]].map(a => q(...a));
      return [K.sky('#5a4a9a', '#7f6fc0', { steps: 5 }), K.foam([[14, 50, 40], [18, 170, 26], [320, 210, 44], [300, 250, 30], [336, 270, 36], [16, 270, 30], [30, 104, 24]], '#b5a8e6', 4), `<g transform="translate(9 11)">${p(ir, '#352868')}</g>`, form(ir, '#3f9f55', 'M210 100H400V300H160C210 230 220 170 210 100Z', '#0f3f2a', .3),
        clip(ir, p(curve(pts) + 'L330 126V0H190Z', '#ffc94a')), s(curve(pts), C.white, 8, 'stroke-dasharray=".1 13"'),
        p('M108 222L126 196 142 218 158 202 176 222Z', '#2f7f45'), s('M124 130Q142 118 158 132M136 164Q150 154 164 162', '#6fc07a', 5),
        // flags fly from Belfast and Dublin
        e(236, 164, 11, 4, '#0f3f2a', 'opacity=".5"'), B.pole(236, 164, 62, C.brownDk, 6), c(236, 100, 6, C.goldLt), irish(239, 110, 96),
        e(244, 82, 11, 4, '#8a5a10', 'opacity=".5"'), B.pole(244, 82, 68, C.brownDk, 6), c(244, 12, 6, C.goldLt), B.flag('union', 247, 20, 100)]; } },

  { id: 'uk-countries.london', cue: 'England and the UK', quiz: true,
    alt: 'The great clock tower of Westminster is dressed for winter. It wears a white knitted hat with a red cross and red pompoms, and a big jewelled crown is perched on top of the hat. The river, a big wheel and a red bus are behind it.',
    look: 'London wears two hats: the red cross hat of England and, on top, the crown of the whole UK.',
    draw: () => [K.sky('#2b8fc9', '#a9def0', { steps: 4, to: 240 }), K.cloud(66, 50, .7, C.white), K.cloud(350, 90, .6, C.white),
      c(66, 170, 54, 'none', 'stroke="#eaf6fa" stroke-width="7"'), s(range(8, i => `M66 170L${66 + 54 * Math.cos(i * Math.PI / 4)} ${170 + 54 * Math.sin(i * Math.PI / 4)}`).join('') + 'M66 170L40 240M66 170L92 240', '#eaf6fa', 3), dots(range(12, i => [66 + 60 * Math.cos(i * Math.PI / 6), 170 + 60 * Math.sin(i * Math.PI / 6)]), '#2f5f9a', 11),
      p('M282 242V170Q300 120 318 170V242ZM326 242V150L346 96 366 150V242ZM372 242V186H400V242Z', '#5f9fc4'), box(0, 238, 400, 62, '#2f6f8f'), K.foam([[14, 268, 40], [70, 284, 30], [320, 280, 50], [290, 262, 24]], '#8fd0e0', 4), box(0, 232, 400, 12, '#c9bda0'),
      at(332, 232, 1, form('M-42-46H40Q46-46 46-38V-6H-42Z', C.red, 'M-42-14H50V0H-42Z'), p(range(5, i => `M${-37 + i * 16}-41h12v11h-12ZM${-37 + i * 16}-24h12v11h-12Z`).join(''), '#d7eef2'), c(-24, -5, 7, C.ink), c(28, -5, 7, C.ink)),
      // tower
      form('M136 300V150H264V300Z', '#e2b252', 'M216 140H280V300H208Z', '#6b3f14', .4), s('M146 300V154M156 300V154M244 300V154M254 300V154', '#8a5a1f', 3), box(128, 146, 144, 12, '#c48a34'), box(128, 278, 144, 8, '#c48a34'), c(200, 216, 54, '#8a5a1f'), c(200, 216, 49, C.gold), c(200, 216, 43, '#fff6d8'), s(range(12, i => { const a = i * Math.PI / 6; return `M${200 + 34 * Math.cos(a)} ${216 + 34 * Math.sin(a)}L${200 + 40 * Math.cos(a)} ${216 + 40 * Math.sin(a)}`; }).join(''), '#8a5a1f', 4), s('M200 216L183 195M200 216L226 196', C.ink, 6), c(200, 216, 5, C.ink),
      // hat
      form('M128 134C124 60 276 60 272 134Z', C.white, 'M222 50H290V140H214C234 110 236 80 222 50Z', '#6a86a8', .45), clip('M128 134C124 60 276 60 272 134Z', p('M188 60H212V140H188ZM120 98H280V118H120Z', '#d2303a')), form('M120 126Q200 146 280 126V152Q200 172 120 152Z', '#f3efe6', 'M220 110H290V180H216Z', '#6a86a8', .4), s(range(13, i => `M${130 + i * 11.7} ${132 + 6 * Math.sin(i / 12 * Math.PI)}v16`).join(''), '#c3ccd6', 3), s('M126 150Q118 170 122 188M274 150Q282 170 278 188', C.white, 5), c(122, 196, 13, '#d2303a'), c(278, 196, 13, '#b0242e'),
      K.crown('arched', 200, 82, 92, { cap: '#6b2f8f' })] },

  { id: 'uk-countries.edinburgh', cue: 'Scotland', quiz: true,
    alt: 'A grey castle stands high on a black volcanic rock against a sky that is a huge blue and white saltire. A golden crown rests on the castle’s towers and tall purple thistles grow at the foot of the rock.',
    look: 'The castle on the old volcano wears the crown: Edinburgh, not Glasgow, is Scotland’s capital.',
    draw: () => [box(0, 0, 400, 300, '#1f5fb0'), p('M0 0H60L200 104 340 0H400V44L258 150 400 256V300H340L200 196 60 300H0V256L142 150 0 44Z', C.white), p('M200 104L340 0H400V44L258 150 400 256V300H340L200 196Z', '#8fb0d8', 'opacity=".35"'), 
      L.edinburgh(200, 292, 1.18, { rock: '#25232e', wall: '#b3a68f', roof: '#4f5563', lit: '#ffd65a' }), K.crown('arched', 214, 106, 96, { cap: '#7a2338' }),
      p('M0 300V276C60 262 130 280 200 278C270 280 340 262 400 276V300Z', '#3f7f4a'), [[36, 296, .95], [82, 300, .72], [366, 296, .95], [320, 300, .72]].map(([x, y, k]) => K.thistle(x, y, k, { flower: '#b25fd0', leaf: '#4f9a55' }))] },

  { id: 'uk-countries.cardiff', cue: 'Wales', quiz: true,
    alt: 'A red Welsh dragon sits on a sunny beach and knits with two giant needles. A long yellow cardigan with green buttons hangs from them, and a ball of yellow wool has rolled towards the sea.',
    look: 'The Welsh dragon knits a cardi in Cardiff, down on the south coast.',
    draw: () => [K.sky('#7fdccb', '#d9f6e6', { steps: 3, to: 170 }), c(342, 52, 30, '#fff3c4'), K.cloud(230, 40, .6, C.white), box(0, 164, 400, 60, '#2f9fb0'), box(0, 164, 400, 6, '#8fe0e0'), K.foam([[230, 186, 40], [330, 196, 44], [16, 190, 30]], '#bff0ee', 4), p('M0 164C20 140 50 134 78 150L92 164Z', '#4f9f5a'), K.land([[0, 222], [100, 210], [220, 220], [320, 210], [400, 216]], '#f2d08a'), p('M0 262C100 246 280 262 400 250V300H0Z', '#dfb565'),
      e(130, 282, 100, 10, '#a87a32', 'opacity=".5"'), G.dragon(118, 282, 1.3, { arm: false }),
      // cardigan
      at(290, 206, .94, s('M-52-44L-84 34M52-44L84 34', '#d99a12', 34), s('M-52-46L-84 32M52-46L84 32', '#ffc928', 28), s('M-80 24L-90 48M80 24L90 48', '#3f9f52', 28), form('M-50-60H-14L0-20 14-60H50L54 84H-54Z', '#ffc928', 'M22-70H70V90H22Z', '#a86a10', .35), s('M-14-60L0-20 14-60M0-20V84', '#3f9f52', 9), box(-54, 72, 108, 14, '#3f9f52'), s(range(6, i => `M-46 ${-40 + i * 20}l7 7 7-7 7 7 7-7M18 ${-40 + i * 20}l7 7 7-7 7 7 7-7`).join(''), '#e0a010', 3), dots([[7, 0], [7, 22], [7, 44], [7, 64]], C.red, 9)),
      s('M202 192L348 126M372 186L238 130', '#7a4a2b', 10), s('M202 191L348 125M372 185L238 129', '#f3cf96', 5), c(200, 193, 9, '#7a4a2b'), c(374, 187, 9, '#7a4a2b'),
      s('M128 188L176 208 218 188', '#8c1c20', 22), s('M128 188L176 208 218 188', '#d1332c', 17), s('M218 186L226 172M222 186L238 178M220 190L238 190', '#d1332c', 9),
      s('M320 268C340 286 356 262 366 274', '#ffc928', 5), c(368, 262, 24, '#ffc928'), s('M350 254Q368 242 386 256M347 264Q368 254 390 266M352 274Q368 266 386 274M362 240Q352 262 364 284', '#c98a10', 3.500)] },

  { id: 'uk-countries.belfast', cue: 'Northern Ireland', quiz: true,
    alt: 'A gigantic black ocean liner with four yellow funnels slides down a shipyard ramp and sends up a great splash. Steel gantries tower behind it, and a crowd in flat caps holds up green shamrock flags.',
    look: 'The Titanic slides out of the shipyards of Belfast, Northern Ireland’s capital, under shamrock flags.',
    draw: () => [K.sky('#e8963a', '#fbe0a0', { steps: 4, to: 230 }), c(330, 70, 34, '#fff3c4'),
      s('M20 250V30M70 250V30M150 250V30M200 250V30M8 30H290M8 52H290M280 250V30M20 30L70 80M70 30L20 80M20 90L70 140M70 90L20 140M150 30L200 80M200 30L150 80M45 30V14H255V30', '#8a4a1f', 6, 'opacity=".75"'), 
      p('M0 214L400 262V300H0Z', '#6b4a3a'), s('M0 220L400 268', '#a87a5a', 6), box(292, 238, 108, 62, '#2f7f9a'), 
      at(196, 218, 1, 
        [-92, -40, 12, 64].map(x => form(`M${x - 13} -58L${x - 7} -132H${x + 21}L${x + 15} -58Z`, '#f2b632', `M${x + 6} -140H${x + 30}V-50H${x + 4}Z`, '#8a4a10', .45) + p(`M${x - 8.500} -114L${x - 7} -132H${x + 21}L${x + 19.500} -114Z`, C.ink)), s('M-140-60V-150M126-60V-150M-140-148L126-148', '#4a2f22', 3),
        form('M-132-44V-62H108V-44Z', C.white, 'M-132-50H120V-40H-132Z'), box(-112, -76, 196, 16, C.white), dots(range(18, i => [-104 + i * 10.6, -68]), '#4a5f7a', 5), dots(range(20, i => [-124 + i * 11.6, -53]), '#4a5f7a', 5),
        form('M-184-46H190C182-14 172 14 160 36H-150C-176 24-184-10-184-46Z', '#1b1f2b', 'M-190 14H200V40H-190Z', '#c23a2c', 1), s('M-182-40H186', C.goldLt, 4), dots(range(26, i => [-164 + i * 12.6, -18]), '#f7d374', 5), { rot: 6 }),
      // splash
      p('M280 300C286 262 300 272 306 240C316 256 324 230 336 210C340 238 356 222 366 200C366 236 384 230 396 216L404 300Z', '#dff3f7'), p('M296 300C304 276 320 284 328 262C338 276 352 254 366 246C366 272 384 270 402 256V300Z', '#8fd0e0'), dots([[318, 226], [344, 190], [380, 186], [394, 200], [330, 200]], C.white, 8),
      // crowd
      box(0, 286, 290, 14, '#3a2a2a'), [[22, 0], [62, 1], [102, 2], [142, 0], [182, 1], [222, 2], [262, 0]].map(([x, i], j) => p(`M${x - 17} 300C${x - 18} 280 ${x - 8} 276 ${x} 276C${x + 8} 276 ${x + 18} 280 ${x + 17} 300Z`, ['#4a5f7a', '#7a4a4a', '#4f6a4f'][i]) + e(x, 266, 9, 11, '#5a3420') + p(`M${x - 12} 262C${x - 12} 248 ${x + 12} 248 ${x + 12} 262Z`, ['#2b2f3f', '#6b5a4a', '#3f4a3a'][i])), 
      repeat([[82, 274], [162, 276], [242, 278]], [s('M0 0V-44', '#3a2a2a', 3), box(0, -46, 34, 24, '#2f9a55'), G.shamrock(17, -36, 8, C.white)])] },

  { id: 'uk-countries.crown-dependencies',
    alt: 'A giant gold crown sits on the green edge of the mainland and stretches out two red-sleeved arms. Each hand holds the hand of a small island close to the shore. One island has a cat without a tail, the other a brown cow, and each has its own little parliament house with a big gold key beside it.',
    look: 'The Isle of Man (tailless cat) and the Channel Islands (Jersey cow) hold the Crown’s hand but keep their own front-door keys.',
    draw: () => { const hall = (x, y) => at(x, y, 1, G.court(0, 0, .56, { wall: '#fff3d6', roof: '#7a4a94' }), G.key(46, -44, .56, C.goldLt));
      return [K.sky('#17a398', '#3fc4b0', { steps: 5 }), K.foam([[200, 30, 36], [16, 150, 44], [150, 160, 40], [230, 280, 30]], '#a9f0e0', 4),
        p('M400 0H300C284 30 312 60 292 96C276 130 300 150 288 186C270 220 300 250 280 300H400Z', '#0f7a72'), form('M400 0H312C296 30 324 60 304 96C288 130 312 150 300 186C282 220 312 250 292 300H400Z', '#8fcb62', 'M360 0H400V300H350C370 200 350 100 360 0Z'), s('M312 0C296 30 324 60 304 96C288 130 312 150 300 186C282 220 312 250 292 300', '#fff3d6', 7),
        // arms then crown
        s('M330 142C290 136 270 112 236 98', '#c42a2c', 34), s('M330 176C296 190 272 214 236 232', '#a81f24', 34),
        // islands
        [[96, 112, '#5fae4f'], [96, 256, '#5fae4f']].map(([x, y, col]) => p(`M${x - 92} ${y + 6}C${x - 90} ${y - 18} ${x - 40} ${y - 26} ${x} ${y - 24}C${x + 50} ${y - 26} ${x + 78} ${y - 14} ${x + 80} ${y + 6}C${x + 60} ${y + 26} ${x - 70} ${y + 26} ${x - 92} ${y + 6}Z`, '#0f7a72') + form(`M${x - 90} ${y - 2}C${x - 88} ${y - 26} ${x - 40} ${y - 34} ${x} ${y - 32}C${x + 50} ${y - 34} ${x + 76} ${y - 22} ${x + 78} ${y - 2}C${x + 60} ${y + 16} ${x - 70} ${y + 16} ${x - 90} ${y - 2}Z`, col, `M${x - 100} ${y - 4}Q${x} ${y + 16} ${x + 90} ${y - 6}V${y + 30}H${x - 100}Z`, '#f0d9a0', 1)),
        hall(52, 92), hall(52, 236),
        s('M140 96L176 92', '#3f6fb5', 26), V.shake(204, 96, .92, [SK[1], '#3f6fb5'], [SK[0], '#c42a2c'], { len: 56, rot: 8 }), s('M140 238L176 240', '#3f6fb5', 26), V.shake(204, 238, .92, [SK[1], '#3f6fb5'], [SK[0], '#a81f24'], { len: 56, rot: -8 }),
        // cat without a tail, cow
        at(130, 90, .8, form('M-18 0C-26-24-16-46 4-46C20-46 24-20 20 0Z', '#e08a3a', 'M4-50H30V4H6Z'), form('M-14-46L-14-72-2-62H8L20-72 20-46C18-32-12-32-14-46Z', '#f0a04e', 'M4-80H30V-30H6Z'), dots([[-4, -52], [10, -52]], C.ink, 5), s('M-22-44H-12M18-44H28', C.ink, 2)),
        at(134, 236, .78, p('M-24-24H-16V0H-24ZM-8-24H0V0H-8ZM14-24H22V0H14Z', '#8a5a34'), form('M-30-44C-20-52 14-50 26-46V-22C10-16-16-16-28-22Z', '#c98a52', 'M-40-28H40V-10H-40Z'), form('M20-58C20-68 44-68 44-56L46-36C44-26 28-26 26-36Z', '#c98a52', 'M36-70H50V-20H36Z'), e(37, -34, 10, 7, '#f3e0c4'), dots([[29, -50], [41, -50]], C.ink, 5), s('M20-60L10-56M46-58L54-54', '#a5703f', 5), s('M24-68L20-74M42-68L46-74', C.white, 3.500)),
        K.crown('arched', 340, 196, 104, { cap: '#5b2f86' })]; } },

  { id: 'uk-countries.overseas-territories',
    alt: 'Two lonely rocks stand in an enormous dark blue ocean. A penguin stands on one and a giant tortoise on the other. A long dotted line winds away across band after band of waves to a tiny green Britain with a clock tower on the far horizon.',
    look: 'Over the seas indeed: the penguin’s Falklands and the tortoise’s St Helena are specks in the South Atlantic, thousands of miles from tiny Britain.',
    draw: () => [box(0, 0, 400, 300, '#ff9a6b'), box(0, 24, 400, 40, '#ffc08a'), c(326, 60, 30, '#fff0c4'), range(8, i => p(`M0 ${62 + i * i * 3.600}` + range(8, j => `q${25} ${-3 - i * .9} 50 0`).join('') + 'V300H0Z', mix('#4f8fc4', '#141f52', i / 7))),
      // Britain far away
      p('M176 64Q196 52 226 58L238 64Z', '#4fae5a'), G.bigBen(204, 60, .17), 
      s('M206 70C260 84 100 96 130 116S330 134 300 160 214 178 196 196', '#fff3c4', 4, 'stroke-dasharray=".1 9"'), s('M196 196C160 214 140 220 128 236M200 196C250 204 280 214 292 226', '#fff3c4', 6, 'stroke-dasharray=".1 13"'),
      // rocks
      form('M10 300C14 262 34 246 62 250C84 236 122 246 130 268C146 274 152 288 154 300Z', '#6b6f86', 'M80 230H170V300H70Z'), p('M34 260C50 244 110 238 130 268C110 262 90 266 70 262 50 268 40 270 34 260Z', '#8fae6a'), form('M226 300C232 268 256 256 286 260C320 250 372 258 380 280L394 300Z', '#a5674a', 'M320 240H400V300H310Z'), p('M246 270C270 252 350 248 378 276C350 268 330 272 306 268 280 276 262 278 246 270Z', '#d9995a'),
      p('M0 292q25-8 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0V300H0Z', '#8fc4e6'),
      // penguin
      at(84, 258, .94, p('M-20-8C-30-2-30 4-24 4H-2V-6ZM4-6H22C30-2 30 4 24 4H4Z', C.orange), form('M0-132C22-132 26-112 24-96C40-72 40-24 24-4H-24C-40-24-40-72-24-96C-26-112-22-132 0-132Z', '#1b2233', 'M10-140H50V0H14Z', '#000000', .35), p('M0-92C24-84 28-24 16-6H-16C-28-24-24-84 0-92Z', C.white), p('M-28-82C-48-60-48-36-42-26C-32-38-26-56-26-74ZM28-82C48-60 48-36 42-26C32-38 26-56 26-74Z', '#1b2233'), p('M-22-112C-20-124-6-124-4-112-8-106-18-106-22-112ZM22-112C20-124 6-124 4-112 8-106 18-106 22-112Z', '#ffc928'), dots([[-10, -115], [10, -115]], C.white, 8), dots([[-10, -115], [10, -115]], C.ink, 5), p('M-7-108H7L0-94Z', C.orange)),
      // tortoise
      at(312, 262, 1.05, p('M-44-16H-22V2H-44ZM18-16H40V2H18Z', '#6b5f3a'), s('M44-26C58-30 58-52 70-56', '#8a7a4a', 17), e(76, -58, 14, 11, '#8a7a4a'), c(81, -62, 2.600, C.ink), s('M78-52L88-54', '#5a4d2a', 2.5), form('M-56-12C-60-70 48-76 54-12Q0-2-56-12Z', '#7a5a34', 'M10-80H70V0H0C24-20 24-50 10-80Z'), p('M-20-54L-2-58 14-52 14-36-2-30-20-36ZM-44-38L-28-50-26-32-40-22ZM22-48L38-38 36-20 20-32ZM-18-26L-2-22 14-26 16-12-18-12Z', '#b08a4e'), { flip: true })] },
];
