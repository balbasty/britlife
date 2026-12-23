// The rest of "Arts": music, stage, prizes, design. See ../kit.mjs, ../props/global-power.mjs.
import * as K from '../kit.mjs';
import * as B from '../props/battles.mjs';
import * as G from '../props/government.mjs';
import * as F from '../props/festivals.mjs';
import * as M from '../props/makers.mjs';
import * as H from '../props/global-power.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const id = 'arts.';

export default [
  { id: id + 'pop-1960s',
    alt: 'Three big posters on a teenager\'s bedroom wall. The first shows four identical mop-top haircuts, the second a giant safety pin through ripped tartan, the third five dancers in matching silver outfits. Below them a record spins on a red record player.',
    look: 'Read the wall from left to right: 1960s mop-tops, 1970s punk safety pin, 1990s bands in matching outfits.',
    draw: () => [K.sky('#5fbfae', '#8fd8c0', { to: 220 }), range(10, i => box(i * 44, 0, 20, 220, '#ffffff', 'opacity=".12"')), box(0, 216, 400, 84, '#8a4f36'), box(0, 212, 400, 8, C.white), 
      // sixties
      at(74, 112, 1, box(-54, -84, 116, 172, C.ink, 'opacity=".25"'), box(-58, -88, 116, 172, '#ffd23a'), K.repeat([[-28, -34], [28, -34], [-28, 40], [28, 40]], [p('M-22 34C-22 22-10 20 0 20C10 20 22 22 22 34Z', '#1d1d28'), p('M-14-8C-15 22 15 22 14-8Z', C.skin), p('M-21 6C-28-38 28-38 21 6L15 4C17-6 14-10 10-9C2-4-6-4-14-9C-16-6-16 0-15 4Z', '#4a2818'), K.dots([[-6, 0], [6, 0]], C.ink, 3.5)]), { rot: -4 }),
      // punk
      at(200, 106, 1, box(-54, -84, 116, 172, C.ink, 'opacity=".25"'), `<g transform="translate(-58 -88)">${H.tartan('M0 0H116V172H0Z', { bg: '#c8202c', dark: '#1d1d28', line: '#ffe27a', thin: C.white, q: 40, w: 120, h: 176 })}</g>`, p('M-58 20L-40 8-26 22-8 2 6 16 22-6 38 6 58-14V14L40 28 24 18 8 38-8 26-24 44-40 32-58 46Z', '#1d1d28'),
        at(0, 8, 1, s('M-42 6C-58 6-58-20-42-20H34', '#dfe7ea', 8), s('M-42 6H44', '#dfe7ea', 6), c(-46, -7, 13, 'none', 'stroke="#dfe7ea" stroke-width="7"'), form('M24-28H44C58-28 58 12 44 12H24Z', '#f2f6f7', 'M24-8H60V20H24Z', '#5d6b75', .5), { rot: -32 }), { rot: 3 }),
      // nineties
      at(326, 112, 1, box(-54, -84, 116, 172, C.ink, 'opacity=".25"'), box(-58, -88, 116, 172, '#e85fb0'), K.rays(0, 0, 14, '#ffd0ea', { r: 57, opacity: .5 }), K.repeat([[-34, 32], [0, 24], [34, 32], [-17, 70], [17, 70]], at(0, 0, 1, s('M-5-26L-9 0M5-26L9 0', '#dfe7f0', 8), s('M-7-48L-16-62M7-48L15-36', '#dfe7f0', 5), form('M-9-52H9L8-22H-8Z', '#f4f8fb', 'M2-60H20V0H2Z', '#5d6b85', .4), c(0, -60, 6.500, C.skin2), p('M-8-58C-10-72 10-72 8-58L4-64H-4Z', '#3a2418'))), { rot: -3 }),
      K.dots([[70, 32], [200, 28], [322, 32]], '#d8302a', 9),
      // record player
      e(200, 290, 130, 8, C.ink, 'opacity=".35"'), form('M80 246H320L334 286H66Z', '#d8302a', 'M240 230H350V300H252Z'), p('M80 246L92 226H308L320 246Z', '#f0544a'), e(180, 238, 78, 11, C.ink), e(180, 238, 54, 7, 'none', 'stroke="#4a5862" stroke-width="1.5"'), e(180, 238, 24, 4, '#ffd23a'), s('M296 226L290 236 238 240', '#dfe7ea', 5), c(296, 226, 7, '#dfe7ea'), K.dots([[284, 268], [304, 268]], C.goldLt, 12), s('M90 268H210', '#8c1f1c', 4)] },

  { id: id + 'music-awards',
    alt: 'On a glowing stage one single planet, wearing a small winged helmet and circled by a black vinyl record like a ring, stands on a tall gold plinth. To the right is a shelf crowded with eight small golden statuettes holding shields.',
    look: 'Mercury is one planet: one best album wins. The Brits hand out a whole shelf of statuettes.',
    draw: () => [K.sky('#26164a', '#5a2f8a', { steps: 5 }), K.dots([[20, 30], [60, 70], [30, 130], [230, 24], [250, 90], [16, 210], [210, 200], [100, 20], [380, 14]], C.white, 3.5), p('M130-10H160L250 280H20Z', '#ffe6a0', 'opacity=".16"'), box(0, 262, 400, 38, '#1a0f33'), e(134, 266, 104, 14, '#ffe6a0', 'opacity=".3"'),
      // plinth
      form('M96 196H172L180 268H88Z', C.gold, 'M142 190H190V270H146Z', C.goldDk, .7), box(86, 188, 96, 12, C.goldLt), F.star(134, 232, 16, '#fff3cc'),
      // record ring behind, planet, ring in front
      at(134, 116, 1, e(0, 0, 112, 30, '#101018'), e(0, 0, 100, 25, 'none', 'stroke="#4a4a5c" stroke-width="2"'), e(0, 0, 88, 21, 'none', 'stroke="#4a4a5c" stroke-width="2"'), e(0, 0, 76, 17, '#e8443a'), form('M-64 0a64 64 0 1 0 128 0a64 64 0 1 0-128 0Z', '#e8b27a', 'M10-70C44-40 40 30-10 66H70V-70Z', '#6b2f2a', .45), [[-30, -26, 11], [-8, 34, 9], [20, -34, 7], [-44, 6, 6], [8, -8, 5]].map(([x, y, r]) => c(x, y, r, '#c98a5a') + c(x + 1.500, y + 1.500, r * .75, '#b5743f')),
        clip('M-120 0H120V60H-120Z', p('M-112 0A112 30 0 0 0 112 0H76A76 17 0 0 1-76 0Z', '#101018'), s('M-100 0A100 25 0 0 0 100 0M-88 0A88 21 0 0 0 88 0', '#5d5d72', 2), s('M-60 22Q-30 28-4 29', '#a8a8c0', 4)), { rot: -14 }),
      // winged helmet
      at(120, 56, 1, form('M-34 8C-34-34 34-34 34 8Q0-4-34 8Z', '#dfe7ea', 'M6-40H50V20H8Z', '#4a5862', .4), p('M-44 8Q0-10 44 8Q0 16-44 8Z', '#b9c6cd'), [0, 1].map(j => at(j ? 30 : -30, -6, 1, p('M0 4C-18-2-34-18-36-40C-24-32-14-30-4-28C-6-20 0-10 6-6Z', C.white), s('M-26-26Q-16-18-4-16M-18-12Q-10-8 0-8', '#b9c6cd', 2.5), { flip: !!j })), { rot: -8 }),
      // shelf of statuettes
      form('M256 70H392V268H256Z', '#7a3f8a', 'M340 60H400V270H340Z'), box(248, 62, 152, 10, '#a86ab8'), box(264, 78, 128, 182, '#38194f'), box(256, 160, 144, 9, '#a86ab8'), box(256, 254, 144, 9, '#a86ab8'),
      K.repeat([[282, 160], [313, 160], [344, 160], [375, 160], [282, 254], [313, 254], [344, 254], [375, 254]], [box(-11, -8, 22, 8, '#17121f'), form('M-7-8L-5-40H5L7-8Z', C.goldLt, 'M1-50H12V0H1Z', C.goldDk, .7), s('M8-10V-68', C.goldDk, 2.5), p('M8-76L11-66H5Z', C.goldLt), c(0, -47, 5.500, C.goldLt), p('M-6-48C-6-60 6-60 6-48ZM-2-56C0-68 8-66 8-56L4-58Z', C.gold), e(-8, -26, 7, 10, C.gold), e(-8, -26, 3, 5, C.goldDk)])] },

  { id: id + 'mousetrap',
    alt: 'A giant wooden mousetrap forms a theatre stage with red curtains and footlights. Its steel bar has snapped shut. On the boards is a chalk outline in the shape of a mouse, with a magnifying glass over a trail of tiny paw prints and a piece of cheese wearing a little crown.',
    look: 'Whodunnit on a mousetrap stage. The crown on the cheese: it snapped shut in 1952, the year Elizabeth II became Queen.',
    draw: () => [box(0, 0, 400, 300, '#3a0f1a'), p('M150-10H250L340 220H60Z', '#ffe6a0', 'opacity=".25"'), K.curtain(0, 0, 74, 250, '#c0282c', 4), K.curtain(326, 0, 74, 250, '#c0282c', 4), p('M0 0H400V44Q380 62 360 44Q340 62 320 44Q300 62 280 44Q260 62 240 44Q220 62 200 44Q180 62 160 44Q140 62 120 44Q100 62 80 44Q60 62 40 44Q20 62 0 44Z', '#d8392f'), s('M0 44Q20 62 40 44Q60 62 80 44Q100 62 120 44Q140 62 160 44Q180 62 200 44Q220 62 240 44Q260 62 280 44Q300 62 320 44Q340 62 360 44Q380 62 400 44', C.goldLt, 4),
      // trap board in perspective
      p('M72 122H328L386 256H14Z', '#d9a45a'), p('M14 256H386V282H14Z', '#a86f34'), s('M66 150H334M50 186H350M34 222H366', '#c08a44', 2.5), 
      // wire: bar, spring
      s('M76 172L104 132H296L324 172', '#dfe7ea', 7), s('M62 176H338', '#8d9ca6', 9), s(range(6, i => `M${84 + i * 8} 168v16M${276 + i * 8} 168v16`).join(''), '#eef3f5', 5), s('M200 176V130', '#8d9ca6', 6), box(178, 120, 44, 14, '#8d9ca6'),
      // cheese
      at(200, 122, 1, p('M-42 0L-34-30 40-44 44 0Z', '#f7c63a'), p('M-34-30L40-44 14-52Z', '#ffe48a'), c(-10, -12, 6.500, '#d99a1f'), c(18, -22, 8, '#d99a1f'), c(30, -5, 4.500, '#d99a1f'), K.crown('arched', 6, -46, 34)),
      // chalk outline of a mouse
      s('M96 236C90 214 116 198 142 204C146 190 164 190 164 204C176 202 184 212 194 222C186 232 170 238 158 238L164 246M150 238L148 248M112 240L104 250M96 236C100 242 130 242 158 238M96 232C78 226 72 240 54 234', C.white, 5, 'stroke-dasharray="11 7"'), s('M172 213l5 5M177 213l-5 5', C.white, 3),
      // paw prints and lens
      K.repeat([[214, 238], [232, 230], [250, 236], [330, 214], [346, 206]], K.dots([[0, 0]], '#6b3a1c', 7) + K.dots([[-4, -5], [0, -7], [4, -5]], '#6b3a1c', 3)), M.lens(290, 216, 30, -38, { inside: c(290, 216, 30, '#f3d29a') + at(290, 220, 1, e(0, 2, 10, 8, '#4a2412'), K.dots([[-12, -8], [-4, -14], [5, -14], [13, -8]], '#4a2412', 8)) }),
      // footlights
      K.repeat(range(9, i => [38 + i * 40.5, 284]), p('M-13 8C-13-12 13-12 13 8Z', '#6b1f26') + p('M-9 2C-9-14 9-14 9 2Z', '#ffe9a0'))] },

  { id: id + 'west-end',
    alt: 'A street at sunset with five theatres squeezed shoulder to shoulder, each a different colour, all covered in glowing light bulbs. Their signs show pictures only: laughing and crying masks, a dancing shoe, a top hat and cane, a musical note and a star. A weathervane on a roof points to the setting sun at the left.',
    look: 'Theatre after theatre, shoulder to shoulder, at the end of town where the sun sets: the West End.',
    draw: () => [K.sky('#3a1a5a', '#f0784a', { steps: 6, to: 220 }), c(18, 66, 46, '#ffd98a'), K.rays(18, 66, 26, '#ffd98a', { opacity: .16 }),
      [[36, '#a8324a', 170, 78], [117, '#2f5f8a', 200, 82], [200, '#c9862f', 222, 84], [283, '#6d3f8a', 196, 82], [364, '#2f7f6a', 176, 78]].map(([x, col, h, w], i) => { const y = 262 - h, L = x - w / 2; return [form(`M${L} 262V${y}H${L + w}V262Z`, col, `M${x + 8} 0H${x + 80}V262H${x + 8}Z`), p([`M${L - 4} ${y}L${x} ${y - 28} ${L + w + 4} ${y}Z`, `M${L} ${y}C${L} ${y - 30} ${L + w} ${y - 30} ${L + w} ${y}Z`][i % 2], mix(col, '#101820', .25)), box(L - 2, y - 2, w + 4, 6, C.goldLt),
        // sign
        box(L + 8, y + 16, w - 16, 66, '#1d1228'), K.dots([...range(6, j => [L + 8 + j * (w - 16) / 5, y + 16]), ...range(6, j => [L + 8 + j * (w - 16) / 5, y + 82]), ...range(3, j => [L + 8, y + 32 + j * 16]), ...range(3, j => [L + w - 8, y + 32 + j * 16])], '#ffe27a', 6)]; }),
      // windows and canopy
      [36, 117, 200, 283, 364].map(x => p([-26, -8, 10].map(a => `M${x + a} 196v-14a8 8 0 0 1 16 0v14Z`).join(''), '#ffe9a0')), p('M0 208H400V226H0Z', '#1d1228'), K.dots(range(27, i => [8 + i * 15, 217]), '#ffe27a', 7), box(0, 226, 400, 38, '#ffce6a'), [36, 117, 200, 283, 364].map(x => box(x - 22, 230, 44, 34, '#8c2a2a') + s(`M${x} 230V264`, '#ffce6a', 3)).join(''), s('M76 226V264M159 226V264M242 226V264M325 226V264', '#1d1228', 6),
      // picture signs
      at(25, 138, .4, H.mask(0, 0, 1)), at(48, 146, .4, H.mask(0, 0, 1, { sad: true, col: '#8fd0e8', dark: '#2f6f8a' })), at(117, 111, 1, p('M-24-14C-16-6-4-4 6 2C14 6 24 8 24 14H-14L-20 2-22 16H-26Z', '#ff5f7a'), s('M-16-10Q-8-18-2-6', '#ff9aaa', 3)), at(200, 88, 1, p('M-14-16H14L12 12H-12Z', C.white), p('M-24 12H24V18H-24Z', C.white), box(-13, 4, 26, 6, '#d8302a'), s('M-22 26L24 22', C.goldLt, 4)), at(283, 116, 1, s('M-8 14V-16L14-22V8', '#8ff0c8', 5), e(-14, 15, 7, 5.500, '#8ff0c8'), e(8, 9, 7, 5.500, '#8ff0c8')), F.star(364, 136, 23, '#ffd23a'),
      at(117, 30, 1, s('M0 10V-18M-22-12H20', C.goldLt, 4), p('M-32-12L-18-21V-3ZM14-20H26L20-12 26-4H14Z', C.goldLt)),
      // street and crowd
      box(0, 262, 400, 38, '#2a1a3a'), p('M0 266H400V272H0Z', '#ffce6a', 'opacity=".35"'), K.repeat([[20, 292], [150, 292], [262, 292], [390, 292]], K.person(0, 0, 50, { dress: 'cloak', c: '#d8436a', c2: '#ffe27a', arms: [[[9, -74], [16, -58], [14, -46]]] })), K.repeat([[64, 296], [190, 296], [322, 296]], K.person(0, 0, 54, { dress: 'suit', c: '#3f5f9a', skin: C.skin3, hair: C.ink })), K.repeat([[106, 290], [230, 294], [352, 290]], K.person(0, 0, 48, { dress: 'gown', c: '#3fa98a', skin: C.skin2, hair: '#241a18' }))] },

  { id: id + 'pantomime',
    alt: 'On a snowy Christmas stage stands a pantomime Dame: a man with a stubbly chin and moustache in an enormous pink frilly dress, a towering orange wig and huge spotted bow. Beside her a spotted pantomime horse grins; its four legs are baggy trousers ending in human shoes.',
    look: 'Oh yes it is! A man in a huge frock, and a horse with two people\'s feet: panto at Christmas.',
    draw: () => [K.sky('#1f7a8a', '#7fd0d0', { to: 250 }), p('M0 250V170L20 176V140L40 120 60 140V176L84 160V110L104 78 124 110V170L150 150V250ZM400 250V150L372 128 344 150V176L320 164V250Z', '#3f9aa8'), K.dots([[30, 60], [90, 40], [180, 30], [230, 70], [300, 90], [340, 40], [380, 80], [60, 100], [150, 110], [360, 120], [250, 20], [12, 110]], C.white, 7),
      // swag of holly
      s('M0 6Q100 44 200 8Q300 44 400 6', '#2f6f3f', 17), K.dots([[40, 20], [100, 28], [160, 20], [200, 10], [240, 20], [300, 28], [360, 20]], '#e0302c', 10), box(0, 248, 400, 52, '#a8582c'), p('M0 246Q60 236 110 248Q200 238 270 248Q340 238 400 248V256H0Z', C.white), s('M0 274H400', '#8a4220', 3),
      // horse
      e(300, 288, 96, 8, C.ink, 'opacity=".3"'), s('M226 176C206 180 208 210 214 226', '#f0a02c', 12), 
      [[242, '#4f6fb0', 1], [264, '#5f82c8', 0], [326, '#4f6fb0', 1], [348, '#5f82c8', 0]].map(([x, col]) => p(`M${x - 13} 204H${x + 13}L${x + 11} 272H${x - 11}Z`, col) + s(`M${x - 10} 238l10 5 10-5`, mix(col, '#101820', .25), 3)), K.repeat([[242, 284], [264, 288], [326, 284], [348, 288]], p('M-11-14H10V-8C20-6 26-2 26 4H-11Z', '#3a1c14') + box(-11, 2, 37, 4, '#e8c98a')),
      form('M224 218C218 170 230 158 262 158C284 158 296 160 306 156L318 112 344 104 362 150C370 176 370 200 362 218C320 226 260 226 224 218Z', '#fff3d6', 'M210 196C260 210 330 200 380 160V240H210Z', '#8a6a3a', .28), K.dots([[250, 182], [286, 200], [326, 184]], '#c9743a', 26), K.dots([[272, 172], [300, 176], [346, 200], [242, 206]], '#c9743a', 13), s('M294 158V222', '#c9a878', 3, 'stroke-dasharray="5 5"'),
      p('M306 84C298 66 304 52 314 48C318 60 322 68 322 80ZM334 78C332 60 340 48 350 46C352 60 350 70 346 82Z', '#fff3d6'), form('M302 92C304 72 350 70 354 92C366 104 392 108 396 124C398 142 380 150 362 146C340 152 306 150 302 126Z', '#fff3d6', 'M300 128C330 134 370 130 400 120V160H300Z', '#8a6a3a', .28), p('M312 86C290 90 288 120 296 146C304 140 310 130 310 116C318 104 322 92 328 80Z', '#f0a02c'), c(332, 98, 9, C.white), c(334, 98, 4.500, C.ink), s('M324 98l-6-5M326 91l-4-6M333 88v-7', C.ink, 3), c(386, 122, 2.500, '#6b3a1c'), p('M350 134Q374 142 392 130Q390 142 372 144Q356 144 350 134Z', '#a8262c'), p('M358 136l4 5 6-3 4 5 6-4 5 3 4-8Q374 141 358 136Z', C.white),
      // Dame
      form('M112 118C76 130 70 160 60 190C40 216 24 250 16 284H214C206 250 190 216 170 190C160 160 150 130 112 118Z', '#f05a9a', 'M124 110H230V290H146C160 230 150 160 124 110Z', '#7a1a4a', .35), range(3, i => { const y = 206 + i * 34, w = 56 + i * 20; return p('M' + range(7, j => `${115 - w + j * w / 3.5} ${y}q${w / 7} 20 ${w / 3.5} 0`).join('L') + `V${y - 8}H${115 - w}Z`, ['#fff0f6', '#ffd23a', '#fff0f6'][i]); }), 
      s('M80 150L50 182 70 200', '#f05a9a', 26), c(52, 180, 15, '#fff0f6'), at(66, 196, .7, K.hand('fist', { skin: C.skin }), { rot: 10 }), s('M146 150L180 164 194 132', '#c93a7a', 26), c(182, 160, 15, '#fff0f6'), at(194, 130, .74, K.hand('palm', { skin: C.skin }), { rot: -76 }),
      p('M76 152H150V166H76Z', '#ffd23a'), K.dots(range(7, i => [92 + i * 7, 128 + Math.round(6 * Math.sin(i * .52))]), '#fff6e0', 8),
      form('M76 80C50 60 62 30 80 32C78 8 112 0 116 18C130 2 158 14 150 36C172 40 170 68 150 82Z', '#ff8a1c', 'M120 0H180V90H130Z', '#8a2f0a', .4), s('M74 58q10-12 22 0M112 44q10-12 22 0M88 32q10-10 20 0', '#ffc27a', 4),
      at(112, 86, .76, K.head({ hair: 'none', hairC: '#7a3a1c', lips: '#e0203a' })), p('M91 92C93 108 104 122 112 122C120 122 131 108 133 92C126 102 120 98 112 98C104 98 98 102 91 92Z', '#6b5a5a', 'opacity=".4"'), at(112, 86, .76, p('M0 12C-8 6-16 14-27 8C-22 22-8 22 0 17C8 22 22 22 27 8C16 14 8 6 0 12Z', '#4a2a1a'), p('M-10 25Q-5 20 0 23Q5 20 10 25Q0 36-10 25Z', '#e0203a')), K.dots([[95, 94], [129, 94]], '#ff6a8a', 11), s('M99 76q4-4 8 0M117 76q4-4 8 0', '#3fb0e0', 5),
      p('M112 30L82 14V46ZM112 30L142 14V46Z', '#3f7fe0'), K.dots([[92, 26], [92, 38], [102, 31], [132, 26], [132, 38], [122, 31]], C.white, 5), c(112, 30, 7, '#ffd23a')] },

  { id: id + 'olivier-awards',
    alt: 'On a castle wall under a huge full moon a fair-haired prince in black velvet and a white collar holds out his hand and stares at it, but instead of a skull a shining gold theatre trophy stands there. The skull lies forgotten on the ground.',
    look: 'Hamlet stares at a trophy instead of the skull: Olivier, the great Shakespeare actor, gave his name to the theatre prize.',
    draw: () => [K.sky('#0f2a4a', '#3f7a9a', { steps: 5, to: 240 }), K.dots([[30, 40], [80, 90], [40, 150], [190, 20], [380, 30], [370, 150], [210, 60]], C.white, 4), c(262, 108, 98, '#dfeaf0'), c(262, 108, 98, 'none', 'stroke="#8fb8cc" stroke-width="5"'), [[226, 70, 14], [306, 60, 9], [312, 150, 16], [214, 150, 8]].map(([x, y, r]) => c(x, y, r, '#c3d5de')),
      p('M0 250V150H14V138H30V150H44V138H58V250ZM340 250V176H352V164H366V176H380V164H400V250Z', '#1a2f44'), p('M20 168h8v18h-8ZM364 194h8v18h-8Z', '#ffd98a'), p('M0 236H400V300H0Z', '#33485a'), p('M0 236H400V246H0Z', '#5d7588'), s('M0 270H400M70 246V270M180 246V270M300 246V270M130 270V300M250 270V300', '#22364a', 3),
      // prince
      form('M36 300C38 220 54 172 98 160C140 158 164 190 168 230L172 300Z', '#17151f', 'M110 150H190V310H124C140 260 136 200 110 150Z', '#000000', .4), p('M46 300C44 226 58 186 80 170C70 220 70 260 76 300Z', '#2a2638'),
      s('M108 170L132 238', C.goldLt, 4), c(134, 242, 7, C.goldLt),
      at(106, 104, .98, K.profile({}), p('M-34 20C-54-14-40-62 0-60C20-58 28-44 23-30C10-38-2-32-6-14C-8-6-14-2-20 4C-18 12-22 18-28 22Z', '#e8c878'), s('M-34-20Q-20-46 10-48M-34-4Q-24-26-8-34', '#c99a4a', 3)), p('M66 158C84 170 112 172 134 160L140 174C116 188 82 186 62 172Z', C.white),
      F.arm([[84, 196], [140, 226], [214, 190]], '#2a2638', { w: 36, k: 1.02, cuff: C.white, pose: 'open' }),
      // trophy on the hand
      c(262, 116, 60, '#ffe27a', 'opacity=".35"'), form('M236 184H288L282 168H242Z', '#17121f', 'M266 160H300V190H266Z', '#ffffff', .15), form('M246 168C244 140 236 132 240 112C246 100 278 100 284 112C288 132 280 140 278 168Z', C.gold, 'M266 90H300V170H262Z', C.goldDk, .7), c(262, 88, 17, C.goldLt), p('M262 71A17 17 0 0 1 262 105A24 24 0 0 0 262 71Z', C.goldDk, 'opacity=".6"'), K.crown('fleur', 262, 78, 36), s('M244 118L262 136 280 118M262 136V164', C.goldLt, 4), s('M222 78l-12-6M216 100h-12M302 78l12-6M308 100h12M262 38V28', '#fff3b0', 5),
      // skull, left on the ground
      at(330, 282, .8, p('M-26-6C-34-44 34-44 26-6C24 2 16 2 14 6V14H-14V6C-16 2-24 2-26-6Z', '#e8e0cc'), e(-10, -10, 7, 8, '#33485a'), e(10, -10, 7, 8, '#33485a'), p('M0-2L-4 5H4Z', '#33485a'), s('M-6 8V14M0 8V14M6 8V14', '#33485a', 2), { rot: 18 })] },

  { id: id + 'turner-prize',
    alt: 'An old-time painter in a tall top hat and tailcoat, holding his palette, scratches his head in a bright white modern gallery. In front of him stand exactly four strange artworks on plinths: a chair with very long legs, a goldfish bowl with an umbrella, a traffic cone balancing a teacup, and a tangle of pink neon light.',
    look: 'Old Turner is baffled: the prize with his name is for brand-new art, four works on show each year.',
    draw: () => [K.sky('#eef3f5', '#ffffff', { to: 220 }), box(0, 216, 400, 84, '#c9d6da'), p('M0 216H400V222H0Z', '#9fb3ba'), p('M100 0H130L160 216H60ZM240 0H262L300 216H210ZM350 0H370L400 216H330Z', '#ffe27a', 'opacity=".22"'), box(0, 0, 400, 10, '#33404a'), K.repeat([[115, 10], [251, 10], [360, 10]], p('M-12 0H12L16 14H-16Z', '#33404a')),
      // plinths
      K.repeat([[170, 250], [236, 236], [302, 250], [366, 236]], [e(0, 2, 34, 6, '#7f949c', 'opacity=".5"'), form('M-25 0V-62H25V0Z', C.white, 'M6-70H40V4H6Z', '#7f949c', .4), box(-28, -66, 56, 6, '#dfe8ea')]),
      // 1 long-legged chair
      at(170, 184, 1, s('M-12 0L-8-76M12 0L8-76M-18-2L-14-74M18-2L14-74', '#2f6fd8', 4), box(-19, -82, 38, 8, '#2f6fd8'), s('M-16-82V-118M16-82V-118M-16-116H16M-16-102H16', '#2f6fd8', 5)),
      // 2 fish under an umbrella
      at(236, 170, 1, p('M-24-6C-32-40-18-50-14-52H14C18-50 32-40 24-6Q0 2-24-6Z', '#a9e0ec'), p('M-27-24H27C28-16 26-10 24-6Q0 2-24-6C-26-10-28-16-27-24Z', '#4fb8d8'), p('M-10-16C-4-26 8-26 12-18L20-24V-10L12-15C8-8-4-8-10-16Z', '#ff7a1c'), c(-3, -18, 2, C.ink), G.umbrella(4, -26, .62, '#e8304a')),
      // 3 cone and cup
      at(302, 184, 1, p('M-28 0V-7H28V0Z', '#d8541c'), form('M-20-7L-5-66H5L20-7Z', '#ff7a2c', 'M3-70H40V0H6Z', '#7a2a0a', .35), p('M-15-26L-11-42H11L15-26ZM-7-56H7L5-64H-5Z', C.white), at(2, -66, 1, form('M-15-20H15C14-6 8 0 0 0C-8 0-14-6-15-20Z', '#ffd23a', 'M3-30H20V6H3Z'), s('M15-16C24-16 22-4 11-6', '#ffd23a', 4), { rot: 9 })),
      // 4 neon
      at(366, 170, 1, s('M0 0C-34-14-22-46 4-36C30-26-20-6-16-52C-14-86 32-70 14-48C0-30-32-62-8-84C6-96 26-90 22-78', '#ff9ad8', 13, 'opacity=".4"'), s('M0 0C-34-14-22-46 4-36C30-26-20-6-16-52C-14-86 32-70 14-48C0-30-32-62-8-84C6-96 26-90 22-78', '#ff2fa8', 5)),
      // old painter, from behind the shoulder
      e(76, 292, 66, 8, '#7f949c', 'opacity=".6"'), form('M22 300C18 240 24 190 54 178H98C130 190 134 240 130 300Z', '#5a2f22', 'M88 170H140V310H92Z'), p('M62 176L76 204 92 176Z', C.white), p('M60 178L76 196 94 178 98 190 76 206 56 190Z', '#17121f'), s('M76 206V300', '#3a1c14', 3), K.dots([[84, 224], [84, 246], [84, 268]], C.goldLt, 6),
      at(76, 134, .92, K.head({ hair: 'short', hairC: '#c9c4b8', old: true, hat: 'tall', hatC: '#17121f', trim: '#5d5a68' }), p('M-36 16C-34-4-30-6-28-6L-24 14ZM36 16C34-4 30-6 28-6L24 14Z', '#c9c4b8')), 
      F.arm([[116, 196], [142, 160], [114, 114]], '#6b3a2a', { w: 24, k: .72, cuff: C.white }), 
      F.arm([[34, 200], [16, 246], [54, 258]], '#5a2f22', { w: 24, k: .7, cuff: C.white }), at(74, 262, 1, p('M-34-4C-36-26 20-34 38-14C48 2 30 22 8 18C-2 16-4 8-12 10C-24 14-34 8-34-4Z', '#c98a4a'), K.dots([[-20, -8], [-4, -17], [14, -17], [28, -6], [20, 8]], '#ffd23a', 10), K.dots([[-4, -17], [28, -6]], '#e8562c', 10), K.dots([[14, -17]], '#3f7fa8', 10))] },

  { id: id + 'jekyll',
    alt: 'A sheet of drawing paper. One hand with a pencil draws a grand country house in thin blue lines. Another hand with a wide paintbrush sweeps thick bands of bright flowers, pink, orange, yellow, blue and purple, all around it.',
    look: 'Lutyens draws the house in pencil; Jekyll paints the garden round it in flowers.',
    draw: () => { const bloom = (list, col, mid, r = 9) => K.repeat(list, K.dots(range(5, i => [r * .75 * Math.cos(i * 1.257), r * .75 * Math.sin(i * 1.257)]), col, r) + c(0, 0, r * .38, mid)); const row = (y, x0, x1, n, off) => range(n, i => [Math.round(x0 + (x1 - x0) * i / (n - 1)), Math.round(y + Math.sin(i * 1.3 + off) * 5), 1 + (i % 3) * .14]);
      return [box(0, 0, 400, 300, '#c9d8d0'), p('M12 8H392V300H12Z', '#fffaf0'), s(range(13, i => `M${30 + i * 29} 8V200`).join('') + range(7, i => `M12 ${26 + i * 27}H392`).join(''), '#d5e4ec', 1.5),
        // house in blue pencil
        s('M88 206V116H312V206M76 118L112 70H288L324 118ZM112 206V104L138 78 164 104V206M236 206V104L262 78 288 104V206M188 206V170A12 12 0 0 1 212 170V206M140 70V34H158V70M242 70V34H260V70M194 70V44H208V70M136 34H162M238 34H264', '#2f5fa8', 3.5), s('M124 120H152V142H124ZM138 120V142M248 120H276V142H248ZM262 120V142M124 160H152V186H124ZM138 160V186M124 173H152M248 160H276V186H248ZM262 160V186M248 173H276M186 126H214V148H186ZM200 126V148M100 86H300M92 98H112M164 98H236M288 98H308', '#5f8fd0', 2.2),
        s('M64 206H336M200 10V56', '#9fc0e4', 1.500, 'stroke-dasharray="7 5"'),
        // painted garden
        p('M12 196C60 176 90 214 140 206C190 200 220 214 270 204C320 196 350 180 392 190V300H12Z', '#5fa052'), p('M160 300C170 250 186 226 190 206H212C214 226 236 250 246 300Z', '#e8d5a0'), p('M12 236C60 220 110 240 172 246L160 300H12ZM392 230C340 220 290 238 234 246L246 300H392Z', '#3f7f46'),
        bloom([...row(204, 26, 176, 7, 0), ...row(204, 226, 384, 7, 1)], '#7f6ad0', '#ffe27a'), bloom([...row(222, 24, 172, 7, 2), ...row(222, 232, 388, 7, 0)], '#4f9ae0', '#fffaf0'), bloom([...row(241, 26, 166, 7, 1), ...row(241, 238, 388, 7, 3)], '#ffd23a', '#d8702c'), bloom([...row(260, 24, 158, 6, 0), ...row(260, 246, 388, 6, 2)], '#ff8a2c', '#8a2f1c', 11), bloom([...row(282, 26, 150, 6, 2), ...row(282, 256, 384, 6, 1)], '#f0508a', '#ffe27a', 12),
        // Lutyens' hand and pencil
        at(312, 72, 1, p('M0 0L6-16 62-72 74-60 18-4Z', '#f0b02c'), p('M0 0L6-16 18-4Z', '#f3dcb0'), p('M0 0L2-6 6-2Z', C.ink), p('M62-72L74-60 82-68 70-80Z', '#e07a8a')), G.arm([[430, 74], [382, 58]], '#4a4f5c', 40, { pose: 'grip', k: 1.3, turn: -14 }),
        // Jekyll's hand and brush
        at(76, 196, 1, p('M4 10C-12 2-8-20 14-26L30-12C32 6 18 16 4 10Z', '#f0508a'), form('M10-24L22-42 44-24 32-8Z', '#c9d3d8', 'M20-10L50-40V0H20Z'), form('M22-42L-30-108-24-120-12-118 44-24Z', '#a8602f', 'M0 0Z'), { rot: 0 }), G.arm([[-30, 60], [28, 104]], '#6d4b86', 40, { pose: 'grip', k: 1.3, turn: 6 })]; } },

  { id: id + 'designers',
    alt: 'In a sleek modern room with a white globe lamp, a low orange sofa and a big window stands an oversized carved mahogany chair. On its seat sits a cone-shaped teacup with a triangle handle, painted in bold orange, yellow and black zigzags.',
    look: 'Chippendale\'s carved chair, Clarice Cliff\'s zigzag cup on the seat, Conran\'s modern room around them.',
    draw: () => [K.sky('#1f8f8a', '#2fa39a', { steps: 3, to: 226 }), box(0, 226, 400, 74, '#e8d5b0'), p('M40 262L330 262 390 300H0Z', '#fff6e4'), 
      // room
      box(262, 22, 122, 124, C.white), box(270, 30, 106, 108, '#a9dff0'), p('M270 138V104C300 84 330 100 376 88V138Z', '#5fae6a'), s('M323 30V138', C.white, 5), s('M56-4V38', '#17323a', 2.500), c(56, 74, 37, '#fffaf0'), s('M24 58Q56 48 88 58M19 74Q56 66 93 74M24 92Q56 86 88 92', '#e0d2b4', 2), p('M66 38A37 37 0 0 1 66 110A60 60 0 0 0 66 38Z', '#c9b48a', 'opacity=".5"'),
      form('M276 236V190C276 182 400 178 410 190V236Z', '#f0702c', 'M276 214H410V240H276Z', '#7a2a0a', .3), form('M262 236V202C262 192 284 192 284 202V236Z', '#ff8a4a', 'M276 190H290V240H276Z', '#7a2a0a', .3), s('M274 236V250M396 236V250', '#3a2a24', 5), 
      p('M20 238C10 210 24 190 34 184C40 200 40 220 34 238ZM36 238C36 214 48 200 60 196C62 212 54 228 44 238Z', '#2f7a4a'), form('M14 236H54L48 266H20Z', C.white, 'M36 230H60V270H36Z'),
      // chair
      e(176, 292, 96, 8, C.ink, 'opacity=".3"'), 
      form('M112 210C108 150 104 90 96 56C92 42 106 38 118 42C144 26 160 42 176 34C192 42 208 26 234 42C246 38 260 42 256 56C248 90 244 150 240 210H222C226 150 230 100 234 66C214 56 200 66 176 58C152 66 138 56 118 66C122 100 126 150 130 210Z', '#7a3420', 'M190 20H270V220H200Z', '#1a0806', .35), s('M106 50Q142 34 176 46Q210 34 246 50', '#b5623a', 4),
      s('M160 206C164 170 140 150 144 118C146 92 170 100 176 62C182 100 206 92 208 118C212 150 188 170 192 206', '#7a3420', 9), s('M176 62V96M176 200C176 170 158 156 160 128C162 112 176 116 176 100C176 116 190 112 192 128C194 156 176 170 176 200', '#8f432a', 7), c(176, 136, 7, '#b5623a'),
      form('M92 202H260L272 226H80Z', '#c99a3a', 'M190 190H280V230H190Z'), form('M80 224H272V240H80Z', '#7a3420', 'M190 210H280V250H190Z', '#1a0806', .35),
      form('M82 238H112C114 254 104 262 102 278L108 290H80L88 278C86 262 78 254 82 238Z', '#8f432a', 'M96 230H120V295H96Z'), form('M240 238H270C274 254 266 262 264 278L272 290H244L250 278C248 262 238 254 240 238Z', '#6b2a1a', 'M256 230H280V295H256Z'),
      // cup
      at(176, 210, 1, e(0, 2, 52, 9, '#17121f'), e(0, 0, 52, 9, '#fff3cc'), e(0, 0, 40, 6, '#f0702c'), form('M-42-62H42L10-4H-10Z', '#ffd23a', 'M8-70H60V0H2Z', '#7a3a0a', .25), clip('M-42-62H42L10-4H-10Z', p('M-50-62L-30-38-16-62-2-38 12-62 28-38 46-62V-46L28-20 12-46-2-20-16-46-30-20-50-46Z', '#e8402c'), s('M-50-44L-30-19-16-44-2-19 12-44 28-19 46-44', C.ink, 4), box(-20, -14, 40, 12, '#1f8f8a')), e(0, -62, 42, 7, '#fff3cc'), e(0, -61, 35, 4.500, '#8a4a26'), s('M40-52H68L26-24', '#17121f', 8))] },

  { id: id + 'fashion',
    alt: 'Three spotlit tailor\'s dummies stand on a glossy black catwalk. The first wears a tiny yellow minidress with big white daisies and tall boots. The second wears punk tartan trousers with straps and a ripped shirt full of safety pins. The third wears a giant sweeping red gown of feathers with a headdress of butterflies.',
    look: 'Quant\'s mini, Westwood\'s punk tartan, McQueen\'s catwalk theatre, side by side.',
    draw: () => { const bust = (x, col = '#e8d5b8') => at(x, 0, 1, box(-3, 60, 6, 220, '#8a8f98'), p('M-20 284H20L6 274H-6Z', '#8a8f98'), form('M-8 74V62H8V74C24 78 26 88 22 104L16 130 22 160H-22L-16 130-22 104C-26 88-24 78-8 74Z', col, 'M4 50H40V170H4Z'), c(0, 60, 8, '#5a3a2a'));
      return [box(0, 0, 400, 300, '#e0357f'), K.rays(200, -20, 28, '#ff8abb', { opacity: .4 }), p('M44-10H84L124 262H8ZM160-10H200L240 262H122ZM296-10H336L400 262H226Z', '#fff3f8', 'opacity=".28"'), p('M50 214H350L420 300H-20Z', '#1a1420'), s('M50 214L-20 300M350 214L420 300', '#fff0c4', 5), e(66, 278, 52, 9, '#fff3f8', 'opacity=".3"'), e(182, 278, 54, 9, '#fff3f8', 'opacity=".3"'), e(312, 280, 84, 10, '#fff3f8', 'opacity=".3"'),
        // mini
        at(66, 0, 1, box(-3, 60, 6, 40, '#8a8f98'), s('M-9 168V232M9 168V232', '#e8d5b8', 11), p('M-17 208H-2V270H-22C-22 264-18 262-17 258ZM17 208H2V270H22C22 264 18 262 17 258Z', '#ffd23a'), p('M-8 76V60H8V76Z', '#e8d5b8'), c(0, 60, 8, '#5a3a2a'), clip('M-14 74L-8 80H8L14 74 24 82 20 108 32 176H-32L-20 108-24 82Z', box(-40, 60, 80, 130, '#ffd23a'), box(-40, 168, 80, 10, C.white), K.repeat([[0, 100], [-14, 134, .8], [14, 146, .8]], K.dots([[0, -8], [8, -3], [5, 7], [-5, 7], [-8, -3]], C.white, 11) + c(0, 0, 5, '#f07a1c')))),
        // punk
        at(182, 0, 1, box(-3, 50, 6, 30, '#8a8f98'), p('M-8 76V60H8V76Z', '#e8d5b8'), c(0, 60, 8, '#5a3a2a'), `<g transform="translate(-40 0)">${H.tartan('M16 142H64L72 262H48L40 176 32 262H8Z', { bg: '#c8202c', dark: '#17121f', line: '#ffe27a', thin: C.white, q: 22, w: 80, h: 270 })}</g>`, s('M-22 200Q0 222 22 200M-26 226Q0 246 26 226', '#17121f', 4), p('M-32 262H-6V276H-38C-38 268-34 268-32 262ZM32 262H6V276H38C38 268 34 268 32 262Z', '#17121f'), form('M-14 74L-8 80H8L14 74 40 88 32 112 22 106V140L12 150 4 140-6 150-14 140-22 148V106L-32 112-40 88Z', '#2a2430', 'M4 70H50V160H6Z', '#000000', .35), p('M-14 98L6 92 0 102 14 106-10 112-4 104Z', '#e8d5b8'), K.repeat([[-12, 124], [8, 122], [14, 90]], s('M-8 0H8M-8 0C-13 0-13-6-8-6H4', '#f0f4f6', 2.500) + box(5, -8, 6, 10, '#f0f4f6')), s('M-18 144H18', '#f0f4f6', 5, 'stroke-dasharray="1 8"')),
        // feather gown
        form('M298 74L306 80H318L326 74C338 80 336 98 330 112L326 136C350 170 384 220 398 276C372 290 340 278 312 288C284 278 252 290 226 276C240 220 274 170 298 136L294 112C288 98 286 80 298 74Z', '#d0142c', 'M322 70H400V290H330C346 230 340 160 322 70Z', '#4a0414', .45),
        K.repeat([[300, 156, .8], [324, 156, .8], [286, 184, .95], [312, 186, 1], [338, 184, .95], [270, 218, 1.1], [298, 222, 1.1], [326, 222, 1.1], [354, 218, 1.1], [252, 254, 1.2], [282, 258, 1.2], [312, 260, 1.2], [342, 258, 1.2], [372, 254, 1.2]], p('M0-18C16-10 16 10 0 22C-16 10-16-10 0-18Z', '#ff4a4a') + s('M0-10V16', '#8c0f1c', 2)),
        p('M294 100C278 96 264 78 262 60C280 64 296 78 300 92ZM330 100C346 96 360 78 362 60C344 64 328 78 324 92Z', '#ff4a4a'), p('M304 76V60H320V76Z', '#e8d5b8'), c(312, 60, 8, '#5a3a2a'),
        K.repeat([[312, 42], [292, 32, .8, ' rotate(-24)'], [332, 32, .8, ' rotate(24)'], [312, 18, .8], [276, 48, .6, ' rotate(-40)'], [348, 48, .6, ' rotate(40)']], p('M0 0C-6-16-24-16-22-4C-20 4-8 6 0 0C-10 4-16 14-8 16C-2 16 0 8 0 0C6-16 24-16 22-4C20 4 8 6 0 0C10 4 16 14 8 16C2 16 0 8 0 0Z', '#ffb01c') + s('M0-6V10', C.ink, 3))]; } },

  { id: id + 'nobel',
    alt: 'A golden podium with three places, in front of a giant gold medal. On the first stands a pink conch shell on a thick novel. On the second a garden spade with a pen nib for its blade digs into an open notebook. On the third is a tiny theatre stage with red curtains and two empty chairs.',
    look: 'A novel, a poem and a play on one podium: Golding\'s shell, Heaney\'s digging pen, Pinter\'s stage.',
    draw: () => [K.sky('#1f4a86', '#4f8ac0', { steps: 5 }), K.rays(200, 110, 26, '#ffffff', { opacity: .1 }), c(204, 116, 108, '#17386a', 'opacity=".5"'), c(200, 110, 106, C.goldDk), c(200, 110, 99, C.gold), c(200, 110, 86, 'none', `stroke="${C.goldLt}" stroke-width="4"`), 
      // podium
      box(0, 278, 400, 22, '#143058'), form('M14 214H136V282H14Z', '#f7ecd2', 'M100 200H140V290H100Z', '#8a6a3a', .3), form('M264 214H386V282H264Z', '#f7ecd2', 'M350 200H390V290H350Z', '#8a6a3a', .3), form('M130 188H270V282H130Z', '#fffaf0', 'M226 180H280V290H226Z', '#8a6a3a', .3), box(8, 208, 128, 9, C.gold), box(264, 208, 128, 9, C.gold), box(124, 182, 152, 9, C.gold), F.star(200, 234, 20, C.gold), F.star(74, 248, 15, C.gold), F.star(326, 248, 15, C.gold),
      // novel and conch
      at(74, 208, 1, form('M-46 0V-26H44V0Z', '#2f7f5a', 'M-46-10H50V4H-46Z'), p('M-42-4V-22H48V-4Z', '#fff6e0'), s('M-40-10H46M-40-16H46', '#c9b48a', 1.500), p('M-46 0C-52-8-52-20-46-26H46V-22H-42Q-46-14-42-4H46V0Z', '#2f7f5a'),
        form('M-40-38C-30-66 0-84 24-78C44-72 52-50 40-36C24-24-22-26-40-38Z', '#f7c0a0', 'M-50-36C-10-40 30-50 50-70V-20H-50Z', '#b5562f', .4), p('M-6-36C0-54 30-58 42-46C38-32 14-26-6-36Z', '#f07f86'), p('M2-37C10-46 28-48 36-43C30-35 16-32 2-37Z', '#b8404e'), p('M-18-60L-22-74-10-66-8-80 2-70 8-86 16-74 28-84 28-72Z', '#fbe0cc'), s('M-30-46Q-20-60-14-60M-20-40Q-12-58-2-66', '#e0906a', 3)),
      // poem: pen as a spade
      at(200, 182, 1, M.openBook(0, 0, 96, { cover: '#6b3a26' }), p('M-22-30C-16-44 18-46 26-30C14-22-10-22-22-30Z', '#6b4427'), K.dots([[-26, -36], [30, -38], [22, -46], [-18, -46]], '#6b4427', 6), at(4, -30, 1, form('M0 10C-14-4-20-20-18-40H18C20-20 14-4 0 10Z', '#dfe7ea', 'M3-50H30V20H1Z', '#4a5862', .4), s('M0 4V-22', C.ink, 2.500), c(0, -24, 3.500, C.ink), s('M0-42V-112', '#8a4f2c', 9), s('M-2-44V-110', '#b5743f', 3), s('M0-112L-13-126H13L0-112', '#8a4f2c', 6), { rot: 14 })),
      // play: little stage
      at(326, 208, 1, form('M-48 0V-74H48V0Z', '#8c1f26', 'M20-80H60V4H20Z'), box(-36, -64, 72, 56, '#2a1420'), p('M-14-64H14L30-8H-30Z', '#ffe27a', 'opacity=".5"'), p('M-36-64H-12C-14-44-24-28-36-20ZM36-64H12C14-44 24-28 36-20Z', '#e0382f'), K.repeat([[-12, -8], [14, -8, 1, ' scale(-1 1)']], s('M-5 0V-11H5V0M-5-11V-25', '#fff6e0', 3)), box(-52, -8, 104, 8, C.goldLt), p('M-54-74L0-100 54-74Z', C.goldLt), at(0, -83, .24, H.mask(0, 0, 1, { col: C.goldDk, dark: '#7a4a12' })))] },

  { id: id + 'booker',
    alt: 'A formal dinner table by candlelight. A waiter\'s gloved hand lifts a silver dome off a plate, and on the plate, instead of food, lies one single book with a laurel wreath and a gold rosette. Little table flags beside it show a green shamrock, a golden bird and a globe.',
    look: 'One dinner, one winner: a single novel served on a plate, from Ireland, Zimbabwe or the Commonwealth.',
    draw: () => [K.sky('#4a1226', '#7a1f3a', { to: 200 }), K.repeat([[40, 40], [130, 90], [220, 40], [310, 90], [390, 40], [40, 140], [390, 140]], p('M0-16C10-6 10 6 0 16C-10 6-10-6 0-16Z', '#a8405a', 'opacity=".4"')), c(200, 170, 130, '#ffb84a', 'opacity=".16"'), 
      form('M-10 206H410V300H-10Z', '#fffaf0', 'M-10 262H410V300H-10Z', '#8a6a7a', .22), s('M-10 262Q30 276 70 262T150 262T230 262T310 262T390 262T470 262', '#d9c4cc', 3),
      K.candle(36, 236, 74, { w: 13 }), K.candle(364, 236, 74, { w: 13 }), c(36, 130, 32, '#ffd98a', 'opacity=".22"'), c(364, 130, 32, '#ffd98a', 'opacity=".22"'),
      // cutlery and plate
      s('M70 226V288M62 226V240Q62 248 70 248Q78 248 78 240V226', '#9fadb4', 5), s('M330 250V288', '#9fadb4', 6), p('M326 252C322 236 326 222 334 216V252Z', '#9fadb4'), e(200, 262, 116, 26, '#b9a3ad', 'opacity=".5"'), e(200, 256, 116, 26, '#e3e9ec'), e(200, 254, 112, 24, C.white), e(200, 254, 84, 16, '#dfe6ea'),
      // the book
      form('M134 240L148 176H266L280 240Z', '#1f7f9a', 'M214 170H290V250H222Z'), p('M134 240H280V252H134Z', '#fff6e0'), s('M138 245H278', '#c9b48a', 1.500), p('M134 240C128 244 128 252 134 256H280V252H136V240Z', '#155a70'),
      at(207, 208, 1, s('M-14 24C-44 14-46-14-28-26M14 24C44 14 46-14 28-26', C.goldLt, 3), K.repeat([[-24, 18, 1, ' rotate(-60)'], [-36, 6, 1, ' rotate(-30)'], [-38, -8, 1, ' rotate(0)'], [-31, -20, 1, ' rotate(24)'], [24, 18, 1, ' rotate(60)'], [36, 6, 1, ' rotate(30)'], [38, -8, 1, ' rotate(0)'], [31, -20, 1, ' rotate(-24)']], p('M0-9C6-3 6 4 0 9C-6 4-6-3 0-9Z', C.goldLt)), p('M-8 8L-14 30-4 26 0 8 4 26 14 30 8 8Z', '#d0302c'), F.star(0, 0, 17, C.gold, 12, .8), c(0, 0, 9, C.goldLt)),
      // dome lifted
      s('M206 148Q200 160 206 168M160 150Q154 160 160 170M250 150Q244 160 250 170', '#ffe9c4', 4, 'opacity=".7"'), at(206, 128, 1, form('M-96 0C-92-62-50-84 0-84C50-84 92-62 96 0Z', '#cfd8dc', 'M36-90H110V10H26C60-20 60-60 36-90Z', '#33404a', .4), s('M-78-14C-72-48-48-64-22-70', C.white, 7), p('M-102-4H102V6H-102Z', '#eef3f5'), s('M-14-86C-14-104 14-104 14-86', '#9fadb4', 7), { rot: -13 }),
      G.arm([[300, -30], [232, 8]], '#17121f', 40, { pose: 'fist', k: 1.15, skin: C.white, dk: '#b9c0c4', cuff: C.white }),
      // three little flags
      at(108, 226, 1, s('M0 6V-52', '#8a5a2c', 3), box(0, -52, 42, 30, '#2f8a4a'), s('M21-37Q22-30 18-25', '#d5f0a8', 2.5), K.dots([[21, -44], [15.5, -36], [26.5, -36]], '#d5f0a8', 9.5)), at(290, 226, 1, s('M0 6V-52', '#8a5a2c', 3), box(0, -52, 42, 30, C.white), p('M14-26V-34C10-40 14-48 20-48L28-46 23-43C28-38 28-32 26-26Z', C.goldDk)), at(256, 292, 1, s('M0 4V-40', '#8a5a2c', 3), box(0, -40, 42, 30, '#24407a'), c(21, -25, 11, '#8fd0e8'), s('M10-25H32M21-36V-14M13-32Q21-26 29-32M13-18Q21-24 29-18', '#24407a', 1.500))] },
];
