// Artists (contrast "artists"). Works by painters dead 70 years or more are echoed; Moore, Petts, Freud and Hockney only by subject and medium.
import * as K from '../kit.mjs';
import { limb } from '../props/sports.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const A = 'arts.';
/** Gold picture frame round x, y, w, h (the opening). */
const frame = (x, y, w, h, t = 14) => p(`M${x - t} ${y - t}H${x + w + t}V${y + h + t}H${x - t}ZM${x} ${y}V${y + h}H${x + w}V${y}Z`, C.gold, 'fill-rule="evenodd"') + p(`M${x + w} ${y - t * .4}H${x + w + t}V${y + h + t}H${x - t}L${x} ${y + h}H${x + w}Z`, C.goldDk) + s(`M${x - t * .5} ${y + h + t * .5}V${y - t * .5}H${x + w + t * .5}`, C.goldLt, 3);

export default [
  { id: A + 'art-foreign', cue: 'Saints whitewashed, kings painted', quiz: true,
    alt: 'A wide brush paints white over a golden-haloed saint on a church wall. In front, on an easel, stands a bright new portrait of a very broad king in red and gold.',
    look: 'The saint on the church wall vanishes under whitewash; on the easel stands Holbein’s wide Henry VIII.',
    draw: () => [box(0, 0, 400, 300, '#cfc4ae'), box(0, 250, 400, 50, '#8a7b66'), s('M0 268H400M60 250L30 300M160 250L150 300M260 250L270 300M360 250L390 300', '#6f6250', 2.500),
      p(K.arch(18, 18, 168, 226), '#a89b82'), clip(K.arch(28, 28, 148, 216), box(20, 20, 170, 230, '#2f5f8f'), box(20, 200, 170, 50, '#8c5a3a'), K.dots([[46, 100], [150, 80], [54, 150], [156, 130], [60, 70]], C.goldLt, 5), c(102, 96, 38, C.gold), c(102, 96, 31, C.goldLt),
        form('M102 122C74 124 62 142 58 176L48 250H156L146 176C142 142 130 124 102 122Z', '#a93527', 'M108 110H170V260H116Z'), at(102, 98, .5, K.head({ hair: 'long', long: .5, hairC: '#6b4027', beard: 'full', eyes: 'down' })), s('M78 176L98 156M126 176L106 156', C.skin, 9),
        // whitewash
        p('M20 20H190V250H128C116 226 134 212 122 190S136 160 120 146 108 122 116 108 100 88 104 72 88 62 78 58 40 60 20 54Z', '#f7f3e8'), s('M116 108V126M124 190V222M60 58V76M88 60V70', '#f7f3e8', 9)),
      at(150, 128, 1, form('M-34-14H34V12H-34Z', '#f7f3e8', 'M-40 0H40V20H-40Z'), form('M-32-34H32V-10H-32Z', '#7a4a2b', 'M4-40H40V0H4Z'), s('M0-34V-80', '#7a4a2b', 10), { rot: 40 }),
      // easel and portrait
      s('M262 24L222 296M330 24L374 296M298 230V296', '#5a3322', 9), box(214, 236, 168, 10, '#5a3322'),
      box(236, 52, 124, 178, '#1f5a52'), clip('M236 52h124v178h-124Z', p('M298 88C262 88 240 104 238 130L246 178 262 180 252 232H344L334 180 350 178 358 130C356 104 334 88 298 88Z', '#8c2a24'), p('M280 92H316L330 160H266Z', C.gold), p('M298 92H316L330 160H298Z', C.goldDk), p('M268 158H328L336 196H260Z', '#c4392b'), s('M250 150L262 168 276 164M346 150L334 168 320 164', C.gold, 13), p('M276 90L262 110 268 196 254 200 248 116ZM320 90L334 110 328 196 342 200 348 116Z', '#f0dcb0'), s('M282 200L272 232M314 200L324 232', C.white, 18), s('M282 98Q298 112 314 98', C.goldLt, 5), at(298, 80, .46, K.head({ hairC: '#a8602e', beard: 'square', hat: 'flat', hatC: '#1c1a22', neck: false })), p('M284 58C296 46 316 50 322 58C310 54 298 58 290 64Z', C.white)),
      frame(236, 52, 124, 178, 11)] },

  { id: A + 'gainsborough', cue: 'Rich couple, own land', quiz: true,
    alt: 'A lady in an enormous pale blue silk dress sits on a green bench under an oak; a gentleman with a gun and a dog leans beside her. Golden cornfields and sheaves stretch away on the right.',
    look: 'His famous Mr and Mrs Andrews: portraits outdoors, with all their gains spread out behind them.',
    draw: () => [K.sky('#9db4bf', '#e9e2c4', { to: 150 }), K.cloud(300, 46, 1.300, '#f3efe0'), K.cloud(380, 84, 1, '#dfe0d6'), K.cloud(40, 60, 1, '#c3ced0'),
      p('M0 130C100 112 180 130 250 116C310 106 360 118 400 112V200H0Z', '#7d9a68'), range(6, i => c(230 + i * 32, 124 - (i % 2) * 6, 13, '#56774f')), p('M150 168C240 136 330 132 400 130V240H150Z', '#e6b84a'), p('M200 176L400 142V152L210 190ZM200 204L400 166V178L214 216Z', '#c9952f'), p('M0 186C120 170 250 200 400 210V300H0Z', '#6d8748'), p('M0 236C120 220 260 250 400 246V300H0Z', '#4f6a3a'),
      K.repeat([[300, 226, 1.200], [346, 214, 1], [382, 232, 1.250], [326, 190, .7], [372, 184, .7]], form('M-14 0C-8-14-6-20-16-38C-4-34 4-34 16-38C6-20 8-14 14 0Z', '#f0c95c', 'M2-40H20V4H2Z', '#8a5a1c', .4) + s('M-8-17H8', '#a87420', 4)),
      // oak
      form('M88 262C100 200 92 150 74 96L96 88 112 124 128 78 146 84C130 140 134 210 152 262Z', '#5a3f2a', 'M116 60H170V270H124Z'), form('M-10-10H220C240 20 224 62 196 62C184 88 150 92 134 76C110 100 72 98 60 80C36 96 0 86-10 66Z', '#4a6b3a', 'M-10 50C60 70 120 40 180 40L240-10V100H-10Z'), s('M20 34q12-10 24 0M70 48q12-10 24 0M130 30q12-10 24 0M176 40q10-8 20 0M100 16q12-10 24 0', '#7d9a55', 4),
      // bench
      s('M128 208C170 196 250 196 292 210M130 236H296M138 236V272M286 236V274M156 206V236M184 202V236M212 201V236M240 202V236M268 205V236', '#38553c', 5),
      // lady
      form('M206 178C170 184 134 210 116 246C112 262 130 276 160 280H262C296 278 312 264 306 248C290 212 252 184 222 178Z', '#9cc7dc', 'M220 170H320V290H240C262 250 250 210 220 170Z', '#2f5f8f', .45), s('M200 192C176 212 160 240 154 270M212 194C206 220 206 250 208 276M224 192C244 214 256 240 262 270', '#d9eef4', 4), p('M178 282h16l-4 8h-16ZM210 284h16l2 8h-18Z', C.rose),
      form('M196 140H232L224 184H204Z', '#7fb2cc', 'M216 130H240V190H214Z', '#2f5f8f', .45), p('M202 138L214 156 226 138Z', C.skin), limb([200, 146], [186, 172], 8, 7, '#9cc7dc'), limb([186, 172], [212, 188], 6, 4.500, C.skin, C.skinDk), limb([230, 146], [244, 172], 8, 7, '#7fb2cc'), limb([244, 172], [220, 188], 6, 4.500, C.skin, C.skinDk),
      at(214, 116, .48, K.head({ hair: 'parted', hairC: '#5b3a26' })), p('M184 104C190 82 240 82 246 104C230 112 200 112 184 104Z', '#f3dfa6'), p('M184 104C200 112 230 112 246 104L244 109C228 117 200 117 186 109Z', '#c9a24e'), c(214, 88, 4, C.rose),
      // gentleman
      p('M84 214H102L98 278H84ZM106 214H124L128 276H112Z', C.white), p('M80 272H100V288H74C74 280 76 278 80 276ZM110 272H128L140 286H110Z', C.ink), form('M88 138C72 140 66 156 68 176L64 232H134L132 176C134 154 126 140 112 138Z', '#efe3c6', 'M104 130H140V240H108Z', '#7a5a2c', .45), s('M100 146V226', '#c2a468', 3),
      limb([76, 154], [60, 184], 9, 8, '#efe3c6'), limb([60, 184], [78, 206], 8, 6, '#efe3c6'), limb([126, 154], [140, 182], 9, 7, '#d6c49c'), limb([140, 182], [150, 200], 7, 5, '#d6c49c'), c(80, 208, 6, C.skin), c(151, 203, 6, C.skin), s('M56 176L112 246', C.ink, 4), s('M56 176L74 198', '#7a4a2b', 7),
      at(100, 114, .46, K.head({ hair: 'powdered', hairC: '#d9d4c6' })), p('M68 104C76 80 124 80 132 104C116 96 84 96 68 104Z', C.ink), s('M70 102C84 94 116 94 130 102', C.gold, 2.500),
      at(46, 286, 1, form('M-16-34C-12-44 6-46 12-34L20-10V0H12L8-14H-8L-12 0H-20Z', '#f3ead6', 'M0-50H30V4H0Z'), p('M8-34L10-56 26-50 36-44 26-38Z', '#f3ead6'), p('M8-52C0-50 0-38 6-36L14-48Z', '#b5723a'), c(22, -49, 1.800, C.ink), s('M-18-10C-30-14-34-26-30-34', '#f3ead6', 4))] },

  { id: A + 'allan', cue: 'Tracing a shadow', quiz: true,
    alt: 'By the light of one oil lamp a young woman in a white classical dress leans over to trace the outline of a young man’s shadow on the wall.',
    look: 'The Origin of Painting: in the old story, the first picture ever was a shadow traced on a wall.',
    draw: () => [box(0, 0, 400, 300, '#5a2f1c'), c(100, 170, 250, '#8a4a22'), c(100, 170, 190, '#c27a33'), c(100, 170, 130, '#e3a54d'), box(0, 262, 400, 38, '#3a1d14'),
      // his shadow on the wall, traced
      at(312, 116, 1.750, p('M-10-47C10-48 21-38 22-24L21-13 34 7C35 11 27 11 25 13L28 19 25 22 27 27 23 31C27 39 22 46 12 47C4 47-4 43-10 38L-8 62C14 66 24 74 30 84H-66C-60 72-52 66-38 62L-36 30C-52 10-52-46-10-47Z', '#2c150e', 'opacity=".78"')), s('M296 34C330 32 350 50 350 76L349 94 371 128C373 134 360 136 356 138L361 149', C.white, 5),
      // lamp
      at(-24, 0, 1, p('M34 262H82L74 252H64V206H52V252H42Z', '#7a4a1c'), form('M24 206C26 188 50 184 66 190L100 186C96 200 84 208 70 208H34Z', C.gold, 'M20 200H110V220H20Z', C.goldDk, .6), at(101, 186, 1, p('M0-40C14-20 8-4 0 0C-8-4-12-20 0-40Z', C.goldLt), p('M0-24C7-12 4-3 0-1C-5-3-6-12 0-24Z', C.orange))),
      // young man, side on, seated between lamp and wall
      form('M178 178C160 182 150 200 150 226V262H262L250 240C262 224 246 186 226 178Z', '#2f5f6e', 'M130 160H186C196 200 176 230 190 270H130Z', C.goldLt, .12), form('M150 236H258C272 240 272 262 262 264H146Z', '#24485a', 'M140 252H280V270H140Z'),
      at(204, 142, .66, K.profile({ skin: '#e2a878' }), p('M-34 14C-52-16-40-55-8-55C14-55 26-44 23-30C12-34 4-32-2-24L-8-8-16-8C-20 0-18 8-22 18Z', '#4a2c1c')), s('M184 116Q204 102 220 118', C.gold, 4),
      // young woman, leaning over him, arm out to the wall
      form('M132 96C112 100 104 118 104 142L84 262H150C158 220 172 180 168 140C168 112 156 98 144 96Z', '#f3e4c4', 'M146 90H190V270H138C150 200 156 150 146 90Z', '#a8623a', .4), s('M120 136C112 180 104 220 100 258M136 150C132 190 124 230 120 258', '#d9b98a', 3), s('M106 140Q136 150 166 136', C.gold, 5),
      limb([154, 108], [210, 82], 11, 8, '#e9b083', '#b0683c', { shade: .4 }), limb([210, 82], [270, 46], 8, 5.500, '#e9b083', '#b0683c', { shade: .4 }), at(270, 46, .48, K.hand('open', { skin: '#e9b083', dk: '#b0683c' }), { rot: -24 }), s('M286 30L300 38', C.ink, 5),
      at(144, 70, .54, K.profile({ skin: '#e9b083', dk: '#b0683c' }), c(-44, -26, 14, '#8a4a1c'), p('M-32 8C-50-18-40-55-8-55C14-55 26-44 23-28C10-34 0-30-6-16L-14-6-24 8Z', '#8a4a1c'), s('M-40-10Q-20-40 16-42', C.white, 5)), p('M124 102L126 90 142 96 148 106Z', '#b0683c')] },

  { id: A + 'turner', cue: 'Storm dissolving into light', quiz: true,
    alt: 'A tiny dark steamboat is caught in a whirlpool of storm, spray and blazing yellow light that swirls round and fills the whole picture.',
    look: 'Sea, storm and sky turned into one whirl of yellow light: Turner turned landscape into great art.',
    draw: () => { const swirl = (r0, r1, a0, a1, w, x = 214, y = 128) => { const pts = range(13, i => { const t = i / 12, a = (a0 + (a1 - a0) * t) * Math.PI / 180, r = r0 + (r1 - r0) * t; return [x + r * 1.350 * Math.cos(a), y + r * .92 * Math.sin(a)]; }), q = range(13, i => { const t = i / 12, a = (a0 + (a1 - a0) * t) * Math.PI / 180, r = r0 + (r1 - r0) * t + w * Math.sin(t * Math.PI); return [x + r * 1.350 * Math.cos(a), y + r * .92 * Math.sin(a)]; }).reverse(); return curve([...pts, ...q]) + 'Z'; };
      return [box(0, 0, 400, 300, '#33454f'), p(swirl(150, 210, 150, 420, 90), '#56686b'), p(swirl(130, 190, -40, 230, 60), '#7d8272'), p(swirl(110, 150, 60, 350, 60), '#b08a4a'), e(214, 128, 176, 118, '#d9973a'), p(swirl(94, 130, 200, 470, 46), '#7a5a3a'), e(214, 126, 138, 92, '#eeb63e'), p(swirl(70, 104, 20, 280, 34), '#c96f2c'), p(swirl(60, 90, 170, 420, 30), '#f6d15e'), e(214, 122, 86, 58, '#f9df83'), e(218, 116, 52, 34, '#fff5cf'), p(swirl(40, 74, -60, 160, 16), '#fff5cf'), p(swirl(96, 120, 100, 230, 14), '#f6d9a0'), p(swirl(150, 176, -30, 60, 20), '#c9b382'), p(swirl(130, 168, 190, 260, 18), '#9aa39a'),
        // sea
        p('M0 240C50 196 96 236 140 222C180 208 220 238 262 220C310 200 350 226 400 190V300H0Z', '#2c4a50'), p('M0 262C70 230 120 262 180 246C240 232 300 262 400 226V300H0Z', '#1d343c'), p('M108 230C150 206 200 224 230 226C200 236 150 236 108 230ZM250 236C290 214 340 222 376 204C356 232 300 244 250 236Z', '#eef0dc', 'opacity=".8"'), s('M150 262C190 252 220 262 260 254M30 280C70 266 110 278 150 270M280 270C320 262 350 262 388 248', '#7f9a94', 3.500), p('M196 210C206 190 224 190 232 210ZM196 214h36l-4 8h-28Z', C.goldLt, 'opacity=".8"'),
        // steamer
        at(168, 218, 1, form('M-58-22L-46-24 40-18 56-26C52-6 42 4 28 8H-36C-50 2-56-8-58-22Z', '#14161c', 'M-60-6H60V10H-60Z', '#000000', .5), p('M-12-24V-62H2V-24Z', '#14161c'), p('M-14-64H4V-58H-14Z', C.red), s('M-34-24V-80M26-22V-74M-34-78L-60-24M26-72L54-26M-34-80L26-74', '#14161c', 3), c(4, -8, 17, '#2a2426'), s('M4-24V8M-12-8H20M-7-19L15 3M15-19L-7 3', '#6b4a32', 2.500), s('M-6-68C-20-88 14-100-4-124C-26-140-50-128-70-146', '#1d1a20', 13, 'opacity=".8"'), { rot: -9 }),
        p('M96 236C130 220 150 236 180 230C210 226 230 240 256 232C220 250 130 254 96 236Z', '#eef0dc')]; } },

  { id: A + 'constable', cue: 'Hay cart, Dedham Vale', quiz: true,
    alt: 'A wooden cart pulled by two horses stands in a shallow river beside a white cottage with a red roof. Big leafy trees and huge white clouds fill the calm summer sky; a small dog watches from the bank.',
    look: 'His famous Hay Wain: the constable on a quiet country beat, all river, trees and clouds.',
    draw: () => [K.sky('#7fa9c4', '#dbe7e2', { to: 170 }), K.cloud(290, 56, 1.900, '#f7f6ee'), K.cloud(220, 100, 1.300, '#e6ebe8'), K.cloud(372, 110, 1.200, '#f7f6ee'), K.cloud(250, 36, 1, '#c3cfd2'),
      p('M180 164C250 150 330 156 400 148V210H180Z', '#c9bd62'), p('M180 176C260 164 330 172 400 164V210H180Z', '#93a350'), range(5, i => c(300 + i * 24, 156 - (i % 2) * 4, 9, '#5f7f48')),
      // trees and cottage
      form('M-10 60C10 20 50 6 76 30C104 4 150 20 152 56C186 58 196 100 170 118C172 150 130 160 110 148C90 170 40 170 20 150L-10 160Z', '#3f6238', 'M-10 110C50 130 90 90 140 90L200 60V180H-10Z', '#152a1c', .35), form('M150 90C160 66 196 66 204 88C228 92 230 124 210 134C206 156 170 158 158 140C140 130 138 104 150 90Z', '#55793f', 'M150 130C180 130 200 110 230 90V170H150Z', '#152a1c', .3), s('M184 150V196', '#4a3322', 7), s('M30 60q12-10 24 0M90 44q12-10 24 0M120 90q12-10 24 0M60 100q12-10 24 0M170 96q10-8 20 0', '#7d9a55', 4),
      form('M14 132H112V206H14Z', '#f3ead6', 'M66 130H120V210H70Z', '#6a5a4a', .3), p('M4 136L26 96H100L122 136Z', '#a4482f'), p('M66 96H100L122 136H72Z', '#7d3222'), box(78, 78, 14, 26, '#7d4a36'), p('M28 150h16v16h-16ZM84 150h16v16h-16ZM56 162h16v44h-16Z', '#4a3a30'),
      p('M0 200C80 192 200 206 400 190V300H0Z', '#7f9fa4'), p('M0 206C100 196 150 210 230 206C180 224 80 232 0 230Z', '#5f7a52'), p('M230 206C300 196 360 200 400 192V212C350 212 280 218 230 206Z', '#c9b06a'), p('M0 236C120 228 260 240 400 226V300H0Z', '#9cb8b6'), K.foam([[250, 226, 60], [330, 240, 50], [20, 246, 40], [170, 280, 80], [300, 276, 60]], C.white, 3, .7),
      p('M0 262C40 254 90 262 120 278C126 290 110 300 100 300H0Z', '#8a6a3a'), p('M0 262C40 254 90 262 120 278C80 272 40 274 0 280Z', '#7d9a45'),
      at(70, 272, .9, p('M-16-14C-10-20 8-20 14-24L18-34 28-30 36-24 26-20 18-10 14 2H10L8-8H-8L-14 2H-18L-16-8C-24-10-28-18-30-26C-24-20-20-16-16-14Z', '#f3ead6'), p('M-6-19C0-20 8-20 14-24L12-10H-4ZM18-34L14-24 20-22Z', '#6b4027')),
      // the cart
      p('M150 262C200 254 330 258 380 262C330 274 200 276 150 262Z', '#5f7f84', 'opacity=".7"'),
      K.repeat([[318, 254], [352, 250, .96]], [form('M-30-44C-20-52 8-48 16-52L28-74 46-64 52-52 42-50 32-44 24-22 22 4H15L12-20H-14L-18 4H-25L-24-20C-32-26-34-38-30-44Z', '#4a2e20', 'M-40-34H60V10H-40Z'), p('M16-50L28-76 32-74 24-46Z', '#1d1410'), p('M10-50L22-54 28-36 18-30Z', '#b93a2c'), s('M-31-42C-38-34-36-26-37-18', '#1d1410', 5)]),
      s('M250 222L330 220', '#6b4027', 5), form('M160 196L268 190 260 222H176Z', '#9a6a3a', 'M150 210H280V230H150Z'), s('M164 204L266 199M170 213L263 210M184 196L188 222M208 194L210 222M232 193L233 222', '#5a3a20', 3),
      K.person(196, 222, 52, { dress: 'suit', c: C.white, c2: C.white, hat: 'wide', hatC: '#6b4027', legs: '#6b4027', arms: [[[8, -74], [26, -62]]] }), K.person(236, 218, 48, { dress: 'suit', c: '#b93a2c', c2: C.white, hat: 'wide', hatC: '#c9a24e' }),
      [192, 252].map(x => c(x, 242, 25, 'none', 'stroke="#4a2e1c" stroke-width="6"') + s(range(6, i => { const a = i * Math.PI / 3; return `M${x} 242L${x + 23 * Math.cos(a)} ${242 + 23 * Math.sin(a)}`; }).join(''), '#8a5a30', 3.500) + c(x, 242, 5, '#4a2e1c')), p('M150 258C190 250 230 262 280 254C300 252 310 262 290 266C250 274 180 276 150 258Z', '#9cb8b6', 'opacity=".9"')] },

  { id: A + 'pre-raphaelites', cue: 'Ophelia among flowers', quiz: true,
    alt: 'A pale young woman with long red hair floats on her back in a dark green stream, hands open, her silver dress spreading. Bright, sharply drawn flowers lie all round her.',
    look: 'Ophelia by Millais: a scene from Shakespeare, with every petal sharp and bright.',
    draw: () => [box(0, 0, 400, 300, '#1c3b2e'), p('M0 0H400V74C340 96 290 70 230 86C160 104 80 74 0 96Z', '#3f7040'), p('M0 0H400V40C330 62 270 34 200 50C130 64 70 40 0 56Z', '#5c8f45'), s(range(18, i => `M${8 + i * 23} ${100 - (i % 3) * 6}q${i % 2 ? 8 : -8}-30 ${i % 2 ? 16 : -12}-${50 + (i % 4) * 8}`).join(''), '#8fb84f', 4.500), s('M400 30C330 30 280 50 230 40C200 34 180 44 160 60M300 42C310 60 320 70 316 92', '#5a3f2a', 9),
      s('M0 130H60M320 118H400M0 262H90M280 276H400M130 112H200M150 288H230', '#4f7f5c', 3.500),
      // hair and dress in the water
      p('M44 150C20 140 6 166 24 184C10 200 30 224 56 214C70 232 110 226 120 206L130 160C110 136 70 132 44 150Z', '#a8481f'), s('M30 168C50 160 70 166 84 176M28 196C50 200 70 196 88 190M56 212C70 210 90 206 100 200', '#d9743a', 4),
      form('M130 158C170 140 210 156 244 150C290 140 340 150 384 168C396 184 380 206 352 210C310 226 260 216 220 222C184 226 150 218 128 204Z', '#c9cfc0', 'M120 188C200 200 300 190 400 180V240H120Z', '#3f5a4a', .5), s('M180 160C220 172 260 166 300 158M200 210C250 200 300 206 350 192M160 180C200 186 230 184 260 180', '#f3f1dc', 4), K.dots([[190, 178], [214, 196], [246, 172], [270, 200], [300, 176], [326, 190]], C.gold, 6),
      // face up, tilted back
      at(92, 178, .86, K.head({ skin: '#f7dcc4', dk: '#d8a88a', hair: 'parted', hairC: '#a8481f', eyes: 'down', lips: '#cf5f6a' }), { rot: -78 }),
      limb([152, 164], [172, 128], 9, 7, '#c9cfc0'), limb([172, 128], [196, 122], 6, 5, '#f7dcc4', '#d8a88a'), at(196, 122, .5, K.hand('open', { skin: '#f7dcc4', dk: '#d8a88a' }), { rot: -24 }), limb([152, 206], [178, 236], 9, 7, '#c9cfc0'), limb([178, 236], [204, 238], 6, 5, '#f7dcc4', '#d8a88a'), at(204, 238, .5, K.hand('open', { skin: '#f7dcc4', dk: '#d8a88a' }), { rot: 6 }),
      // flowers
      K.rose(236, 146, 15, '#e0343a', '#3f7040'), K.rose(262, 236, 15, '#e9789a', '#3f7040'), K.rose(140, 250, 13, '#f4c22b', '#3f7040'), K.rose(322, 244, 13, '#8a5fc0', '#3f7040'), K.rose(30, 244, 14, '#f7f3e8', '#3f7040'), K.rose(356, 140, 12, '#e0343a', '#3f7040'), 
      K.repeat([[290, 130], [120, 118, .9], [380, 224, 1.100], [76, 252, .9], [222, 270], [184, 262, .8]], [K.dots([[0, -7], [7, -2], [4, 6], [-4, 6], [-7, -2]], '#7fc4ef', 8), c(0, 0, 3.500, C.goldLt)]), K.repeat([[24, 60], [90, 30], [340, 70], [380, 36]], [K.dots([[0, -6], [6, 0], [0, 6], [-6, 0]], C.white, 8), c(0, 0, 3, C.gold)])] },

  { id: A + 'lavery', cue: 'Painted the Royal Family', quiz: true,
    alt: 'Seen from behind, a painter in a smock with a palette full of colours stands at a canvas taller than he is, painting a crowned king, a queen and their children in a palace room under a chandelier. A small travelling bag with a green shamrock is by his feet.',
    look: 'Belfast boy in the palace: his bag still has a shamrock on it, and the whole Royal Family is on his canvas.',
    draw: () => [box(0, 0, 400, 300, '#e3d3b4'), range(4, i => p(`M${8 + i * 100} 20h84v190h-84Z`, '#efe3c8')), s(range(4, i => `M${14 + i * 100} 26h72v178h-72Z`).join(''), '#c9a24e', 3), box(0, 222, 400, 78, '#a33a3a'), p('M0 222H400V230H0Z', '#c9a24e'), 
      s('M46 0V40M20 62C24 84 68 84 72 62M46 40V80M8 56C14 98 78 98 84 56', C.gold, 4), K.repeat([[8, 54], [20, 60], [46, 44], [72, 60], [84, 54]], [box(-3, -10, 6, 12, C.white), p('M0-24C6-16 3-11 0-11C-4-11-5-16 0-24Z', C.orange)]),
      s('M120 298L150 20M376 298L350 20', '#6b4027', 9),
      // canvas
      box(112, 30, 276, 194, C.ink, 'opacity=".25"'), box(106, 24, 276, 194, C.white), clip('M112 30H376V212H112Z', box(112, 30, 264, 182, '#3d5f8c'), p('M112 30H180C190 90 170 150 130 212H112ZM376 30H320C314 90 340 150 366 212H376Z', '#7a2434'), box(112, 180, 264, 40, '#5f7f9c'),
        K.person(218, 206, 150, { dress: 'coat', c: '#1b2340', c2: '#b93a2c', hair: '#6b4027', hat: 'arched', legs: C.ink }), K.person(280, 206, 138, { dress: 'gown', c: '#f3ead6', c2: '#b9d3e2', hair: '#a8703a', hat: 'coronet' }), K.person(334, 208, 92, { dress: 'gown', c: '#f0b8c4', c2: C.white, hair: '#c9984a', long: true }), K.person(166, 208, 90, { dress: 'suit', c: '#2c4a6e', c2: C.white, hair: '#8a5a33' }), s('M206 90L228 122', C.gold, 5), p('M352 150h40v80h-50Z', C.white, 'opacity=".0"')),
      box(100, 218, 288, 12, '#6b4027'),
      // painter from behind
      e(100, 292, 60, 8, C.ink, 'opacity=".3"'), p('M76 240H98V292H70ZM104 240H124L130 292H106Z', '#2f3440'), form('M98 128C68 130 56 150 56 182L50 262H146L142 182C142 150 128 130 98 128Z', '#5f8f7f', 'M106 120H160V270H112Z'), s('M98 146V258', '#3f6b5f', 3),
      limb([134, 150], [166, 164], 15, 12, '#5f8f7f'), limb([166, 164], [186, 126], 12, 8, '#4f7d6e'), at(186, 126, .5, K.hand('grip'), { rot: -62 }), s('M184 128L214 84', '#c99a62', 4.500), p('M210 90L222 70 220 90Z', C.red),
      limb([64, 154], [36, 186], 15, 12, '#5f8f7f'), limb([36, 186], [30, 214], 11, 8, '#5f8f7f'), form('M-2 208C-6 184 30 172 52 190C68 204 54 236 28 238C8 238 2 226-2 208Z', '#d9a45c', 'M-10 222C20 230 50 220 70 196V250H-10Z'), K.dots([[14, 200]], C.red, 13), K.dots([[32, 192]], C.goldLt, 13), K.dots([[48, 202]], C.blue, 13), K.dots([[44, 220]], C.white, 12), K.dots([[12, 218]], C.green, 12), c(28, 214, 7, C.skin),
      box(88, 108, 20, 26, C.skinDk), at(98, 92, .56, p('M-34-6C-38-60 38-60 34-6C34 24 24 44 0 44C-24 44-34 24-34-6Z', '#8c8478'), p('M4-46C34-46 36-20 33 4C30 26 20 40 4 44Z', '#6b645a'), e(-35, 2, 6, 10, C.skin), e(35, 2, 6, 10, C.skinDk)),
      // bag with shamrock
      form('M170 244H232V290H170Z', '#8a5a33', 'M204 240H240V294H204Z'), s('M188 244V234H214V244', '#5a3322', 5), p('M200 270l-4 14h7l-2-14Z', '#a9dca0'), c(194, 266, 7, '#a9dca0'), c(208, 266, 7, '#a9dca0'), c(201, 256, 7, '#a9dca0')] },

  { id: A + 'moore', cue: 'Bronze with holes', quiz: true,
    alt: 'A colossal smooth bronze shape, half reclining body and half hill, lies on green grass. It has two big holes; a child climbs through one and a sheep looks through the other.',
    look: 'More bronze, please: a giant lying figure with holes big enough to climb through.',
    draw: () => [K.sky('#f1d8b8', '#f8eedb', { to: 200 }), K.cloud(70, 60, 1, C.white), K.cloud(340, 44, .8, C.white), p('M0 190C80 160 160 180 240 168C300 158 360 170 400 160V300H0Z', '#8fb068'), K.oak(24, 186, .5, '#6b8f4f'), K.oak(380, 172, .55, '#6b8f4f'), p('M0 226C100 206 280 212 400 222V300H0Z', '#5f9448'), e(204, 266, 180, 16, '#3a6432'),
      // the bronze: head end left, knees right
      form('M44 262C30 226 42 180 70 158C60 140 62 110 82 100C104 92 122 108 120 132C118 144 122 150 134 156C160 168 176 182 200 180C228 176 236 130 262 108C288 88 318 104 330 136C344 176 372 214 366 250C364 264 350 268 330 266C300 262 260 270 220 268C160 266 90 276 44 262ZM92 238C112 246 134 236 138 216C140 198 122 186 104 194C86 202 78 230 92 238ZM270 232C290 240 316 236 318 212C318 186 300 156 284 156C266 160 252 218 270 232Z', '#9a6a35', ['M30 250C120 262 240 246 380 240V280H30ZM200 180C228 176 240 140 262 108L300 96 340 140 370 230 340 260C350 200 320 130 288 124C262 130 250 200 210 214 170 216 140 190 120 170Z', 'M104 194C124 184 146 200 138 222C134 238 112 246 92 238L98 250C130 252 154 230 152 206C148 180 122 178 104 194Z'], '#3a2414', .45),
      s('M58 218C58 194 70 176 88 166M80 124C82 114 90 110 98 112M150 178C166 188 184 194 202 192M252 156C258 138 266 126 276 120', '#e9b66a', 7), s('M56 238C54 232 54 228 55 222M330 168C338 184 346 200 350 216', '#7fae98', 5),
      // sheep through the left hole
      at(116, 236, .8, K.repeat([[-14, -22], [2, -27], [16, -20], [-4, -12], [12, -10], [-18, -10]], c(0, 0, 11, '#f7f3e8')), p('M18-28C28-34 40-26 38-14C34-6 24-8 20-14Z', '#2f2a28'), c(31, -21, 2, C.white), s('M-10-2V6M10-2V6', '#2f2a28', 4)),
      // child climbing through the right hole
      limb([284, 208], [268, 238], 7, 5, '#24507c'), limb([268, 238], [262, 258], 5, 4, C.skin, C.skinDk), limb([292, 208], [310, 224], 7, 5, '#24507c'), limb([310, 224], [312, 246], 5, 4, C.skin, C.skinDk), form('M278 176H298L300 212H276Z', C.red, 'M290 170H306V216H290Z'), limb([296, 180], [314, 170], 5, 4, C.red), limb([280, 180], [262, 190], 5, 4, C.red), c(316, 169, 4, C.skin), c(260, 191, 4, C.skin), at(288, 164, .26, K.head({ hair: 'bob', hairC: '#4a2c1c', neck: false })), p('M256 256h12v6h-14ZM306 244h12v6h-12Z', C.white),
      s('M20 280l3-12 4 12M200 290l3-12 4 12M350 284l3-12 4 12M120 286l3-10 3 10M284 284l3-10 3 10', '#8fc05a', 3)] },

  { id: A + 'petts', cue: 'Welsh stained glass', quiz: true,
    alt: 'The dark inside of a chapel. One tall window of jewel-coloured glass shows green hills, a yellow sun and daffodils under a dove; its colours spill in bright patches across the floor and an empty pew. An engraver’s tool lies on the sill.',
    look: 'Coloured light in a Welsh chapel: hills and daffodils in stained glass, with his engraving tool on the sill.',
    draw: () => { const W = K.arch(118, 14, 164, 202), lead = '#0d0f16';
      return [box(0, 0, 400, 300, '#1a1b2b'), K.brick(0, 0, 400, 232, 7, 5, '#25273c', 2.500), box(0, 232, 400, 68, '#2a2a40'),
        p('M118 232H282L372 300H40Z', '#4a4a68'), [['M126 236H160L116 300H52Z', '#4f9a5a'], ['M164 236H196L180 300H124Z', '#f0c02f'], ['M200 236H236L268 300H190Z', '#3f8fd0'], ['M240 236H276L356 300H280Z', '#c8405a']].map(([d, f]) => p(d, f, 'opacity=".8"')),
        p(K.arch(106, 2, 188, 226), '#3c3e58'), clip(W, box(110, 10, 180, 220, '#3f8fd0'), p('M118 110L160 14 200 14 176 120ZM240 14L282 60 282 110 226 110Z', '#6fb8e6'), p('M118 14H160L130 90H118Z', '#7a4fb0'), p('M262 14H282V90Z', '#7a4fb0'), c(200, 98, 36, '#f7a51c'), c(200, 98, 23, '#ffe37a'),
          p('M118 142L156 104 184 134 206 118 246 148 282 116V190H118Z', '#2f8a6a'), p('M156 104L184 134 168 156 140 150ZM246 148L282 116V170Z', '#55b26a'), p('M118 162C160 146 220 176 282 158V216H118Z', '#8fc83a'), p('M118 162C140 154 160 158 180 164L160 216H118Z', '#5fa83a'),
          p('M200 42C214 28 232 30 240 22C240 42 226 56 210 60L196 66 190 58 178 58 188 50C184 40 176 34 168 32C182 28 194 34 200 42Z', C.white),
          s('M118 110L160 14M176 120L200 66M282 110L240 14M118 142L156 104 184 134 206 118 246 148 282 116M118 162C160 146 220 176 282 158M168 156L160 216M230 168L240 216M156 104L168 156M200 14V42M118 60H146M282 60H258M236 98H282M164 98H118', lead, 4), c(200, 98, 36, 'none', `stroke="${lead}" stroke-width="4"`),
          K.repeat([[146, 192, .8], [200, 186, 1.050], [254, 192, .8]], [s('M0 8V34', '#1f6a3a', 5), p('M0-20L7-7 19-10 12 2 18 13 5 11 0 22-5 11-18 13-12 2-19-10-7-7Z', '#ffd92e', `stroke="${lead}" stroke-width="2"`), c(0, 1, 7, '#f08a1c', `stroke="${lead}" stroke-width="2"`)])),
        p('M100 216H300V230H100Z', '#565975'), at(236, 214, 1, s('M0-4H34', '#c99a62', 9), p('M34-7L62-2 34 1Z', C.snow), c(-2, -4, 7, '#8a5a33')),
        // pew
        form('M0 214H84V300H0Z', '#4a2e20', 'M0 260H90V300H0Z'), box(0, 210, 90, 9, '#7a4a2b'), p('M18 224H40L34 256H14Z', '#c8405a', 'opacity=".6"'), p('M44 224H70L62 256H40Z', '#f0c02f', 'opacity=".6"'), form('M330 224H400V300H330Z', '#4a2e20', 'M330 266H400V300H330Z'), box(324, 220, 80, 9, '#7a4a2b')]; } },

  { id: A + 'freud-hockney', cue: 'Stare and splash', quiz: true,
    alt: 'A picture cut in two. On the left, in thick brown and grey brushstrokes, a heavy face stares straight at you. On the right, seen from above, a person jumps with a white burst of water into a flat, bright blue pool beside pink paving and a palm.',
    look: 'Left, Freud’s hard stare in thick paint. Right, Hockney’s pop colours and a splash in a sunny pool.',
    draw: () => [box(0, 0, 400, 300, '#18b5d8'), s('M250 60q14-12 28 0t28 0M330 180q12-10 24 0t24 0M240 270q12-10 24 0t24 0M330 262q10-8 20 0t20 0M236 130q8-8 18 0', C.white, 5), p('M230 0H400V30H226Z', '#ff9ac0'), p('M370 0H400V300H378Z', '#ff9ac0'), p('M224 30H374V38H222ZM368 30H376L384 300H376Z', C.white), K.dots([[250, 14], [290, 14], [330, 14], [388, 80], [390, 150], [392, 220]], '#ffd23a', 11),
      // splash and diver's legs
      p('M290 128L300 90 310 124 336 96 328 132 362 126 338 150 368 172 332 170 338 206 312 184 296 216 288 182 256 200 268 168 232 160 264 146 246 116 278 132Z', C.white), p('M300 140L320 138 330 154 318 170 296 172 282 160 286 144Z', '#9fe4f2'), limb([304, 156], [330, 118], 9, 6, C.skin2, C.skin2Dk), limb([298, 152], [306, 106], 9, 6, C.skin2, C.skin2Dk), p('M324 120L332 98 342 104 336 122ZM300 108L300 84 312 86 312 108Z', C.skin2), K.dots([[262, 100], [350, 104], [372, 148], [250, 188], [350, 204], [276, 214], [320, 220], [282, 96]], C.white, 8),
      // palm leaves over the corner
      at(398, 300, 1, p('M0 0C-20-30-50-40-84-34C-56-24-30-10 0 0ZM0 0C-10-40-34-64-60-76C-44-50-24-20 0 0ZM0 0C4-40-6-70-20-92C-22-60-14-24 0 0ZM0 0C-30-10-60-8-86 6C-56 10-26 10 0 0Z', '#1f9a52')),
      // Freud: heavy planes of paint
      clip('M0 0H214L186 300H0Z', box(0, 0, 220, 300, '#6b5a4a'), p('M0 0H90L60 120 0 160ZM150 0H220V130L170 90Z', '#857260'), p('M0 200L50 230 30 300H0Z', '#4c4038'),
        p('M20 300L34 262 82 240H132L176 260 196 300Z', '#8d8478'), p('M106 244L132 240 176 260 196 300H120Z', '#6b6459'), p('M76 216H134V262L104 276 76 258Z', '#a8755a'),
        p('M104 34L140 42 164 74 168 128 156 186 134 226 106 244 78 228 54 188 42 130 46 76 70 44Z', '#d3a183'), p('M104 34L140 42 164 74 168 128 156 186 134 226 106 244 112 180 126 158 112 112Z', '#a06c52'), p('M54 92L88 84 98 104 70 112ZM60 150L88 140 92 176 70 190Z', '#eac4a4'), p('M66 60L104 46 100 74 72 82Z', '#f2d6ba'), p('M118 60L148 72 156 104 124 98Z', '#bd876a'), p('M134 150L156 132 150 180 136 196Z', '#7f5140'), p('M82 206L106 214 104 236 80 224Z', '#e0b193'),
        p('M96 104L112 104 122 152 108 164 90 158Z', '#e8bc9b'), p('M112 104L122 152 108 164 110 130Z', '#8a5744'),
        s('M50 98L92 100M118 100L160 96', '#4a332a', 10), p('M56 118C66 108 82 108 92 118C82 128 66 128 56 118ZM118 118C128 108 146 108 156 118C146 128 128 128 118 118Z', '#f4ece0'), c(76, 118, 7.500, '#26343c'), c(136, 118, 7.500, '#26343c'), s('M56 132Q74 138 90 130M120 130Q136 138 154 130M88 172L78 190M128 172L140 190', '#7f5140', 4), s('M84 200L104 196 130 200', '#7a3a34', 7), s('M92 212L122 212', '#e0b193', 5),
        p('M40 104L46 60 72 30 108 18 146 30 168 64 172 104 160 78 140 54 104 44 68 58 52 82Z', '#7d7468'), s('M56 62L78 40M82 38L108 28M120 32L148 48', '#b0a596', 6)),
      p('M210 0H220L192 300H182Z', C.white)] },
];
