// Inventors and engineers (contrast "inventors"). The invention itself at work, tied to the inventor's name where the hook does so.
import * as K from '../kit.mjs';
import * as M from '../props/makers.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const G = 'global-power.', N = 'since-1945.';

export default [
  { id: G + 'james-watt', cue: 'Steam engine, kettle', quiz: true,
    alt: 'A giant copper kettle boils on a fire. Its spout feeds steam into a cylinder that rocks a heavy iron beam and turns a big flywheel. A light bulb glows in the cloud above the lid.',
    look: 'Watt boils the kettle and the steam drives the engine; the bulb is there because we still count in watts.',
    draw: () => [box(0, 0, 400, 300, '#1f6f73'), K.brick(0, 0, 400, 236, 6, 7, '#287d80', 3), box(0, 236, 400, 64, '#4a3527'), box(0, 236, 400, 7, '#6b4d38'),
      // steam and bulb
      M.puffs([[40, 66, 30], [78, 44, 36], [122, 58, 34], [96, 78, 32], [62, 88, 24], [104, 104, 16]], '#eef5f2', '#a9c9c6'), c(82, 58, 36, '#fff0b0', 'opacity=".8"'), form('M82 28C100 28 110 42 110 56C110 70 96 76 95 88H69C68 76 54 70 54 56C54 42 64 28 82 28Z', '#ffd94a', 'M88 20H120V95H86C98 70 98 44 88 20Z', C.orange, .4), p('M70 88H94V94H91V100H73V94H70Z', '#6b7678'), s('M74 84V64L82 72 90 64V84', '#b5731f', 3),
      // fire and kettle
      p('M44 262C36 240 52 232 52 214C66 224 68 232 72 236C76 226 84 216 82 204C100 220 98 232 104 238C110 230 114 224 114 214C128 230 134 246 124 262Z', C.orange), p('M62 262C58 248 70 242 72 230C82 238 86 244 90 236C100 246 110 250 106 262Z', '#ffd94a'), box(26, 258, 116, 9, C.ink), box(34, 266, 9, 18, C.ink), box(125, 266, 9, 18, C.ink),
      form('M122 196C146 192 150 166 160 156L174 160C172 186 158 214 126 222Z', '#c4703a', 'M130 214L176 160V230H120Z', '#5a2412', .4), s('M42 140C40 96 128 96 126 140', '#5a2f18', 9), form('M34 226C22 190 30 150 62 138H106C138 150 146 190 134 226C128 234 40 234 34 226Z', '#d07f42', 'M96 130H150V240H90C116 210 116 166 96 130Z', '#5a2412', .4), s('M46 196C42 176 48 160 60 152', '#f3b680', 8), form('M60 140C62 126 106 126 108 140Z', '#a85a2c', 'M88 120H112V142H90Z'), c(84, 124, 6, C.ink), 
      // engine
      s('M166 158H196', '#d07f42', 13), form('M192 238V150H236V238Z', '#8fa0a3', 'M216 140H240V240H218Z'), box(186, 144, 56, 10, '#5f6d72'), box(186, 230, 56, 10, '#5f6d72'), s('M214 144V88', '#dfe6e8', 7),
      form('M270 238L280 92H296L306 238Z', '#24424a', 'M290 90H310V240H294Z'), s('M348 192L362 88', '#dfe6e8', 8), form('M202 92C240 66 336 58 374 78V96C336 86 240 92 206 108Z', '#2f3f46', 'M200 100C260 84 330 78 380 92V110H200Z', '#000000', .35), s('M214 94C250 78 330 72 364 82', '#7d9298', 3), c(288, 84, 10, C.gold), c(214, 94, 6, C.gold), c(362, 86, 6, C.gold),
      M.wheel(340, 206, 64, 8, '#a8322a', C.gold, .18), c(352, 190, 7, '#dfe6e8'), s('M310 176A44 44 0 0 1 330 160', '#e0705c', 4)] },

  { id: G + 'bessemer', cue: 'Blasting air makes steel', quiz: true,
    alt: 'In a dark foundry a huge egg-shaped iron vessel tilts and shoots a fountain of white-hot flame and sparks from its mouth. Blue arrows of air blow in at its base. New rails run out in front and a ship’s hull stands behind.',
    look: 'Air blasted through molten iron makes the best steel, by Bessemer, for ships and rails.',
    draw: () => [box(0, 0, 400, 300, '#1c1720'), c(282, 60, 220, '#2f1f22'), c(282, 60, 150, '#5a2a1f'), c(282, 60, 92, '#a8451f'), 
      p('M0 212V96L20 88V212ZM60 212V80L84 70V212Z', '#0f0c13'), 
      // ship
      form('M6 158H150L134 224H30C18 206 10 184 6 158Z', '#6b5058', 'M0 196H160V230H0Z', '#000000', .4), s('M16 176H144M22 194H138M42 158V222M70 158V222M98 158V222M124 158V222', '#94706a', 3), s('M40 158V126M76 158V110M112 158V126', '#6b5058', 5),
      // sparks
      s(range(26, i => { const a = -2.75 + i * .1, r = 88 + (i * 37) % 60; return `M${268 + r * Math.cos(a)} ${112 + r * Math.sin(a)}L${270 + (r + 18) * Math.cos(a + .03)} ${106 + (r + 18) * Math.sin(a + .03)}`; }).join(''), '#ffd94a', 4), K.dots([[190, 40], [214, 16], [250, 26], [330, 16], [372, 40], [384, 92], [350, 118], [310, 26], [168, 74], [364, 72], [392, 20], [148, 34], [222, 58]], '#fff0b0', 7),
      p('M232 118C214 76 232 46 226 14C256 34 262 48 268 60C276 34 296 20 300-8C326 24 322 48 326 62C340 50 352 46 366 46C360 86 330 122 288 146Z', '#f0702a'), p('M242 120C232 86 246 66 246 42C264 58 268 70 276 82C284 60 298 46 302 24C316 54 308 74 308 86C320 78 328 76 338 76C328 104 310 124 284 140Z', '#ffc83d'), p('M250 120C248 98 258 88 262 74C272 88 276 94 284 104C292 90 296 80 300 72C304 96 298 118 278 134Z', '#fffaf0'),
      // converter
      form('M150 290L176 196H206V290ZM346 290L320 196H290V290Z', '#3b444c', 'M190 190H206V300H190ZM330 190H350V300H330Z'), 
      at(248, 190, 1, form('M-30-78H30L38-58C60-36 66-6 60 26C54 58 32 74 0 74C-32 74-54 58-60 26C-66-6-60-36-38-58Z', '#7d6a62', 'M8-90H80V90H4C36 60 40-30 8-90Z', '#120c10', .45), box(-36, -84, 72, 12, '#a8948a'), p('M-28-82H28V-76H-28Z', '#ffd94a'), s('M-62 4H62', '#4a3c38', 13), K.dots(range(9, i => [-54 + i * 13.5, 4]), '#c9b5a8', 5), s('M-48-32C-54-12-54 6-52 14', '#b8a398', 6), p('M-34 72H34L26 88H-26Z', '#3b444c'), { rot: 16 }), c(190, 194, 11, C.goldDk), c(308, 196, 11, C.goldDk),
      // rails
      s('M-10 262L150 298M36 252L252 300', '#c4ccd0', 8), s('M-10 262L150 298M36 252L252 300', '#f0a35c', 3), s('M30 262L10 282M76 272L52 292M120 280L100 300M168 292L160 300', '#5a3a2a', 6),
      // air blast
      ...[[196, 258, -8], [208, 286, -42], [246, 296, -82]].map(([x, y, r]) => at(x, y, 1, p('M-34-6H-4V-15L16 0-4 15V6H-34Z', '#8fdcf7'), { rot: r })),
      K.person(360, 288, 66, { dress: 'coat', c: '#0f0c13', c2: '#5a2a1f', legs: '#0f0c13', hat: 'cap', skin: '#c98d62', arms: [[[-8, -74], [-26, -70], [-40, -76]]] }), s('M346 236L308 246', '#c4ccd0', 4)] },

  { id: G + 'arkwright', cue: 'Barber who combed cotton', quiz: true,
    alt: 'In a mint green barber’s shop a barber in a white apron draws a giant comb through an enormous fluffy ball of cotton sitting in the chair. Smooth threads run from the comb to spinning bobbins, turned by a horse walking in a circle outside.',
    look: 'Arkwright the barber swaps hair for cotton: carding is combing, and a horse turns the spinning mill.',
    draw: () => [box(0, 0, 400, 300, '#a9d9c3'), range(8, i => p(`M${i * 52} 0h26v216h-26Z`, '#9acfb6')), box(0, 216, 400, 84, '#e9dcc0'), p(range(5, r => range(8, i => (i + r) % 2 ? '' : `M${i * 50} ${216 + r * 17}h50v17h-50Z`).join('')).join(''), '#5f8f86', 'opacity=".55"'), box(0, 210, 400, 8, '#5f8f86'),
      // barber's pole
      box(16, 56, 26, 128, C.white), clip('M16 56H42V184H16Z', range(5, i => p(`M10 ${76 + i * 34}L48 ${50 + i * 34}V${66 + i * 34}L10 ${92 + i * 34}Z`, C.red)), box(32, 50, 12, 140, C.ink, 'opacity=".15"')), box(11, 48, 36, 11, C.gold), box(11, 182, 36, 11, C.gold), c(29, 40, 10, C.gold),
      // window with the horse mill
      box(270, 28, 116, 84, '#cfe8f0'), clip('M270 28H386V112H270Z', p('M270 90C300 80 350 80 386 88V114H270Z', '#7fa650'), s('M328 98V40M296 60H362', '#7a4a2b', 7), p(M.cog(328, 44, 18, 9), '#a8713a'), e(328, 100, 50, 7, 'none', 'stroke="#c9a96c" stroke-width="4"'), M.horse(302, 104, .42, { coat: '#6b3f22' })), p('M264 22H392V118H264ZM272 30V110H384V30Z', C.white, 'fill-rule="evenodd"'),
      // chair with cotton
      form('M146 214H240V236H146Z', '#a3322b', 'M200 200H250V240H200Z'), box(184, 236, 18, 40, '#6b7678'), p('M150 276H236L246 288H140Z', '#6b7678'), form('M130 130C126 116 146 112 150 126L156 214H138Z', '#a3322b', 'M146 110H160V220H148Z'), 
      M.puffs([[164, 164, 34], [178, 126, 36], [216, 108, 36], [250, 132, 34], [252, 172, 32], [212, 190, 34], [208, 146, 44]], '#fffdf6', '#b9cfd0', .22), p('M148 196C180 214 240 214 268 192L258 222H156Z', '#7fb8c4'), p('M148 196C180 214 240 214 268 192L266 200C240 220 180 220 150 204Z', '#5f98a6'),
      // threads and bobbins
      s('M276 122C306 130 316 160 322 178M276 136C300 144 344 156 354 178M276 152C310 152 376 156 386 178', '#5f8f86', 8), s('M276 122C306 130 316 160 322 178M276 136C300 144 344 156 354 178M276 152C310 152 376 156 386 178', '#fffdf6', 5), K.repeat([[322, 0], [354, 0], [386, 0]], [box(-3, 164, 6, 88, '#5a3322'), box(-13, 176, 26, 7, '#a8713a'), box(-13, 232, 26, 7, '#a8713a'), form('M-10 183H10L13 208 10 232H-10L-13 208Z', '#fffdf6', 'M3 180H20V240H3Z'), s('M-10 192H10M-11 202H11M-11 212H11M-10 222H10', '#c9bfa8', 2)]), box(302, 250, 98, 12, '#7a4a2b'),
      // barber
      form('M96 296L92 196C90 168 78 160 60 160C36 162 24 178 22 204L18 296Z', '#33567a', 'M66 150H110V300H70Z'), p('M36 196H88L94 296H28Z', C.white), p('M40 196V166H46V196ZM78 196V166H84V196Z', C.white),
      at(62, 116, .7, K.head({ hair: 'short', hairC: '#6b3f22', beard: 'moustache' })), p('M44 162L62 172 80 162 78 178 62 170 46 178Z', C.red),
      // comb
      at(-14, 0, 1, p('M196 78H294V94H196Z', C.gold), p(range(13, i => `M${198 + i * 7.4} 92h4.500v54l-2.200 6-2.300-6Z`).join(''), C.goldDk), p('M196 78H294V83H196Z', C.goldLt)), 
      s('M84 180L128 146 176 92', '#33567a', 20), s('M142 130L176 92', '#e8eef0', 21), at(176, 92, .72, K.hand('fist'), { rot: -30 }), s('M30 186L20 226 40 244', '#26425f', 18), at(41, 244, .55, K.hand('fist'))] },

  { id: G + 'stephensons', cue: 'Father and son engine', quiz: true,
    alt: 'A bright yellow early steam engine with a very tall black chimney steams along a green valley. On the footplate an older man in a top hat shovels coal while a younger man holds the lever.',
    look: 'StephenSON: father George shovels, son Robert drives.',
    draw: () => [K.sky('#a9d8e6', '#e9f3dc', { to: 180, steps: 4 }), p('M0 168C70 120 150 130 220 158C290 130 350 126 400 150V300H0Z', '#8fbf5e'), p('M0 200C90 176 250 186 400 196V300H0Z', '#5f9a4a'), K.repeat([[34, 192, 1], [372, 188, .8]], K.oak(0, 0, .5, '#3f7a44')),
      M.puffs([[318, 40, 20], [286, 26, 27], [246, 34, 30], [202, 24, 30], [160, 38, 26], [122, 28, 22], [84, 38, 18]], C.white, '#b9d0d4'),
      box(0, 272, 400, 28, '#a08a66'), p(range(12, i => `M${i * 36 + 4} 276h22v9h-22Z`).join(''), '#5a3a24'), box(0, 268, 400, 7, '#6b7678'),
      // tender
      form('M8 206H108V252H8Z', '#e5a52f', 'M0 232H110V260H0Z'), box(4, 202, 108, 7, C.ink), M.puffs([[24, 202, 10], [42, 198, 13], [62, 201, 11], [80, 203, 9]], '#2a2a30'), K.repeat([[34, 250], [84, 250]], M.wheel(0, 0, 21, 8, '#b5731f', C.ink, .2)),
      box(104, 244, 78, 9, C.ink),
      // firebox and boiler
      s('M212 214L300 236', '#6b7678', 9), form('M160 168H190V250H160Z', '#4a4f55', 'M160 220H200V260H160Z'), p('M163 192H176V222H163Z', C.orange), form('M186 164H314V220H186Z', '#f2c22e', ['M180 200H320V230H180Z'], '#8a4a12', .45), s('M210 164V220M240 164V220M270 164V220M300 164V220', C.goldDk, 4), box(186, 170, 128, 7, '#ffe48a'), box(232, 146, 18, 19, C.goldDk), e(241, 146, 11, 8, C.gold),
      form('M312 58H336V240H312Z', C.ink, 'M326 50H340V250H328Z', '#000000', .5), p('M308 58L302 42 312 50 318 40 324 50 330 40 336 50 346 42 340 58Z', C.white), p('M306 220H346L352 244H300Z', C.ink), s('M312 92H336M312 140H336', C.gold, 4),
      form('M196 196L232 206 226 222 190 212Z', '#3a4a55', 'M190 206L232 216V226H190Z'), box(176, 236, 188, 10, C.ink), box(358, 230, 14, 20, C.red),
      M.wheel(296, 232, 40, 12, '#f2c22e', C.ink, .17), M.wheel(206, 250, 21, 8, '#f2c22e', C.ink, .2), s('M226 214L304 224', '#c4ccd0', 7), c(304, 224, 6, C.ink),
      // Robert, driving
      form('M130 172C118 176 116 198 118 216L120 250H156L158 214C158 194 156 176 146 172Z', '#8c2f2a', 'M142 160H170V260H142Z'), p('M133 172L139 204 145 172Z', C.white), s('M148 186L166 194 178 178', '#a8443a', 11), s('M184 206L178 166', '#dfe6e8', 5), at(178, 178, .34, K.hand('fist'), { rot: -30 }), at(139, 146, .46, K.head({ hair: 'short', hairC: '#6b3f22' })), 
      // George, shovelling
      form('M64 150C48 154 44 178 46 204L48 246H86L90 206C92 180 88 156 78 150Z', '#26344f', 'M74 140H100V250H78Z'), p('M62 150L69 178 77 150Z', C.white), s('M56 226L114 208', '#a8713a', 6), p('M108 204L132 192 142 206 122 222Z', '#8fa0a3'), M.puffs([[126, 200, 7], [134, 203, 6]], '#2a2a30'), s('M56 166L50 196 68 220', '#36476a', 12), s('M82 166L98 190 96 210', '#1d2940', 12), at(68, 221, .34, K.hand('fist')), at(94, 212, .34, K.hand('fist')), at(69, 122, .48, K.head({ hair: 'short', hairC: '#d9d6cf', old: true, hat: 'tall' }))] },

  { id: G + 'brunel', cue: 'Bridge man, Great Western', quiz: true,
    alt: 'A giant man in a very tall black hat with a cigar rises out of a deep gorge and holds up a suspension bridge by its chains. A steam train crosses the bridge and an iron ship sails underneath.',
    look: 'Brunel, hat, cigar and all: he strings the bridge, runs the railway over it and sends the ship below.',
    draw: () => [K.sky('#f3a877', '#fbe3b8', { to: 230, steps: 5 }), K.rays(200, 190, 18, '#fff3cf', { opacity: .35, from: 180, sweep: 180 }),
      // Brunel
      form('M200 170C140 172 104 190 92 300H308C296 190 260 172 200 170Z', '#2b2f3a', 'M210 160H320V310H226Z', '#000000', .35), p('M174 168L200 236 226 168Z', C.white), p('M182 172L200 188 218 172 220 190 200 182 180 190Z', '#5d1a2b'), p('M172 168L156 196 168 204 200 262 182 200ZM228 168L244 196 232 204 200 262 218 200Z', '#434a5a'), 
      at(200, 122, .92, K.head({ hair: 'short', hairC: '#2a1c18' })), p('M171 128C168 146 172 156 180 162C174 150 174 138 173 126ZM229 128C232 146 228 156 220 162C226 150 226 138 227 126Z', '#2a1c18'), form('M168 90L172 4H228L232 90Z', '#1a1d26', 'M206 0H240V100H210Z', '#000000', .5), p('M148 88C170 100 230 100 252 88C246 106 226 106 200 106C174 106 154 106 148 88Z', '#1a1d26'), s('M169 82Q200 90 231 82', '#4a5266', 6),
      s('M208 146L240 154', '#7a4a2b', 8), c(241, 154, 5, C.orange), M.puffs([[254, 140, 7], [266, 126, 10], [262, 106, 12], [280, 92, 14]], '#fdf3e4', null),
      // cliffs and water
      box(0, 262, 400, 38, '#3f8c98'), K.foam([[90, 274, 40], [260, 270, 40], [230, 290, 50]], '#bfe0e0', 3), form('M0 206H76L88 226 82 246 100 264 96 300H0Z', '#b0603a', 'M56 200H110V310H70L60 260Z', '#5a2412', .4), form('M400 206H324L312 226 318 246 300 264 304 300H400Z', '#94482c', 'M0 0', '#5a2412', .4), p('M0 198H78L74 212H0ZM400 198H322L326 212H400Z', '#7f9a4a'),
      // ship
      at(196, 282, 1, form('M-62-18H66L54 6H-48Z', '#1d2f38', 'M-70-6H70V10H-70Z', '#000000', .4), s('M-62-18H66', C.red, 4), s('M-34-18V-40M36-18V-40', C.brown, 3), box(-4, -40, 13, 22, C.ink), box(-4, -40, 13, 5, C.red)),
      // bridge
      form('M52 208V108H84V208Z', '#e3c28c', 'M70 100H90V210H72Z', '#8a5a2c', .45), form('M316 208V108H348V208Z', '#e3c28c', 'M334 100H350V210H336Z', '#8a5a2c', .45), box(46, 100, 44, 11, '#c9a468'), box(310, 100, 44, 11, '#c9a468'), p(K.arch(60, 160, 16, 44) + K.arch(324, 160, 16, 44), '#7a4a2b'),
      s('M0 168L68 106C96 148 116 164 130 172C160 196 240 196 270 172C284 164 304 148 332 106L400 168', '#4a2c1e', 6), s(range(13, i => { const x = 92 + i * 18, y = 194 - 60 * ((x - 200) / 115) ** 2; return `M${x} ${y}V206`; }).join('') + 'M20 154V206M40 134V206M360 134V206M380 154V206', '#4a2c1e', 2.500), box(0, 206, 400, 9, '#4a2c1e'), box(0, 206, 400, 3, '#c98b4a'),
      // hands on the chain
      s('M112 226C96 210 100 190 118 178', '#434a5a', 26), s('M288 226C304 210 300 190 282 178', '#22262f', 26), at(119, 180, .74, K.hand('fist'), { rot: -40 }), at(281, 180, .74, K.hand('fist'), { rot: 40, flip: true }),
      // train
      at(196, 206, 1, box(-60, -16, 26, 12, '#7a4a2b'), box(-30, -16, 24, 12, '#7a4a2b'), box(-2, -14, 34, 10, '#2f6b50'), box(-4, -22, 12, 18, '#2f6b50'), box(24, -25, 5, 12, C.ink), box(12, -18, 6, 5, C.gold), K.dots([[-54, -3], [-40, -3], [-24, -3], [-12, -3], [2, -3], [14, -3], [26, -3]], C.ink, 7))] },

  { id: N + 'baird', cue: 'First television, dummy', quiz: true,
    alt: 'An old wooden television stands on a stack of logs in a dark purple room. On its flickering orange screen is the face of a ventriloquist’s dummy with rosy cheeks, a hinged jaw and a tartan bow tie.',
    look: 'LOGIE Baird on his logs: his first star was a dummy’s head, and the bow tie is Scottish.',
    draw: () => [box(0, 0, 400, 300, '#2a1b3d'), p('M96 60L0 0H400L304 60V216L400 300H0L96 216Z', '#ff9a4a', 'opacity=".18"'), box(0, 246, 400, 54, '#1c1129'), 
      // logs
      ...[[90, 270], [146, 270], [202, 270], [258, 270], [314, 270]].map(([x, y]) => [c(x, y, 29, '#5a3322'), c(x, y, 23, '#d9a860'), c(x, y, 16, 'none', 'stroke="#b5803f" stroke-width="3"'), c(x, y, 8, 'none', 'stroke="#b5803f" stroke-width="3"')]),
      // cabinet
      s('M176 40L132-6M222 40L272-6', '#c4ccd0', 4), form('M78 40H322V242H78Z', '#8a4f2a', ['M260 30H330V250H270Z', 'M70 226H330V250H70Z'], '#2a120a', .4), box(70, 34, 260, 12, '#a8693a'), s('M90 58V228', '#b5774a', 4), p('M106 62H262V218H106Z', '#1b0f0c'),
      clip('M114 76C114 70 118 70 124 70H244C250 70 254 70 254 76V204C254 210 250 210 244 210H124C118 210 114 210 114 204Z', box(110, 66, 150, 150, '#f0702a'), c(184, 130, 78, '#ffb04a'),
        // dummy
        p('M130 220C132 192 156 184 184 184C212 184 236 192 238 220Z', '#2a1b3d'), form('M150 104C148 78 168 70 184 70C200 70 220 78 218 104L216 150C214 176 202 188 184 188C166 188 154 176 152 150Z', '#ffe3b0', 'M190 60H230V200H196Z', '#c4622a', .5), p('M148 110C142 74 164 62 188 64C214 64 226 82 220 110C214 92 204 88 186 90C166 86 154 92 148 110Z', '#4a1d14'), 
        c(169, 118, 11, C.white), c(201, 118, 11, C.white), c(170, 119, 5.500, C.ink), c(202, 119, 5.500, C.ink), s('M157 101Q168 92 179 100M191 100Q202 92 213 101', '#4a1d14', 5), c(160, 140, 8, '#e0502a'), c(210, 140, 8, '#e0502a'), p('M181 124H189L193 140H177Z', '#e8a05c'), p('M164 148H206V156H164Z', '#5a1410'), s('M166 148V180M204 148V180', '#5a1410', 4), s('M174 162H196', '#e8a05c', 3),
        s(range(14, i => `M${112 + i * 11} 66V214`).join(''), '#8a2a10', 2.500, 'opacity=".35"')),
      // tartan bow tie, breaking out of the screen
      form('M184 202L148 184V222ZM184 202L220 184V222Z', '#c1272d', 'M184 202L220 206V224H184Z'), s('M158 188V216M170 194V210M198 194V210M210 188V216M148 203H220', '#1f4c39', 4), c(184, 203, 9, '#8c1b27'),
      c(292, 86, 15, '#e5a52f'), s('M292 86L300 76', C.ink, 4), c(292, 126, 15, '#e5a52f'), s('M292 126V113', C.ink, 4), s('M280 158H304M280 170H304M280 182H304M280 194H304', '#3a1d10', 5)] },

  { id: N + 'radar-lovell', cue: 'Radar and radio telescope', quiz: true,
    alt: 'A gigantic white dish on a lattice frame points up at a starry green night sky. In the corner a round radar screen glows, its sweeping beam picking out three little aeroplanes.',
    look: 'Two listeners: Watson-Watt’s radar catches planes, Lovell’s giant dish at Jodrell Bank hears the stars.',
    draw: () => [K.sky('#06231f', '#1f6b5c', { to: 260, steps: 5 }), K.dots([[30, 30], [70, 60], [120, 24], [170, 50], [220, 18], [370, 30], [386, 90], [24, 100], [140, 90], [340, 12], [270, 30]], '#f3ffe0', 5), K.dots([[50, 80], [96, 40], [200, 80], [386, 60], [150, 120], [10, 60], [250, 60]], '#8fcfb0', 3), p('M330 34l5 14 14 5-14 5-5 14-5-14-14-5 14-5Z', '#fff6b8'),
      p('M0 254C120 236 280 238 400 250V300H0Z', '#0b2c22'),
      // tower
      s('M196 262L238 156L262 262M340 262L300 156 276 262M210 226H252M218 200H290M286 226H330M196 262L252 226M210 226L262 262M340 262L286 226M330 226L276 262M238 156H300', '#c4d4d0', 6), box(182, 260, 174, 9, '#8fa8a2'), K.dots([[196, 274], [226, 274], [312, 274], [342, 274]], '#c4d4d0', 13),
      // dish pointing to the upper right
      at(266, 146, 1, p('M-116-6C-110 66-54 104 0 104C54 104 110 66 116-6Z', '#eef5f2'), p('M0 104C54 104 110 66 116-6H70C66 50 40 90 0 104Z', '#9db5b0'), s('M-84 60C-40 30 40 30 84 60M-56-2C-52 50-30 90 0 104M56-2C52 50 30 90 0 104', '#9db5b0', 3), e(0, -6, 116, 32, '#dfeae6'), e(0, -3, 104, 25, '#8fa8a2'), e(-10, 0, 80, 17, '#b9cbc6'), s('M-70-4L0-92 70-4M0 4V-92', '#eef5f2', 5), c(0, -96, 9, C.red), { rot: 24 }),
      // radio waves
      s('M352 6Q376 18 384 44M368-8Q396 8 404 36', '#ffe48a', 5),
      // radar screen
      c(84, 212, 78, '#26343a'), c(84, 212, 78, 'none', 'stroke="#5f7a78" stroke-width="6"'), c(84, 212, 64, '#0d4a2a'), p('M84 212L84 148A64 64 0 0 1 139 180Z', '#7df08a', 'opacity=".55"'), s('M84 212L139 180', '#d6ffd0', 5), c(84, 212, 42, 'none', 'stroke="#3fae62" stroke-width="2.500"'), c(84, 212, 21, 'none', 'stroke="#3fae62" stroke-width="2.500"'), s('M20 212H148M84 148V276', '#3fae62', 2), 
      K.repeat([[106, 178, .95, ' rotate(40)'], [54, 196, .8, ' rotate(40)'], [66, 246, .8, ' rotate(40)']], p('M0-16L3-5 17 3V7L3 3 2 11 6 15H-6L-2 11-3 3-17 7V3L-3-5Z', '#d6ffd0')), K.dots([[26, 154], [142, 154], [26, 270], [142, 270]], '#8fa8a2', 7)] },

  { id: N + 'turing', cue: 'Machine in his head', quiz: true,
    alt: 'A giant dark blue head in profile against a coral background. A long paper tape of squares, some with a black dot, runs right through the head past little cogs and a pointer, and comes out as the screen of a modern laptop.',
    look: 'Turing’s machine was never built: a tape and a reader inside his mind, and every computer came out of it.',
    draw: () => [box(0, 0, 400, 300, '#f08a6c'), c(170, 130, 176, '#f4a183'), c(170, 130, 138, '#f8bb9c'),
      form('M132 14C196 10 236 44 240 88C241 98 236 106 238 116L268 158C272 168 254 170 248 174L254 188 246 196 252 208 243 218C250 240 234 258 206 257C194 257 184 254 176 250L186 300H52L60 214C22 162 32 22 132 14Z', '#1f3158', 'M50 300L60 214C22 162 32 22 132 14C74 44 64 140 98 200C114 230 116 270 114 300H50Z', '#0c1428', .5), 
      c(140, 116, 84, '#2f4a80'), p(M.cog(98, 84, 30, 10), C.gold), c(98, 84, 11, '#2f4a80'), p(M.cog(144, 62, 23, 8), '#f4a183'), c(144, 62, 8, '#2f4a80'), p(M.cog(181, 86, 19, 8), C.goldLt), c(181, 86, 7, '#2f4a80'),
      // laptop
      p('M292 246H400V262H282Z', '#6b7678'), form('M300 122H400V246H300Z', '#2b3a44', 'M392 110H400V260H392Z'), box(310, 132, 90, 104, '#bfe6ea'), s('M362 144H392M362 158H384', C.teal, 6), p('M320 196h20v24h-20Z', C.rose), p('M348 196h20v24h-20Z', C.gold), p('M376 196h20v24h-20Z', C.green), p('M270 262H400V273H260Z', '#a9b6ba'),
      // tape, running out of the head into the screen
      p('M-10 138H270V184H-10Z', C.ink, 'opacity=".3" transform="translate(0 7)"'), box(-10, 138, 358, 44, C.paper), s(range(9, i => `M${8 + i * 42.5} 138V182`).join('') + 'M-10 138H348M-10 182H348', C.ink, 4), K.dots([[29, 160], [114, 160], [242, 160], [327, 160]], C.ink, 20),
      p('M136 102H176V122L156 140 136 122Z', C.red), p('M156 102H176V122L156 140Z', C.redDk), s('M135 138H178V182H135Z', C.red, 8)] },

  { id: N + 'berners-lee', cue: 'Web, Christmas present', quiz: true,
    alt: 'The globe, criss-crossed by a glowing white web of lines and dots, is tied up with a gold ribbon and a huge bow like a Christmas present. It stands in snow on red, with fir branches and baubles above.',
    look: 'The whole world wrapped in a web, unwrapped on Christmas Day.',
    draw: () => [box(0, 0, 400, 300, '#b3222b'), c(200, 166, 170, '#c4323a'), c(200, 166, 134, '#d44c4e'), K.dots([[40, 130], [66, 196], [26, 226], [100, 100], [346, 120], [372, 180], [330, 222], [300, 84], [92, 236], [384, 232], [60, 96]], C.white, 8),
      // fir
      s('M-6 6C60 26 110 24 160 6M406 6C340 26 290 24 240 6', '#4a2c1e', 6), s(range(13, i => { const x = 4 + i * 12, y = 10 + 14 * Math.sin(i / 4); return `M${x} ${y}l10 22M${x} ${y}l16 10M${x} ${y}l-6 22M${400 - x} ${y}l-10 22M${400 - x} ${y}l-16 10M${400 - x} ${y}l6 22`; }).join(''), '#1f5c3f', 6), [[48, 60, C.gold], [120, 54, '#7fc0d8'], [352, 60, '#7fc0d8'], [282, 52, C.gold]].map(([x, y, col]) => [s(`M${x} ${y - 30}V${y - 12}`, C.white, 2), form(`M${x - 14} ${y}a14 14 0 1 0 28 0a14 14 0 1 0-28 0Z`, col, `M${x + 3} ${y - 20}H${x + 20}V${y + 20}H${x - 2}Z`)]),
      p('M0 262C80 244 140 256 200 254C270 250 330 246 400 260V300H0Z', C.white), p('M0 282C100 270 300 272 400 280V300H0Z', '#cfe0e8'), e(200, 268, 90, 10, '#9fb8c6', 'opacity=".7"'),
      // globe
      form('M106 172a94 94 0 1 0 188 0a94 94 0 1 0-188 0Z', '#2f78b0', 'M236 70C268 130 262 220 190 270H310V70Z', '#0e2a4a', .4), clip('M106 172a94 94 0 1 0 188 0a94 94 0 1 0-188 0Z', p('M120 106C146 84 176 78 196 90C204 104 190 116 176 118C172 134 152 136 148 150C156 162 176 160 184 176C188 200 168 220 160 244C146 236 146 214 140 200C126 192 112 176 108 156ZM216 92C240 84 268 94 284 118C296 140 290 150 276 148C262 142 252 152 256 168C266 182 262 204 246 222C234 214 234 196 226 184C214 176 208 164 214 150C224 142 232 136 224 124C216 116 210 102 216 92Z', '#6dae5c'),
        s('M130 116L176 100 220 112 262 122 288 170 254 208 200 236 148 216 118 170 130 116L164 148 220 112 236 164 200 236M164 148L176 100M164 148L118 170M164 148L148 216M164 148L236 164M236 164L262 122M236 164L254 208M236 164L288 170M148 216L236 164', '#fffaf0', 2.800)), K.dots([[130, 116], [176, 100], [220, 112], [262, 122], [286, 170], [254, 208], [200, 236], [148, 216], [118, 170], [164, 148], [236, 164]], C.white, 11), K.dots([[130, 116], [176, 100], [220, 112], [262, 122], [286, 170], [254, 208], [200, 236], [148, 216], [118, 170], [164, 148], [236, 164]], C.red, 4),
      // ribbon
      p('M188 79C178 130 178 214 188 265H212C222 214 222 130 212 79Z', C.gold), p('M203 78H212C222 130 222 214 212 265H203C210 214 210 130 203 78Z', C.goldDk), 
      form('M200 82C170 90 134 82 132 58C132 34 176 40 200 76Z', C.gold, 'M200 82C176 78 156 70 146 54C160 50 186 62 200 76Z', C.goldDk, .9), form('M200 82C230 90 266 82 268 58C268 34 224 40 200 76Z', C.gold, 'M200 82C224 78 244 70 254 54C240 50 214 62 200 76Z', C.goldDk, .9), p('M192 84L160 124 178 120 184 136 204 88ZM208 84L240 124 222 120 216 136 196 88Z', C.goldLt), form('M184 74C184 62 216 62 216 74V84C216 96 184 96 184 84Z', C.goldLt, 'M204 60H220V100H206Z', C.goldDk, .6)] },

  { id: N + 'whittle', cue: 'Jet engine, whistle', quiz: true,
    alt: 'An air force officer in a grey-blue cap blows a whistle at the front of an enormous jet engine cut open to show its insides: cold blue air enters the fan, orange flames burn in the middle and hot gas blasts out of the back.',
    look: 'Whittle, whistle, whoosh: air in at the front, fire in the middle, thrust out of the back.',
    draw: () => [K.sky('#dfe9ef', '#f7f3e6', { to: 300, steps: 4 }), K.cloud(330, 50, .8, C.white), K.cloud(212, 36, .5, C.white), box(0, 268, 400, 32, '#a9b2b6'), box(0, 268, 400, 5, '#8a959a'),
      // exhaust
      p('M344 118L420 96V260L344 226Z', '#f7b13c'), p('M344 134L420 120V236L344 210Z', '#f2622a'), p('M344 152L420 146V208L344 192Z', '#fff0b0'),
      // casing cut open
      form('M126 86C160 72 230 72 268 92C300 104 330 112 350 116V228C330 232 300 240 268 252C230 272 160 272 126 258Z', '#6b7a84', ['M126 200H360V280H126Z'], '#1d2f38', .35), p('M136 98C170 88 226 88 262 106C296 118 326 124 344 128V216C326 220 296 226 262 238C226 256 170 256 136 246Z', '#2a3a46'),
      box(126, 164, 218, 16, '#c4ccd0'), box(126, 173, 218, 7, '#8a969c'),
      // compressor blades
      [[176, 66], [192, 58], [207, 50]].map(([x, r]) => [p(`M${x} ${172 - r}h9v${2 * r}h-9Z`, '#dfe6e8'), p(`M${x + 5} ${172 - r}h4v${2 * r}h-4Z`, '#8a969c')]),
      // combustion
      form('M224 112L262 116 292 128V152L224 148Z', '#a8572c', 'M224 140H300V160H224Z'), form('M224 232L262 228 292 216V192L224 196Z', '#a8572c', 'M224 220H300V240H224Z'), p('M230 130C244 116 262 122 290 136V142C266 146 244 146 230 130ZM230 214C244 228 262 222 290 208V202C266 198 244 198 230 214Z', '#ffc83d'), p('M234 130C246 124 260 128 272 136C258 140 244 138 234 130ZM234 214C246 220 260 216 272 208C258 204 244 206 234 214Z', C.white),
      // turbine
      [[302, 42], [316, 40]].map(([x, r]) => [p(`M${x} ${172 - r}h8v${2 * r}h-8Z`, '#e5a52f'), p(`M${x + 4} ${172 - r}h4v${2 * r}h-4Z`, C.goldDk)]), p('M326 156L352 172 326 188Z', '#c4ccd0'),
      // intake fan
      e(140, 172, 30, 90, '#55646e'), e(140, 172, 23, 78, '#1d2f38'), s(range(12, i => { const a = i * Math.PI / 6; return `M${140 + 5 * Math.cos(a)} ${172 + 14 * Math.sin(a)}L${140 + 20 * Math.cos(a + .2)} ${172 + 70 * Math.sin(a + .2)}`; }).join(''), '#c4ccd0', 5), form('M136 152C122 156 114 164 108 172C114 180 122 188 136 192C146 190 146 154 136 152Z', '#dfe6e8', 'M100 174H150V200H100Z'),
      p('M180 268L190 246H210L220 268ZM280 268L286 240H302L312 268Z', '#55646e'),
      // cold air
      ...[[74, 96], [90, 140]].map(([x, y], i) => at(x, y, .95, p('M-36-6H0V-16L20 0 0 16V6H-36Z', '#6fc0e6'), { rot: i ? 6 : 14 })),
      // officer
      at(-6, 66, .8, form('M58 196C26 198 6 214 0 250V300H122C122 250 104 200 58 196Z', '#4a6078', 'M66 190H130V310H76Z'), p('M38 196L58 240 78 196Z', '#bcd0dc'), p('M54 208H62L66 236 58 246 50 236Z', C.ink), p('M36 194L24 222 36 226 58 268 46 214ZM80 194L92 222 80 226 58 268 70 214Z', '#5d7590'),
      at(56, 148, .84, K.head({ hair: 'short', hairC: '#6b4a30', beard: 'moustache' })), form('M22 124C12 104 28 88 56 88C84 88 100 104 90 124Z', '#4a6078', 'M62 80H104V130H70Z'), box(23, 117, 66, 10, '#26343f'), p('M24 126C40 120 72 120 88 126C92 136 80 136 56 134C32 136 20 136 24 126Z', '#1b252d'), c(56, 116, 8, C.gold),
      form('M64 160H86V166H84A10 10 0 1 1 66 170Z', C.gold, 'M60 172H100V190H60Z', C.goldDk, .7), c(75, 173, 4, C.ink), s('M108 234L104 206 88 180', '#4a6078', 20), at(90, 184, .56, K.hand('fist'), { rot: -120 })), s('M100 226Q108 218 108 208M108 234Q122 222 121 206', '#d9772a', 5)] },

  { id: N + 'hovercraft-harrier', cue: 'Hover and jump jet', quiz: true,
    alt: 'A hovercraft skims over a turquoise sea on a fat black skirt of air, with a big red cockerel flapping on its roof. Behind it a grey jump jet rises straight up on four columns of air.',
    look: 'COCKERELL’s hovercraft floats on a cushion of air, and the Harrier jumps straight up.',
    draw: () => [K.sky('#7fd6d6', '#e3f6ea', { to: 190, steps: 4 }), c(60, 60, 28, '#fff3c0'), K.cloud(150, 40, .6, C.white), box(0, 186, 400, 114, '#1f9a9c'), box(0, 186, 400, 8, '#5fc4bf'), K.foam([[10, 212, 60], [330, 206, 60], [350, 230, 40], [6, 240, 30]], '#a9e6df', 4),
      // jump jet
      ...[[288, -10], [306, -4], [338, -4], [356, -10]].map(([x, d]) => [p(`M${x - 5} ${98 + d}H${x + 5}L${x + 14} ${184 + d}H${x - 14}Z`, '#fffaf0', 'opacity=".85"'), e(x, 180 + d, 20, 8, '#fffaf0')]),
      at(322, 66, 1, form('M-66-4L-78-34H-60L-40-10 20-16C30-28 44-28 50-14L76-2C80 2 78 6 70 8L30 16H-30C-50 14-62 6-66-4Z', '#7d8f96', 'M-80 4H90V30H-80Z'), p('M8-15C16-28 36-28 42-13Z', '#1c4b56'), p('M-8 0L-46 24H-26L20 4Z', '#5f6f76'), p('M-58-2L-84 8H-68L-46 4Z', '#5f6f76'), e(18, 2, 8, 9, '#26343f'), c(-28, 4, 6, '#274f9a'), c(-28, 4, 2.500, C.red), box(-38, 13, 9, 9, '#26343f'), box(-20, 15, 9, 9, '#26343f'), box(12, 15, 9, 9, '#26343f'), box(30, 13, 9, 9, '#26343f')),
      // spray
      M.puffs([[20, 262, 24], [44, 272, 24], [78, 274, 20], [112, 276, 18], [146, 274, 20], [180, 277, 18], [214, 274, 20], [250, 275, 20], [288, 273, 24], [324, 266, 26], [354, 272, 18]], '#e8fbf8', '#8fd6d0'),
      // hovercraft
      form('M26 232C20 244 22 268 42 272L320 272C338 268 336 244 328 232Z', '#1d2a33', 'M20 256H340V280H20Z', '#000000', .4), s(range(11, i => `M${50 + i * 25} 236Q${44 + i * 25} 254 ${50 + i * 25} 270`).join(''), '#3f5460', 4),
      form('M28 232C40 216 60 210 80 210H296C316 212 328 222 330 232Z', '#e8542f', 'M190 200H340V240H200Z', '#5d0f1c', .3), box(26, 228, 306, 8, '#fff0d8'),
      form('M112 210L122 166H258L292 210Z', '#fffaf0', 'M210 160H300V214H222Z', '#2f7f86', .3), p('M130 176H158V194H126ZM166 176H194V194H166ZM202 176H230V194H202ZM238 176H252L266 194H238Z', '#1c4b56'), form('M64 210V160H76V210Z', '#5f6f76', 'M71 150H80V220H71Z'), e(70, 158, 8, 42, '#1d2a33', 'opacity=".25"'), e(70, 134, 6, 22, '#fff0d8'), e(70, 182, 6, 22, '#fff0d8'), c(70, 158, 8, C.gold),
      // cockerel
      at(168, 164, 1.04, s('M-6-16L-10 0M8-16L8 0M-18 2H-4M2 2H16', C.gold, 5), p('M-26-40C-56-40-66-66-58-92C-52-78-44-72-40-72C-48-92-40-104-30-108C-32-88-22-72-14-64Z', '#1c4b56'), p('M-26-40C-46-44-52-60-50-74C-40-62-26-54-14-56Z', '#2f7f86'), form('M-32-36C-32-56-12-58 4-64C10-76 14-92 28-94C42-94 46-80 40-70C42-40 28-12 0-12C-20-12-32-22-32-36Z', '#c1272d', 'M-40-26C-10-18 20-26 44-60V0H-40Z', '#5d0f1c', .4), p('M14-88C10-104 20-106 22-98C24-110 34-108 34-98C40-104 46-98 42-88Z', '#ff5a3c'), p('M42-84L58-78 42-72Z', C.gold), p('M40-72C48-70 48-56 40-56C36-60 36-68 40-72Z', '#ff5a3c'), c(33, -82, 3, C.ink), form('M-14-46C-34-62-40-92-24-116C-18-104-14-100-10-98C-8-112 0-120 8-122C6-108 10-98 12-88C20-70 14-46-14-46Z', '#e8842b', 'M-14-46C-10-70-2-90 8-122L30-60Z', '#842622', .5))] },

  { id: N + 'concorde', cue: 'Supersonic, two countries', quiz: true,
    alt: 'Seen from above, a slim white aeroplane with a needle nose and curved triangular wings streaks up into a violet sky. Two trails, one from a British clock tower and one from the Eiffel Tower across the sea, join together behind it.',
    look: 'Concorde means agreement: Britain and France, two trails that join in one needle-nosed plane.',
    draw: () => [K.sky('#2a1650', '#f0709a', { to: 270, steps: 7 }), K.dots([[30, 30], [80, 70], [130, 20], [290, 26], [340, 70], [380, 30], [60, 120], [360, 120]], '#f6e6ff', 4),
      // trails
      p('M190 206C186 236 130 236 76 262L108 270C160 256 206 250 212 206Z', '#fff3f0'), p('M210 206C214 236 270 236 324 262L292 270C240 256 194 250 188 206Z', '#ffd6dc'), 
      // sea and coasts
      p('M0 262C60 250 140 262 200 262C260 262 340 250 400 262V300H0Z', '#2b3b86'), K.foam([[170, 276, 60], [186, 288, 40]], '#8f9ae0', 3), p('M0 254L60 250 120 262 136 300H0Z', '#fff3e6'), p('M0 246C40 242 90 246 122 262L100 264 60 258 0 262Z', '#4f9a5a'), p('M400 246C360 242 310 246 278 262L264 300H400Z', '#4f9a5a'), p('M400 274C360 266 310 272 270 286L264 300H400Z', '#3a7a48'),
      // clock tower
      form('M44 250V168H72V250Z', '#e0b05a', 'M60 160H80V254H60Z', '#5a2412', .4), form('M40 172V140H76V172Z', '#efc878', 'M60 130H80V176H60Z', '#5a2412', .35), p('M42 140L58 104 74 140Z', '#4a5a5c'), box(54, 122, 8, 9, C.gold), c(58, 156, 11, C.white), s('M58 156V149M58 156L63 158', C.ink, 2.500), s('M52 180V244M64 180V244', '#a8713a', 2.500),
      // Eiffel tower
      s('M322 252C334 220 340 180 342 130C344 180 350 220 362 252', '#5a2f3a', 9), s('M330 224H354M334 196H350M338 160H346M342 130V112', '#5a2f3a', 5), p('M328 252C330 236 354 236 356 252H350C346 244 338 244 334 252Z', '#5a2f3a'),
      // the aeroplane from above
      '<g transform="translate(38 0) scale(.81 1)">', form('M200 6C205 30 209 56 210 84C214 104 232 124 252 160C262 178 266 190 264 204L230 208 212 204 208 226H192L188 204 170 208 136 204C134 190 138 178 148 160C168 124 186 104 190 84C191 56 195 30 200 6Z', C.white, 'M200 0H280V240H200Z', '#6d5a9a', .4), p('M200 6C203 20 205 30 206 40H194C195 30 197 20 200 6Z', '#c9c2e0'), p('M192 62Q200 56 208 62L207 70Q200 65 193 70Z', C.ink), s('M200 176V228', '#4a3a80', 5), s('M192 84V200M208 84V200', '#a79fcb', 2), p('M154 188H164V210H154ZM168 190H178V212H168ZM222 190H232V212H222ZM236 188H246V210H236Z', '#4a3a80'), p('M154 210H164L159 236ZM168 212H178L173 238ZM222 212H232L227 238ZM236 210H246L241 236Z', '#ffc83d'), '</g>'] },

  { id: N + 'cash-machine', cue: 'Cash from the wall', quiz: true,
    alt: 'A smiling gentleman in a bowler hat leans out of a square hole in a yellow brick wall and hands a big fan of green banknotes to a woman in a red 1960s coat. A keypad and a card slot are set in the wall beside him.',
    look: 'A GOODFELLOW hands you cash through a hole in the wall.',
    draw: () => [box(0, 0, 400, 300, '#d9a94f'), K.brick(0, 0, 400, 270, 9, 7, '#c08f3a', 3), p('M57 30h57v30h-57ZM286 120h57v30h-57ZM0 180h57v30h-57ZM343 210h57v30h-57ZM171 240h57v30h-57Z', '#cb9a42'), box(0, 268, 400, 32, '#8a8494'), box(0, 268, 400, 6, '#b5afc0'),
      // machine
      form('M30 26H252V236H30Z', '#5f6d78', 'M30 214H260V240H30Z'), box(44, 40, 134, 150, '#1a2530'), p('M44 40H178L166 52H56Z', '#0d151c'),
      box(190, 44, 48, 34, '#8fe0c0'), s('M198 54H226M198 64H216', '#26493c', 4), p(range(12, i => `M${191 + (i % 3) * 17} ${90 + Math.floor(i / 3) * 17}h12v12h-12Z`).join(''), '#e8eef0'), box(190, 166, 48, 8, C.ink), box(200, 170, 28, 14, C.red), box(44, 200, 194, 12, C.ink),
      // good fellow
      clip('M44 26H178V190H44Z', form('M106 150C70 152 50 166 46 200H172C168 166 144 152 106 150Z', '#2f4a6b', 'M114 140H180V210H120Z'), p('M86 152L106 190 128 152Z', C.white), at(108, 108, .86, K.head({ hair: 'short', hairC: '#6b4a30', beard: 'moustache', lips: '#fffaf0' })), form('M72 86C70 48 146 48 144 86Z', '#1b1f28', 'M116 40H150V90H120Z', '#000000', .4)), p('M58 86C76 78 140 78 158 86C152 96 64 96 58 86Z', '#1b1f28'), s('M92 130Q108 142 124 130', '#a9483f', 4), p('M106 158L90 148V168ZM106 158L122 148V168Z', C.red),
      s('M66 176L104 206 166 200', '#3a5a80', 28), s('M160 200L172 199', C.white, 27), 
      // notes
      ...[-34, -14, 6, 26].map((r, i) => at(204, 198, 1, box(4, -20, 76, 38, i % 2 ? '#7fbf7a' : '#5fa565'), box(10, -14, 64, 26, i % 2 ? '#a9d9a0' : '#8fcb8a'), c(42, -1, 9, i % 2 ? '#5fa565' : '#3f8050'), { rot: r })), at(178, 198, .95, K.hand('grip'), { rot: 4 }),
      // customer
      form('M322 162C300 168 292 190 290 214L282 300H384L374 206C370 180 356 166 340 162Z', '#c1272d', 'M340 150H400V310H346Z'), K.dots([[318, 200], [317, 226], [316, 252]], C.goldLt, 8), s('M312 184L292 214 266 206', '#d9403c', 20), at(268, 208, .72, K.hand('open'), { flip: true, rot: 16 }),
      at(330, 116, .86, K.profile(), p('M18-40C34-14 6-24 0-6C-2 10-2 22-14 30C-30 40-52 30-56 10C-66-50-30-66-4-60C14-58 22-50 18-40Z', '#3a1f16'), { flip: true }), p('M306 170C316 160 344 156 352 168L346 180C334 174 318 176 310 184Z', '#e2574f'), p('M300 84C308 62 352 56 372 74L366 84Z', C.goldLt)] },

  { id: N + 'mri', cue: 'Scanner shows insides', quiz: true,
    alt: 'A patient lies on a table that slides through a big white ring. Where the ring passes over the body it turns see-through and shows a glowing red heart, pink lungs, a brown liver and coiled intestines. A screen shows the same organs.',
    look: 'MRI: Mansfield Reveals Insides, and nobody needs a knife.',
    draw: () => [box(0, 0, 400, 300, '#d6cdea'), box(0, 0, 400, 226, '#e3dcf2'), box(0, 222, 400, 78, '#b3a6d0'), box(0, 222, 400, 6, '#978ab8'),
      // screen
      box(18, 22, 96, 74, '#3b2f5c'), box(26, 30, 80, 58, '#141030'), e(54, 58, 11, 20, '#f09ab0'), e(80, 58, 11, 20, '#f09ab0'), p('M66 60C58 52 64 44 68 50C74 44 80 54 68 68Z', '#ff4a4a'), s('M66 96V112M46 112H86', '#3b2f5c', 6),
      // ring back
      form('M222 28C292 28 318 82 318 146C318 210 292 262 222 262C152 262 126 210 126 146C126 82 152 28 222 28Z', '#ffffff', 'M250 20H330V270H250C300 210 300 90 250 20Z', '#8a7cb8', .4), p('M222 56C274 56 292 100 292 146C292 192 274 232 222 232C170 232 152 192 152 146C152 100 170 56 222 56Z', '#1a1440'),
      // table
      box(0, 196, 400, 16, '#8a7cb8'), box(0, 196, 400, 5, '#c9bfe6'), box(40, 212, 40, 88, '#8a7cb8'), box(340, 212, 40, 88, '#8a7cb8'),
      // patient lying, head left
      p('M388 156C398 140 406 150 404 168V194H384Z', C.skin), box(12, 180, 76, 16, C.white), at(66, 160, .92, K.profile(), p('M-34-6C-46-44 0-58 20-40C24-34 14-32 4-30C-4-22-6-8-10 6C-18 16-32 14-34-6Z', '#7a4a2b'), { rot: -90 }), form('M104 142C150 126 210 128 250 140L330 148 392 156V194H110Z', '#7fc0c8', 'M100 176H400V200H100Z'), 
      // see-through part
      clip('M222 56C274 56 292 100 292 146C292 192 274 232 222 232C170 232 152 192 152 146C152 100 170 56 222 56Z', p('M104 120C160 98 230 104 292 124V196H110Z', '#3a4fae'), s('M104 120C160 98 230 104 292 124', '#8fd0ff', 5), s('M120 188H300', '#c9d8ff', 6, 'stroke-dasharray="7 7"'),
        form('M160 124C180 112 212 118 220 130C214 142 180 146 160 142Z', '#f7a5b8', 'M150 134H230V150H150Z'), form('M160 180C180 188 212 184 220 172C214 160 180 154 160 158Z', '#f7a5b8', 'M150 172H230V190H150Z'), form('M194 134C206 128 218 138 212 152C208 164 192 168 184 158C182 148 184 138 194 134Z', '#ff3b3b', 'M196 150H220V170H190Z'), form('M226 122C242 118 252 134 248 152C240 164 228 158 226 148Z', '#a8572c', 'M238 116H256V166H240Z'), s('M256 134Q272 126 280 138T262 150T280 160T258 168T276 178', '#ffc46a', 9), form('M230 164C240 160 250 170 244 182C234 186 226 176 230 164Z', '#e0a03c', 'M238 160H250V190H238Z')),
      p('M222 56C274 56 292 100 292 146C292 192 274 232 222 232C170 232 152 192 152 146C152 100 170 56 222 56Z', 'none', 'stroke="#c9bfe6" stroke-width="6"'), s('M150 70A104 122 0 0 1 188 42', C.white, 6), 
      s('M340 60Q356 90 340 120M358 48Q380 90 358 132', '#978ab8', 5, 'opacity=".8"')] },
];
