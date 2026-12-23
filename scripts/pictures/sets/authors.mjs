// Novelists and prose writers (contrast "authors"). A scene from the tested work, never a person at a desk; works still in copyright get generic ideas only.
import * as K from '../kit.mjs';
import * as M from '../props/makers.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;

export default [
  { id: 'arts.austen', cue: 'Ballroom and marriage', quiz: true,
    alt: 'In a pale blue ballroom a man in a black tailcoat turns away with his nose in the air, while a young woman in a white high-waisted dress watches him over her fan. Couples dance in pairs behind them.',
    look: 'He is all pride, she has sharp eyes over her fan, and everyone else is already in pairs, like her titles.',
    draw: () => [box(0, 0, 400, 300, '#9dbfd9'), range(5, i => p(`M${i * 84 - 4} 24h64v176h-64ZM${i * 84 + 3} 31v162h50v-162Z`, '#e8f1f4', 'fill-rule="evenodd"')), box(0, 0, 400, 12, '#e8f1f4'), box(0, 206, 400, 8, '#e8f1f4'), box(0, 214, 400, 86, '#e6cf9f'), p('M0 214H400V222H0Z', '#c9a96c'), p('M150 222H250L330 300H70Z', '#f1e0b8'),
      // chandelier
      s('M200 0V26M200 26V62M160 48Q160 70 200 66Q240 70 240 48M178 44Q178 62 200 62Q222 62 222 44', C.gold, 4), range(5, i => K.candle(160 + i * 20, [52, 48, 46, 48, 52][i], 12, { w: 6 })), K.dots(range(7, i => [170 + i * 10, 76 + [0, 5, 8, 10, 8, 5, 0][i]]), C.white, 6),
      // dancing pairs
      [[176, '#cf5f6a', '#26493c'], [222, '#e5a52f', '#5d1a2b']].map(([x, a, b]) => [s(`M${x - 8} 178L${x + 4} 168 ${x + 14} 178`, C.skin, 4), K.person(x - 10, 236, 76, { dress: 'gown', c: a, c2: a, hair: C.brown }), K.person(x + 15, 236, 80, { dress: 'coat', c: b, legs: C.white, hair: C.brownDk })]),
      // the proud man, facing left
      form('M96 168C60 178 48 206 44 300H196C196 236 190 186 160 170L136 160H112Z', '#1c2430', 'M140 150H210V310H150C158 250 160 200 140 150Z', '#000000', .35), p('M108 170L98 300H60L72 214C76 192 90 176 108 170Z', '#2c3746'),
      p('M98 172L88 238 108 262 128 176Z', '#f4ead2'), s('M52 214Q50 248 92 252L138 240M178 208Q184 236 150 250', '#1c2430', 24), s('M60 210Q58 242 94 244L132 234', '#3a4759', 4), s('M134 241L142 238', C.white, 20), at(144, 237, .55, K.hand('fist'), { rot: -14 }),
      at(120, 104, .86, K.profile(), p('M-44 36L6 42 4 74-18 84-46 74Z', C.white), p('M-46 54L4 60 0 68-46 62Z', '#d3d0c4'), p('M22-30C26-52 0-64-20-56C-50-52-52-16-40 8L-34 24-26 22C-28 8-24 2-18-2L-14 10H-8L-6-10C-2-24 12-24 22-30Z', '#3a2418'), { flip: true, rot: 15 }),
      // the young woman, facing left
      form('M276 176C268 186 268 200 272 212L236 300H372L334 212C340 198 336 182 326 174Z', C.white, 'M312 160H390V310H330C334 270 322 230 312 160Z', '#8fa9bd', .6), p('M271 206H335V218H270Z', '#cf5f6a'), p('M316 218L346 300H334L308 218Z', '#cf5f6a'), 
      s('M326 188Q340 224 290 240', C.white, 22), s('M322 226L262 236', C.skin, 13), at(262, 236, .5, K.hand('grip'), { flip: true, rot: 60 }),
      p('M250 226L196 178A74 74 0 0 1 262 152Z', '#f3c9c6'), p('M250 226L212 163 228 156ZM250 226L244 152 262 152ZM250 226L198 178 204 171Z', '#cf5f6a'), 
      at(300, 116, .8, K.profile(), p('M20-30C24-50 6-60-14-56C-24-76-60-70-58-48C-62-34-52-28-46-26C-46-8-42 6-34 14L-24 10C-26-2-22-8-14-8C-12 0-10 4-6 6C-4-8 0-20 20-30Z', '#8a5230'), p('M22-30L-48-34-46-26-20-20Z', '#cf5f6a'), { flip: true }), p('M268 186Q300 210 334 184L331 160H306C305 168 292 172 278 174Z', C.skin)] },

  { id: 'arts.dickens', cue: 'The empty bowl', quiz: true,
    alt: 'A thin, ragged boy holds up a huge empty bowl in a grey hall. A stout man in a blue coat with gold buttons looms over him with a raised finger, and rows of hungry boys watch.',
    look: 'Please sir, may I have some more? The bowl is far bigger than the boy’s dinner.',
    draw: () => [box(0, 0, 400, 300, '#66787a'), K.brick(0, 0, 400, 170, 5, 7, '#5a6b6d', 2.5), p(K.arch(40, 14, 62, 104), '#b9c7bd'), p(K.arch(142, 14, 62, 104), '#b9c7bd'), s('M71 16V118M40 66H102M173 16V118M142 66H204', '#4b5a5c', 5), p('M40 118H102L180 300H20ZM142 118H204L300 300H180Z', '#c9d4c6', 'opacity=".22"'),
      // boys at table
      K.repeat([[22, 158], [62, 156], [246, 156], [284, 158]], [p('M-17 44C-18 18-10 12 0 12C10 12 18 18 17 44Z', '#87795f'), at(0, 0, .34, K.head({ hair: 'short', hairC: '#6b4a30', skin: '#e9c7a5' }))]), box(0, 186, 312, 14, '#4a3527'), box(0, 200, 312, 100, '#39464a'),
      // boy
      form('M160 192C140 196 134 214 134 300H266C266 214 260 196 240 192Z', '#8d7452', 'M206 180H270V310H212Z'), p('M176 188H224L200 224Z', '#d9cdb2'), p('M226 262h22v24h-22Z', '#b0603a'), s('M228 264v20M246 264v20', C.paper, 1.5, 'stroke-dasharray="3 4"'), p('M186 178H214V196Q200 208 186 196Z', C.skinDk),
      s('M146 216L112 254 138 268', '#8d7452', 22), s('M254 216L288 254 262 268', '#725c40', 22),
      at(200, 124, 1.16, K.head({ hair: 'short', hairC: '#b98a4c', skin: '#f3d0ae', neck: false })), p('M178 146Q174 160 184 168L180 152ZM222 146Q226 160 216 168L220 152Z', '#c98d6c', 'opacity=".6"'), p('M162 104L150 90 168 92 164 72 182 86 190 64 204 84 220 66 224 86 240 76 236 96 250 94 238 108C230 92 170 92 162 104Z', '#b98a4c'), c(184, 118, 6.500, C.white), c(216, 118, 6.500, C.white), c(185, 116, 4.200, C.ink), c(217, 116, 4.200, C.ink),
      // bowl
      form('M116 226C116 276 150 296 200 296C250 296 284 276 284 226Z', '#c0803f', 'M214 220H300V310H200C240 290 250 260 214 220Z', C.brownDk, .4), e(200, 226, 84, 24, '#e0a25a'), e(200, 228, 72, 18, '#5a3521'), e(206, 233, 54, 11, '#744629'),
      at(132, 268, .62, K.hand('grip'), { rot: -24 }), at(268, 268, .62, K.hand('grip'), { rot: 24, flip: true }),
      // the beadle
      form('M400 60C340 60 306 110 304 190C303 240 310 280 320 300H400Z', '#26426b', 'M360 40H410V310H352C340 220 340 120 360 40Z'), s('M330 96C320 150 320 240 334 300', C.gold, 5), K.dots([[346, 128], [342, 162], [342, 196], [344, 230], [350, 264]], C.goldLt, 11), 
      s('M392 96L352 60 336 34', '#1d3355', 30), s('M341 42L336 34', C.red, 32), at(334, 30, .8, K.hand('fist'), { rot: -112 }), s('M330 6L324-14', C.skin, 10)] },

  { id: 'arts.stevenson', cue: 'Treasure map, potion', quiz: true,
    alt: 'A torn parchment map of an island with a dotted trail to a large red cross lies on a turquoise sea chart. A flask of bubbling green potion stands on the corner and a loop of rope lies beside it.',
    look: 'X marks the treasure, the rope is for the kidnapped boy, and the doctor’s potion is fizzing.',
    draw: () => [box(0, 0, 400, 300, '#1f7f88'), s(range(7, i => `M0 ${20 + i * 44}Q25 ${8 + i * 44} 50 ${20 + i * 44}T100 ${20 + i * 44}T150 ${20 + i * 44}T200 ${20 + i * 44}T250 ${20 + i * 44}T300 ${20 + i * 44}T350 ${20 + i * 44}T400 ${20 + i * 44}`).join(''), '#3b9aa0', 4),
      p('M44 50L100 36 150 42 220 26 280 34 356 20 362 80 354 130 370 190 358 262 300 256 240 270 180 260 110 276 40 264 46 200 34 150Z', '#123f4a', 'opacity=".45" transform="translate(7 9)"'),
      form('M44 50L100 36 150 42 220 26 280 34 356 20 362 80 354 130 370 190 358 262 300 256 240 270 180 260 110 276 40 264 46 200 34 150Z', '#efd7a0', ['M0 236C120 250 260 220 400 240V300H0Z', 'M330 0H400V300H340Z'], '#a8713a', .35), s('M130 42V268M242 28V266M38 148L360 134', '#d5b375', 2.5),
      form(curve([[92, 96], [140, 72], [196, 84], [246, 66], [304, 92], [322, 136], [296, 178], [250, 190], [226, 220], [168, 222], [120, 208], [84, 170], [102, 134]], true), '#8fae63', 'M60 170C140 210 240 180 330 120V250H60Z', '#4f7f53', .4), s(curve([[92, 96], [140, 72], [196, 84], [246, 66], [304, 92], [322, 136], [296, 178], [250, 190], [226, 220], [168, 222], [120, 208], [84, 170], [102, 134]], true), '#7a4a2b', 4),
      K.repeat([[140, 128], [168, 116], [192, 132, .8]], [p('M-22 14L0-24 22 14Z', '#8a5a3a'), p('M-22 14L0-24-4 14Z', '#c99a62')]), K.repeat([[130, 186], [158, 200, .8]], [s('M0 20Q4 4 0-8', C.brownDk, 5), p('M0-8C-8-20-20-16-24-6C-14-10-8-8 0-8C8-20 20-16 24-6C14-10 8-8 0-8C-2-22 4-26 12-26C4-20 4-14 0-8Z', C.greenDk)]),
      s('M108 150Q150 168 180 160T236 128', C.redDk, 6, 'stroke-dasharray="1 13"'), s('M244 96L292 144M292 96L244 144', C.red, 17), s('M246 97L268 119', '#e0705c', 5),
      at(76, 236, .28, M.wheel(0, 0, 40, 4, C.redDk, C.redDk), p('M0-86L14 0 0 86-14 0ZM-60 0L0-12 60 0 0 12Z', C.redDk)),
      // rope
      s('M-6 268C30 236 76 262 70 284C64 304 22 300 26 276C30 256 80 246 118 270C140 284 150 300 170 306', '#7a4a2b', 15), s('M-6 268C30 236 76 262 70 284C64 304 22 300 26 276C30 256 80 246 118 270C140 284 150 300 170 306', '#d9a860', 10), p('M-6 268C30 236 76 262 70 284C64 304 22 300 26 276C30 256 80 246 118 270C140 284 150 300 170 306', 'none', 'stroke="#a8713a" stroke-width="10" stroke-dasharray="2 9"'),
      // potion
      M.puffs([[330, 116, 18], [352, 92, 22], [326, 72, 16], [354, 50, 18], [336, 30, 11]], '#a9dc6a', '#5f9a4a'),
      p('M318 138H352V178L386 256C392 274 384 288 368 288H302C286 288 278 274 284 256L318 178Z', '#e3f2ea', 'opacity=".75"'), form('M308 200H362L384 256C388 272 382 282 368 282H302C288 282 282 272 286 256Z', '#6dbb3f', 'M345 190H400V290H352Z', C.greenDk, .4), e(335, 200, 27, 7, '#c4ee7c'), p('M312 130H358V142H312Z', '#f5faf4'), s('M300 254L320 206', C.white, 6, 'opacity=".7"'), [[330, 234, 7], [350, 254, 9], [322, 262, 5], [346, 220, 5]].map(q => c(...q, '#c4ee7c'))] },

  { id: 'arts.hardy', cue: 'Rooted in the fields', quiz: true,
    alt: 'A shepherd with a crook stands in a golden field with his sheep. Thick roots grow out of his boots deep into the brown earth. A crowded town is only a tiny dark smudge on the horizon.',
    look: 'Hardy like a hardy plant: rooted in the countryside, far from the crowd.',
    draw: () => [K.sky('#f7dc95', '#fdf2cf', { to: 150, steps: 3 }), c(86, 66, 34, '#fffaf0'), 
      p('M262 122V108h8V98h7v10h6V88l5-9 5 9v18h9V94h6v14h8V84h5v20h10V96h8v12h7v14Z', '#8d7f86'), K.dots(range(15, i => [258 + i * 7, 122 + (i % 2) * 2]), '#5f535c', 6), s('M274 92q-4-10 4-16M322 80q-5-10 5-18', '#c2b1ac', 5),
      p('M0 128C80 108 170 118 250 124C310 128 360 122 400 116V240H0Z', '#dba93f'), p('M0 156C100 128 260 146 400 140V250H0Z', '#eebb45'), s(range(9, i => `M${i * 50 - 20} 214Q${40 + i * 40} 170 ${130 + i * 20} 146`).join(''), '#cf9530', 4), K.oak(30, 152, .42, '#8a9a3e'), 
      p('M0 214C90 198 300 202 400 212V300H0Z', '#7a4a2b'), p('M0 214C90 198 300 202 400 212V222C300 210 90 208 0 226Z', '#7f9a3c'), p('M0 262C100 250 300 256 400 260V300H0Z', '#5a3322'), [[36, 250], [120, 284], [318, 240], [374, 274], [280, 286], [70, 278]].map(([x, y]) => e(x, y, 9, 5, '#a87850')),
      K.repeat([[72, 212, .82], [330, 212, .9], [276, 188, .5], [120, 184, .46]], M.sheep(0, 0, 1)),
      // roots
      s('M186 212C184 236 160 232 146 250C136 262 116 256 104 270M176 232C176 254 178 268 164 290M190 214C194 240 190 262 196 296M214 212C216 238 240 232 254 252C264 264 284 258 298 272M224 232C222 254 224 270 238 292M212 214C210 244 214 260 208 290', '#e8cf9d', 7), s('M150 246C140 244 128 238 122 230M250 246C262 244 270 238 278 232M194 258L180 272M212 262L222 276M164 286L150 296', '#e8cf9d', 4),
      // shepherd
      p('M180 160H198L196 208H178ZM202 160H220L222 208H204Z', '#5a4632'), p('M168 216C168 204 180 202 198 204V216ZM232 216C232 204 220 202 202 204V216Z', C.brownDk),
      s('M262 212V84C262 60 292 62 288 82C286 92 276 90 277 82', '#7a4a2b', 7), 
      form('M178 88C160 94 158 130 156 172C180 180 220 180 244 172C242 130 240 94 222 88Z', '#f3e7cb', 'M206 80H250V190H210Z', '#a8864f', .45), s('M186 100V132M194 100V132M206 100V132M214 100V132', '#c9ad7c', 2.5), s('M170 102L150 134 160 160', '#f3e7cb', 17), s('M230 102L248 128 260 126', '#e0cda4', 17), at(259, 126, .4, K.hand('fist'), { rot: -10 }), at(161, 162, .36, K.hand('fist'), { rot: 80 }),
      at(200, 62, .52, K.head({ hair: 'short', hairC: '#8a5a2c', beard: 'full' })), p('M168 48C182 38 218 38 232 48C218 56 182 56 168 48Z', '#a8713a'), p('M184 46C184 22 216 22 216 46Z', '#c08a4a'), s('M184 45Q200 50 216 45', C.redDk, 4)] },

  { id: 'arts.conan-doyle', cue: 'Doctor with magnifying glass', quiz: true,
    alt: 'A detective in a tweed cap and cape peers through a giant magnifying glass that makes one eye enormous. A doctor’s stethoscope hangs round his neck, and a street lamp glows in purple fog.',
    look: 'A detective’s lens and a doctor’s stethoscope: Doyle was the doctor who invented Holmes.',
    draw: () => [box(0, 0, 400, 300, '#4a3560'), c(338, 78, 130, '#5e4674'), c(338, 78, 86, '#7f6288'), c(338, 78, 48, '#c9a06c'),
      p('M0 60h50v-24h14v24h40V20h12v40h30v240H0Z', '#3a294e'), p('M14 92h16v26H14ZM62 92h16v26H62ZM14 150h16v26H14Z', '#c9a06c'), 
      s('M338 300V110', '#1b1526', 9), p('M318 66H358L350 108H326Z', C.goldLt), p('M314 66L338 44 362 66ZM326 106H350V114H326Z', '#1b1526'), s('M338 66V106M318 66L326 106M358 66L350 106', '#1b1526', 3), s('M320 128H356', '#1b1526', 6), M.puffs([[290, 226, 26], [330, 240, 30], [376, 228, 28], [404, 250, 30]], '#8c739a'), box(260, 246, 140, 54, '#8c739a'),
      // cape
      form('M130 214C70 224 40 256 30 300H300C292 256 262 224 206 214Z', '#a9794a', 'M172 200H310V310H190Z', C.brownDk, .35), s('M66 240V300M100 224V300M136 216V300M206 216V300M240 226V300M272 246V300M40 270H296M56 246H284', '#7a4f2f', 3.5), p('M118 220L168 262 222 218 206 206H132Z', '#8a5c36'), p('M150 210L170 236 190 210Z', C.white),
      // stethoscope
      s('M128 216C122 262 160 286 172 262C184 286 216 262 212 216M172 266V282', '#1b1526', 6), c(172, 284, 13, '#cfd8d8'), c(172, 284, 7, '#8fa0a3'),
      at(170, 142, 1.12, K.head({ hair: 'short', hairC: '#2a1c18' })),
      // deerstalker
      form('M120 120C112 60 142 34 170 34C198 34 228 60 220 120C200 106 140 106 120 120Z', '#b58650', 'M178 20H240V130H184Z', C.brownDk, .35), s('M132 64Q170 50 208 64M124 92Q170 74 216 92M150 40V104M190 40V104', '#7a4f2f', 3.5), p('M114 122C126 100 214 100 226 122C208 116 192 114 170 114C148 114 132 116 114 122Z', '#7a4f2f'), p('M108 122C120 104 220 104 232 122C240 132 236 138 228 134C206 122 134 122 112 134C104 138 100 132 108 122Z', '#8a5c36'),
      p('M170 34C156 16 138 20 142 32C146 40 160 38 170 34C184 16 202 20 198 32C194 40 180 38 170 34Z', '#7a4f2f'),
      // lens
      M.lens(212, 142, 46, -28, { glass: '#e9f6f4', opacity: 1 }), clip('M170 142a42 42 0 1 0 84 0a42 42 0 1 0-84 0Z', box(160, 90, 110, 110, C.skin), p('M224 90H270V200H232Z', C.skinDk, 'opacity=".6"'), p('M172 144C188 116 232 116 250 144C232 166 190 166 172 144Z', C.white), c(211, 141, 18, '#3f78ab'), c(211, 141, 9.500, C.ink), c(218, 134, 4.500, C.white), s('M172 143C188 115 232 115 250 143', C.ink, 5), s('M176 116Q210 94 246 114', '#2a1c18', 8)), s('M182 124A34 34 0 0 1 204 108', C.white, 5, 'opacity=".9"'),
      s('M286 300C290 270 280 250 262 240', '#8a5c36', 40), at(268, 250, .9, K.hand('fist'), { rot: -110 })] },

  { id: 'arts.waugh', cue: 'Reporter with a scoop', quiz: true,
    alt: 'A newspaper reporter in a hat runs down the long drive of a grand domed country house, holding high an enormous scoop of pink ice cream. Notebook pages fly behind him.',
    look: 'The reporter has his Scoop, and Brideshead is the great house behind him. Evelyn is a man, like the runner.',
    draw: () => [K.sky('#f5b48c', '#fce6c4', { to: 160, steps: 4 }), K.cloud(66, 60, .6, '#fdf0dc'), K.cloud(350, 80, .5, '#fdf0dc'),
      p('M0 150H400V300H0Z', '#7fa650'), p('M0 150H400V164H0Z', '#5f8a45'), range(6, i => p(`M${i * 26 - 8} 156q10-34 20 0ZM${400 - i * 26 - 12} 156q10-34 20 0Z`, '#3f6b3f')), p('M186 150H214L370 300H30Z', '#f3e2bb'), p('M204 150H214L370 300H270Z', '#dcc48f'),
      // house
      form('M74 152V96H150V84H250V96H326V152Z', '#ead2a0', 'M250 80H340V160H250Z', '#a87850', .4), p('M70 92H152V98H70ZM248 92H330V98H248ZM146 80L200 58 254 80V86H146Z', '#c9a468'), p('M178 60V46H222V60Z', '#ead2a0'), p('M174 46C174 14 226 14 226 46Z', '#5f8f8c'), p('M204 23C222 26 226 36 226 46H208Z', '#3f6f70'), p('M196 24V12H204V24Z', '#c9a468'), c(200, 9, 4, C.gold), s('M160 88V152M176 88V152M224 88V152M240 88V152', '#fff3d6', 6), K.repeat([[84, 106], [104, 106], [124, 106], [268, 106], [288, 106], [308, 106], [84, 130], [104, 130], [124, 130], [268, 130], [288, 130], [308, 130]], box(0, 0, 9, 15, '#6d6a78')), p(K.arch(192, 112, 16, 40), '#6d6a78'),
      e(176, 288, 74, 8, '#a08a55', 'opacity=".6"'),
      // runner, going right
      s('M160 206L126 232 96 220', '#2d3a5c', 21), p('M104 208L88 204C80 214 82 230 88 238L98 230Z', C.brownDk), s('M168 206L206 226 200 268', '#3b4a70', 22), p('M188 262H212C226 264 234 270 236 280H188Z', C.brownDk),
      s('M164 144L126 160 112 188', '#36456a', 17), at(112, 188, .46, K.hand('fist'), { rot: 100 }), at(102, 204, 1, p('M-14-12L12-16 16 18-10 22Z', C.white), s('M-8-4L8-7M-7 4L9 1M-5 12L10 9', C.stone, 2.5), { rot: 10 }),
      form('M160 134C178 122 200 128 202 144L190 210C176 220 158 218 146 210Z', '#4a5c88', 'M186 120H220V230H170Z'), p('M186 130L204 142 194 176Z', C.white), p('M192 140L200 146 196 172 190 164Z', C.red),
      s('M192 146L232 150 252 122', '#4a5c88', 18), 
      at(200, 106, .52, K.profile(), p('M-12-48C6-50 18-42 20-30C10-26 2-20-4-4L-10 10C-20 16-34 16-40 8C-50-14-40-46-12-48Z', '#6b3f22')), p('M168 92C188 78 212 78 232 90C214 92 190 98 168 92Z', '#7a6a4a'), p('M180 88C180 62 210 58 220 82C208 88 192 90 180 88Z', '#96845c'), s('M181 87C194 90 208 88 220 82', C.brownDk, 5), p('M204 66L222 58 226 74 208 80Z', C.white),
      // scoop
      s('M244 136L284 78', '#8fa0a3', 9), s('M240 142L262 110', C.red, 14), at(252, 124, .5, K.hand('fist'), { rot: -55 }), c(306, 52, 44, '#ef9db0'), c(296, 42, 26, '#f7bccb'), p('M264 60C262 92 290 108 316 100C340 92 352 74 350 50C330 68 296 74 264 60Z', '#aebcbe'), p('M322 98C342 88 352 72 350 50C340 58 330 64 318 66Z', '#7d8f93'), K.dots([[300, 24], [320, 34], [288, 38], [332, 50], [312, 52]], '#c4455e', 6),
      [[60, 178, -14], [36, 130, 16], [74, 112, -26]].map(([x, y, r]) => at(x, y, 1, p('M-12-9H12V9H-12Z', C.white), s('M-7-3H7M-7 3H4', C.stone, 2), { rot: r }))] },

  { id: 'arts.greene', cue: 'Seaside rock, spy', quiz: true,
    alt: 'A man in a cream suit, panama hat and dark glasses stands in a hot pink street with palm trees. A giant stick of seaside rock, green all the way through, sticks out of his breast pocket; a small cross shows in its middle.',
    look: 'Brighton rock, green right through, in the pocket of a man in Havana, with a cross of belief at its heart.',
    draw: () => [box(0, 0, 400, 300, '#f0859a'), box(0, 0, 400, 60, '#f7b9a8'), p('M0 44H130V300H0Z', '#e4637f'), p('M280 24H400V300H280Z', '#d9527a'), p(K.arch(16, 80, 40, 90) + K.arch(74, 80, 40, 90) + K.arch(16, 200, 40, 110) + K.arch(74, 200, 40, 110) + K.arch(296, 70, 38, 90) + K.arch(350, 70, 38, 90) + K.arch(296, 196, 38, 110) + K.arch(350, 196, 38, 110), '#8c2f55'), p('M0 176H130V184H0ZM280 170H400V178H280ZM0 40H130V50H0ZM280 20H400V30H280Z', '#fbe0cf'),
      s('M146 300C152 200 148 120 156 60', '#a86a3c', 9), K.repeat([[156, 62, 1], [156, 62, 1, ' scale(-1 1)']], p('M0 0C16-26 50-24 62 4C44-8 30-6 24 0C40 8 46 26 42 40C34 18 18 6 0 0C4-20 16-44 36-48C26-34 14-16 0 0Z', '#2f7f5a')),
      // suit
      form('M168 196C110 206 72 240 62 300H344C336 240 300 206 236 196Z', '#f6ead0', 'M210 180H360V310H226Z', '#b98f5c', .35), p('M176 192L204 268 232 192Z', C.white), p('M196 206H212L218 280 204 296 192 280Z', '#8c2f55'), p('M166 194L148 224 168 232 162 244 204 300 178 190ZM238 194L258 224 238 232 246 244 204 300 230 190Z', '#e6d2a8'),
      at(204, 136, 1.02, K.head({ hair: 'short', hairC: '#5b3a26', skin: '#e9b98e' })), p('M170 122H200V130C200 146 174 146 170 130ZM208 122H238V130C234 146 208 146 208 130Z', C.ink), s('M168 124H240', C.ink, 5), s('M178 127L184 137M216 127L222 137', '#7d8f93', 3),
      p('M124 104C160 78 250 78 284 104C250 118 160 118 124 104Z', '#f6ead0'), p('M176 114C200 116 260 114 284 104C250 118 160 118 124 104C140 110 160 113 176 114Z', '#c9a468'), form('M160 98C156 52 180 42 204 52C230 42 252 52 248 98C224 106 184 106 160 98Z', '#f6ead0', 'M212 30H260V110H216Z', '#b98f5c', .45), p('M160 84Q204 98 248 84V99Q204 110 160 99Z', C.ink),
      // rock in the pocket
      at(276, 262, 1, form('M-26 0V-176H26V0Z', '#35a05a', 'M8-190H40V10H8Z', '#0f4f38', .45), p('M-26-40L26-66V-46L-26-20ZM-26-86L26-112V-92L-26-66ZM-26-132L26-158V-138L-26-112Z', '#bdf0c0'), p('M8-57L26-66V-46L8-37ZM8-103L26-112V-92L8-83ZM8-149L26-158V-138L8-129Z', '#7cc490'), e(0, -176, 26, 13, '#7fd98f'), e(0, -176, 19, 9, '#1f7a45'), p('M-3-184H3V-179H11V-174H3V-167H-3V-174H-11V-179H-3Z', C.white), { rot: 14 }), p('M236 250L308 262 302 300H232Z', '#ecd9b2'), s('M236 250L308 262', '#b98f5c', 5)] },

  { id: 'arts.amis', cue: 'Clumsy, lucky lecturer', quiz: true,
    alt: 'A young lecturer in a flapping black gown has tripped off his platform, but the back of his gown has caught on a huge golden horseshoe and he dangles safely. Books and papers fall all round him.',
    look: 'Jim makes a mess of the lecture, but the lucky horseshoe catches him every time.',
    draw: () => [box(0, 0, 400, 300, '#1d5b58'), box(0, 0, 400, 10, '#8a5a34'), s('M26 48H92M26 70H74M26 92H86M312 40Q340 22 368 44M316 66H366M322 86H360', '#8fbab0', 5, 'opacity=".55"'), box(0, 256, 400, 8, '#c08a4a'), box(0, 264, 400, 36, '#8a5a34'),
      // horseshoe, open end up
      s('M146 8C120 70 152 124 200 124C248 124 280 70 254 8', C.goldDk, 38), s('M146 6C120 68 152 120 200 120C248 120 280 68 254 6', C.gold, 32), s('M137 24C126 70 152 106 186 110', C.goldLt, 7), K.dots([[141, 22], [138, 54], [150, 86], [178, 108], [222, 108], [250, 86], [262, 54], [259, 22]], C.brownDk, 9),
      // gown, caught
      at(0, 34, 1, p('M200 100C188 118 168 130 140 142L96 204 128 200 134 224 160 208 200 216 240 208 266 224 272 200 304 204 260 142C232 130 212 118 200 100Z', '#16202a'), p('M200 100C212 118 232 130 260 142L304 204 272 200 266 224 240 208 214 212Z', '#0b1218'), 
      // limbs
      s('M184 214L152 236 120 224', '#7c6a4a', 22), s('M216 214L240 246 280 242', '#6a5a3e', 22), p('M126 212L112 210C100 214 98 230 104 240L122 236ZM276 232L296 226C306 234 306 250 298 258L278 254Z', C.brownDk), s('M170 166L128 160 98 128', '#a8865a', 20), s('M230 166L272 168 306 142', '#8a6c46', 20), at(97, 126, .62, K.hand('palm'), { rot: -130 }), at(307, 141, .62, K.hand('palm'), { rot: -38 }),
      form('M176 152H224C234 158 236 180 232 220H168C164 180 166 158 176 152Z', '#a8865a', 'M206 140H250V230H208Z'), p('M184 150L200 194 216 150Z', C.white), p('M195 166L214 160 212 190 224 206 206 204Z', C.red), 
      at(200, 136, .62, K.head({ hair: 'short', hairC: '#b5642b', neck: false })), p('M178 118L170 100 184 108 188 92 200 106 212 92 214 108 230 102 222 118C210 108 190 108 178 118Z', '#b5642b'), e(200, 153, 6, 7, '#7a2a24'), c(192, 132, 3.500, C.ink), c(208, 132, 3.500, C.ink)), p('M184 140L190 100H210L216 140 208 142 204 112H196L192 142Z', '#2c3b48'),
      // toppled things
      [[58, 262, -18, C.red], [96, 284, 8, C.blue], [40, 288, 24, C.gold], [244, 284, -10, '#8c5a8c']].map(([x, y, r, col]) => at(x, y, 1, p('M-26-8H26V8H-26Z', col), p('M-24-5H26V5H-24Z', C.paper), p('M-26-8H26V-5H-26ZM-26 5H26V8H-26ZM-26-8H-21V8H-26Z', col), { rot: r })),
      [[46, 150, -20], [68, 196, 24], [336, 118, 16], [350, 190, -24], [312, 206, 40], [28, 112, 30], [374, 150, 8]].map(([x, y, r]) => at(x, y, 1, p('M-15-11H15V11H-15Z', C.paper), s('M-9-4H9M-9 3H5', C.stone, 2.500), { rot: r }))] },

  { id: 'arts.rowling', cue: 'Lightning, station platform', quiz: true,
    alt: 'A huge yellow lightning bolt splits a dark blue night sky above a railway station. A steam train waits at the platform, and a small child in a pointed wizard hat stands beside it with a trunk.',
    look: 'A flash of lightning, a train about to leave King’s Cross, and a child who is a wizard.',
    draw: () => [K.sky('#101b3f', '#2c4580', { to: 240, steps: 4 }), K.dots([[30, 40], [70, 90], [116, 30], [330, 40], [372, 88], [352, 130], [150, 80], [20, 130]], '#dfe6f5', 4), K.cloud(150, 26, 1.1, '#46598f'), K.cloud(268, 18, 1.2, '#5b6fa6'),
      p('M232 14L172 118H214L176 218 288 92H240L292 14Z', '#fff3c4', 'opacity=".25" transform="translate(-46 -28) scale(1.2)"'), p('M230 14L170 120H212L172 226 290 92H242L294 14Z', '#ffd94a'), p('M294 14L242 92H290L172 226 262 100H222L268 14Z', '#f0a32c'),
      // station clock tower and wall
      p('M300 240V120H314V92L334 62 354 92V120H400V240Z', '#0c1530'), c(334, 106, 12, C.goldLt), s('M334 106V98M334 106L340 109', C.ink, 2.500), p(K.arch(364, 146, 26, 70) + K.arch(316, 146, 26, 70), '#e5a52f'),
      box(0, 244, 400, 56, '#8a94ad'), p('M0 244H400V252H0Z', '#dfe3ea'), p('M0 236H170L120 300H0Z', '#101b30'), s('M30 300L70 246M112 300L118 246', '#8fa0a3', 5),
      // engine, front view
      M.puffs([[62, 44, 28], [100, 22, 34], [30, 14, 30], [84, 66, 18]], '#e8eef0', '#8c9cba'),
      form('M22 150H146V226H22Z', '#1b3a2f', 'M92 140H160V240H92Z'), p('M68 60H102L98 90H72Z', '#0b1218'), box(64, 56, 42, 8, C.gold), c(84, 144, 58, '#12261f'), c(84, 144, 51, '#2f6b50'), p('M84 93a51 51 0 0 1 0 102Z', '#1f4c39'), c(84, 144, 32, '#12261f'), s('M84 120V168M60 144H108', C.gold, 5), c(84, 144, 7, C.gold), c(84, 104, 12, C.goldLt), c(84, 104, 6, C.white), box(12, 212, 144, 20, C.red), p('M84 212H156V232H84Z', C.redDk), [[34, 222], [134, 222]].map(([x, y]) => [c(x, y, 13, '#c4ccd0'), c(x, y, 7, '#6b7678')]), p('M40 232H128L140 252H28Z', '#0b1218'),
      // child and trunk
      e(250, 288, 70, 7, C.ink, 'opacity=".35"'), form('M262 246H332V286H262Z', '#a0592c', 'M300 240H340V290H300Z'), s('M276 246V286M318 246V286', '#5a3018', 6), s('M284 246Q297 232 310 246', '#5a3018', 5), box(292, 258, 10, 10, C.gold),
      s('M222 214L262 228 284 240', '#4b2f6b', 15), c(285, 240, 6, C.skin), form('M214 190C196 200 190 250 186 286C206 292 236 292 254 286C250 250 246 200 228 190Z', '#6d4b86', 'M222 180H270V300H224Z'), p('M202 284H218V292H198ZM224 284H240L244 292H224Z', C.ink),
      e(221, 176, 15, 17, '#5b3a26'), p('M192 170C206 178 238 178 252 168C246 160 238 158 234 156L236 124 252 116 222 104C212 122 208 142 206 158C202 160 196 164 192 170Z', '#3b2547'), s('M206 160Q220 166 234 157', C.gold, 5), K.dots([[218, 138], [226, 126], [226, 146]], C.goldLt, 5)] },

  { id: 'arts.tolkien', cue: 'One ring, top book', quiz: true,
    alt: 'A mountain built of coloured books rises against an orange sky. On its peak stands one giant shining gold ring. Below, a crowd of hands is raised to vote, with red hearts floating up.',
    look: 'One ring at the very top of all the books: the readers’ vote for the best-loved novel.',
    draw: () => { const cols = ['#7d2f3c', '#2f5a73', '#c98b3e', '#4f7f53', '#5b4478', '#a8552f', '#24505a'];
      const rows = [[142, 76, 1], [162, 92, 2], [182, 132, 3], [202, 178, 4], [222, 226, 5], [242, 280, 6]];
      return [K.sky('#e2622a', '#f9c56a', { to: 260, steps: 5 }), K.rays(200, 84, 20, '#fff0b8', { opacity: .4 }), c(204, 86, 84, '#fbd77f'),
        p('M0 262L50 210 92 250 120 226 160 262H240L286 220 318 250 356 206 400 252V300H0Z', '#8f3a2c'),
        rows.map(([y, w, n], r) => range(n, i => { const ww = w / n, x = 200 - w / 2 + i * ww + (r % 2 ? 3 : -3), col = cols[(r * 3 + i * 2) % 7]; return p(`M${x} ${y}h${ww - 1}v19h${1 - ww}Z`, col) + p(`M${x + 5} ${y + 3}h${ww - 6}v13h${6 - ww}Z`, i % 2 ^ r % 2 ? '#f0dcb0' : mix(col, '#ffffff', .25)); })), p('M200 142H230V162H246V182H266V202H289V222H313V242H340V262H214Z', C.ink, 'opacity=".22"'),
        // ring: a broad band seen a little from the side
        p('M212 26C246 26 272 54 272 88C272 122 246 148 212 148H190V26Z', C.goldDk), e(190, 87, 60, 61, C.gold), e(190, 87, 45, 46, '#8c5517'), clip('M145 87a45 46 0 1 0 90 0a45 46 0 1 0-90 0Z', e(214, 87, 45, 46, '#c8401f'), e(214, 87, 26, 27, '#e2622a')), s('M140 72A52 53 0 0 1 176 37', '#fff3c4', 8), s('M206 137A52 53 0 0 0 236 112', C.goldLt, 5), s('M248 44A50 50 0 0 1 264 78', C.goldLt, 4), p('M250 12l5 15 15 5-15 5-5 15-5-15-15-5 15-5Z', C.white),
        // voters
        [[24, 290, '#7d2f3c', C.skin], [76, 300, '#24505a', C.skin3], [128, 290, '#c98b3e', C.skin2], [180, 300, '#5b4478', C.skin], [228, 292, '#4f7f53', C.skin3], [280, 300, '#a8552f', C.skin], [330, 290, '#2f5a73', C.skin2], [380, 300, '#7d2f3c', C.skin]].map(([x, y, col, sk], i) => [s(`M${x} ${y + 20}V${y - 14}`, col, 22), at(x, y - 24, .6, K.hand('palm', { skin: sk, dk: mix(sk, '#000000', .25) }), { rot: i % 2 ? 90 : -90, flip: i % 2 })]),
        K.repeat([[52, 200, 1.1], [104, 176, .8], [30, 146, .7], [312, 182, .9], [356, 160, 1.2], [336, 116, .7], [76, 120, .8]], p('M0 14C-26-4-14-20 0-9C14-20 26-4 0 14Z', '#c1272d'))]; } },

  { id: 'global-power.kipling', cue: 'Jungle boy and tiger', quiz: true,
    alt: 'Deep in a green jungle a boy with black hair and a red cloth sits on a high branch, swinging his legs, while a huge tiger’s face glares up through the leaves below him.',
    look: 'Mowgli on his branch and Shere Khan below: The Jungle Book, by a boy born in India.',
    draw: () => [box(0, 0, 400, 300, '#0f3d33'), c(120, 86, 120, '#1c5c47'), c(120, 86, 78, '#3a8560'), c(120, 86, 50, '#d8e7a6'), 
      p('M340 0H386C376 100 384 200 400 300H326C346 200 350 100 340 0Z', '#0a2a24'), p('M0 0H30C22 80 26 180 44 300H0Z', '#0a2a24'), s('M300 0C312 60 286 100 300 170M60 0C50 40 70 70 58 110', '#2f7f5a', 5),
      K.repeat([[330, 60, 1], [300, 20, .9, ' rotate(-40)'], [380, 100, 1.1, ' rotate(50)']], M.leaf(0, 0, 80, 200, '#1f6b4c', '#3a8560')),
      // branch
      p('M400 104C320 124 240 150 150 152C100 154 60 148 0 160V178C60 170 110 174 160 172C250 170 330 148 400 134Z', '#5a3a24'), s('M396 112C320 132 240 156 150 158', '#7a5232', 4), 
      // boy
      s('M112 142L160 150 164 198', '#8f5a34', 18), s('M116 142L136 154 134 204', '#a86d42', 18), s('M134 202L144 210M164 198L174 203', '#a86d42', 12), s('M94 96L70 122 66 148', '#8f5a34', 14), form('M92 82C104 76 124 78 132 86L130 142H90C86 120 86 98 92 82Z', '#a86d42', 'M116 70H150V150H112Z', '#5e341c', .35), p('M88 134H132L142 156C124 162 100 162 86 156Z', C.red), p('M112 134H132L142 156C134 160 124 160 116 160Z', C.redDk), s('M128 94L152 76 158 44', '#a86d42', 14), at(158, 44, .44, K.hand('palm', { skin: '#a86d42', dk: '#7a4a2b' }), { rot: -80 }),
      at(112, 54, .64, K.head({ hair: 'bob', hairC: '#15110f', skin: '#a86d42', dk: '#824f2d', lips: '#7a2f28' })),
      // tiger
      form('M176 300C190 250 230 220 280 216C340 212 384 250 400 300Z', '#c96a20', 'M300 200H400V300H290Z', '#5a200c', .35), s('M200 262L226 276M216 244L238 262M372 256L350 270', '#26150f', 9),
      at(282, 224, 1.24, M.tigerFace(), { rot: -5 }),
      K.repeat([[10, 306, 1.2, ' rotate(-10)'], [70, 312, 1.3, ' rotate(14)'], [130, 316, 1.1, ' rotate(-8)'], [186, 318, .9, ' rotate(20)'], [384, 316, 1.1, ' rotate(-14)'], [348, 326, .8, ' rotate(24)']], M.leaf(0, 0, 90, 0, '#2f8f5b', '#7cc490')), K.repeat([[40, 310, 1, ' rotate(-30)'], [104, 314, 1.1, ' rotate(30)'], [160, 318, .9, ' rotate(-34)'], [400, 310, 1, ' rotate(-50)'], [240, 330, .8, ' rotate(12)']], M.leaf(0, 0, 80, 0, '#1a6146', '#3a8560'))] },

  { id: 'since-1945.roald-dahl', cue: 'Chocolate river, medicine', quiz: true,
    alt: 'A giant purple medicine bottle hangs tipped in the air and pours a thick stream of chocolate into a chocolate river that flows between green banks with lollipops. A small air force plane with ring markings flies past.',
    look: 'George’s medicine pours out as Charlie’s chocolate river, and the pilot is Dahl in his RAF days.',
    draw: () => [K.sky('#a9dcd2', '#e4f3df', { to: 180, steps: 4 }), K.cloud(330, 36, .7, C.white), K.cloud(40, 118, .5, C.white),
      p('M0 176C70 146 130 150 200 164C270 150 330 140 400 160V300H0Z', '#8fc46a'), p('M0 196C60 176 110 180 170 190C250 182 330 176 400 188V230H0Z', '#5f9a4a'),
      // river, flowing across
      p('M0 206C60 190 130 196 200 200C270 204 340 192 400 200V300H0Z', '#5a2f18'), p('M0 214C60 198 130 204 200 208C270 212 340 200 400 208V300H0Z', '#8a4f2a'), s('M10 232C40 222 70 228 100 234M300 226C330 216 360 222 394 228M20 262C50 252 80 262 116 264M306 256C330 248 356 256 388 256M60 280C100 274 130 284 160 282', '#b9794a', 6), p('M0 288C40 270 90 284 130 300H0ZM400 276C350 270 310 284 290 300H400Z', '#a5d47c'),
      // sweets on the banks
      [[36, 206, 32, '#e8627c', '#fbd0d8'], [98, 198, 19, '#f0a32c', '#fff0c0'], [368, 290, 26, '#b77fc6', '#f0dcf5'], [330, 200, 18, '#e8627c', '#fbd0d8']].map(([x, y, r, a, b]) => [s(`M${x} ${y}V${y - r * 2.6}`, C.white, r * .24), c(x, y - r * 2.6, r, a), s(`M${x} ${y - r * 2.6}a${r * .25} ${r * .25} 0 0 1 ${r * .5} 0a${r * .5} ${r * .5} 0 0 1 ${-r} 0a${r * .7} ${r * .7} 0 0 1 ${r * 1.4} 0`, b, r * .15)]),
      // the pouring stream and its rings
      e(214, 262, 72, 17, '#b9794a'), e(214, 262, 58, 12, '#6b3a1f'), e(214, 262, 38, 7, '#b9794a'), p('M222 108C198 110 192 128 196 150C200 190 202 226 200 262H228C230 220 226 180 226 150C226 142 230 136 238 134Z', '#6b3a1f'), s('M212 122C204 132 206 150 208 170C210 200 211 226 210 250', '#b9794a', 6),
      // bottle
      at(312, 92, 1, form('M-96-16H-62C-44-16-46-46-26-46H70C82-46 88-40 88-28V28C88 40 82 46 70 46H-26C-46 46-44 16-62 16H-96Z', '#8a4fa3', 'M-100 10H100V60H-100Z', C.plum, .5), box(-104, -21, 14, 42, '#c9a0d8'), p('M-10-34H56V34H-10Z', C.paper), s('M-24-38H64', '#d9b8e4', 6), p('M-2-16C14-6 34-26 50-16V10C34 0 14 20-2 10Z', '#6dbb3f'), K.dots([[10, 0], [24, -4], [38, -6]], C.white, 7), p('M-10 22H56V28H-10Z', '#c9a0d8'), { rot: -14 }),
      // plane
      at(110, 62, .95, form('M-62-14C-60-26-46-26-40-14L30-20C48-20 58-8 58 0C58 10 44 14 28 14H-10C-36 12-58 2-62-14Z', '#7c8a5c', 'M-70 2H70V20H-70Z'), p('M-62-14L-72-36H-56L-40-14Z', '#5b6a42'), p('M-8 6L-34 28H-14L24 8Z', '#5b6a42'), p('M-4-19C0-34 20-34 26-20Z', '#dff1f2'), c(11, -25, 6, C.skin), p('M4-26C6-36 18-36 18-26Z', C.brownDk), c(-26, -4, 9, '#274f9a'), c(-26, -4, 6, C.white), c(-26, -4, 3, C.red), s('M61-24V24', C.ink, 4), c(60, 0, 5, C.red), { rot: -8 }), s('M40 80C24 84 12 84 0 82', C.white, 5)] },

  { id: 'tudors-stuarts.shakespeare', cue: 'Hamlet, playwright', quiz: true,
    alt: 'A man with a high bald forehead, dark hair over his ears and a wide stiff collar stands on a theatre stage between red curtains and lifts up a skull. The painted scenery shows a river with a swan and a timbered house.',
    look: 'The face from the famous old engraving, holding Hamlet’s skull; behind him the swan on the Avon at Stratford.',
    draw: () => [box(0, 0, 400, 300, '#8fc3d6'), p('M0 130C60 110 140 120 200 128C280 134 340 112 400 124V220H0Z', '#7fa650'), p('M60 176C160 150 300 160 400 150V236H40Z', '#4f93b0'), s('M130 190H170M280 206H320M250 178H280', '#bfe0ea', 4),
      // timbered house
      box(270, 84, 76, 62, '#f7ecd0'), p('M262 86L308 44 354 86Z', '#7a4a2b'), s('M272 86V146M296 86V146M320 86V146M344 86V146M270 116H346M272 116L296 88M344 116L320 88', C.brownDk, 5),
      // swan
      at(116, 172, .95, form('M-34 0C-40-20-20-26-4-18C10-22 24-16 24-4C24 10 10 14-8 14C-22 14-32 10-34 0Z', C.white, 'M-40 2H40V20H-40Z', '#8fa0a3', .4), s('M18-6C36-18 12-38 26-50C32-54 38-50 38-44', C.white, 8), p('M36-48L52-40 38-38Z', C.orange), c(35, -46, 1.800, C.ink), { flip: true }),
      box(0, 226, 400, 74, '#8a5a34'), s('M0 226H400M60 226L20 300M140 226L120 300M260 226L280 300M340 226L380 300', '#5a3520', 4),
      K.curtain(0, 0, 54, 262, '#b3262e', 3, '#5d1a2b'), K.curtain(330, 0, 70, 262, '#a3202a', 4, '#5d1a2b'), p('M0 0H400V26Q367 52 334 26 300 52 267 26 234 52 200 26 167 52 134 26 100 52 67 26 34 52 0 26Z', '#8c1b27'), s('M0 26Q34 52 67 26 100 52 134 26 167 52 200 26 234 52 267 26 300 52 334 26 367 52 400 26', C.gold, 5),
      // the man
      form('M170 190C126 196 104 226 96 300H270C264 236 238 200 206 190Z', '#2a2230', 'M196 180H290V310H206Z', '#000000', .35), s('M188 206V300', C.gold, 4), K.dots([[188, 226], [188, 246], [188, 266], [188, 286]], C.goldLt, 8), s('M128 224C112 250 116 280 130 296', '#5a4a66', 4),
      s('M232 222L292 236 296 184', '#3b3044', 30), s('M296 190V180', C.white, 26), at(297, 176, .72, K.hand('open'), { rot: -96 }),
      p('M128 190C130 166 160 164 188 164C216 164 246 166 248 190L188 214Z', C.white), p('M188 164C216 164 246 166 248 190L188 214Z', '#d5d2c8'), s('M144 182L176 198M232 182L200 198', '#a9a79f', 2.500),
      at(188, 122, .98, K.head({ hair: 'none', hairC: '#4a2f20', beard: 'moustache', neck: false })), p('M156 112C150 74 168 62 188 62C208 62 226 74 220 112C222 92 208 84 188 84C168 84 154 92 156 112Z', C.skin), p('M189 62C210 62 225 74 220 104H189Z', mix(C.skin, C.skinDk, .75)), p('M158 84C146 92 138 120 142 150C146 160 160 160 166 142L160 100ZM218 84C230 92 238 120 234 150C230 160 216 160 210 142L216 100Z', '#4a2f20'), p('M185 156H191L189 164H187Z', '#4a2f20'),
      // skull
      at(312, 120, 1.05, form('M-30-4C-34-40 34-42 32-4C32 6 28 12 22 16L20 34H-16L-18 16C-26 12-30 6-30-4Z', '#f4ead2', 'M8-50H50V50H12Z', '#8a7350', .4), e(-12, 0, 8, 9, C.ink), e(14, 0, 8, 9, C.ink), p('M1 8L-4 18H6Z', C.ink), s('M-8 26V34M1 26V34M10 26V34', C.brownDk, 2.500))] },

  { id: 'tudors-stuarts.pepys', cue: 'Diary of plague, fire', quiz: true,
    alt: 'A man in a long curly brown wig bends to peep through an enormous keyhole in a dark door. Through it he sees old wooden London houses in flames. He holds a quill over an open diary.',
    look: 'Pepys peeps at everything, then writes it in his diary: here, the Great Fire.',
    draw: () => { const key = 'M286 26a72 72 0 0 1 40 132L350 250H222L246 158A72 72 0 0 1 286 26Z';
      return [box(0, 0, 400, 300, '#14322f'), s('M70 0V300M150 0V300M214 0V300M372 0V300', '#0c2320', 5), box(0, 0, 400, 14, '#0c2320'), p('M286 6a92 92 0 0 1 62 160L376 270H196L224 166A92 92 0 0 1 286 6Z', C.goldDk), p('M286 12a86 86 0 0 1 56 151L368 264H204L230 163A86 86 0 0 1 286 12Z', C.gold), K.dots([[286, 19], [210, 256], [362, 256]], C.brownDk, 8),
        p(key, '#f2a03a'), clip(key, K.sky('#7a1f1c', '#f5a63c', { to: 200, steps: 5 }), M.puffs([[250, 40, 22], [286, 30, 26], [322, 44, 22]], '#3a1a1c'),
          K.repeat([[222, 192, 1], [262, 180, 1.2], [306, 188, 1.1], [344, 196, 1]], p('M-26 0C-30-40-10-50-12-84C6-66 6-54 8-44C14-54 16-60 14-72C32-46 32-20 26 0Z', '#ffd94a')), K.repeat([[240, 200, 1], [286, 196, 1.3], [330, 200, 1]], p('M-18 0C-22-30-6-36-8-62C8-46 18-24 18 0Z', '#e0502a')),
          p('M212 260V196L234 170 256 196V188L280 158 304 188V198L326 172 350 198V260Z', '#2b1414'), s('M218 206H250M234 196V240M262 200H298M280 190V240M310 208H344M326 200V240', '#6b2c1c', 4), K.dots([[226, 222], [244, 222], [270, 216], [290, 216], [318, 224], [336, 224]], '#ffd94a', 9)),
        // Pepys
        form('M118 196C60 196 14 220 0 262V300H190C186 250 170 206 118 196Z', '#8a5a34', 'M0 262C60 240 140 240 200 280V300H0Z'), p('M96 180L150 196 146 240 126 252 104 236Z', C.white),
        at(118, 126, 1.02, K.profile(), { rot: 6 }), p('M126 80C100 54 50 66 42 104C22 118 20 146 34 160C18 176 24 204 42 208C46 228 76 232 86 218C104 218 112 202 104 188C114 178 108 162 100 156C108 144 102 130 108 118C116 108 130 100 134 92Z', '#4a2a1a'), s('M70 84C56 92 54 106 62 112M92 92C82 100 82 112 88 116M46 128C36 136 40 150 50 152M78 132C68 140 72 152 82 154M42 176C34 186 42 198 52 196M74 174C64 184 72 198 84 194', '#8a5a38', 6),
        // diary and quill
        at(200, 292, 1, M.openBook(0, 0, 150, { cover: C.redDk })), s('M110 250L150 244 176 246', '#a5703f', 24), s('M174 246L184 247', C.white, 22), M.quill(214, 262, 118, -22), at(190, 248, .6, K.hand('grip'), { rot: 10 })]; } },

  { id: 'world-wars.interwar-culture', cue: 'The key and two pens', quiz: true,
    alt: 'Three men in 1930s suits stand side by side against pale yellow. The tall one in the middle, with a moustache, holds a gold key as big as himself with coins at his feet; the men on each side hold giant fountain pens, one green and one pink.',
    look: 'KEYnes holds the key to the economy, between two writers with pens: Greene’s is green, Waugh’s is scoop pink.',
    draw: () => { const pen = (col, dk) => [form('M-13-150C-13-162 13-162 13-150V-10H-13Z', col, 'M3-170H20V0H3Z', dk, .6), box(-15, -66, 30, 7, C.gold), s('M13-146V-92', C.gold, 5), p('M-12-10H12L8 6H-8Z', C.ink), p('M-9 6H9L0 40Z', C.goldLt), p('M0 14V40L9 6Z', C.goldDk)];
      const man = (x, y, k, col, tie, o, hold) => at(x, y, k, form('M-26 62C-56 68-66 90-68 130V260H68V130C66 90 56 68 26 62L0 84Z', col, 'M14 50H80V270H20Z'), p('M-18 60L0 122 18 60Z', C.white), p('M-6 76H6L8 118 0 130-8 118Z', tie), p('M-20 58L-34 82-22 90-24 100 0 142-12 90ZM20 58L34 82 22 90 24 100 0 142 12 90Z', mix(col, '#ffffff', .14)), K.head(o));
      return [box(0, 0, 400, 300, '#f6e3a4'), K.rays(200, 120, 18, '#fff6d8', { opacity: .6 }), box(0, 268, 400, 32, '#c99a62'),
        man(84, 104, .78, '#3f6f4c', '#1f4c39', { hair: 'parted', hairC: '#6b4a30' }), man(316, 104, .78, '#a8795a', '#cf5f6a', { hair: 'short', hairC: '#8a5a34' }),
        at(34, 72, 1.1, pen('#35a05a', '#0f4f38'), { rot: 180 }), at(366, 72, 1.1, pen('#ef8aa4', '#a83a5c'), { rot: 180 }),
        s('M46 180L50 218 36 202', '#315a3d', 22), at(38, 200, .6, K.hand('fist'), { rot: -140 }), s('M354 180L350 218 364 202', '#8a6046', 22), at(362, 200, .6, K.hand('fist'), { rot: -40 }),
        man(200, 84, .94, '#26344f', C.red, { hair: 'short', hairC: '#3a2a22', beard: 'moustache' }),
        // key
        at(200, 176, 1, box(-9, 0, 18, 112, C.gold), box(1, 0, 8, 112, C.goldDk), p('M9 70H40V84H30V92H40V106H9Z', C.gold), box(-14, 2, 28, 9, C.goldDk), c(0, -26, 30, 'none', `stroke="${C.goldDk}" stroke-width="17"`), c(-1, -27, 30, 'none', `stroke="${C.gold}" stroke-width="12"`), s('M-26-42A30 30 0 0 1-8-56', C.goldLt, 5)),
        s('M140 176L146 232 188 226', '#1d2940', 26), s('M260 176L254 246 214 250', '#1a2438', 26), at(188, 226, .7, K.hand('fist'), { rot: -6 }), at(214, 250, .7, K.hand('fist'), { flip: true, rot: 6 }), 
        K.hoard([[112, 292, 2], [146, 292, 1], [262, 292, 1], [294, 292, 2]], 32, 7)]; } },
];
