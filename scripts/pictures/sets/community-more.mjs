// Community and good neighbours: facts without look-alike sets. One oversized object and one dominant colour each; see ../kit.mjs.
import * as K from '../kit.mjs';
import * as G from '../props/government.mjs';
import * as F from '../props/festivals.mjs';
import * as M from '../props/makers.mjs';
import * as V from '../props/values.mjs';
const { C, p, s, c, e, box, at, form, curve, range, repeat, mix, clip, dots } = K;
const SK = V.SK;

export default [
  { id: 'community.shared-values',
    alt: 'A huge teal bag stands open and full on an orange background. Out of it stick a house key, a framed family photo, a green recycling bin with leaves and a pair of work boots. On its front are three badges in different skin colours, all with exactly the same smile.',
    look: 'Pack for the new street: key, family, recycling, work boots, and the same smile for everybody.',
    draw: () => [box(0, 0, 400, 300, '#f08a3c'), K.rays(200, 170, 18, '#f9a95e', { opacity: .8 }), box(0, 268, 400, 32, '#a94f22'),
      // things in the bag
      G.key(96, 40, 1.35, C.goldLt, { rot: -14, dk: C.goldDk }),
      at(180, 92, 1, box(-44, -56, 88, 112, '#7a4a2b'), box(-36, -48, 72, 96, '#bfe3ea'), box(-36, 6, 72, 42, '#7fb86a'), K.person(-14, 34, 72, { dress: 'coat', c: '#1f3158', c2: C.white, hair: '#3b2219' }), K.person(17, 34, 66, { dress: 'gown', c: '#cf2f5a', c2: '#cf2f5a', hair: '#8a4a26', long: true }), K.person(2, 40, 42, { dress: 'tunic', c: '#ffc928', c2: C.white, hair: '#3b2219' }), { rot: -5 }),
      at(262, 92, 1, form('M-34-30H34L26 70H-26Z', '#3fa356', 'M10-40H50V80H4Z'), box(-39, -38, 78, 13, '#2c7a40'), s('M0-10L12 10H-12Z', C.white, 7), s('M-20-40L-28-66M6-40V-74', '#9fc9d8', 13), p('M12-40C10-66 34-74 44-70C44-50 30-38 12-40Z', '#a8d65c'), { rot: 5 }),
      [0, 1].map(i => at(322 + i * 16, 116 + i * 14, 1, form('M-20 44V-34H12V10C16 20 40 18 42 34V44Z', i ? '#c98a3a' : '#96601f', 'M4-40H50V4H4Z'), box(-23, 42, 68, 9, '#3a2417'), box(-22, -38, 36, 9, '#f3d9a0'), s('M2-18H14M2-8H14M4 2H16', '#f3d9a0', 3), { rot: 10 })),
      // rucksack
      s('M150 128C150 92 250 92 250 128', '#14525a', 12), form('M74 156C74 130 98 120 120 120H284C310 120 330 132 330 158L342 260Q342 284 318 284H84Q60 284 60 260Z', '#2f8f95', 'M270 100H360V300H250C280 240 284 170 270 100Z', C.ink, .25), form('M70 150C70 126 98 118 120 118H284C312 118 334 130 334 152L336 186Q200 214 66 186Z', '#3fa9ad', 'M276 100H350V220H270Z', C.ink, .2),
      s('M112 190V214M290 190V214', '#f0dfb8', 12), box(103, 204, 18, 16, C.gold), box(281, 204, 18, 16, C.gold),
      [[146, 0], [200, 1], [254, 2]].map(([x, i]) => c(x, 240, 25, C.goldLt) + c(x, 240, 21, SK[i].skin ?? C.skin) + dots([[x - 7, 235], [x + 7, 235]], C.ink, 5.5) + s(`M${x - 11} 243Q${x} 256 ${x + 11} 243`, C.ink, 4))] },

  { id: 'community.good-neighbour',
    alt: 'Seen through the newcomer’s eyes: one hand holds a plate of biscuits up to an open yellow front door and a finger of the other presses the bell. A smiling neighbour in a cardigan stands in the doorway. A removal van full of boxes is parked in the road.',
    look: 'New in the street? Ring the bell with a plate of biscuits and say hello.',
    draw: () => [box(0, 0, 400, 300, '#8f79b8'), K.brick(0, 0, 400, 250, 10, 6, '#a08bc6', 3), 
      // road and van
      box(0, 0, 92, 250, '#cdeaf0'), box(0, 176, 92, 90, '#7d8797'), form('M-20 92H58V198H-20Z', C.white, 'M36 80H70V200H36Z', '#5a7fb8', .3), box(-20, 128, 78, 10, '#e2603f'), form('M58 126H80L90 160V198H58Z', '#e2603f', 'M58 176H100V200H58Z'), p('M64 134H77L83 158H64Z', '#d7eef2'), c(26, 200, 15, C.ink), c(74, 200, 11, C.ink), c(26, 200, 6, C.stone), p('M10 262V226H44V262ZM50 262V238H76V262Z', '#c99a62'), s('M27 226V262M63 238V262', '#8a5f34', 5), box(88, 0, 8, 266, '#6d5899'),
      // doorway
      box(132, 6, 152, 250, C.white), box(144, 18, 128, 238, '#5b2f4a'), box(144, 18, 128, 238, '#ffdf9a', 'opacity=".9"'), form('M272 18L318 0V282L272 256Z', '#ffc928', 'M296 0H330V300H296Z', '#b5731f', .3), p('M280 34L306 24V108L280 110ZM280 132L306 134V230L280 216Z', '#e8a512'), c(287, 122, 4, '#7a4a10'), box(116, 254, 184, 14, '#d9d3e6'), box(0, 264, 400, 36, '#6a5590'),
      F.bust(208, 158, .98, { c: '#3f9a6a', down: 98, h: { ...SK[2], hair: 'bob', hairC: '#c9ccd0', old: true } }), p('M200 160L208 200 216 160Z', C.white), s('M208 200V254', '#276a47', 3), dots([[202, 214], [202, 234]], C.goldLt, 6), s('M196 122Q208 134 220 122', '#7a2f2a', 4),
      // bell and hand
      c(352, 116, 24, C.gold), c(352, 116, 19, C.goldDk), c(352, 116, 11, C.white), s('M336 78Q352 66 368 78M326 64Q352 44 378 64', C.white, 4), s('M430 240L392 184', '#e2603f', 40), s('M396 190L390 180', C.white, 38), form('M404 170C396 152 380 146 366 152C356 158 360 174 370 184L382 192Z', C.skin, 'M380 160H410V200H370Z', C.skinDk, .5), s('M372 160L356 126', C.skin, 15), s('M372 172L388 164M376 182L392 172', C.skinDk, 2.5),
      // plate
      s('M-10 330L76 288', '#e2603f', 44), at(98, 278, 1.5, K.hand('open'), { rot: -20 }), e(168, 262, 92, 20, '#dfe6ee'), e(168, 258, 92, 20, C.white), e(168, 257, 70, 13, '#cfe0ec'),
      repeat([[128, 250], [168, 254], [208, 250], [148, 236], [190, 236], [168, 220]], [e(0, 4, 25, 11, '#a8682c'), e(0, 0, 25, 11, '#d99a4e'), dots([[-10, -2], [2, 4], [10, -3], [-1, -6]], '#5a2f1a', 6)])] },

  { id: 'community.keep-tidy',
    alt: 'At night a big orange fox trots down the pavement with a chicken bone in its jaws. Behind it a knocked-over wheelie bin spills torn bags and a fish skeleton. In the next garden the hedge is neatly clipped and there is no bin in sight.',
    look: 'Put the bin out on the wrong day and the fox gets breakfast; next door is clipped, tidy and bin-free.',
    draw: () => [K.sky('#2a2456', '#5b4a8f', { steps: 4, to: 230 }), c(338, 46, 26, '#fdf0c0'), dots([[40, 30], [90, 60], [150, 24], [230, 44], [280, 20], [200, 80]], '#fdf0c0', 3.5),
      form('M250 210V112L312 70 374 112V210Z', '#7a5fae', 'M320 60H400V220H320Z'), p('M242 118L312 64 382 118 376 124 312 78 248 124Z', '#3b2547'), p('M272 130h26v30h-26ZM326 130h26v30h-26Z', C.goldLt), form('M-10 210V96L50 60 112 96V210Z', '#4c3d7a', 'M60 50H120V220H60Z'), p('M20 116h24v30H20ZM64 116h24v30H64Z', '#2a2456'),
      form('M228 214V178Q228 170 236 170H400V214Z', '#3f8f5a', 'M228 196H400V214H228Z'), form('M238 172A24 24 0 0 1 286 172Z', '#57a86c', 'M264 140H290V180H264Z'), form('M350 172A24 24 0 0 1 398 172Z', '#57a86c', 'M376 140H400V180H376Z'),
      box(0, 212, 400, 88, '#8c86a8'), box(0, 212, 400, 7, '#aaa4c4'), s('M60 219L20 300M170 219L156 300M290 219L304 300', '#77719a', 3),
      // the bin
      at(66, 236, 1, form('M-60-34L36-46V20L-60 6Z', '#2f7f56', 'M-70-6H50V30H-70Z'), p('M36-50L46-52V26L36 24Z', '#1f5a3c'), p('M46-50L84-84 90-76 52-36Z', '#2f7f56'), c(-54, 10, 10, C.ink), { rot: 4 }), form('M96 262C92 232 118 222 136 228C156 224 172 246 164 264Q130 272 96 262Z', '#26222f', 'M140 220H180V280H130Z', '#000000', .4), p('M128 230L122 214 134 220 144 212 140 230Z', '#26222f'), at(74, 280, 1, s('M-22 0H22M-10-8V8M0-9V9M10-7V7', C.white, 3.5), p('M22-9L36 0 22 9Z', C.white), p('M-22 0L-32-9V9Z', C.white)), form('M30 252l14-6 8 12-14 8Z', '#e2603f', 'M0 0Z'), c(170, 280, 7, '#f2d94a'),
      e(234, 286, 104, 9, '#544d7a', 'opacity=".6"'), V.fox(208, 286, 1.12, { mouth: at(-4, 10, 1.15, s('M10-6L-24 20', C.white, 8), c(-28, 18, 6.5, C.white), c(-22, 26, 6.5, C.white), form('M4-16C22-26 40-14 36 4C32 18 12 18 4 6C0 0-2-10 4-16Z', '#f0a94e', 'M20 0H60V30H0Z', '#8a3b12', .5), s('M12-10Q20-14 27-8', '#ffd99a', 4)) })] },

  { id: 'community.school-help',
    alt: 'In a sunny yellow classroom a grown man squeezes on to a tiny red chair with his knees up by his ears. A small girl beside him reads from an open book and a green dragon rises out of its pages. Through the window there is a stall of cakes.',
    look: 'Knees by his ears on a tiny chair, a parent listens to a child read; outside, cakes raise money for the school.',
    draw: () => [box(0, 0, 400, 300, '#ffd85c'), box(0, 238, 400, 62, '#c9813f'), box(0, 232, 400, 8, '#fff0b8'),
      // window with stall
      box(10, 14, 138, 106, C.white), box(18, 22, 122, 90, '#9fd8ea'), box(18, 84, 122, 28, '#7fc06a'), p('M34 46H124L132 62H26Z', '#e4573f'), p('M52 46H70L68 62H48ZM88 46H106L112 62H90Z', C.white), s('M32 62V108M126 62V108', '#7a4a2b', 4), box(28, 88, 102, 20, '#f3f0e6'), V.cake(52, 88, .4), V.cake(80, 88, .4, '#fff3c4', '#8a4f2b'), V.cake(108, 88, .4, '#9fd6b8'), box(76, 22, 6, 8, C.white),
      // tiny chair and father
      e(150, 288, 96, 9, '#8a4f22', 'opacity=".5"'), s('M118 238L108 286M182 238L192 286', '#a3201c', 8), box(108, 230, 84, 12, '#d8402f'),
      F.bust(150, 166, .9, { c: '#3f78ab', wide: 50, down: 78, h: { hairC: '#5a2f1c', beard: 'full', beardC: '#5a2f1c', turn: 1 } }),
      s('M132 236L76 150 70 278', '#31405f', 28), s('M168 236L226 150 230 278', '#26324f', 28), p('M50 280H84V292H42Q42 282 50 280ZM216 280H250Q260 282 260 292H216Z', '#7a3b1e'),
      s('M108 186L92 176 84 148', '#356a99', 20), c(80, 140, 9, C.skin), s('M192 186L210 174 218 148', '#356a99', 20), c(222, 140, 9, C.skin), 
      // girl, book, dragon
      F.bust(330, 236, .56, { c: '#7a4a94', down: 120, h: { ...SK[1], hair: 'bob', hairC: '#2b1a14', eyes: 'down' } }),
      at(300, 264, 1, M.openBook(0, 20, 116, { cover: '#b0467a' })), c(248, 268, 8, SK[1].skin), c(352, 268, 8, SK[1].skin),
      c(290, 90, 62, C.white, 'opacity=".45"'), s('M296 232C260 214 334 200 300 172', '#3fa35a', 13), G.dragon(290, 176, .82, { col: '#43ad60', dk: '#1f6b43', belly: '#ffe39a', flip: true })] },

  { id: 'community.school-governors',
    alt: 'A wooden boat with a little school on its stern crosses a blue sea. The head teacher in cap and gown pulls the oars. Two people from the town stand beside her: one holds up a big map and the other looks ahead through a telescope. A huge speed dial is fixed to the hull.',
    look: 'The head teacher rows; the governors hold the map, look ahead and check the speed.',
    draw: () => [K.sky('#9fdcf0', '#e6f7f8', { steps: 3, to: 190 }), K.cloud(90, 50, .8, C.white), K.cloud(300, 38, .6, C.white), K.land([[0, 176], [60, 168], [130, 178], [200, 168], [270, 178], [340, 168], [400, 178]], '#3fa0c4'),
      // school
      form('M22 176V112H92V176Z', '#d8603f', 'M62 100H100V180H62Z'), p('M14 116L57 82 100 116Z', '#7a2a2a'), box(49, 58, 16, 30, C.white), p('M45 60L57 44 69 60Z', '#7a2a2a'), c(57, 73, 5, C.gold), p('M30 126h14v16H30ZM70 126h14v16H70ZM50 146h14v30H50Z', C.goldLt),
      // governors and head teacher
      K.person(132, 216, 128, { dress: 'coat', c: '#4f8f53', c2: C.white, skin: C.skin3, hair: '#17131a' }), K.person(316, 210, 128, { dress: 'coat', c: '#e5a52f', c2: C.white, hair: '#d9dde0', long: true, arms: [[[8, -78], [20, -88], [16, -96]]] }), p('M322 82L372 66 376 78 326 94Z', C.goldDk), p('M362 66L382 60 387 76 367 82Z', C.gold),
      F.bust(224, 164, .66, { c: '#23202e', wide: 60, down: 80, h: { ...SK[1], hair: 'bob', hairC: '#5a2f1c' }, collar: '#e4573f' }), p('M184 92L224 76 264 92 224 108Z', '#23202e'), p('M202 98V108Q224 118 246 108V98L224 108Z', '#3a3548'), s('M224 92L258 98V114', C.gold, 3), c(258, 116, 4, C.gold),
      // map
      at(150, 126, 1, form('M-42-26L-14-18 14-26 42-18V28L14 20-14 28-42 20Z', '#fff3d6', 'M-14-30H14V40H-14Z', C.goldDk, .2), s('M-32 10Q-14-10 0 6T30-6', '#e4573f', 4, 'stroke-dasharray="6 6"'), s('M26-12l8 10M34-12l-8 10', '#e4573f', 4), c(-42, 0, 7, C.skin3), c(40, 4, 7, C.skin3), { rot: -4 }),
      // hull
      form('M4 172C60 192 330 192 396 158C388 226 356 262 306 264H84C36 258 12 222 4 172Z', '#a9622f', 'M0 222H400V270H0Z', C.ink, .25), s('M12 196C80 214 320 214 388 184M24 222C90 238 310 238 374 212', '#7a4020', 4), s('M4 172C60 192 330 192 396 158', '#f0c98a', 9),
      // dial
      c(302, 226, 40, C.goldDk), c(302, 226, 34, C.white), s('M277 234A26 26 0 0 1 284 207', '#4fae5a', 8), s('M291 202A26 26 0 0 1 313 202', '#f2c230', 8), s('M320 207A26 26 0 0 1 327 234', '#e4573f', 8), s('M302 230L313 211', C.ink, 5), c(302, 230, 6, C.ink),
      // oars
      s('M192 188L214 206M258 188L236 206', '#23202e', 15), s('M200 198L96 288M252 198L196 288', '#6b3a1c', 8), s('M200 197L98 285M252 197L198 285', '#e0b070', 4), p('M104 272L74 300H100L116 284ZM204 270L176 300H204L216 280Z', '#f3f0e6'), c(208, 200, 7, C.skin2), c(243, 200, 7, C.skin2),
      p('M0 268Q25 254 50 268T100 268 150 268 200 268 250 268 300 268 350 268 400 268V300H0Z', '#1f7ba6', 'opacity=".92"'), K.foam([[30, 286, 40], [130, 290, 50], [250, 286, 60], [350, 290, 34]], '#bfe6f2', 4)] },

  { id: 'community.free-schools',
    alt: 'A mother, a father, a cook and a nurse carry one enormous golden key on their shoulders towards the keyhole of a brand new school. The building has a red and white rose above its door and a ribbon across the front steps.',
    look: 'Parents and neighbours hold the key: in England they can ask to open a school of their own.',
    draw: () => [K.sky('#f9a8b8', '#ffe2d0', { steps: 4, to: 230 }), K.rays(300, 210, 16, '#ffffff', { opacity: .3 }), box(0, 246, 400, 54, '#5f9a5a'), box(0, 246, 400, 7, '#8cc07a'),
      form('M222 250V96H400V250Z', '#f4ead2', 'M222 96H236V250H222Z'), form('M210 102L318 30 426 102Z', '#3f5fa8', 'M318 20H430V110H318Z'), F.tudorRose(318, 76, 22), p('M236 122h26v34h-26ZM374 122h26v34h-26ZM236 178h26v34h-26ZM374 178h26v34h-26Z', '#8fd0e0'),
      p(K.arch(274, 116, 88, 134), '#c9b98a'), form(K.arch(282, 124, 72, 126), '#e4573f', 'M320 110H360V260H320Z'), c(296, 194, 13, C.goldLt), p('M296 187a4.500 4.500 0 0 1 3 8l2 8h-10l2-8a4.500 4.500 0 0 1 3-8Z', C.ink), box(264, 250, 108, 10, '#d9c9a0'), box(254, 260, 128, 10, '#c0ae82'), s('M256 232Q318 258 382 232', '#7a4a94', 9), p('M318 246L294 230V262ZM318 246L342 230V262Z', '#9a6ab8'), c(318, 246, 7, '#5b2f86'),
      // carriers
      [[40, 118, { dress: 'gown', c: '#2f7f86', c2: '#8fd0c8', hair: '#5a2f1c', long: true }], [90, 126, { dress: 'suit', c: '#e5a52f', c2: C.white, legs: '#31405f', skin: C.skin3, hair: '#17131a' }], [142, 122, { dress: 'coat', c: C.white, c2: '#dfe8ea', legs: '#4a5a6a', hair: '#d98a3d' }], [194, 118, { dress: 'gown', c: '#5aa0d8', c2: C.white, skin: C.skin2, hair: '#2b1a14', long: true }]].map(([x, h, o]) => K.person(x, 288, h, { ...o, arms: [[[8, -78], [19, -92], [13, -116]]] })), p('M131 178C120 156 164 156 153 178Z', C.white), p('M185 180C185 168 203 168 203 180Z', C.white), s('M194 170V177M190.500 173.500H197.500', C.red, 2.500),
      at(0, 146, 1, c(34, -10, 30, 'none', `stroke="${C.gold}" stroke-width="14"`), s('M12-28A30 30 0 0 1 32-41', C.goldLt, 5), form('M62-20H270V2H62Z', C.gold, 'M60-8H280V4H60Z', C.goldDk, .8), p('M216 0H264V32H248V18H234V32H216Z', C.gold), p('M216 0H264V6H216Z', C.goldDk), box(74, -25, 11, 32, C.goldLt)), dots([[55, 148], [158, 148]], C.skin, 11), dots([[106, 146], [208, 148]], C.skin2, 11)] },

  { id: 'community.party-support',
    alt: 'A smiling man in a grey coat wears a giant brown and cream rosette. He knocks on a green front door with one hand and holds a fan of leaflets in the other. A leaflet pokes through the letterbox and a woman at the window keeps a finger to her lips.',
    look: 'Knock, rosette, leaflet: that is canvassing. The voter indoors need not say a word about her choice.',
    draw: () => [box(0, 0, 400, 300, '#d8b48a'), K.brick(0, 0, 400, 300, 12, 6, '#c79f72', 3), 
      box(222, 10, 118, 290, C.white), form('M232 20H330V300H232Z', '#2f7a5a', 'M290 10H340V300H290Z'), s('M246 40H274V120H246ZM288 40H316V120H288ZM246 208H274V280H246ZM288 208H316V280H288Z', '#1f5a41', 4), c(281, 72, 13, 'none', `stroke="${C.gold}" stroke-width="7"`), c(281, 59, 7, C.goldDk), box(252, 158, 58, 17, C.gold), box(258, 163, 46, 7, C.ink), at(284, 180, 1, box(-19, -14, 38, 42, C.white), box(-13, 4, 26, 7, '#8a5a34'), s('M-13 17H13', C.stone, 3), { rot: 7 }),
      // window
      box(346, 34, 70, 116, C.white), box(354, 42, 60, 100, '#5a4a7a'), F.bust(384, 138, .56, { c: '#cf5f6a', h: { ...SK[2], hair: 'bob', hairC: '#17131a' } }), s('M400 160L396 146', SK[2].skin, 14), s('M390 142L385 120', '#a56a45', 7), box(340, 148, 80, 10, '#f3e6cf'),
      // canvasser
      s('M150 190L214 172 206 112', '#6b7686', 42), at(207, 102, 1.45, K.hand('fist'), { rot: -78 }), s('M208 116L207 107', C.white, 38),
      F.bust(100, 140, 1.24, { c: '#7f8b9c', wide: 64, h: { hairC: '#5a2f1c', turn: 1 }, collar: C.white }), p('M96 95Q109 99 122 95Q118 110 109 110 100 110 96 95Z', '#a9483f'), s('M232 62L246 54M236 78H252M224 48L232 34', C.white, 5),
      V.rosette(128, 200, 46, '#7a4a2b', '#f6e6c4', C.goldLt),
      // leaflets
      s('M26 196L24 262 52 278', '#6b7686', 38), [-34, -14, 6].map((a, i) => at(84, 288, 1, box(-20, -72, 42, 60, C.white), box(-13, -64, 28, 18, ['#8a5a34', '#d99a4e', '#8a5a34'][i]), s('M-13-36H14M-13-27H6', C.stone, 3.5), { rot: a })), at(62, 278, 1.3, K.hand('grip'), { rot: -4 })] },

  { id: 'community.local-services',
    alt: 'One person split down the middle. The left half, in daylight, is a plumber in a yellow cap and blue overalls with a spanner and a water pipe. The right half, at night, is a police officer in a tall helmet with a torch and a flashing blue light.',
    look: 'Plumber by day, police officer by night: a special constable is a volunteer with a real uniform.',
    draw: () => { const half = (left, ...k) => clip(left ? 'M-10-10H200V310H-10Z' : 'M200-10H410V310H200Z', k);
      return [box(0, 0, 200, 300, '#ffcf4a'), K.rays(40, 40, 16, '#ffe18a', { r: 300, opacity: .9 }), c(40, 40, 26, '#fff3c4'), box(200, 0, 200, 300, '#1b2350'), dots([[226, 30], [300, 20], [270, 70], [380, 24], [240, 110], [386, 160]], '#fdf0c0', 4), F.crescent(368, 60, 18, '#fdf0c0', 200),
        half(true, s('M0 118H44V210H0', '#8f9aa6', 22), s('M0 114H48', '#c9d3dc', 6), box(30, 104, 28, 14, '#6b7686')),
        half(true, at(20, 44, .9, F.bust(200, 146, 1.32, { c: '#e2603f', h: { hairC: '#5a2f1c' } }), p('M148 156H172V214H240V320H130V214H148Z', '#3f6fb0'), box(172, 232, 60, 30, '#345c94'), c(160, 214, 6, C.goldLt), p('M150 40C146-4 220 2 214 40Z', '#f2b632'), p('M136 46Q170 28 214 36V48Q170 40 136 46Z', '#c98a1a'))),
        half(false, at(20, 44, .9, F.bust(200, 146, 1.32, { c: '#141a30', h: { hairC: '#5a2f1c' }, collar: C.white }), p('M200 160L206 172 204 220 200 230Z', '#0a0e1c'), box(232, 176, 30, 6, C.snow), box(230, 214, 40, 44, '#0c1122'), box(236, 222, 16, 24, '#4a5570'), form('M160 36C158-22 184-34 200-34C222-34 242-20 240 36Z', '#232c4e', 'M226-50H260V50H222Z', '#000000', .35), p('M150 44Q200 24 250 44L246 30Q200 14 154 30Z', '#0f1530'), F.star(200, 10, 15, '#dfe6ee', 8, .7), c(200, 10, 7, '#8fa2bd'))),
        // tools
        s('M124 234L72 244 84 170', '#c24a2c', 32), at(84, 140, 1.25, K.hand('grip'), { rot: -84 }), at(78, 92, 1, p('M-9 60V-8C-28-18-28-44-12-52V-30H12V-52C28-44 28-18 9-8V60Z', '#7a8794'), p('M2 60V-8L12-30V-52C28-44 28-18 9-8V60Z', '#56626e'), { rot: -8 }), 
        p('M330 132L400 96V178Z', '#fff3b8', 'opacity=".5"'), s('M276 234L322 244 314 172', '#0c1122', 32), at(302, 138, 1, p('M-24-9H18L32-17V17L18 9H-24Z', '#c9d3dc'), p('M-24 0H18L32 8V17L18 9H-24Z', '#7f8c98')), at(314, 158, 1.25, K.hand('grip'), { rot: -96, flip: true }),
        form('M330 262H386V286H330Z', '#5a6580', 'M0 0Z'), form('M340 262C340 230 376 230 376 262Z', '#3fa9ff', 'M360 220H390V270H360Z', '#0a3f8f', .4), s('M326 240L314 232M358 222V208M390 240L400 234', '#8fd0ff', 5), box(198.500, 0, 3, 300, C.white)]; } },

  { id: 'community.blood',
    alt: 'A giant hourglass of red drops stands on a pale pink background. Next to it an arm rests on a cushion with a heart-shaped plaster in the crook of the elbow. A steaming cup of tea and two biscuits wait on the table.',
    look: 'One turn of the hourglass, then tea and a biscuit: an hour of your time gives blood for many patients.',
    draw: () => { const drop = p('M0-13C9-1 9 9 0 9C-9 9-9-1 0-13Z', '#cf1f35'); return [box(0, 0, 400, 300, '#ffd9dc'), c(124, 140, 150, '#ffe9ea'), box(0, 252, 400, 48, '#b5565f'), box(0, 252, 400, 7, '#d98088'),
      // hourglass
      form('M62 34H186C186 98 140 118 138 140C140 162 186 182 186 246H62C62 182 108 162 110 140C108 118 62 98 62 34Z', C.white, 'M150 20H200V260H160C170 190 130 160 130 140C130 120 160 100 150 20Z', '#a9c3d0', .5), form('M72 74H176C166 104 134 116 132 140H116C114 116 82 104 72 74Z', '#d8263c', 'M140 60H190V140H124C130 116 146 104 140 60Z', '#7a0f1c', .35), e(124, 74, 52, 8, '#ef5a6a'), form('M64 246C68 218 94 198 124 196C154 198 180 218 184 246Z', '#d8263c', 'M140 180H190V250H146Z', '#7a0f1c', .35), repeat([[124, 160], [124, 182, .8]], drop), s('M78 50Q78 80 96 98', C.white, 6), s('M50 34V246M198 34V246', '#8a4f2b', 10), box(38, 18, 172, 18, '#a5622f'), box(38, 18, 172, 6, '#d29a5a'), box(38, 244, 172, 18, '#a5622f'), box(38, 244, 172, 6, '#d29a5a'),
      repeat([[250, 40, 1.4], [292, 66, 1], [336, 34, 1.7], [376, 74, 1.1]], drop),
      // arm
      form('M222 170Q222 156 240 156H400V200H236Q222 200 222 186Z', '#5a9fb5', 'M222 184H400V200H222Z'), s('M430 118L330 146', C.skin3, 40), s('M334 146L262 142', C.skin3, 32), s('M340 160L268 154', C.skin3Dk, 5), at(258, 142, 1.35, K.hand('open', SK[2]), { rot: 180, flip: false }), s('M430 112L384 126', '#ffc928', 54), at(330, 138, 1, p('M0 14C-24-2-12-18 0-8C12-18 24-2 0 14Z', '#ff8fa3'), s('M-26-6L-14-2M14 0L26 4', '#f3d9b0', 9), { rot: -8 }),
      // tea
      e(270, 268, 44, 8, C.white), V.mug(268, 266, 1.02, '#5a9fb5'), s('M258 214q-8-10 0-18t0-16M276 214q-8-10 0-18', C.white, 4), e(350, 276, 42, 8, C.white), form('M322 256H362V274H322Z', '#d99a4e', 'M322 268H362V274H322Z'), form('M330 239H370V257H330Z', '#e9b76a', 'M330 251H370V257H330Z'), dots([[330, 263], [342, 263], [354, 263], [339, 246], [350, 246], [361, 246]], '#8a5a2a', 3.5)]; } },

  { id: 'community.organs',
    alt: 'Two brothers stand side by side against deep blue. On the first one’s chest one kidney glows beside an empty dotted outline. His hand passes the other kidney, tied with a gold ribbon like a present, across to his brother.',
    look: 'You have two kidneys and need one: a living person can give the spare, wrapped like a present.',
    draw: () => { const glow = (x, y) => c(x, y, 30, '#ff9aa8', 'opacity=".35"');
      return [box(0, 0, 400, 300, '#1d2a66'), K.rays(200, 200, 22, '#2e3f8a', { opacity: .9 }), c(200, 190, 84, '#4257ad'), c(200, 190, 58, '#6a7fd0'),
        F.bust(92, 130, 1.12, { c: '#f2b632', h: { hairC: '#3b2219', turn: 1 } }), F.bust(308, 130, 1.12, { c: '#3fae9a', h: { hairC: '#3b2219', beard: 'full', beardC: '#3b2219', turn: -1 } }),
        p('M88 89Q100 93 112 89Q108 103 100 103 92 103 88 89Z', '#a9483f'),
        glow(76, 208), V.kidney(76, 208, 1.05, '#e8566a', { flip: true }), at(118, 208, 1.05, p('M-4-24C14-32 26-12 22 8C18 28-2 32-10 20C-14 12-4 8-4 0C-4-8-18-14-4-24Z', '#c98a1a'), s('M-4-24C14-32 26-12 22 8C18 28-2 32-10 20C-14 12-4 8-4 0C-4-8-18-14-4-24Z', C.white, 3, 'stroke-dasharray="6 6"')),
        at(320, 210, 1.05, s('M-4-24C14-32 26-12 22 8C18 28-2 32-10 20C-14 12-4 8-4 0C-4-8-18-14-4-24Z', C.white, 3, 'stroke-dasharray="6 6"')),
        s('M30 184L32 278 128 262', '#d99a1c', 34), G.arm([[32, 280], [142, 256]], '#d99a1c', 34, { pose: 'open', k: 1.35, turn: 2 }), G.arm([[372, 280], [270, 262]], '#2f8f7e', 34, { pose: 'open', k: 1.35, up: true, turn: -4 }),
        V.kidney(204, 186, 1.9, '#f0566c'), s('M178 188Q212 200 246 178', C.goldLt, 9), p('M212 188C190 160 178 176 212 188ZM212 188C224 154 244 164 212 188Z', C.gold), c(212, 188, 7, C.goldLt)]; } },

  { id: 'community.volunteering',
    alt: 'Close up of a person in blue dungarees with a red checked shirt. One pocket is pulled inside out and empty. The other, giant pocket is stuffed with three things: a smiling hand puppet of a friend, a speech bubble and a certificate with a gold star.',
    look: 'No money in one pocket, but three rewards in the other: a friend, new words and work experience.',
    draw: () => [box(0, 0, 400, 300, '#a8dcc0'), K.rays(200, 120, 18, '#c4ead4', { opacity: .9 }), 
      form('M50 0H350L376 150 372 300H28L24 150Z', '#d8402f', 'M250 0H390V300H270Z'), clip('M50 0H350L376 150 372 300H28L24 150Z', s(range(7, i => `M${70 + i * 44} 0V300`).join('') + range(6, i => `M24 ${24 + i * 50}H376`).join(''), '#a3261f', 8, 'opacity=".5"')),
      form('M96 0H140V70H260V0H304V84C330 110 366 120 372 170V300H28V170C34 120 70 110 96 84Z', '#3f6fb5', 'M270 0H400V300H290C300 200 270 110 270 0Z', '#0f1f4a', .3), s('M104 0V82M296 0V82M140 78H260M36 172H364', '#f2c230', 3, 'stroke-dasharray="7 6"'), c(118, 74, 12, C.goldDk), c(118, 72, 10, C.goldLt), c(282, 74, 12, C.goldDk), c(282, 72, 10, C.goldLt),
      // empty pocket
      p('M46 184H140V194H46Z', '#24478a'), form('M52 190H134C140 214 126 236 128 262C122 282 78 282 66 264C70 236 44 218 52 190Z', '#f6efdc', 'M104 180H150V290H96C112 250 96 220 104 180Z', C.goldDk, .35), s('M78 196Q74 224 86 248M108 196Q112 222 104 250', '#c9b98a', 3), s('M34 214L20 208M36 240L20 246M148 236L160 244', C.white, 5),
      // things in the full pocket
      at(330, 150, 1, form('M-30-42H30V56H-30Z', C.white, 'M12-50H40V70H12Z', C.goldDk, .25), s('M-19-28H19M-19-16H8', C.stone, 5), c(0, 12, 15, C.goldDk), F.star(0, 12, 13, C.goldLt), { rot: 12 }),
      V.say(262, 118, 88, 66, [8, 60], '#ffd34d'), s('M240 108H284M240 122H270', '#7a4a10', 6),
      at(204, 168, 1, s('M0 30V-20', '#7a4a94', 36), c(0, -34, 25, C.skin2), p('M-26-34C-32-70 32-70 26-34C18-50-10-52-26-34Z', '#2b1a14'), dots([[-8, -36], [9, -36]], C.ink, 6), s('M-10-25Q0-13 11-25', '#7a2f2a', 4), s('M-16-4L-34-22M16-4L30-14', '#7a4a94', 14), c(-37, -26, 8, C.skin2), { rot: -10 }),
      form('M172 192H364V262Q364 288 338 288H198Q172 288 172 262Z', '#3566ab', 'M290 190H370V300H280Z', '#0f1f4a', .3), box(166, 184, 204, 16, '#2a5290'), s('M184 210V260Q184 276 200 276H336Q352 276 352 260V210', '#f2c230', 3, 'stroke-dasharray="7 6"')] },

  { id: 'community.charities-people',
    alt: 'Two giant hands meet at the fingertips and make a roof in the evening. Under it, side by side, are a small child with a teddy bear, a man wrapped in a blanket beside his rucksack, and an old woman with a walking stick and a telephone at her ear.',
    look: 'One roof of helping hands: over the child, the person without a home, and the old lady with her stick and a friendly voice on the phone.',
    draw: () => [K.sky('#5a2a5e', '#c25a6e', { steps: 5, to: 260 }), box(0, 252, 400, 48, '#3f1d44'), c(200, 200, 118, '#ffc27a', 'opacity=".35"'), c(200, 206, 84, '#ffd99a', 'opacity=".5"'),
      s('M-20 300L46 160', '#e5a52f', 62), s('M40 172L50 152', C.white, 62), at(58, 146, 2.7, K.hand('palm'), { rot: -34, flip: false }), s('M420 300L354 160', '#2f9a8a', 62), s('M360 172L350 152', C.white, 62), at(342, 146, 2.700, K.hand('palm', SK[2]), { rot: 34, flip: true }),
      e(200, 284, 130, 10, '#2a1230', 'opacity=".5"'),
      K.person(126, 284, 84, { dress: 'tunic', c: '#ffc928', c2: '#e4573f', legs: '#3f78ab', hair: '#7a3b1e', arms: [[[9, -76], [16, -60], [8, -50]]] }), at(140, 240, 1, c(-7, -14, 4.5, '#8a4f22'), c(7, -14, 4.5, '#8a4f22'), c(0, -8, 9, '#a5622f'), e(0, 9, 10, 12, '#a5622f'), e(0, -5, 4, 3, '#f0d3a0'), dots([[-3.500, -10], [3.500, -10]], C.ink, 2.4)),
      form('M176 286V240C176 218 182 206 200 204C220 206 226 218 226 240V286Q200 292 176 286Z', '#5a9fd0', 'M206 200H240V300H206Z'), s('M178 236H224M177 258H225', C.white, 4, 'opacity=".7"'), at(201, 188, .42, K.head({ ...SK[1], hairC: '#2b2226', beard: 'full', beardC: '#2b2226' })), p('M184 176C182 160 220 160 218 176Q200 170 184 176Z', '#e4573f'), form('M224 286V256Q224 244 236 244H242Q252 244 252 256V286Z', '#4f7f53', 'M240 240H260V290H240Z'),
      K.person(284, 284, 116, { dress: 'gown', c: '#8f5fae', c2: '#d9b8e6', hair: '#eceaf0', arms: [[[-9, -78], [-20, -80], [-11, -91]], [[9, -76], [19, -60], [23, -48]]] }), c(284, 166, 7, '#eceaf0'), s('M311 284V234q0-9-8-9', '#f0c98a', 5), s('M273 174Q269 182 275 190', C.ink, 5)] },

  { id: 'community.charities-other',
    alt: 'Four fat collecting tins with coin slots stand in a row on a shop counter. A dog with a bandaged ear sits on the first, a stately home on the second, a green globe on the third and a scientist’s flask on the fourth. A gold coin is dropping in.',
    look: 'Four tins on one counter: the animal, the old house, the green Earth and the medical research.',
    draw: () => { const tin = (x, col) => at(x, 262, 1, form('M-41 0V-88H41V0Q0 14-41 0Z', col, 'M12-100H50V20H12Z'), e(0, -88, 41, 10, mix(col, '#ffffff', .3)), s('M-14-89H14', C.ink, 5), s('M-41-10Q0 4 41-10', mix(col, '#ffffff', .5), 5));
      return [box(0, 0, 400, 300, '#f6e3b4'), range(10, i => box(i * 42, 0, 20, 240, '#fbeecb')), box(0, 236, 400, 64, '#6b4a86'), box(0, 236, 400, 8, '#8f6aad'),
        tin(52, '#e2603f'), tin(150, '#7a4a2b'), tin(248, '#2f8f5a'), tin(346, '#cf4f86'),
        c(52, 224, 17, C.white), at(52, 226, .32, c(-13, -12, 7, '#e2603f'), c(13, -12, 7, '#e2603f'), c(-26, 4, 6, '#e2603f'), c(26, 4, 6, '#e2603f'), p('M0-4C16 0 24 26 8 26H-8C-24 26-16 0 0-4Z', '#e2603f')), c(150, 224, 17, C.white), p('M150 236V218M150 236', '#7a4a2b'), K.oak(150, 238, .22, '#4f8f53'), c(248, 224, 17, C.white), M.leaf(248, 236, 24, 20, '#2f8f5a'), c(346, 224, 17, C.white), s('M346 214V234M336 224H356', '#cf4f86', 6),
        // dog
        at(52, 172, 1, form('M-24 0C-34-30-22-52-4-54C18-54 32-28 26 0Z', '#c98a4a', 'M8-60H40V10H8Z'), p('M-12 0V-24H-2V0ZM6 0V-24H16V0Z', C.white), form('M-28-84C-28-108 28-108 28-84C30-60 18-46 0-46C-18-46-30-60-28-84Z', '#d99a55', 'M6-110H40V-40H6Z'), form('M-24-94C-44-100-48-70-38-58C-28-60-24-76-20-88Z', '#8a5a2e', 'M0 0Z'), p('M24-94C44-100 48-70 38-58C28-60 24-76 20-88Z', C.white), s('M27-86L42-80M25-76L41-68', '#cfc7b8', 3), e(0, -62, 14, 11, C.white), e(0, -69, 6, 4.5, C.ink), s('M0-64V-58M-7-56Q0-61 7-56', C.ink, 2.5), dots([[-11, -80], [11, -80]], C.ink, 7), s('M-17-91L-7-94M17-91L7-94', '#8a5a2e', 3)),
        // house
        at(150, 172, 1, form('M-44 0V-34H44V0Z', '#e9d3a0', 'M10-40H50V4H10Z'), form('M-14 0V-46H14V0Z', '#f4e3b8', 'M4-60H20V0H4Z'), p('M-19-46L0-62 19-46Z', '#a5622f'), box(-47, -39, 94, 6, '#a5622f'), p('M-38-28h7v10h-7ZM-26-28h7v10h-7ZM19-28h7v10h-7ZM31-28h7v10h-7ZM-38-13h7v9h-7ZM-26-13h7v9h-7ZM19-13h7v9h-7ZM31-13h7v9h-7ZM-4-14h8v14h-8ZM-9-36h6v12h-6ZM3-36h6v12h-6Z', '#4a5f7a'), p('M-38-38v-14h7v14ZM31-38v-14h7v14Z', '#c9a56a')),
        // globe
        c(248, 126, 40, '#5cc0d8'), clip('M208 126A40 40 0 1 1 288 126A40 40 0 1 1 208 126Z', p('M206 112C220 96 240 96 246 106C250 118 234 122 232 136C228 146 214 136 206 130ZM256 84C276 92 292 110 290 130C276 132 270 118 260 114C250 106 250 94 256 84ZM246 142C258 136 272 144 268 158C262 170 250 168 246 158Z', '#3fa347'), p('M262 80H300V180H244C272 160 280 110 262 80Z', C.ink, 'opacity=".18"')), p('M248 86C240 64 256 56 272 56C274 74 264 86 248 86Z', '#57b04a'),
        // flask
        at(346, 172, 1, form('M-11-78H11V-48L34-8Q36 0 28 0H-28Q-36 0-34-8L-11-48Z', '#dff3f7', 'M6-80H40V4H6Z', '#5a8fa8', .35), p('M-23-28H23L34-8Q36 0 28 0H-28Q-36 0-34-8Z', '#ff6fa3'), box(-15, -84, 30, 8, '#8fb8c6'), dots([[-8, -12], [8, -18], [0, -40]], C.white, 8), c(6, -98, 6, '#ff9ac0'), c(-6, -114, 4, '#ff9ac0')),
        at(150, 74, 1, c(0, 0, 19, C.goldDk), c(0, 0, 15, C.goldLt), c(0, 0, 9, C.gold)), s('M136 40V18M150 44V12M164 40V18', C.goldDk, 4)]; } },

  { id: 'community.recycling',
    alt: 'Three thick pale arrows make a circle on a green background. A crushed drinks can drops into a recycling bin, runs out of a small furnace as glowing metal and comes back as a shiny new can. In a corner a gull sits on a grey rubbish heap with nothing to do.',
    look: 'Can, melt, can again: a circle instead of a hole in the ground.',
    draw: () => { const can = (x, y, k, o = {}) => at(x, y, k, form('M-22-34L-17-42H17L22-34V34L17 42H-17L-22 34Z', '#e4573f', 'M6-50H30V50H6Z'), box(-22, -34, 44, 5, C.snow), box(-22, 29, 44, 5, C.snow), p('M-17-42H17L22-34H-22Z', '#c9d3dc'), s('M-18 11Q0-8 18 2', C.white, 8), s('M-13-26V24', C.white, 4, 'opacity=".6"'), o);
      return [box(0, 0, 400, 300, '#2f9a55'), c(200, 148, 148, '#3dac64'),
        [[232, 300], [-8, 52], [112, 172]].map(([f, g]) => { const q = (a, r) => `${200 + r * Math.cos(a * Math.PI / 180)} ${148 + r * Math.sin(a * Math.PI / 180)}`; return p(`M${q(f, 116)}A116 116 0 0 1 ${q(g, 116)}L${q(g, 130)} ${q(g + 19, 101)} ${q(g, 72)} ${q(g, 86)}A86 86 0 0 0 ${q(f, 86)}Z`, '#e6f9a8'); }),
        // new can, crushed can over the bin, furnace
        can(110, 88, 1.35), p(range(3, i => `M${[62, 154, 50][i]} ${[34, 40, 120][i]}l5 11 11 5-11 5-5 11-5-11-11-5 11-5Z`).join(''), C.goldLt),
        at(296, 42, .84, form('M-22-34L-17-40H19L22-32 12-14 24 2 14 16 22 32 17 38H-17L-22 30-12 12-24-2-14-16Z', '#e4573f', 'M4-50H30V50H4Z'), p('M-17-40H19L22-32-22-34Z', '#c9d3dc'), s('M-14-16L12-14M-24-2L24 2M-12 12L14 16', '#8a2a22', 3), { rot: -24 }), form('M252 82H344L332 152H264Z', '#2f7fb5', 'M308 70H350V160H300Z'), box(245, 72, 106, 15, '#1f5f8f'), at(298, 118, .8, s('M0-18L18 12H-18Z', C.white, 9)),
        form('M156 282V214Q156 192 178 192H218Q240 192 240 214V282Z', '#5b4a6e', 'M208 180H260V290H208Z'), box(212, 168, 16, 28, '#3d304c'), F.flame(186, 264, 46, '#ff7a2b', '#ffe07a'), p('M170 266H204V273H170Z', '#2b2038'), s('M240 232H260Q270 232 270 246V266', '#ff9a2b', 13), s('M242 231H260Q269 232 270 246V260', '#ffe07a', 5), box(250, 266, 42, 18, '#3d304c'), box(255, 266, 32, 6, '#ffb03a'),
        // landfill
        p('M-10 300C0 262 24 250 40 254C50 238 78 244 86 262C104 262 112 280 118 300Z', '#8d8f84'), p('M10 284l14-8 8 12-16 8ZM56 268l18-2 0 12-18 2ZM84 288l14-6 6 12-16 4Z', '#6b6e62'), at(56, 246, .8, form('M-20 0C-22-14-4-22 8-20C14-34 30-32 30-22C24-4 6 6-20 0Z', C.white, 'M-24-6H30V8H-24Z'), p('M-26-4L0-14 6-4-14 2Z', '#8b98a5'), p('M30-26L42-21 29-20Z', C.gold), c(23, -26, 2.2, C.ink), s('M-2 2V12M6 1V12', C.gold, 3))]; } },

  { id: 'community.shop-local',
    alt: 'Two rosy apples sit on a shop shelf. One rides in a small green tractor with a bit of hedge and a farmhouse just behind it. The other wears sunglasses and has aeroplane wings, a suitcase and a long smoke trail that loops round the world.',
    look: 'One apple came by tractor from the next village; the other flew round the world and left a trail of smoke.',
    draw: () => { const apple = (x, y, k) => at(x, y, k, form('M0-28C-14-42-46-36-46-2C-46 28-22 46-6 42Q0 40 6 42C22 46 46 28 46-2C46-36 14-42 0-28Z', '#d8323a', 'M14-50H60V60H0C30 40 34-10 14-50Z', '#5a0f1c', .3), s('M0-26C0-40 4-46 10-52', '#5a3218', 6), p('M4-38C14-58 36-56 42-50C34-36 18-32 4-38Z', '#5fa845'), s('M-32-10Q-30-22-20-26', C.white, 6));
      return [box(0, 0, 200, 262, '#ffe08a'), box(200, 0, 200, 262, '#6fb7e4'), p('M0 170C50 150 120 160 200 146V262H0Z', '#8cc05a'), p('M0 206C60 190 130 200 200 188V262H0Z', '#5f9f45'), K.house(24, 172, 50, 34, '#f6efdc', '#b5452f'), K.oak(156, 166, .5, '#3f7f3f'), c(150, 40, 22, '#fff3c4'),
        // trail and globe
        c(330, 56, 34, '#2f7fb5'), clip('M296 56A34 34 0 1 1 364 56A34 34 0 1 1 296 56Z', p('M294 44C306 30 326 34 328 44C330 54 316 56 314 68C306 74 296 64 294 60ZM336 24C352 30 368 44 366 60C354 62 350 48 342 46ZM330 66C342 62 352 70 346 80H332Z', '#7fc06a')), s('M392 196C420 120 380 96 330 100C270 104 268 26 330 16C380 12 392 60 366 84', '#4a5a6c', 9, 'opacity=".55" stroke-dasharray="1 13"'),
        box(0, 250, 400, 50, '#a5622f'), box(0, 250, 400, 9, '#d9a05f'), box(197, 0, 6, 250, C.white),
        // tractor
        form('M108 192H176V232H100Z', '#2f8f5a', 'M100 214H180V240H100Z'), form('M26 196H112V236H26Z', '#3fa86c', 'M26 220H112V240H26Z'), s('M154 192V160', C.ink, 7), p('M170 200h8v14h-8Z', C.goldLt), apple(74, 162, 1.06), form('M20 190H116V206H20Z', '#2f8f5a', 'M0 0Z'), c(60, 226, 33, C.ink), c(60, 226, 18, '#f2c230'), c(60, 226, 7, C.ink), c(152, 234, 24, C.ink), c(152, 234, 12, '#f2c230'), c(156, 150, 5, C.white, 'opacity=".7"'),
        // flyer
        form('M262 190L204 166 196 182 262 220Z', '#e8eef4', 'M190 186L262 210V230H190Z', '#4a6a8a', .35), form('M322 190L386 166 394 182 322 220Z', '#e8eef4', 'M400 186L322 210V230H400Z', '#4a6a8a', .35), e(230, 202, 9, 13, '#7a8a9c'), e(356, 202, 9, 13, '#7a8a9c'), apple(292, 190, 1.16), p('M250 176H288Q288 200 270 200 252 200 250 176ZM296 176H334Q332 200 314 200 296 200 296 176Z', '#1b1f2b'), s('M250 177H334', '#1b1f2b', 5), s('M258 182l8 8M304 182l8 8', '#7fb7d8', 3), s('M282 214Q292 222 302 214', '#5a0f1c', 4),
        at(362, 254, 1, s('M-10-34V-42H10V-34', '#5a3218', 5), form('M-26-34H26V6H-26Z', '#8f5fae', 'M8-40H30V10H8Z'), s('M-15-34V6M15-34V6', '#5a3278', 4), c(-3, -20, 6, C.goldLt), p('M0-10h10v9h-10Z', '#e4573f'))]; } },

  { id: 'community.walk-transport',
    alt: 'A big red double-decker bus with twelve passengers rolls along a clear green street next to a cheerful walker. Above it, on a grey road, twelve cars with one driver each stand nose to tail in a cloud of brown smoke.',
    look: 'Count them: twelve people share one bus, or fill twelve smoking cars. Walking makes no smoke at all.',
    draw: () => { const cars = ['#5a6b8a', '#8a5a5a', '#6b7a5a', '#7a6a8a', '#8a7a4a', '#4a7a7f'];
      return [box(0, 0, 400, 300, '#a89a86'), M.puffs([[20, 20, 30], [70, 8, 34], [130, 22, 30], [190, 6, 34], [250, 20, 32], [310, 6, 34], [370, 20, 32]], '#8a7a66'), M.puffs([[40, 50, 16], [150, 46, 18], [262, 50, 16], [356, 48, 18]], '#9a8a76'),
        box(0, 62, 400, 60, '#5a5a62'), s('M0 92H400', '#8a8a90', 3, 'stroke-dasharray="14 12"'), range(6, i => repeat([[34 + i * 66, 90], [34 + i * 66, 121]], [V.car(cars[i]), M.puffs([[-36, -8, 5], [-34, -16, 4]], '#c9bba6')])),
        box(0, 122, 400, 178, '#bfe59a'), box(0, 122, 400, 8, '#e9f6d2'), p('M0 232H400V300H0Z', '#7f8c98'), s('M10 284H400', C.white, 5, 'stroke-dasharray="30 22"'), box(0, 226, 400, 9, '#e9e3d3'), K.oak(24, 226, .8, '#4f9a4a'), 
        // bus
        e(196, 280, 138, 8, '#4a5560', 'opacity=".5"'), form('M62 146Q62 132 76 132H304Q322 132 326 150L332 262Q332 270 324 270H70Q62 270 62 262Z', '#d8262c', 'M62 246H340V280H62ZM300 120H340V280H306Z', '#5a0a14', .3), box(62, 196, 268, 8, C.white), 
        p(range(6, i => `M${74 + i * 38} 146h32v38h-32ZM${74 + i * 38} 208h32v34h-32Z`).join(''), '#d7eef2'), p('M304 146H318L322 184H304ZM304 208H324L326 242H304Z', '#aed4de'),
        [[C.skin, '#3b2219', '#3f78ab'], [C.skin3, '#17131a', '#f2c230'], [C.skin2, '#5a2f1c', '#7a4a94']].map(([sk, h, col], i) => repeat([[90 + i * 38, 184], [204 + i * 38, 184], [90 + ((i + 1) % 3) * 38, 242], [204 + ((i + 2) % 3) * 38, 242]], [p('M-12 0C-12-14 12-14 12 0Z', col), e(0, -18, 7.500, 9, sk), p('M-8-18C-10-33 10-33 8-18Q0-26-8-18Z', h)])),
        c(112, 268, 18, C.ink), c(112, 268, 8, C.stone), c(280, 268, 18, C.ink), c(280, 268, 8, C.stone), c(328, 254, 5, C.goldLt),
        // walker
        s('M364 232L352 262 340 286M366 232L378 260 390 284', '#31405f', 11), p('M334 284h16v8h-16ZM386 280l14 4-3 8-14-4Z', C.white), form('M350 178Q366 168 380 178L380 236H350Z', '#ff8a2b', 'M368 160H390V240H368Z'), s('M354 184L342 206 350 218M378 184L390 204 398 196', '#e06f14', 9), c(351, 220, 5, C.skin), at(367, 158, .32, K.profile(), p('M-40 8C-52-30-30-56 2-54C18-54 26-40 22-30C8-36-6-30-8-14L-16 14H-36Z', '#7a3b1e'))]; } },
];
