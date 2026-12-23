// Scientists and thinkers (contrast "scientists"). The discovery itself, tied to the name where the hook does so.
import * as K from '../kit.mjs';
import * as M from '../props/makers.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const G = 'global-power.', N = 'since-1945.', W = 'world-wars.';

export default [
  { id: G + 'smith-hume', cue: 'Money man, human man', quiz: true,
    alt: 'Two Scots in eighteenth-century dress stand side by side among thistles. On the left a man hammers gold coins on an anvil by a red forge; on the right a man looks through a large magnifying glass at a crowd of tiny people.',
    look: 'Smith the smith makes money: economics. HUMe studies HUMans: human nature. The thistles say both are Scottish.',
    draw: () => [box(0, 0, 200, 300, '#8c2f22'), c(60, 90, 110, '#b8482a'), c(60, 90, 70, '#e07a35'), box(200, 0, 200, 300, '#2f7f86'), c(330, 100, 110, '#4d9da0'), c(330, 100, 72, '#86c4bd'), box(196, 0, 8, 300, C.paper),
      // Smith
      form('M124 156C96 160 82 178 80 220V300H188V210C186 178 160 160 124 156Z', '#26344f', 'M140 150H200V310H146Z'), p('M110 158L128 206 146 158Z', C.white), p('M92 214H164V300H92Z', '#8a5a34'), s('M98 214L112 172M158 214L146 172', '#8a5a34', 6),
      at(128, 116, .82, K.head({ hair: 'powdered', hairC: '#e6e2da', eyes: 'down' })), s('M166 186L176 222 142 236', '#1d2940', 22), at(142, 236, .6, K.hand('fist'), { flip: true, rot: -14 }),
      s('M96 184L58 164 50 118', '#36476a', 22), s('M38 104L74 40', '#a8713a', 8), at(50, 118, .72, K.hand('fist'), { rot: -100 }), at(76, 36, 1, form('M-30-15H24V15H-30Z', '#8fa0a3', 'M-40 2H40V20H-40Z'), { rot: 28 }),
      // anvil and coins
      p('M18 226H132C130 240 112 246 98 248L104 270H122V288H40V270H58L62 248C40 246 22 238 18 226Z', '#2a2f38'), p('M18 226H132L130 232H20Z', '#5f6d78'), K.coins(76, 226, 2, 44, 9), s('M34 200L22 188M54 190L48 174M100 190L108 176M118 202L132 192', C.goldLt, 5), K.hoard([[22, 298, 2], [58, 300, 1], [166, 300, 1]], 30, 7),
      // Hume
      form('M282 156C250 160 224 178 220 220V300H336V210C332 178 310 160 282 156Z', '#c1452f', 'M296 150H350V310H302Z'), p('M264 158L282 206 300 158Z', C.white), s('M282 206V300', C.gold, 4), at(280, 116, .82, K.head({ hair: 'powdered', hairC: '#e6e2da', eyes: 'down' })),
      // little people
      K.repeat([[222, 298], [318, 298], [382, 298]], K.person(0, 0, 48, { dress: 'coat', c: C.gold, hair: C.brownDk, skin: C.skin })), K.repeat([[254, 298], [350, 298]], K.person(0, 0, 44, { dress: 'gown', c: C.navy, hair: C.brownDk, skin: C.skin3 })), K.person(286, 298, 48, { dress: 'suit', c: '#6d4b86', hair: C.brownDk, skin: C.skin2 }),
      M.lens(338, 224, 38, 215, { glass: '#e9f6f4', opacity: 1 }), clip('M304 224a34 34 0 1 0 68 0a34 34 0 1 0-68 0Z', K.person(338, 304, 100, { dress: 'coat', c: '#6d4b86', hair: C.brownDk })), s('M314 218A25 25 0 0 1 332 200', C.white, 4),
      s('M318 184L364 172 374 156', '#a3362a', 20), at(374, 154, .6, K.hand('fist'), { rot: 150 }),
      K.repeat([[182, 82], [218, 82]], K.thistle(0, 0, .66))] },

  { id: N + 'insulin', cue: 'Diabetes treatment, sugar', quiz: true,
    alt: 'On a farm with a red barn stands a man in a white doctor’s coat, a straw hat and a stethoscope, holding a giant syringe like a pitchfork. Beside him a black and white cow looks at a huge heap of sugar cubes.',
    look: 'Old MacLEOD had a farm with far too much sugar on it, and an injection of insulin sorts it out.',
    draw: () => [K.sky('#8fd0e6', '#e4f3df', { to: 190, steps: 4 }), K.cloud(200, 40, .8, C.white), p('M0 180C90 160 200 168 400 176V300H0Z', '#7fb04e'), p('M0 232C120 220 280 224 400 234V300H0Z', '#5f9a3c'),
      form('M12 214V108L70 62 128 108V214Z', '#b9322a', 'M70 62L128 108V214H84V110Z', '#5d0f1c', .4), s('M4 114L70 60 136 114', '#5a2418', 9), p('M44 214V148H98V214Z', '#7a1f1c'), s('M44 148H98V214M44 148V214M44 148L98 214M98 148L44 214', C.white, 5), box(58, 92, 26, 26, C.white), box(63, 97, 16, 16, '#7a1f1c'),
      s('M136 202H400M136 186H400M160 178V214M330 178V214M372 178V214', '#e9dcc0', 5),
      // sugar heap
      K.repeat([[262, 262], [302, 262], [342, 262], [382, 262], [282, 226], [322, 226], [362, 226], [402, 226], [302, 190], [342, 190], [382, 190], [322, 154], [362, 154], [342, 118], [242, 292], [284, 292], [326, 292], [368, 292]], [p('M-19-8L-2-18 19-11V13L2 24-19 15Z', '#cfe0ea'), p('M-19-8L-2-18 19-11 2-1Z', '#ffffff'), p('M-19-8L2-1V24L-19 15Z', '#f4f1ea')]),
      // cow
      s('M44 254L42 290M62 256L62 292M106 256L108 292M122 252L126 288', '#f4ede0', 11), s('M42 288V292M62 290V294M108 290V294M126 286V290', C.ink, 11), form('M34 218C36 202 60 200 84 204C110 200 134 204 138 220C142 246 130 260 116 260H50C36 260 30 240 34 218Z', C.white, 'M20 242H150V270H20Z', '#8fa0a3', .4), p('M48 208C62 204 74 206 78 216C76 232 58 236 48 230ZM98 204C116 200 128 206 130 218C120 230 100 228 96 218ZM92 248L112 244 110 260H92Z', '#26282e'), s('M35 216C24 222 24 240 22 252', C.white, 5), e(78, 262, 12, 7, C.pink),
      form('M128 202C128 188 148 182 160 190C170 196 172 212 168 226C164 236 146 236 142 226Z', C.white, 'M154 180H180V240H158Z', '#8fa0a3', .3), p('M128 202C128 188 142 184 150 188C150 200 144 212 138 214Z', '#26282e'), e(156, 228, 14, 9, C.pink), K.dots([[151, 228], [161, 228]], C.brownDk, 4), c(152, 206, 3, C.ink), p('M130 192L114 188 120 200ZM164 192L176 184 174 198Z', '#26282e'), s('M136 188L132 178M154 186L158 176', '#d9c9a0', 5),
      // Macleod
      p('M202 236H222L220 288H200ZM226 236H246L250 288H230Z', '#33567a'), p('M196 296C196 284 210 282 222 286V296ZM228 296V286C240 282 254 284 254 296Z', C.brownDk), form('M224 140C200 142 192 160 190 184L184 264H266L258 184C256 160 248 142 224 140Z', C.white, 'M232 130H280V270H238Z', '#8fa9bd', .5), p('M212 142L224 176 236 142Z', '#7fb8c4'), p('M221 150H227L229 172 224 180 219 172Z', C.red), s('M208 142C204 176 218 186 224 186C230 186 244 176 240 142M224 186V204', C.ink, 4), c(224, 208, 7, '#8fa0a3'),
      s('M200 162L180 194 196 210', '#e6eef2', 18), at(196, 211, .5, K.hand('fist'), { rot: 30 }),
      at(224, 104, .72, K.head({ hair: 'short', hairC: '#8a5a34', beard: 'moustache' })), p('M176 84C196 72 252 72 272 84C252 98 196 98 176 84Z', '#e0b04c'), form('M200 82C200 50 248 50 248 82Z', '#f0c869', 'M228 40H260V90H232Z', C.goldDk, .5), s('M200 80Q224 88 248 80', C.red, 5),
      // syringe
      at(282, 164, 1.1, s('M0 62V108', '#8fa0a3', 4), box(-22, -100, 44, 8, '#6b7678'), box(-4, -94, 8, 34, '#8fa0a3'), box(-24, -62, 48, 8, '#6b7678'), box(-16, -54, 32, 104, '#e3f2f6'), box(-16, -14, 32, 64, '#ffb13b'), box(4, -14, 12, 64, C.goldDk, 'opacity=".5"'), box(-16, -20, 32, 8, C.ink), s('M-16-40H-6M-16-26H-6M-16 0H-6M-16 14H-6M-16 28H-6', C.ink, 2.5), p('M-12 50H12L5 64H-5Z', '#6b7678')), s('M248 162L264 186 278 184', '#dbe5ea', 18), at(276, 184, .6, K.hand('fist'))] },

  { id: N + 'dna', cue: 'Twisted ladder', quiz: true,
    alt: 'A gigantic twisted ladder with coloured rungs winds up a deep blue sky. At the bottom two tiny scientists look up at it, one with his head tilted right over and a hand on his stiff neck.',
    look: 'The double helix is a twisted ladder. CRICK got a crick in his neck following it round.',
    draw: () => { // right-handed: the strand in front climbs from lower left to upper right
      const X = (y, k) => 210 + 74 * Math.sin((290 - y) / 46 + k * Math.PI), F = (y, k) => Math.cos((290 - y) / 46 + k * Math.PI);
      const run = (k, front) => { let d = '', on = false; for (let y = 316; y >= -16; y -= 4) { const f = F(y, k) >= -.001; if (f === front) { d += `${on ? 'L' : 'M'}${X(y, k)} ${y}`; on = true; } else { if (on) d += `L${X(y, k)} ${y}`; on = false; } } return d; };
      const rungs = range(17, i => 300 - i * 18.5).filter(y => Math.abs(X(y, 0) - X(y, 1)) > 26), pairs = [['#ff7a59', '#ffd94a'], ['#7be0c3', '#f7a5d0']];
      return [box(0, 0, 400, 300, '#142a66'), c(210, 140, 176, '#1b3a86'), c(210, 140, 128, '#2550a8'), K.dots([[30, 40], [64, 120], [24, 180], [366, 50], [340, 130], [384, 200], [100, 30], [320, 20]], '#7fb0ea', 5),
        [0, 1].map(k => p(run(k, false), 'none', 'stroke="#6f9ee0" stroke-width="17"')),
        rungs.map((y, i) => { const [a, b] = pairs[i % 2], x0 = X(y, 0), x1 = X(y, 1), m = (x0 + x1) / 2; return s(`M${x0} ${y}H${m}`, i % 4 < 2 ? a : b, 8) + s(`M${m} ${y}H${x1}`, i % 4 < 2 ? b : a, 8); }),
        [0, 1].map(k => [p(run(k, true), 'none', 'stroke="#0f2255" stroke-width="23"'), p(run(k, true), 'none', 'stroke="#f4f8ff" stroke-width="17"')]),
        p('M0 282C80 274 300 274 400 282V300H0Z', '#0d1c47'),
        // Crick with the stiff neck
        form('M66 212C46 216 42 236 40 290H112C110 236 102 216 82 212Z', C.white, 'M78 200H120V300H82Z', '#8fa9d6', .5), p('M66 212L74 236 82 212Z', '#c1452f'), s('M96 228L122 224 104 208', '#dfe7f5', 13), at(84, 186, .56, K.head({ hair: 'short', hairC: '#c98b3e' }), { rot: 38 }), at(105, 210, .5, K.hand('fist'), { rot: 196 }), s('M46 180L36 172M50 166L42 156', C.goldLt, 4),
        form('M338 216C320 220 316 240 314 290H380C378 240 372 220 354 216Z', C.white, 'M350 200H390V300H354Z', '#8fa9d6', .5), p('M340 216L347 238 354 216Z', '#2f7f5a'), at(347, 188, .5, K.head({ hair: 'short', hairC: '#3a2418' }), { rot: -10 }), s('M324 228L300 208 292 186', '#dfe7f5', 12), at(292, 186, .4, K.hand('open'), { rot: -100 })]; } },

  { id: N + 'ivf', cue: 'Test-tube baby', quiz: true,
    alt: 'A smiling baby in a nappy takes a first step out of the mouth of a giant glass test tube lying on its side. A line of small footprints leads away across a soft pink floor.',
    look: 'Baby steps for STEPtoe: the first baby from a test tube walks out into the world.',
    draw: () => [box(0, 0, 400, 300, '#f7c9bf'), c(170, 120, 170, '#fad8cd'), c(170, 120, 120, '#fdeae0'), box(0, 236, 400, 64, '#e8a59c'), box(0, 236, 400, 6, '#d98f88'),
      // the tube, lying down, mouth to the right
      e(120, 262, 120, 12, '#c4766f', 'opacity=".5"'), form('M196 74H92C30 74-6 116-6 164C-6 212 30 254 92 254H196Z', '#cdeef2', 'M-10 200C60 226 140 226 200 210V260H-10Z', '#6fb0c0', .5), p('M-4 184C40 194 130 190 196 184V254H92C36 254-2 222-4 184Z', '#8fd6dc'), K.dots([[40, 206], [70, 226], [110, 208], [96, 238], [28, 170], [84, 168]], C.white, 10), s('M70 96V120M96 96V112M122 96V120M148 96V112', '#5f98a6', 4), s('M22 128C34 106 52 94 58 92', C.white, 9), e(196, 164, 34, 98, '#f2fbfc'), e(198, 164, 25, 86, '#7fc4cc'), 
      at(66, 18, .96,
      // baby
      s('M160 214L158 250', C.skin, 32), p('M138 252C138 244 154 242 178 246C186 252 184 264 178 264H142C136 262 136 256 138 252Z', C.skin), s('M186 214L236 220 262 206', C.skin, 32), at(270, 206, 1, p('M-8-6C2-22 22-28 32-22C38-14 26 10 8 16C-4 16-14 6-8-6Z', C.skin), K.dots([[34, -24], [40, -16], [40, -7], [36, 1]], C.skin, 9), c(26, -30, 6.500, C.skin)),
      s('M144 146L112 120 116 88', C.skinDk, 22), c(116, 84, 12, C.skinDk), s('M206 148L244 128 262 98', C.skin, 22), at(262, 98, .62, K.hand('open'), { rot: -56 }),
      form('M174 124C142 124 132 152 134 184C136 214 152 222 176 222C200 222 216 212 216 184C216 152 206 124 174 124Z', C.skin, 'M190 110H230V230H190C200 200 200 160 190 110Z', C.skinDk, .7), p('M130 184C150 196 200 196 220 184C224 214 206 234 176 234C146 234 128 216 130 184Z', C.white), p('M196 192C206 190 214 188 220 184C224 214 206 234 186 234C198 224 200 208 196 192Z', '#cfdce2'), c(174, 196, 6, C.gold), c(174, 172, 2.500, C.skinDk),
      form('M174 28C206 28 222 52 220 80C220 108 200 124 174 124C148 124 128 108 128 80C126 52 142 28 174 28Z', C.skin, 'M190 20H240V130H186C204 100 200 60 190 20Z', C.skinDk, .55), c(126, 82, 9, C.skin), c(222, 82, 9, '#dcae86'), s('M164 32C160 20 176 14 182 22C186 30 176 32 174 28', '#a8713a', 5), c(156, 76, 6, C.ink), c(192, 76, 6, C.ink), c(158, 74, 2, C.white), c(194, 74, 2, C.white), p('M156 94C164 98 184 98 192 94C190 112 158 112 156 94Z', '#a83a3a'), p('M170 96H178V102H170Z', C.white), c(142, 92, 8, '#f0948c', 'opacity=".7"'), c(206, 92, 8, '#f0948c', 'opacity=".7"'), s('M148 62Q156 56 164 61M184 61Q192 56 200 62', '#a8713a', 3.500)),
      // footprints
      K.repeat([[292, 288, .8, ' rotate(74)'], [324, 264, .75, ' rotate(74)'], [354, 284, .75, ' rotate(74)'], [384, 260, .7, ' rotate(74)']], [p('M-7 10C-11-2-10-14 0-14C10-14 10-4 7 2C5 8 8 18 0 19C-5 19-6 14-7 10Z', '#c4665f'), K.dots([[-8, -21], [-2, -24], [4, -23], [9, -19]], '#c4665f', 5)])] },

  { id: N + 'dolly', cue: 'Cloned sheep', quiz: true,
    alt: 'Two completely identical sheep with the same pink bow face each other nose to nose, one on each side of the picture, against bright yellow. Above them a fine glass needle touches one big round cell.',
    look: 'Hello Dolly, and hello Dolly again: one cell, one set of genes, two sheep the same.',
    draw: () => [box(0, 0, 200, 300, '#ffd23f'), box(200, 0, 200, 300, '#f7b92c'), p('M0 236C80 222 140 226 200 230C260 226 320 222 400 236V300H0Z', '#4f9a5a'), p('M0 268C100 256 300 256 400 268V300H0Z', '#3a7a48'), 
      // the cell
      c(200, 66, 56, '#fff6dc'), c(200, 66, 47, '#f7a58f'), c(200, 66, 47, 'none', 'stroke="#e07a62" stroke-width="4"'), c(194, 68, 17, '#a83a5c'), c(189, 63, 5, '#e58aa6'), K.dots([[172, 48], [222, 44], [226, 84], [176, 92], [208, 98]], '#e07a62', 7), p('M400 30L254 58 214 66 254 70 400 62Z', '#bfe6ea'), p('M400 48L254 65 214 66 254 70 400 62Z', '#7fb8c4'), p('M0 34L128 48C142 50 150 58 150 66C150 74 142 82 128 84L0 98Z', '#bfe6ea'), p('M0 68L150 66C150 74 142 82 128 84L0 98Z', '#7fb8c4'),
      // two of the same
      ...[[88, false], [312, true]].map(([x, flip]) => at(x, 272, 1.56, M.sheep(0, 0, 1, { face: '#f3dcc4', shade: '#a89a86' }), c(52, -59, 3, C.ink), s('M59-45L65-46', '#8a5a44', 2.500), p('M30-44L10-58 12-30ZM30-44L49-56 48-29Z', '#e0457b'), c(30, -44, 5, '#ff8ab0'), { flip }))] },

  { id: 'tudors-stuarts.royal-society-newton', cue: 'Comet, gravity, rainbow', quiz: true,
    alt: 'In a dark room a man with long white hair holds a glass prism that splits a beam of white light into a rainbow. A red apple falls past his head, and a comet with a long tail streaks across the window.',
    look: 'Halley’s comet outside; Newton’s apple falls and his prism turns white light into colours.',
    draw: () => [box(0, 0, 400, 300, '#3a1d28'), range(6, i => p(`M${i * 70 + 10} 0h34v300h-34Z`, '#43222f')), box(0, 262, 400, 38, '#24121a'),
      // window with comet
      box(16, 18, 134, 128, C.brownDk), box(24, 26, 118, 112, '#16265c'), K.dots([[36, 44], [60, 34], [130, 52], [120, 120], [40, 124], [90, 130], [134, 90]], '#dfe6f5', 4), p('M52 112C70 88 100 56 140 30L142 58C110 70 84 90 66 124Z', '#7fb0ea', 'opacity=".7"'), p('M52 114C74 92 104 68 140 44V52C108 72 82 94 62 122Z', '#dff1ff'), c(56, 116, 13, C.white), s('M83 26V138M24 82H142', C.brownDk, 5),
      // beam and spectrum
      p('M0 178L222 196V206L0 196Z', '#fffdf0'), ['#d9302f', '#f08a2c', '#ffd94a', '#4fae5a', '#3f8fd9', '#4a55b8', '#8a4fb0'].map((col, i) => p(`M238 ${194 + i * 1.6}L400 ${196 + i * 14}V${210.5 + i * 14}L238 ${196 + i * 1.6}Z`, col)),
      // Newton
      form('M282 138C232 144 204 172 196 232L186 300H376L366 220C358 172 330 144 282 138Z', '#a8432f', 'M296 130H390V310H300Z', '#3a0f14', .4), p('M262 140L284 210 306 140Z', C.white), p('M276 158H292L298 200 284 214 270 200Z', '#e3ddcb'),
      at(284, 92, .84, K.head({ hair: 'long', long: .9, hairC: '#d9d6cf', skin: '#f3cfae' })),
      // spectrum again in front of the coat
      ['#d9302f', '#f08a2c', '#ffd94a', '#4fae5a', '#3f8fd9', '#4a55b8', '#8a4fb0'].map((col, i) => p(`M238 ${194 + i * 1.6}L400 ${196 + i * 14}V${210.5 + i * 14}L238 ${196 + i * 1.6}Z`, col)),
      // prism and hand
      s('M222 262L196 280 176 262', '#c4573f', 26), s('M184 268L178 260', C.white, 25), at(178, 258, .9, K.hand('open'), { rot: -50 }), p('M230 158L262 140 292 204 258 222Z', '#8fc4ce'), p('M230 158L258 222H200Z', '#dff4f6'), s('M230 158L258 222H200ZL230 158L262 140L292 204L258 222', C.white, 4),
      // apple
      at(196, 82, 1.1, form('M0-14C-10-24-28-18-28 2C-28 20-14 30-6 28H6C14 30 28 20 28 2C28-18 10-24 0-14Z', '#d9302f', 'M8-30H40V40H4C20 20 18-10 8-30Z', '#5d0f1c', .4), s('M0-14Q0-24 6-30', C.brownDk, 4), p('M4-22C12-34 24-32 28-28C22-18 12-16 4-22Z', '#6dae5c'), s('M-18-6Q-16-12-10-12', '#ff9a8a', 5), { rot: 14 }), s('M182 14V40M198 6V34M214 14V38', '#e8c9b0', 4)] },

  { id: W + 'fleming', cue: 'Mouldy dish, penicillin', quiz: true,
    alt: 'A giant round glass dish seen from above lies on green tartan cloth. A furry blue-green mould grows in it with a clear empty ring all round it, while pale dots of bacteria crowd the rest of the dish.',
    look: 'Where the mould grows, the bacteria die: penicillin, found by a Scot, so the cloth is tartan.',
    draw: () => { const dots = range(150, i => { const a = i * 2.399, r = 9.3 * Math.sqrt(i + .5); return [200 + r * Math.cos(a), 150 + r * Math.sin(a)]; }).filter(([x, y]) => Math.hypot(x - 226, y - 132) > 66);
      return [box(0, 0, 400, 300, '#1f5c46'), p(range(5, i => `M${i * 88 + 8} 0h34v300h-34Z`).join(''), '#173f5a', 'opacity=".75"'), p(range(4, i => `M0 ${i * 88 + 8}h400v34h-400Z`).join(''), '#173f5a', 'opacity=".75"'), s(range(5, i => `M${i * 88 + 68} 0V300`).join('') + range(4, i => `M0 ${i * 88 + 68}H400`).join(''), '#e0502a', 4), s(range(5, i => `M${i * 88 + 25} 0V300`).join('') + range(4, i => `M0 ${i * 88 + 25}H400`).join(''), '#f2c832', 2.500),
        c(208, 160, 140, '#0a1f1a', 'opacity=".45"'), c(200, 150, 138, '#d3eef2'), c(200, 150, 126, '#8fb8bc'), c(200, 150, 121, '#e8a93c'), p('M200 29A121 121 0 0 1 200 271C262 240 262 60 200 29Z', '#d08f28', 'opacity=".55"'),
        K.dots(dots.filter((_, i) => i % 3), '#fff0b0', 11), K.dots(dots.filter((_, i) => i % 3 === 0), '#fffaf0', 14),
        c(226, 132, 60, '#f6cf72'), 
        // mould
        p(M.cog(226, 132, 45, 18), '#dfeee2'), M.puffs([...range(9, i => [226 + 27 * Math.cos(i * .698), 132 + 27 * Math.sin(i * .698), 13]), [226, 132, 27]], '#5fae96', '#2f7f6e', .3), K.dots([[206, 114], [240, 108], [254, 136], [236, 158], [206, 150], [226, 132], [222, 120], [240, 142]], '#c8ead8', 7),
        s('M92 116A114 114 0 0 1 150 48', C.white, 10, 'opacity=".9"'), s('M84 146A118 118 0 0 1 86 134', C.white, 10, 'opacity=".9"')]; } },

  { id: W + 'rutherford', cue: 'Split the atom', quiz: true,
    alt: 'A red vintage motor car driven by a man with a moustache crashes straight through a giant atom and splits it into two halves, with a burst of light and little balls flying out.',
    look: 'RutherFORD drives a car through the middle of an atom and splits it.',
    draw: () => [box(0, 0, 400, 300, '#2a1238'), c(236, 146, 190, '#43194f'), K.rays(236, 146, 18, '#ff9a3c', { opacity: .5, r: 330 }), p(range(28, i => { const a = i * Math.PI / 14, r = i % 2 ? 62 : 116; return `${i ? 'L' : 'M'}${236 + r * Math.cos(a)} ${146 + r * Math.sin(a)}`; }).join('') + 'Z', '#ffd94a'), p(range(24, i => { const a = i * Math.PI / 12, r = i % 2 ? 42 : 78; return `${i ? 'L' : 'M'}${236 + r * Math.cos(a)} ${146 + r * Math.sin(a)}`; }).join('') + 'Z', '#fffaf0'),
      // two halves of the atom, thrown up and down
      ...[[250, 78, -8, 1], [262, 222, 8, -1]].map(([x, y, r, up]) => at(x, y, 1, `<g transform="scale(1 ${up})">`, s('M-128 4C-116-40-60-62 0-62C60-62 116-40 128 4M-84 6C-96-58-60-76-30-60C20-36 70-20 92 4M84 6C96-58 60-76 30-60C-20-36-70-20-92 4', '#5fd0e6', 6), [[-51, 0, 0], [-17, 0, 1], [17, 0, 0], [51, 0, 1], [-34, -26, 1], [0, -28, 0], [34, -26, 1], [-15, -52, 0], [17, -52, 1]].map(([a, b, k]) => c(a, b, 19, k ? '#e8442f' : '#3f78d9') + c(a - 6, b - 6, 5, k ? '#ff9a8a' : '#a9c9ff')), '</g>', { rot: r })),
      K.dots([[160, 30], [360, 130], [380, 40], [150, 250], [344, 282], [390, 180]], '#7be0f2', 15), K.dots([[196, 60], [340, 160], [214, 240]], '#ff7a59', 18),
      // road and speed
      s('M0 128H34M-6 156H24M0 184H18', C.paper, 6),
      // car
      form('M34 190C32 168 38 160 52 158H140L150 142H196C214 142 226 154 228 176L230 196H36Z', '#c1272d', 'M20 180H240V200H20Z', '#5d0f1c', .5), s('M140 160V104M140 106L112 158', '#d9e2e6', 5), box(196, 138, 8, 40, C.gold), p('M204 142H224C230 152 230 172 228 182H204Z', '#d9e2e6'), s('M210 146V180M218 146V180', '#7d8f93', 3), c(222, 136, 11, C.gold), c(225, 136, 7, C.white),
      // driver
      form('M88 118C70 122 64 138 64 160H112C112 138 106 122 88 118Z', '#4a5a42', 'M92 110H120V170H94Z'), s('M96 134L116 144 128 136', '#5f7254', 12), s('M124 124L134 146', C.ink, 5), at(127, 136, .36, K.hand('fist')), at(88, 90, .56, K.head({ hair: 'short', hairC: '#6b4a30', beard: 'moustache', turn: 1 })), p('M64 74C64 54 112 52 114 72L122 78 112 82C98 74 78 74 64 78Z', '#8a6a42'), s('M68 86H110', C.ink, 4), c(80, 86, 7, '#bfe6ea', 'stroke="#1d2f38" stroke-width="3"'), c(98, 86, 7, '#bfe6ea', 'stroke="#1d2f38" stroke-width="3"'), p('M72 122C82 130 96 130 106 122L104 132C94 138 82 138 74 132Z', C.gold), p('M76 126L40 116 48 128 34 134 74 134Z', C.gold),
      p('M20 200C26 172 88 172 98 200H164C172 172 232 172 240 200L230 204C216 190 184 190 174 208H88C78 190 44 190 32 204Z', '#842622'), M.wheel(60, 206, 28, 10, '#1b1f28', C.gold, .26), M.wheel(202, 206, 28, 10, '#1b1f28', C.gold, .26)] },
];
