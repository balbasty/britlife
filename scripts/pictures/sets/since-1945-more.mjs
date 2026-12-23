// The rest of "Britain since 1945". Politically neutral. See ../kit.mjs, ../props/global-power.mjs.
import * as K from '../kit.mjs';
import * as B from '../props/battles.mjs';
import * as G from '../props/government.mjs';
import * as F from '../props/festivals.mjs';
import * as M from '../props/makers.mjs';
import * as H from '../props/global-power.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const id = 'since-1945.';

export default [
  { id: id + 'nationalisation',
    alt: 'A crowd of ordinary people carries one enormous shopping basket above their heads, wrapped in a Union flag. In it stand exactly five things: a heap of coal, a steam engine, an electric light bulb, a gas flame and a water tap.',
    look: 'The nation buys five things in one basket: coal, railways, electricity, gas and water.',
    draw: () => [K.sky('#f5d489', '#fdf1cf'), K.rays(200, 150, 26, '#e8a03a', { opacity: .28 }),
      // handle, then the goods
      s('M44 176C40 -30 360 -30 356 176', '#8a5a2c', 13), s('M44 176C40 -30 360 -30 356 176', '#c99a52', 5, 'stroke-dasharray="7 9"'),
      form('M46 178L58 142 72 138 78 120 98 116 110 128 116 146 130 178Z', '#23282e', 'M92 100H140V180H80Z', '#000000', .5), s('M66 150l10-6M82 128l10-4M98 146l8 6M74 164l12 2', '#6b7680', 3),
      at(166, 176, 1, form('M-42-20H20V-46H-42Z', '#2f7a4c', 'M-42-30H20V-18H-42Z'), box(16, -72, 34, 56, '#245f3b'), box(12, -78, 42, 8, C.ink), box(24, -62, 18, 18, C.goldLt), p('M-36-46L-40-74H-20L-24-46Z', C.ink), box(-10, -56, 14, 12, C.gold), c(-42, -33, 13, '#1a2a22'), c(-42, -33, 5, C.goldLt), p('M-54-14L-40-20V-6H-60Z', C.red), [-28, -4, 34].map(x => c(x, -8, 13, C.ink) + c(x, -8, 6, C.red)), M.puffs([[-30, -88, 9], [-16, -102, 13], [8, -112, 16]], C.white, '#d9cfb8')),
      at(252, 122, 1, c(0, -20, 44, '#ffe27a', 'opacity=".45"'), form('M-12 24C-12 8-30 0-30-22C-30-64 30-64 30-22C30 0 12 8 12 24Z', '#ffe98a', 'M6-60H50V30H4C24 0 22-40 6-60Z', '#e59a1f', .4), s('M-10-14L-5-24 0-14 5-24 10-14M-10-14L-6 22M10-14L6 22', '#b5731f', 2.5), box(-13, 24, 26, 30, '#7f8e98'), s('M-13 31H13M-13 39H13M-13 47H13', '#4a5862', 3)),
      at(304, 176, 1, box(-20, -22, 40, 22, '#4a5862'), box(-24, -28, 48, 8, '#2b353c'), F.flame(0, -26, 66, '#3f8fd8', '#bfe8fa'), F.flame(-14, -26, 34, '#2d6fb8', '#8fd0f0'), F.flame(14, -26, 34, '#2d6fb8', '#8fd0f0')),
      at(346, 134, 1, s('M-14 50V-4C-14-22 18-22 18 2', '#8d9ca6', 13), s('M-17 44V-4C-17-16-6-20 0-18', '#d9e2e6', 3), box(9, 0, 18, 8, '#6b7884'), s('M-14-18V-32M-28-34H0', C.red, 7), p('M18 14C24 22 27 27 27 32A9 9 0 0 1 9 32C9 27 12 22 18 14Z', '#3f9fd8')),
      // basket wrapped in the flag
      `<g transform="translate(20 172)">${clip('M4 0H356L334 66H26Z', B.flag('union', 0, 0, 360, { h: 66, wave: 0 }), p('M250-10H360V80H230Z', C.ink, 'opacity=".16"'))}</g>`, box(14, 166, 372, 13, '#a8743a'), s('M18 172H382', '#d9ab62', 4, 'stroke-dasharray="8 8"'), p('M46 236H354V246H46Z', '#8a5a2c'),
      // the public
      [[[40, 232], '#2f6f86', C.skin, '#5a3a26'], [[104, 296], '#a8433a', C.skin2, '#241a18'], [[168, 360], '#5a7a4a', C.skin3, '#1d1512']].map(([xs, col, sk, h]) => K.repeat(xs.map(x => [x, 372]), K.person(0, 0, 116, { dress: 'coat', c: col, skin: sk, hair: h, arms: [[[-9, -74], [-19, -90], [-16, -110]], [[9, -74], [19, -90], [16, -110]]] })))] },

  { id: id + 'independence-1947',
    alt: 'A royal crown lies on purple velvet with three empty sockets. Three huge jewels have come loose and roll away first: one saffron, white and green with a blue wheel, one green with a white crescent and star, one deep red with a golden leaf. Behind them the rest of the necklace starts to unthread.',
    look: 'India, Pakistan and Ceylon are the first three jewels out of the crown, and then the whole necklace unthreads.',
    draw: () => [K.sky('#5a2a78', '#8f3f8a', { steps: 5 }), p('M0 200C60 170 130 220 200 196C270 172 340 200 400 178V300H0Z', '#4a1f66'), p('M0 246C90 226 160 262 240 240C310 224 360 240 400 226V300H0Z', '#3b1752'), K.rays(120, 110, 18, '#ffd98a', { r: 200, opacity: .16 }),
      // necklace string unthreading
      s('M60 168C20 210 30 262 90 274C150 284 176 250 214 262C250 274 268 290 300 284', '#f3dfa0', 3.5), K.repeat([[44, 192], [30, 220], [40, 248], [68, 268], [102, 275]], c(0, 0, 11, C.goldDk) + c(-1, -1, 9, '#fff3d4')),
      [[148, 268, '#2f9ab0'], [196, 254, '#e07a3a'], [246, 272, '#3f8a5a']].map(([x, y, col], i) => at(x, y, 1, c(0, 0, 21, C.gold), c(0, 0, 17, col), [s('M-1 12C1 4 1-2 3-7', '#5a3420', 3.5) + p('M3-7C-3-14-11-11-13-5C-7-7-2-7 3-7C-3-4-5 1-4 5C-1 1 2-3 3-7C8-5 11-1 11 4C14-2 9-9 3-7C7-12 13-11 15-7C14-14 7-15 3-7Z', '#a9e08a'), e(0, 2, 8, 9.5, '#8fd0a0') + c(0, -10, 4, '#d9f0c0') + s('M-8-2l-4-4M8-2l4-4M-7 8l-4 4M7 8l4 4', '#d9f0c0', 4) + s('M0-6V10M-7 2H7', '#3f8a5a', 1.6), s('M0 12V-2', '#e8c98a', 3.5) + p('M-14-2C-10-12 10-12 14-2C8-5-8-5-14-2Z', '#f7d374') + s('M0-1L-7-5M0-1L7-5M-13 12H13', '#e8c98a', 2.5)][i])),
      // crown with empty sockets
      e(122, 176, 92, 12, C.ink, 'opacity=".35"'), K.crown('arched', 122, 172, 164, { cap: '#a8262c' }), p('M44 146Q122 160 200 146V166Q122 184 44 166Z', C.gold), s('M44 147Q122 161 200 147M44 166Q122 183 200 166', C.goldDk, 3), [[74, 160], [122, 165], [170, 160]].map(([x, y]) => e(x, y, 14, 9.5, C.goldDk) + e(x, y + 1, 11, 7, '#2a1230')),
      // three big jewels
      s('M190 128Q208 104 226 96M210 160Q236 156 258 166M204 146Q250 112 290 84', '#fff3d4', 4, 'stroke-dasharray="1 11"'),
      at(256, 76, 1, c(0, 0, 43, C.goldLt), c(0, 0, 43, 'none', `stroke="${C.goldDk}" stroke-width="3"`), clip('M-36 0a36 36 0 1 0 72 0a36 36 0 1 0-72 0Z', box(-40, -40, 80, 28, '#f08a2c'), box(-40, -12, 80, 24, C.white), box(-40, 12, 80, 28, '#2f8a4a')), c(0, 0, 9, 'none', 'stroke="#24407a" stroke-width="2.5"'), s(range(8, i => `M0 0L${8.5 * Math.cos(i * .785)} ${8.5 * Math.sin(i * .785)}`).join(''), '#24407a', 1.6), s('M-24-16Q-16-28-4-30', C.white, 5, 'opacity=".7"')),
      at(348, 122, 1, c(0, 0, 43, C.goldLt), c(0, 0, 43, 'none', `stroke="${C.goldDk}" stroke-width="3"`), c(0, 0, 36, '#1f6a44'), p('M-36 0A36 36 0 0 1-18-31V31A36 36 0 0 1-36 0Z', C.white), c(8, 3, 19, C.white), c(14, -3, 16.5, '#1f6a44'), F.star(17, -7, 9, C.white, 5, .42, -60), s('M4-28Q18-26 25-15', C.white, 4, 'opacity=".5"')),
      at(300, 204, 1, c(0, 0, 43, C.goldLt), c(0, 0, 43, 'none', `stroke="${C.goldDk}" stroke-width="3"`), c(0, 0, 36, '#8f1f34'), form('M0 27C-4 18-26 14-26-4C-26-18-8-20 0-12C8-20 26-18 26-4C26 14 4 18 0 27Z', C.gold, 'M0-20H40V30H0Z', C.goldDk, .5), s('M0 24V-8M0 10L-14-2M0 10L14-2', '#8f1f34', 2), s('M-26-14Q-20-26-8-29', C.white, 5, 'opacity=".5"'))] },

  { id: id + 'recruiting',
    alt: 'On the right a South Asian man works at a big mill loom. The striped cloth that comes off it runs down and turns into a road. Along that road comes a red double-decker bus, with a smiling Black driver in a peaked cap at the wheel.',
    look: 'West Indian drivers kept Britain moving, South Asian weavers kept it making: the cloth and the road are one.',
    draw: () => [K.sky('#8fc9d8', '#e4f0dc', { to: 200 }), p('M170 160V74L214 44V74L258 44V74L302 44V74L346 44V74L400 38V160Z', '#a8533a'), p('M184 88h22v26h-22ZM228 88h22v26h-22ZM272 88h22v26h-22ZM316 88h22v26h-22ZM360 88h22v26h-22Z', '#e8d9b0'), box(352, 0, 18, 50, '#8a3f2c'), K.cloud(120, 34, .8, C.white), box(0, 158, 400, 142, '#7fae6a'),
      // cloth road
      clip('M250 176H400V214C330 214 300 226 270 250C246 270 220 290 210 300H-20V262C40 262 90 250 130 232C180 210 200 190 250 176Z', box(-20, 170, 420, 130, '#2d4f86'), s('M260 184C200 200 180 224 130 246C90 264 40 276-20 280', '#e8b83a', 9), s('M330 186C270 204 210 246 160 272C120 290 60 300 10 306', '#d8433a', 9), s('M400 196C330 200 270 236 230 268C200 290 160 304 130 310', C.white, 5, 'stroke-dasharray="18 12"')),
      // loom
      box(228, 120, 12, 100, '#4a5862'), box(382, 120, 12, 100, '#33404a'), box(220, 112, 180, 14, '#6b7884'),
      F.bust(312, 132, .72, { c: '#e9e2d0', down: 90, h: { skin: C.skin2, dk: C.skin2Dk, hair: 'short', hairC: '#1d1512', beard: 'moustache', lips: '#8f4438' }, dark: '#6b5a40' }), s('M290 142L284 200M334 142L340 200', '#7a4a2b', 7),
      form('M232 156H390V170H232Z', '#8d9ca6', 'M320 150H400V180H320Z'), s(range(18, i => `M${242 + i * 8.2} 166V${184}`).join(''), C.white, 2), form('M228 178H394V192H228Z', '#5d6b75', 'M320 170H400V200H320Z'), F.arm([[288, 146], [256, 160], [270, 180]], '#e9e2d0', { w: 17, k: .5, skin: C.skin2, dk: C.skin2Dk }), F.arm([[336, 146], [368, 160], [354, 180]], '#e9e2d0', { w: 17, k: .5, skin: C.skin2, dk: C.skin2Dk }),
      // bus, from the front
      e(98, 270, 84, 10, C.ink, 'opacity=".35"'), box(34, 246, 24, 26, C.ink), box(138, 246, 24, 26, C.ink), form('M26 60C26 42 34 36 48 36H148C162 36 170 42 170 60V252H26Z', '#d8302a', 'M132 30H180V260H132Z', '#5a0f18', .4), box(22, 140, 152, 9, '#fff0c4'), box(56, 44, 84, 18, C.ink), K.dots([[70, 53], [84, 53], [98, 53], [112, 53], [126, 53]], '#ffd84a', 7),
      p('M38 74H92V128H38ZM104 74H158V128H104Z', '#cfeaf2'), [[62, '#5a7a4a', C.skin], [126, '#a8326a', C.skin2]].map(([x, col, sk]) => c(x, 104, 11, sk) + p(`M${x - 11} 102C${x - 13} 86 ${x + 13} 86 ${x + 11} 102L${x + 6} 97H${x - 6}Z`, '#3a2a20') + p(`M${x - 16} 128C${x - 16} 116 ${x + 16} 116 ${x + 16} 128Z`, col)),
      box(38, 158, 120, 56, '#1c3640'), clip('M38 158H158V214H38Z', at(98, 199, .46, form('M-15-6C-26 6-60 6-62 34V60H62V34C60 6 26 6 15-6Z', '#24407a', 'M6-20H70V70H6Z'), p('M-14-6L0 14 14-6Z', C.white), at(0, -36, .92, K.head({ skin: C.skin3, dk: C.skin3Dk, hair: 'short', hairC: '#1d1512' }), p('M-12 20Q0 34 14 20Q0 26-12 20Z', C.white), form('M-46-34C-56-62-26-70 0-70C26-70 56-62 46-34C26-44-26-44-46-34Z', '#4f7fc0', 'M6-80H60V-20H6Z'), p('M-40-34Q0-48 40-34L32-24Q0-34-32-24Z', C.ink), c(0, -54, 6, C.goldLt))), s('M70 222A30 30 0 0 1 128 222', C.ink, 6), K.dots([[78, 205], [120, 205]], C.skin3, 11)), 
      box(74, 222, 48, 24, '#8c1f1c'), s('M80 228H116M80 234H116M80 240H116', '#d8302a', 2.5), c(50, 232, 10, C.goldLt), c(146, 232, 10, C.goldLt), box(22, 248, 152, 8, '#fff0c4')] },

  { id: id + 'swinging-sixties',
    alt: 'A girl in a very short dress with bright circles and white boots flies high on a swing, and the seat of the swing is an electric guitar. Behind her everything is grey; in front of her the world bursts into pink, orange and yellow with giant flowers, a film reel for a sun and a tiny Mini car.',
    look: 'The Swinging Sixties really swing: out of the grey 1950s into fashion, film and pop.',
    draw: () => [box(0, 0, 400, 300, '#9aa1a6'), K.house(-10, 262, 60, 90, '#7f878c', '#5d656a', '#b9c0c4'), K.house(52, 262, 56, 80, '#868e93', '#5d656a', '#b9c0c4'), box(0, 262, 200, 38, '#6b7277'), K.cloud(56, 50, .8, '#7f878c'),
      p('M150 0H400V300H110C160 240 190 170 178 110C172 70 160 40 150 0Z', '#ff5fa2'), 
      ...[['#ff8a2c', 190], ['#ffd23a', 146], ['#22b8b0', 104]].map(([col, r]) => c(350, 60, r, col)), c(350, 60, 62, '#fff3d0'),
      // film reel sun
      c(350, 60, 48, '#3a2a55'), range(5, i => { const a = i * 1.257 - 1.57; return c(350 + 28 * Math.cos(a), 60 + 28 * Math.sin(a), 11.5, '#fff3d0'); }), c(350, 60, 6, '#fff3d0'),
      // flowers and Mini
      [[240, 276, 24, '#fff3d0', '#ff5fa2'], [384, 214, 20, '#fff3d0', '#d8302a'], [176, 288, 15, '#ffd23a', '#d8302a']].map(([x, y, r, a, b]) => K.dots(range(7, i => [x + r * Math.cos(i * .9), y + r * Math.sin(i * .9)]), a, r * .95) + c(x, y, r * .6, b)),
      at(326, 284, 1.05, form('M-46-14C-48-26-44-30-34-31L-24-48H20L32-32C44-30 48-26 47-14L44-8H-44Z', '#d8302a', 'M-60-18H60V0H-60Z'), p('M-20-44H-3V-31H-28ZM3-44H17L25-31H3Z', '#cfeaf2'), box(-26, -51, 48, 5, C.white), c(43, -23, 4.500, C.goldLt), [-27, 27].map(x => c(x, -8, 10.5, C.ink) + c(x, -8, 5, '#d5d9d6'))),
      // swing
      s('M108-10L146 186M176-10L250 158', '#fff3d0', 5),
      at(196, 176, 1, at(0, 0, 1, form('M-104 6C-112-18-84-26-70-16C-58-8-52-10-44-8H74V6H-44C-52 6-58 12-66 22C-80 34-100 26-104 6Z', '#24b0d8', 'M-120 4H80V40H-120Z'), box(-44, -7, 118, 11, '#5a3420'), s(range(8, i => `M${-34 + i * 14}-6V3`).join(''), '#e8c98a', 2), form('M72-11L98-15 104-2 74 7Z', '#24b0d8', 'M70 0H110V10H70Z'), K.dots([[80, -14], [88, -15], [96, -16]], C.white, 5), box(-92, -7, 12, 12, C.white), box(-72, -7, 6, 12, C.ink), { rot: -16 })),
      // girl
      s('M200 156L252 154 304 140', C.skinDk, 16), s('M274 148L312 138', '#d9d3c4', 19), s('M314 138L324 116', '#d9d3c4', 13), s('M196 150L246 142 296 106', C.skin, 17), s('M268 126L300 103', C.white, 20), s('M302 102L304 78', C.white, 14), s('M262 131l9 12', '#ff5fa2', 4),
      F.arm([[188, 88], [206, 96], [212, 82]], '#7a2ac0', { w: 15, k: .4, pose: 'fist' }),
      form('M156 82C162 74 188 72 194 82L200 110 226 142C222 160 176 172 154 166L150 112Z', '#7a2ac0', 'M184 70H240V180H196Z'), [[172, 104, 9, '#ffd23a', '#ff5fa2'], [170, 138, 13, '#ff8a2c', '#fff3d0'], [204, 142, 10, '#22d0c0', '#7a2ac0']].map(([x, y, r, a, b]) => c(x, y, r, a) + c(x, y, r * .5, b)),
      at(172, 46, .72, K.head({ hair: 'bob', hairC: '#2a1a16' }), p('M-34-6C-36-44-16-52 4-50C22-50 36-38 34-6C24-22 8-24-14-20Z', '#2a1a16'), s('M-21-7l-6-4M21-7l6-4', C.ink, 3), c(-34, 18, 7, '#ffd23a'), c(34, 18, 7, '#ffd23a')), F.arm([[160, 90], [140, 108], [130, 98]], '#7a2ac0', { w: 15, k: .4, pose: 'fist' })] },

  { id: id + 'seventies',
    alt: 'A brown 1970s kitchen lit by candles. An old shop till spits out a bill so long that it climbs in steep steps right up to the ceiling. A big coin wobbles on its edge on top of a jelly. Through the window, strikers warm themselves at a fire with blank placards.',
    look: 'The bill shoots up (prices), the coin wobbles (the pound), and the workers are outside on strike.',
    draw: () => [box(0, 0, 400, 300, '#74702f'), K.repeat(range(24, i => [i % 6 * 80 + (Math.floor(i / 6) % 2 ? 40 : 0), Math.floor(i / 6) * 66 + 10]), p('M0-38L30 0 0 38-30 0Z', '#8f8a3a') + p('M0-22L17 0 0 22-17 0Z', '#5f5c28')),
      // window
      box(222, 110, 172, 116, '#c98a3a'), box(230, 118, 156, 100, '#1f2c44'), clip('M230 118H386V218H230Z', c(308, 214, 52, '#e8702a', 'opacity=".35"'), K.repeat([[250, 236], [282, 232], [336, 232], [366, 236]], at(0, 0, 1, s('M12-66V-112', '#c9a878', 3.5), box(-4, -114, 34, 24, '#f7ecd2'), K.person(0, 0, 82, { dress: 'coat', c: '#4a5a78', c2: '#c98a3a', hat: 'cap', hatC: '#2a2430', legs: C.ink, arms: [[[9, -74], [15, -78], [14, -86]]] }))), B.fire(309, 212, .38), box(298, 206, 22, 14, '#17131a'), s('M296 206H322', '#17131a', 4)), s('M308 118V218', '#c98a3a', 5), box(218, 222, 180, 9, '#a86a30'),
      box(0, 250, 400, 50, '#c9762c'), box(0, 250, 400, 8, '#e8a03a'),
      // the bill
      p('M88 162L92 124 120 118 124 86 152 78 158 44 190 34 198-10H248L238 58 204 70 198 104 166 114 160 146 130 154 128 170Z', '#fff9e8'), p('M92 124L120 118 124 130 118 146 96 150ZM124 86L152 78 160 90 152 108 120 118ZM158 44L190 34 200 48 194 66 152 78Z', '#d9cba8'), s('M136 108l24-8M134 122l22-7M170 68l26-9M168 82l24-8M210 18l28-4M206 34l28-5M104 138l18-4', '#a8562c', 4),
      // till
      e(94, 266, 84, 9, C.ink, 'opacity=".35"'), form('M22 264V206L40 170H148L166 206V264Z', '#8f2f2a', 'M118 160H180V270H118Z'), box(60, 150, 68, 24, '#3a1712'), box(80, 158, 56, 6, '#fff9e8'), box(14, 254, 160, 13, '#5a1a18'), K.repeat(range(12, i => [46 + i % 4 * 24 + Math.floor(i / 4) * -4, 186 + Math.floor(i / 4) * 18]), e(0, 0, 9, 6.5, C.goldDk) + e(0, -2, 8, 5.500, '#fff0c4')), box(28, 236, 132, 13, '#6b1f1c'), c(94, 242, 4, C.goldLt),
      // wobbling pound on a jelly
      form('M184 266C182 246 192 244 196 232C208 226 244 226 254 232C258 244 268 246 266 266Z', '#e0402c', 'M236 220H280V270H230Z'), s('M200 236C198 246 192 252 194 262M225 230V262M250 236C252 246 258 252 256 262', '#ff8a6a', 4), e(225, 268, 52, 5, '#fff0c4'),
      at(228, 192, 1, c(5, 2, 35, C.goldDk), c(0, 0, 35, C.gold), c(0, 0, 28, 'none', `stroke="${C.goldLt}" stroke-width="3"`), K.crown('small', 0, 13, 36, { light: C.goldDk, gold: C.goldDk, dark: '#8a5a1c' }), { rot: 20 }), s('M182 176q-8 12-2 26M274 170q10 14 4 30M172 184q-4 8 0 16', '#ffe27a', 4),
      K.candle(300, 262, 40, { w: 11 }), K.candle(364, 266, 26, { w: 12 }), c(300, 200, 26, '#ffd98a', 'opacity=".25"'), c(364, 220, 24, '#ffd98a', 'opacity=".25"')] },

  { id: id + 'eec',
    alt: 'A round blue table seen from above. Six chairs stand round it, and at the six places lie the flags of France, West Germany, Italy, Belgium, the Netherlands and Luxembourg. A hand pushes a seventh chair, with a Union flag, into the gap. Behind it is a trail of exactly sixteen footprints.',
    look: 'Six founders sit at the table. Britain pulls up the seventh chair after sixteen steps: 1957 to 1973.',
    draw: () => { const seat = c(0, 0, 25, '#8a4a26') + c(0, 0, 19, '#d98a4a') + s('M24-22Q36 0 24 22', '#5a2f1a', 9), angs = [60, 108, 156, 204, 252, 300], X = 152, Y = 150, at6 = (r, a) => [Math.round(X + r * Math.cos(a * Math.PI / 180)), Math.round(Y + r * Math.sin(a * Math.PI / 180))];
      return [box(0, 0, 400, 300, '#f0b648'), s('M0 50H400M0 100H400M0 150H400M0 200H400M0 250H400M60 0V50M200 0V50M340 0V50M130 50V100M270 50V100M60 100V150M340 100V150M130 150V200M270 200V250M60 200V250M340 200V250M130 250V300M300 250V300', '#d9962c', 3),
        c(X + 6, Y + 8, 96, '#8a5a1c', 'opacity=".4"'), K.repeat(angs.map(a => [...at6(114, a), 1, ` rotate(${a})`]), seat), c(X, Y, 92, '#2d4fa0'), c(X, Y, 92, 'none', 'stroke="#1f3878" stroke-width="7"'), c(X, Y, 30, '#4a72c8'),
        [['france'], ['v', '#17131a', '#f3c83a', '#d8302a'], ['v', '#2f8a4a', C.white, '#d0302c'], ['h', '#17131a', '#d8302a', '#f3c83a'], ['h', '#c8302a', C.white, '#24407a'], ['h', '#e0403a', C.white, '#4fb0e0']].map(([k, ...col], i) => { const [x, y] = at6(62, angs[i]); return [box(x - 22, y - 14, 44, 30, '#172a5c', 'opacity=".5"'), k === 'h' ? col.map((q, j) => box(x - 21, y - 14 + j * 9.4, 42, 9.6, q)) : (k === 'france' ? ['#2b4f94', C.white, '#d0302c'] : col).map((q, j) => box(x - 21 + j * 14, y - 14, 14.2, 28, q))]; }),
        // sixteen footprints
        K.repeat(range(16, i => { const t = i / 15 * 208, turn = t < 116, x = turn ? 262 + t : 378, y = turn ? 24 : 24 + t - 116, d = i % 2 ? 7 : -7; return [Math.round(x + (turn ? 0 : d)), Math.round(y + (turn ? d : 0)), 1.15, ` rotate(${turn ? 90 : 180})`]; }), e(0, -4, 4.4, 6, '#8a4a1c') + e(0, 5.500, 3.400, 3, '#8a4a1c')),
        // seventh chair arriving
        c(302, 158, 34, '#8a5a1c', 'opacity=".4"'), at(294, 150, 1.32, c(0, 0, 25, '#24407a'), clip('M-20 0a20 20 0 1 0 40 0a20 20 0 1 0-40 0Z', F.unionFlag(-42, -21, 84)), s('M24-22Q36 0 24 22', '#16264a', 9)),
        G.arm([[430, 246], [372, 192]], '#7a2f3f', 34, { pose: 'open', k: .95, up: true })]; } },

  { id: id + 'thatcher-reforms',
    alt: 'A giant pit-head wheel works like a pulley. On the left end of the cable a coal truck sinks down a black mine shaft. On the right end a shining glass bank tower is pulled up into the sky. A megaphone with a padlock on it lies on the ground, and a price tag hangs from the wheel.',
    look: 'Mines go down, bank towers go up. The price tag: state industries sold. The locked megaphone: legal controls on unions.',
    draw: () => [K.sky('#8fb8dc', '#fbe3d0', { steps: 5, to: 220 }), c(344, 76, 34, '#fff3d0'), 
      p('M262 214V150H286V130H306V214ZM366 214V120H392V214Z', '#8fa9c4'), K.repeat([[268, 158], [268, 172], [268, 186], [372, 130], [372, 146], [372, 162], [372, 178]], p('M0 0h5v7h-5ZM9 0h5v7h-5Z', '#dfeaf2')),
      p('M0 214H400V300H0Z', '#7a5236'), p('M0 214H400V224H0Z', '#6f9a4a'), p('M0 252C60 244 120 260 200 250C280 244 340 258 400 250V300H0Z', '#5a3a26'), p('M0 278C80 270 200 286 400 274V300H0Z', '#2a1e1c'), p('M50 214H140V300H50Z', '#120d10'), s('M50 214V300M140 214V300', '#8a6a4a', 6),
      // headframe
      s('M96 60L30 214M104 60L176 214M96 60L236 214', '#4a3a40', 10), s('M66 130H138M46 176H158M66 130L158 176M138 130L46 176', '#4a3a40', 6),
      s('M56 66V236', C.ink, 4), s('M100 18H310V88', C.ink, 4), 
      c(100, 66, 48, 'none', 'stroke="#a8322c" stroke-width="11"'), s(range(8, i => `M100 66L${100 + 44 * Math.cos(i * .785)} ${66 + 44 * Math.sin(i * .785)}`).join(''), '#a8322c', 5), c(100, 66, 10, C.goldLt), 
      // truck of coal going down
      at(95, 262, 1, p('M-32-22C-26-40-12-34-6-44C6-46 14-36 20-38C28-36 30-28 32-22Z', '#33383f'), form('M-36-24H36L28 14H-28Z', '#7f6a5a', 'M6-30H40V20H4Z'), c(-16, 18, 8, '#4a5058'), c(16, 18, 8, '#4a5058')), s('M56 236L64 238', C.ink, 4),
      // tower going up
      s('M282 100L310 86 338 100', C.ink, 4), form('M280 214V98L310 92 340 98V214Z', '#3f9fc4', 'M312 80H350V220H312Z', '#12365a', .4), s('M280 114H340M280 130H340M280 146H340M280 162H340M280 178H340M280 194H340M295 96V214M326 96V214', '#bfe8f4', 2.5), p('M284 100L304 96 284 160Z', '#ffffff', 'opacity=".5"'), p('M272 214H348V222H272Z', '#33485a'),
      s('M250 196V160M250 160l-7 10M250 160l7 10M362 108V72M362 72l-7 10M362 72l7 10', C.white, 5), s('M20 236V270M20 270l-7-10M20 270l7-10', C.white, 5),
      // price tag
      at(166, 78, 1, s('M-24-10Q-14-6-4-4', C.brownDk, 2.5), form('M-6-4L8-16H50V24H8Z', '#fff6da', 'M30-20H60V30H30Z', '#8a6a3a', .25), c(6, 3, 3.5, C.brownDk), F.flame(32, 19, 28, '#3f8fd8', '#bfe8fa'), { rot: 12 }),
      // locked megaphone
      at(214, 262, 1, form('M-30-9L26-30V26L-30 9Z', '#e8a03a', 'M-40 2H40V40H-40Z'), box(-42, -11, 14, 22, '#a8322c'), e(26, -2, 7, 28, '#fff0c4'), s('M-12 12V26H2', '#a8322c', 6), s('M22-4V-16C22-32 48-32 48-16V-4', '#8d9ca6', 7), form('M12-6H58V30H12Z', '#5d6b75', 'M38-10H70V40H38Z'), c(35, 8, 5, C.ink), box(33, 10, 4, 11, C.ink))] },

  { id: id + 'good-friday',
    alt: 'A huge painted Easter egg, half green and half orange with a white band, cracks open at sunrise and a white dove rises out of it. Two hands, one with a green sleeve and one with an orange sleeve, hold it together. In the last dark part of the sky are thirty small stars.',
    look: 'After thirty dark years, peace hatches at Easter, held up by both sides.',
    draw: () => [K.sky('#1f2550', '#f7b48a', { steps: 6, to: 250 }), K.dots(range(30, i => [(i < 15 ? 14 : 292) + i % 5 * 24, 16 + Math.floor(i / 5) % 3 * 26 + i % 2 * 9]), '#dfe3ff', 4.5), K.rays(200, 196, 26, '#ffe0a0', { opacity: .3 }), c(200, 190, 112, '#ffd98a', 'opacity=".55"'), p('M0 236C80 214 150 236 210 228C280 220 340 232 400 216V300H0Z', '#5d8f5a'), p('M0 262C90 246 180 262 260 252C320 246 360 252 400 246V300H0Z', '#3f7048'),
      // dove
      G.dove(204, 116, 1.35, { shade: '#a9bfd0' }),
      // egg
      clip('M118 176L136 160 154 178 172 156 192 178 210 156 230 178 248 158 266 178 284 162C290 200 280 286 200 288C122 286 110 212 118 176Z', box(100, 140, 100, 160, '#2f9a5a'), box(200, 140, 100, 160, '#f08a2c'), box(100, 204, 200, 32, C.white), s('M100 220l14-9 14 9 14-9 14 9 14-9 14 9 14-9 14 9 14-9 14 9 14-9 14 9 14-9 14 9', '#c9a24a', 4), K.dots([[132, 190], [156, 194], [180, 190], [146, 256], [170, 264]], '#bfe8a0', 11), K.dots([[220, 190], [244, 194], [268, 190], [228, 264], [254, 256]], '#ffe27a', 11), p('M230 140H310V300H200C250 260 260 200 230 140Z', C.ink, 'opacity=".16"')), s('M118 176L136 160 154 178 172 156 192 178 210 156 230 178 248 158 266 178 284 162', '#fff6e0', 5),
      p('M326 150l20-10 8 18-18 6ZM352 176l12 4-4 13-11-5Z', '#f08a2c'), p('M66 152l18-10 10 16-16 8ZM96 136l12-6 4 13-9 3Z', '#2f9a5a'),
      // hands
      G.arm([[-20, 300], [78, 262]], '#2f8a4a', 44, { pose: 'open', k: 1.35, turn: 4 }), G.arm([[420, 300], [322, 262]], '#e87a22', 44, { pose: 'open', k: 1.35, up: true, turn: -4, skin: C.skin2, dk: C.skin2Dk })] },

  { id: id + 'brexit',
    alt: 'A snowy harbour on a winter night. A ship with a Union flag on its hull sails away; its sail is a ballot paper with two boxes, one of them crossed. Behind it on the quay stands a ring of twelve gold stars, and the mooring rope has just been untied.',
    look: 'The vote is the sail: the ship unties from the ring of stars and leaves, on a January night.',
    draw: () => [K.sky('#1f3a5f', '#c79ab8', { steps: 6, to: 200 }), c(344, 44, 20, '#fff6da'), box(0, 192, 400, 108, '#24507a'), K.foam([[180, 212, 60], [330, 226, 50], [150, 286, 60], [360, 280, 40]], '#8fb8d8', 3.5), s('M330 200h30M336 208h18', '#fff6da', 4),
      // quay with the ring of stars
      p('M0 222H118V300H0Z', '#6b5a68'), s('M0 244H118M0 268H118M40 222V244M84 244V268M30 268V300M70 222V244', '#4a3c4c', 3), p('M0 216C20 208 100 208 122 216V228C108 234 96 224 84 230C66 236 40 222 24 230L0 226Z', C.white), box(68, 184, 8, 32, '#4a3c4c'), c(72, 118, 70, '#2d4fa0'), c(72, 118, 70, 'none', 'stroke="#1a3070" stroke-width="5"'), range(12, i => F.star(72 + 50 * Math.cos(i * Math.PI / 6 - Math.PI / 2), 118 + 50 * Math.sin(i * Math.PI / 6 - Math.PI / 2), 10.5, '#ffd23a')),
      form('M98 218V200H92V192H114V200H108V218Z', '#33303c', 'M104 180H120V220H104Z'), s('M104 206C122 216 128 236 134 256', '#e8c98a', 5), s('M160 246C150 254 146 262 148 272', '#e8c98a', 5),
      // ship
      s('M262 214V30', '#5a3420', 8), s('M262 34L352 206M262 34L176 200', '#5a3420', 2.5), form('M196 58Q262 44 328 58Q346 120 330 186Q262 172 194 186Q206 120 196 58Z', '#fffaf0', 'M296 40H360V200H290Q312 120 296 40Z', '#5d6b80', .25), s('M190 58Q262 42 334 58', '#5a3420', 6),
      s('M222 82H250V110H222ZM222 130H250V158H222Z', '#24304a', 5), s('M266 96H306M266 144H306', '#a9a596', 7), s('M227 135L245 153M245 135L227 153', '#24304a', 6),
      clip('M160 208H372C368 240 350 262 330 270H198C176 260 164 236 160 208Z', at(158, 186, 1, F.unionFlag(0, 0, 216)), p('M158 250H380V280H158Z', C.ink, 'opacity=".25"')), s('M156 208H376', '#5a3420', 8), p('M262 30V16L292 23Z', '#d0302c'),
      p('M140 270C170 258 200 276 230 266C260 258 290 274 320 266C350 258 380 272 400 264V300H140Z', '#24507a'), s('M150 270C176 260 200 276 230 266C260 258 290 274 320 266C346 258 372 270 396 266', C.white, 4),
      K.dots([[140, 40], [150, 18], [180, 60], [150, 100], [140, 150], [230, 20], [310, 24], [372, 90], [356, 140], [386, 176], [166, 188]], C.white, 5)] },
];
