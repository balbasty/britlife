// The rest of "A global power". See ../kit.mjs, ../props/global-power.mjs.
import * as K from '../kit.mjs';
import * as B from '../props/battles.mjs';
import * as G from '../props/government.mjs';
import * as F from '../props/festivals.mjs';
import * as M from '../props/makers.mjs';
import * as H from '../props/global-power.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const id = 'global-power.';

export default [
  { id: id + 'free-press',
    alt: 'A giant newspaper with wide eyes and a shouting mouth. A red cloth gag with a royal crown on its seal has been snipped by scissors and has slipped down off the mouth. Printed sheets fly off like birds.',
    look: 'The newspaper\'s royal gag is snipped off, and now it can shout without asking permission.',
    draw: () => [K.sky('#e9a52f', '#f8dc8c'), K.rays(200, 170, 22, '#fff3c4', { opacity: .45 }), H.sheetBird(58, 62, 1, -14), H.sheetBird(346, 54, 1.1, 12), H.sheetBird(362, 128, .7, 24), H.sheetBird(38, 132, .65, -22),
      at(200, 156, 1, p('M-88-132L98-138 104 142-84 148Z', '#c9913a', 'opacity=".6"'), p('M-96-136L92-140 96 136-92 140Z', '#e6dabb'), form('M-100-140L88-144 90 132-98 138Z', '#fff9e8', 'M30-150H100V150H44Z', '#8a6a3a', .16),
        s('M-84-118H-20M-6-120H76', C.ink, 9), s('M-86-104H76', C.ink, 2), H.print(-84, 86, 40, 4, 12), H.print(46, 84, 36, 4, 12),
        [[-42, -62], [34, -64]].map(([x, y]) => e(x, y, 25, 29, C.ink) + e(x, y, 22, 26, C.white) + c(x + 3, y + 2, 11, C.ink) + c(x - 1, y - 3, 4, C.white)), s('M-68-94Q-46-106-22-92M12-94Q36-108 60-98', C.ink, 6),
        p('M-62-6C-40-22-18-16-4-10C12-18 36-22 56-8C54 40 26 66-4 66C-34 66-60 42-62-6Z', '#b8322b'), p('M-48-1C-30-9 26-10 44-2C40 32 20 52-4 52C-28 52-46 32-48-1Z', '#4a1220'), p('M-46-1C-30-9 26-10 42-2L36 12C16 6-20 6-40 12Z', C.white), p('M-26 42C-20 24 14 24 20 42C10 54-16 54-26 42Z', '#e4707a'), { rot: -3 }),
      // the gag, slipped off the mouth
      p('M92 176C110 236 156 262 206 258C258 254 296 220 312 156L326 164C318 240 270 296 208 298C140 300 92 254 78 186Z', '#8c1f26'), p('M92 176C110 236 156 262 206 258C258 254 296 220 312 156L318 159C306 232 262 274 206 276C146 278 102 236 86 180Z', '#cf3a33'),
      p('M92 176L104 186 88 196 98 210 82 204 74 190 62 176 78 166Z', '#cf3a33'), p('M66 150L56 128 34 122 14 96 0 90V122L20 140 44 150 50 166Z', '#cf3a33'), p('M0 122L20 140 44 150 50 166 30 158 0 136Z', '#8c1f26'), p('M312 156C330 140 356 146 372 170C360 178 346 176 336 166C348 186 346 206 332 220C320 206 314 186 318 168Z', '#a82a2a'),
      c(206, 274, 25, '#f0c050'), c(206, 274, 20.5, '#d99a2b'), K.crown('small', 206, 285, 27, { light: '#7a4a12', gold: '#7a4a12', dark: '#5a3410' }),
      H.scissors(38, 214, .9, 32, { handle: C.navy, open: 20 })] },

  { id: id + 'scotland-keeps',
    alt: 'An open tartan travelling trunk on the floor of a new home, labelled with a thistle. Exactly three things stand up out of it: a judge\'s white wig on a stand, a little stone church, and a schoolroom counting frame with coloured beads.',
    look: 'Moving in with England, Scotland packs three things to keep: the judge\'s wig, the church and the school.',
    draw: () => [K.sky('#2d6fae', '#7fb4d6', { to: 230 }), s('M-10-20L410 250M410-20L-10 250', '#ffffff', 34, 'opacity=".2"'), box(0, 224, 400, 76, '#8a5a36'), s('M0 226H400M0 262H400M90 226V262M250 226V262M170 262V300M330 262V300', '#6b4024', 3),
      // lid
      form('M66 176L50 74C50 64 58 60 66 60H334C342 60 350 64 350 74L334 176Z', '#6b3f26', 'M300 50H360V180H300Z'), H.tartan('M78 170L64 74H336L322 170Z', { bg: '#7a1f2c', dark: '#26123a', line: '#f0c64f', thin: '#fff3d4', q: 26 }),
      // judge's wig on its stand
      at(112, 116, 1.05, box(-5, 20, 10, 60, C.brownDk), e(0, 12, 21, 28, '#c99a62'), form('M-34 26C-44-24-26-48 0-48C26-48 44-24 34 26L22 28C24 0 18-14 0-16C-18-14-24 0-22 28Z', C.white, 'M8-60H60V40H14Z', '#7f8d94', .4), s('M-30-12Q0-34 30-12M-33 2q6-6 12 0M21 2q6-6 12 0M-33 14q6-6 12 0M21 14q6-6 12 0M-24-28Q0-46 24-28', '#a9b4b9', 3), s('M-28 28V56M28 28V56', C.white, 9), s('M-28 40v10M28 40v10', '#a9b4b9', 3)),
      H.kirk(206, 190, 1.06, { wall: '#fbf1d8' }),
      // school abacus
      at(294, 130, 1, s('M-34 66V-46H34V66', '#d98b2f', 9), s('M-30-26H30M-30-4H30M-30 18H30M-30 40H30', C.ink, 2.5), K.dots([[-24, -26], [-12, -26], [0, -26], [24, -26]], '#e0483a', 13), K.dots([[-24, -4], [12, -4], [24, -4]], '#f4d04e', 13), K.dots([[-24, 18], [-12, 18], [0, 18], [12, 18]], '#58b27a', 13), K.dots([[-24, 40], [24, 40], [12, 40]], '#fff6e0', 13)),
      // trunk
      e(200, 284, 160, 10, C.ink, 'opacity=".3"'), box(50, 176, 300, 104, '#6b3f26'), H.tartan('M60 186H340V272H60Z', { q: 40 }), p('M240 176H350V280H240Z', C.ink, 'opacity=".18"'), box(46, 170, 308, 14, '#8f5a36'), p('M50 176h20l-20 24ZM350 176h-20l20 24ZM50 280v-24l22 24ZM350 280v-24l-22 24Z', C.gold), box(182, 176, 36, 26, C.gold), c(200, 189, 4.5, C.ink),
      H.label(100, 232, 1, 10, K.thistle(0, 32, .5, { stem: 44 }))] },

  { id: id + 'highland-clearances',
    alt: 'An enormous woolly sheep has sat down on a small stone croft and crushed its thatched roof. In front, a Highland family with bundles walks away down the path to a sailing ship on the loch. More sheep and cattle fill the green glen.',
    look: 'A giant sheep sits where the family\'s croft was, and the family leaves by ship for North America.',
    draw: () => [K.sky('#9aa9cf', '#f1dccb', { to: 170 }), p('M0 150L70 70 120 120 190 46 270 120 330 78 400 140V200H0Z', '#7d78a8'), p('M190 46L150 100 200 130 176 170 270 150V120Z', C.ink, 'opacity=".12"'), p('M0 160C80 130 160 150 240 134C310 122 360 130 400 144V300H0Z', '#5f9a56'),
      p('M0 196H124C150 204 160 214 156 246H0Z', '#3f8094'), K.foam([[6, 210, 30], [70, 226, 34]], '#bfe0e2', 3), K.galleon(56, 206, .82, { sail: '#f7ecd2', flag: '#c8382f', flip: true }),
      K.repeat([[150, 160, .3], [120, 172, .3], [360, 152, .3]], M.sheep(0, 0, 1)),
      K.repeat([[150, 196, .85], [388, 180, .8]], [p('M-22-20H12L20-24 26-14 18-8H12V0H8V-8H-14V0H-18V-8Z', '#9a4f26'), s('M14-24l-8-7M22-24l8-7', C.paper, 2.5)]),
      p('M0 240C60 226 110 222 170 232C260 246 330 224 400 226V300H0Z', '#4a8248'), p('M0 268C40 250 80 246 110 236L122 232C130 250 100 268 60 300H0Z', '#d9bf8a'),
      // crushed croft
      e(270, 270, 126, 12, C.ink, 'opacity=".28"'), form('M160 268L168 214 190 206 214 216 330 212 352 200 372 212 380 268Z', '#a79d8c', 'M290 190H390V280H290Z'), s('M168 232H376M164 250H378M196 214V232M240 214V232M290 214V232M334 212V232M180 232V250M220 232V250M262 250V268M310 232V250M350 232V250M200 250V268M344 250V268', '#7f7566', 3), p('M196 268V236H226V268Z', C.ink), box(296, 232, 24, 20, C.ink), s('M296 232L320 252M320 232L296 252', '#a79d8c', 3),
      p('M146 224L176 200 262 214 372 194 392 222 330 214 268 230 200 216Z', '#c79a48'), s('M150 222l30-16M186 214l-14 14M228 218l-6 14M300 216l6 14M344 208l12 14M378 206l10 18', '#8a6426', 4), s('M168 196L142 168M372 196L396 172', C.brownDk, 6),
      // giant sheep lying on it
      form('M176 150C158 138 160 108 184 104C182 78 210 66 230 76C242 54 276 52 290 70C312 58 340 70 342 92C366 92 380 118 366 138C384 158 372 186 348 188C338 210 306 212 292 200C276 216 244 214 234 198C210 212 180 202 182 182C164 178 162 160 176 150Z', '#fff9ec', 'M150 160C220 190 310 170 380 100V230H150Z', '#8c8470', .32), s('M206 112a13 13 0 0 1 24 0M252 92a13 13 0 0 1 24 0M300 104a13 13 0 0 1 24 0M234 142a13 13 0 0 1 24 0M288 148a13 13 0 0 1 24 0M332 140a13 13 0 0 1 24 0', '#d8cdb2', 5),
      at(188, 122, 1, p('M-24-26C-46-32-56-14-50-6C-38-2-30-8-24-14ZM24-26C46-32 56-14 50-6C38-2 30-8 24-14Z', '#3a3230'), form('M-26-28C-24-44 24-44 26-28C30 2 18 34 0 38C-18 34-30 2-26-28Z', '#4a403c', 'M4-50H40V50H0Z'), p('M-28-24C-36-52-12-58 0-50C12-58 36-52 28-24C16-32-16-32-28-24Z', '#fff9ec'), c(-11, -8, 5, C.white), c(11, -8, 5, C.white), c(-10, -7, 2.6, C.ink), c(12, -7, 2.6, C.ink), s('M-7 18L0 23 7 18M0 23V29', '#c9b6a8', 3)), 
      // family leaving
      K.person(124, 270, 62, { dress: 'gown', c: '#8f3440', c2: '#d9c7a0', hair: '#8a4a26', hat: 'hood', hatC: '#3f5a86', back: true, arms: [[[-9, -74], [-20, -60], [-18, -50]]] }), at(96, 276, .68, K.person(0, 0, 100, { dress: 'coat', c: '#4a5a3c', c2: '#4a5a3c', legs: '#6b5a4a', back: true, hat: 'cap', hatC: '#2d4a7a', arms: [[[9, -74], [22, -72], [24, -88]]] }), p('M16-108C30-122 46-104 36-90C24-82 10-92 16-108Z', '#c99a62')), K.person(72, 282, 42, { dress: 'gown', c: '#c79a48', c2: '#f0dfb8', hair: '#8a4a26', back: true })] },

  { id: id + 'enlightenment',
    alt: 'A dark 18th-century room. A bright lamp burns at the centre of a brass model of the planets, and lights up five faces gathered around it. Above every head floats a small flame of its own, each a different colour.',
    look: 'One light of science wakes five minds, and each lights a flame of its own colour: decide for yourself.',
    draw: () => { const heads = [[128, 100, .62, { hair: 'powdered' }, '#8c3a3a'], [200, 84, .6, { hair: 'bob', hairC: '#5a3522' }, '#3f5f6b'], [272, 100, .62, { hair: 'swept', hairC: '#8a4f2a' }, '#5a6b3c']];
      return [box(0, 0, 400, 300, '#17121f'), c(200, 176, 190, '#2b1c26'), c(200, 176, 140, '#4a2a26'), c(200, 176, 96, '#7d4423'), 
        heads.map(([x, y, k, h, col]) => [form(`M${x - 46} 220C${x - 46} ${y + 50} ${x - 22} ${y + 38} ${x} ${y + 36}C${x + 22} ${y + 38} ${x + 46} ${y + 50} ${x + 46} 220Z`, col, `M${x + 8} 100H${x + 60}V230H${x + 8}Z`), p(`M${x - 13} ${y + 36}L${x} ${y + 62} ${x + 13} ${y + 36}Z`, C.white), at(x, y, k, K.head(h))]),
        [[46, 0, M.wheel], [354, 1]].map(([x, fl]) => at(x, 146, .92, form('M-90 170C-80 70-50 44-10 40C22 50 34 80 36 170Z', fl ? '#6d4b86' : '#b0702e', 'M-100 60H-30V180H-100Z'), K.profile({}), fl ? p('M-38-2C-54-44-24-62 0-56C16-54 26-44 22-32C8-38-4-32-8-18C-12-2-20 14-26 34C-50 34-54 14-38-2Z', '#2b1a16') : p('M-38 10C-60-40-20-64 4-54C22-50 26-38 20-32C6-36-6-28-10-12L-24 12C-20 28-28 48-46 52C-56 36-50 22-38 10Z', '#d9dde0'), { flip: !!fl })),
        [[46, 78, '#6fc4e8'], [128, 40, '#7fd08a'], [200, 26, '#ff8fb0'], [272, 40, '#c79af0'], [354, 78, '#ff9a4a']].map(([x, y, col]) => [c(x, y - 8, 17, col, 'opacity=".22"'), F.flame(x, y, 27, col, C.white)]),
        // orrery
        p('M70 262H330L346 300H54Z', '#3a2018'), p('M186 246H214L222 268H178Z', C.goldDk), e(200, 216, 128, 33, 'none', `stroke="${C.goldDk}" stroke-width="9"`), e(200, 214, 128, 33, 'none', `stroke="${C.gold}" stroke-width="5"`), e(200, 212, 82, 20, 'none', `stroke="${C.gold}" stroke-width="4"`), s('M72 214L88 268M328 214L312 268M200 246V214', C.goldDk, 7),
        c(200, 190, 52, '#ffd36a', 'opacity=".3"'), c(200, 190, 34, '#ffe9a0', 'opacity=".7"'), c(200, 190, 21, '#fffbe6'), c(98, 230, 15, '#4f8fc0'), p('M98 215A15 15 0 0 1 98 245A20 20 0 0 0 98 215Z', C.ink, 'opacity=".3"'), c(268, 224, 10, '#d8563a'), at(312, 200, 1, c(0, 0, 12, '#e8c98a'), s('M-20 6Q0 6 20-7', C.paper, 3)), c(140, 200, 7, '#d9dde0')]; } },

  { id: id + 'before-industry',
    alt: 'Inside a cottage a man in a nightcap sits up in bed and weaves. His striped blanket runs straight off the bed into a big wooden loom at its foot. The blanket is edged with lace, and so is the curtain of the window, which looks out on sheep and ploughed fields.',
    look: 'His blanket goes straight from the bed into the loom: before factories, home was the workplace and the fields were outside.',
    draw: () => [K.sky('#e8d4a6', '#f4e6c4', { to: 230 }), p('M0 0H400V26H0ZM54 26h16V80H54ZM330 26h16V64h-16Z', '#6b4027'), box(0, 230, 400, 70, '#a8683c'), s('M0 232H400M0 266H400M60 232V266M200 232V266M330 232V266M130 266V300M270 266V300', '#83492a', 3),
      // window
      box(144, 46, 112, 92, '#6b4027'), clip('M152 54H248V130H152Z', box(150, 50, 100, 90, '#a9dbe6'), c(230, 66, 9, C.goldLt), p('M150 96C180 82 220 84 250 94V140H150Z', '#7fae55'), p('M150 112C190 100 220 104 250 108V140H150Z', '#a8743c'), s('M152 122Q200 108 250 116M152 132Q200 118 250 127', '#7a4f28', 3), at(196, 116, .42, M.sheep(0, 0, 1))), s('M200 54V130M152 92H248', '#6b4027', 4), p('M146 46H254V58Q245 66 236 58Q227 66 218 58Q209 66 200 58Q191 66 182 58Q173 66 164 58Q155 66 146 58Z', C.white), K.dots(range(6, i => [155 + i * 18, 56]), '#c9b48a', 3),
      // bed
      box(8, 120, 14, 150, '#6b3a20'), c(15, 116, 10, '#8a4f2c'), form('M16 140H24V230H16Z', '#8a4f2c', 'M0 0Z'), box(16, 226, 190, 22, '#8a4f2c'), box(188, 226, 12, 44, '#6b3a20'), p('M24 172C40 156 72 162 80 176V212H24Z', C.white), p('M54 170L80 176V212H54Z', '#d8dfe0'),
      F.bust(86, 158, .74, { c: C.white, down: 80, wide: 50, h: { hair: 'short', hairC: '#7a4a2b' }, dark: '#7f98a4' }), p('M61 98C58 72 84 60 104 78C112 84 112 92 109 100Z', '#f7f3e6'), p('M61 98C58 74 74 62 92 68C70 58 40 74 36 116L46 118C46 104 52 98 61 98Z', '#dfe8ea'), s('M64 80Q88 78 106 86M52 82Q46 92 44 104', '#5d86b0', 6), c(41, 122, 8, '#5d86b0'), s('M61 101Q86 90 110 101', '#5d86b0', 7),
      // blanket to loom
      clip('M56 196C90 186 130 192 160 190L300 168 306 206 176 250H56Z', box(50, 160, 270, 100, '#c8382f'), s('M50 206L170 202 320 172M50 222L172 220 320 184M50 240L176 238 320 196', C.goldLt, 6), s('M50 214L172 211 320 178M50 231L174 229 320 190', '#2d4f86', 5)), p('M160 190L300 168 306 206 176 250Z', C.ink, 'opacity=".1"'), K.repeat(range(9, i => [64 + i * 14, 250]), [p('M-8-2H8C8 12-8 12-8-2Z', C.white), K.dots([[0, 3]], '#c8a06a', 4)]),
      F.arm([[62, 176], [90, 198], [136, 186]], '#f4f4ee', { w: 20, k: .62, cuff: '#c9d6da' }), F.arm([[112, 172], [140, 190], [176, 178]], C.white, { w: 20, k: .62, cuff: '#c9d6da' }), p('M196 172Q214 162 236 164Q220 176 200 180Z', '#6b3a20'), e(216, 171, 7, 3.5, C.goldLt),
      // loom
      s(range(11, i => `M${262 + i * 2} ${184 + i}L${330 + i * 4} ${104}`).join(''), C.white, 1.5), box(260, 78, 14, 200, '#7a4526'), box(368, 78, 14, 200, '#5d331c'), box(250, 74, 142, 14, '#8f5430'), form('M252 160H392V174H252Z', '#8f5430', 'M320 150H400V180H320Z'), box(256, 236, 134, 12, '#7a4526'), s(range(13, i => `M${284 + i * 6.4} 116V160`).join(''), '#e8dcc0', 2), box(278, 108, 88, 8, '#b06a3a'), box(278, 152, 88, 6, '#b06a3a'), e(320, 212, 42, 12, '#c8382f'), s('M284 210Q320 220 356 210M288 217Q320 226 352 217', C.goldLt, 3), s('M322 88V108', '#5d331c', 3),
      ] },

  { id: id + 'industrial-revolution',
    alt: 'A map view: the island of Great Britain is one big red-brick machine, with turning gold cogs and five smoking chimneys. Across the water the rest of Europe is still quiet green farmland with a windmill.',
    look: 'Britain turns into one big steam machine first, while its neighbours are still fields.',
    draw: () => { const wide = ([x, y]) => [Math.round(150 + (x - 150) * 1.14), y], cities = [[-4.4, 56.7], [-3.9, 55.3], [-2.6, 53.7], [.3, 52.3], [-1.6, 51.4]], d = curve(G.britain(204, 166, 35).map(wide), true, .5);
      return [K.sky('#f3cf74', '#fbecc0', { steps: 4 }), K.foam([[14, 60, 40], [20, 214, 50], [330, 60, 44], [312, 150, 26], [16, 280, 40]], '#fffaf0', 4, .9),
        form('M400 168C372 176 366 196 346 202C334 210 330 222 336 236C318 240 304 252 294 264C276 268 262 276 250 288L246 300H400Z', '#7fae55', 'M400 240C360 250 320 280 300 300H400Z', C.greenDk, .25), s('M362 206l24-6M358 218l30-7M358 230l34-8', '#5f8f42', 3), at(348, 290, 1.1, form('M-9 0L-6-30H6L9 0Z', '#fbf0d8', 'M1-40H20V0H1Z'), p('M-8-30Q0-42 8-30Z', C.redDk), s('M-20-50L20-16M-18-14L18-52', '#6b4027', 4)),
        at(0, 9, 1, p(d, '#a3702e')),
        form(d, '#b23a28', 'M176-10C210 60 170 120 200 170C220 210 200 260 210 300H330V-10Z', C.ink, .28), 
        [[128, 60, 24, 9], [158, 148, 24, 9], [192, 206, 38, 11], [128, 218, 17, 8]].map(([x, y, r, n], i) => [p(M.cog(x, y, r, n), i % 2 ? '#e2762b' : C.gold), c(x, y, r * .55, i % 2 ? '#8c2f1c' : C.goldDk), c(x, y, r * .2, C.ink)]),
        s('M128 60L158 148M192 206L128 218', C.ink, 7), K.dots([[128, 60], [158, 148], [192, 206], [128, 218]], C.white, 6),
        K.repeat(cities.map(([a, b]) => wide([204 + a * 35 * .59, 166 - (b - 54) * 35])), [form('M-10 0L-7-46H7L10 0Z', '#3a2226', 'M1-60H20V0H1Z'), box(-9, -51, 18, 7, C.ink), M.puffs([[5, -62, 9], [20, -73, 13], [42, -82, 17]], '#6d7480', '#454e5a')])]; } },

  { id: id + 'canals-and-children',
    alt: 'Above ground a painted canal boat loaded with cloth glides in sunshine, pulled by a horse, towards a port with tall ships. Below ground, in three dark brick arches, three small children work at machines by candlelight.',
    look: 'The goods glide to the port in sunshine; the children who made them work in the dark below.',
    draw: () => [K.sky('#7cc6dc', '#e8f3d8', { to: 110 }), c(60, 36, 20, C.goldLt), K.cloud(150, 40, .7, C.white), p('M0 96C60 70 120 84 180 92C250 78 320 80 400 96V130H0Z', '#7fb25a'), K.galleon(364, 112, .56), box(330, 106, 70, 10, '#c9b48a'), 
      box(0, 104, 400, 14, '#d9bf8a'), box(0, 118, 400, 42, '#2f8fa6'), s('M20 152H90M250 134H330M290 150H380', '#a9e0e2', 3),
      M.horse(290, 114, .44, { coat: '#7a4526' }), s('M274 94Q250 108 230 118', C.brownDk, 2),
      // boat
      form('M8 122H226C246 120 254 112 260 102L252 142H26C14 138 10 130 8 122Z', '#1f3f5c', 'M0 134H270V150H0Z'), s('M16 128H238', C.goldLt, 3), box(20, 96, 58, 26, '#c8382f'), box(16, 90, 66, 8, '#8c1f26'), p('M30 102h12v12h-12ZM54 102h12v12h-12Z', C.goldLt), box(66, 74, 6, 18, C.ink), range(5, i => box(92 + i * 25, 104, 23, 19, ['#e7c15a', '#d8708a', '#6fb08a', '#7f8fd0', '#e08a4a'][i])), range(4, i => box(104 + i * 25, 86, 23, 17, ['#7f8fd0', '#e08a4a', '#e7c15a', '#d8708a'][i])),
      K.person(12, 122, 46, { dress: 'coat', c: '#5a4030', hat: 'cap', hatC: C.ink }),
      // underground
      box(0, 160, 400, 140, '#3b2430'), K.brick(0, 164, 400, 136, 9, 10, '#523441', 2.5), box(0, 158, 400, 8, '#8f8a80'),
      K.repeat([[68, 0], [200, 0], [332, 0]], [p(K.arch(-56, 180, 112, 112), '#130d18'), p('M8 292V186C40 190 56 214 56 240V292Z', '#4a2a22'), c(38, 236, 18, '#a8602a', 'opacity=".5"'), box(-54, 212, 38, 74, '#3a4450'), box(-58, 206, 58, 9, '#6b7986'), box(-54, 256, 42, 6, '#6b7986'), p('M-48 222h7l-1 28h-5ZM-37 222h7l-1 28h-5ZM-26 222h7l-1 28h-5Z', '#d8cfc0'), box(-56, 284, 112, 8, '#2a1a22'), box(35, 256, 8, 28, C.paper), p('M39 230C48 244 44 252 39 252C34 252 30 244 39 230Z', C.goldLt)]),
      K.repeat([[78, 286, .6], [342, 286, .56]], K.person(0, 0, 100, { dress: 'gown', c: '#8a7a88', c2: '#c0b0a4', hair: '#6b4030', arms: [[[-8, -74], [-24, -78], [-38, -84]], [[8, -74], [-14, -64], [-34, -66]]] })), at(210, 286, .58, K.person(0, 0, 100, { dress: 'coat', c: '#6b7a86', c2: '#c0b0a4', hair: '#2b1f1a', legs: '#4a4048', arms: [[[-8, -74], [-24, -78], [-38, -84]], [[8, -74], [-14, -64], [-34, -66]]] }))] },

  { id: id + 'imports',
    alt: 'An old sea chart with a giant compass in the middle. On the left, the west, are a bundle of brown tobacco leaves and a tall white cone of sugar. On the right, the east, are a teapot, bowls of bright spices and rolls of patterned cloth. One ship sails in from each side.',
    look: 'West of the compass: tobacco and sugar. East of it: tea, spices and cloth.',
    draw: () => [box(0, 0, 400, 300, '#2c8791'), box(200, 0, 200, 300, '#e2933c'), K.rays(200, 150, 32, '#ffffff', { opacity: .12 }), s('M14 14H386V286H14Z', C.paper, 4), s('M22 22H378V278H22Z', C.paper, 1.5),
      // compass
      c(200, 150, 74, C.goldDk), c(200, 150, 68, C.paper), s(range(24, i => { const a = i * Math.PI / 12; return `M${200 + 57 * Math.cos(a)} ${150 + 57 * Math.sin(a)}L${200 + 64 * Math.cos(a)} ${150 + 64 * Math.sin(a)}`; }).join(''), '#8a6234', 3),
      p('M200 96L208 142 200 150ZM200 204L192 158 200 150Z', '#8a6234'), p('M200 96L192 142 200 150ZM200 204L208 158 200 150Z', '#d9b777'), p('M112 150L186 132 200 150Z', '#1f6a75'), p('M112 150L186 168 200 150Z', '#134850'), p('M288 150L214 132 200 150Z', '#e2762b'), p('M288 150L214 168 200 150Z', '#a8481c'), c(200, 150, 11, C.gold), c(200, 150, 5, C.ink),
      K.repeat([[78, 86, .52], [322, 86, 1, ' scale(-.52 .52)']], K.galleon(0, 0, 1)), s('M30 91q14-6 28 0t28 0 28 0M286 91q14-6 28 0t28 0 28 0', C.white, 3, 'opacity=".8"'),
      // west: tobacco, sugar, pipe
      at(70, 252, 1, [-34, -14, 8].map((r, i) => at(0, 0, 1, form('M0 0C-24-26-22-74 0-100C22-74 24-26 0 0Z', ['#8f5a2a', '#b57a36', '#9c6630'][i], 'M0 4V-104H40V4Z'), s('M0-4V-88M0-24L-12-38M0-24L12-38M0-46L-13-60M0-46L13-60', '#5d3818', 2.5), { rot: r })), p('M-14-18H12L16 12H-18Z', '#6b4027'), s('M-15-8H14M-17 2H15', C.goldLt, 4)),
      at(136, 268, .84, form('M-26 0C-22-50-14-94 0-98C14-94 22-50 26 0Q0 8-26 0Z', C.white, 'M4-100H40V20H8Z', '#5d8a94', .4), p('M-27-2C-24-20-24-30-22-36Q0-28 22-36C24-24 25-12 27-2Q0 8-27-2Z', '#2d5f9a'), s('M-24-22Q0-14 24-22', C.white, 2.5)), 
      // east: teapot, spices, cloth
      H.teapot(330, 184, .8, '#fdf8ec', '#2d5f9a'), at(330, 0, 1, s('M44 118q-6-8 0-16t0-14', C.white, 4)),
      [[268, '#d8372a'], [316, '#f0b828'], [362, '#7a4a22']].map(([x, col]) => [p(`M${x - 18} 228Q${x} 192 ${x + 18} 228Z`, col), form(`M${x - 22} 226H${x + 22}C${x + 20} 240 ${x + 12} 246 ${x} 246C${x - 12} 246 ${x - 20} 240 ${x - 22} 226Z`, '#6b3a26', `M${x + 4} 220H${x + 30}V250H${x + 4}Z`)]),
      [[256, '#a82c5c'], [300, '#2d4f86'], [344, '#1f7a5c']].map(([x, col]) => [form(`M${x} 252H${x + 34}V272H${x}Z`, col, `M${x} 263H${x + 40}V280H${x}Z`), K.dots(range(4, i => [x + 5 + i * 8, 258 + i % 2 * 8]), C.goldLt, 4), e(x, 262, 5, 10, C.paper), c(x, 262, 2.5, col)])] },

  { id: id + 'dean-mahomet',
    alt: 'An elegant restaurant in 1810s London. A gentleman eats a steaming orange curry at a table while the owner, an Indian man in a red court coat, stands behind him and washes his hair into a huge tower of white foam. A coffee pot stands on the table.',
    look: 'Curry on the table and shampoo on your head: Mahomet\'s "coffee house" does both.',
    draw: () => [K.sky('#c23a72', '#e8708c', { to: 236 }), range(5, i => at(20 + i * 90, 60 + i % 2 * 30, 1, p('M0 20C-22 8-16-22 6-26C-2-14 16-10 14 6C12 16 6 20 0 20Z', '#f3a0ac', 'opacity=".45"'))), box(0, 236, 400, 64, '#6b1f3f'),
      K.curtain(0, 0, 50, 240, '#e29a2b', 3), K.curtain(350, 0, 50, 240, '#e29a2b', 3), box(0, 0, 400, 14, C.goldDk),
      // Mahomet behind
      form('M128 250C120 150 146 116 200 112C254 116 280 150 272 250Z', '#a8262c', 'M214 100H290V260H220Z'), p('M184 112L200 150 216 112Z', C.white), s('M200 150V240', C.goldLt, 4), at(200, 70, .92, K.head({ skin: C.skin2, dk: C.skin2Dk, hair: 'short', hairC: '#241a18', lips: '#8f4438' })), 
      F.arm([[150, 142], [104, 190], [142, 178]], '#a8262c', { w: 28, k: .85, cuff: C.goldLt, skin: C.skin2, dk: C.skin2Dk }), 
      // customer
      F.bust(200, 268, .8, { c: '#28527a', down: 60, wide: 74, h: { hair: 'none', hairC: '#8a5a34', beard: undefined }, collar: C.white }), 
      form('M162 214C146 206 146 184 162 180C156 162 172 148 188 154C194 138 218 138 222 152C240 146 252 164 242 180C258 186 256 208 238 214C240 204 226 196 200 196C176 196 162 204 162 214Z', C.white, 'M214 130H270V230H214Z', '#7fb4c8', .4), s('M174 176a10 10 0 0 1 18 0M202 168a10 10 0 0 1 18 0M190 190a9 9 0 0 1 16 0', '#a9d4de', 4), [[136, 176, 8], [122, 150, 5], [268, 168, 9], [286, 142, 6], [262, 134, 4], [146, 128, 5]].map(([x, y, r]) => c(x, y, r, C.white, 'opacity=".85"') + c(x - r * .3, y - r * .3, r * .3, '#e8708c', 'opacity=".5"')),
      F.arm([[250, 142], [296, 190], [258, 178]], '#a8262c', { w: 28, k: .85, cuff: C.goldLt, skin: C.skin2, dk: C.skin2Dk }), 
      // table
      form('M20 272H380L400 300H0Z', C.white, 'M250 260H400V300H270Z', '#8a9aa4', .3), p('M20 272H380L384 278H16Z', '#f7e2c0'),
      at(92, 276, 1.1, e(0, 0, 52, 9, '#d7dee0'), p('M-38-28Q0-46 38-28Z', '#ee8a22'), K.dots([[-18, -31], [2, -34], [18, -31]], '#b8421c', 8), K.dots([[-8, -30], [12, -29]], '#5f9a3a', 6), form('M-42-28H42C40-8 24 0 0 0C-24 0-40-8-42-28Z', '#2d6fae', 'M6-40H50V10H0Z'), s('M-38-20Q0-10 38-20', C.goldLt, 3), s('M-14-48q-8-10 0-20t0-18M10-48q-8-10 0-20t0-18', C.white, 4.5, 'opacity=".8"')),
      at(320, 276, 1.05, s('M24-62C48-62 48-22 26-22', '#5a2a18', 7), p('M-20-62C-36-60-40-72-52-74L-48-66C-40-60-36-44-22-40Z', '#8a4526'), form('M-18-74H18C16-56 28-44 28-22C28-6 20 0 0 0C-20 0-28-6-28-22C-28-44-16-56-18-74Z', '#b5622e', 'M4-80H40V10H2Q18-30 4-80Z'), p('M-20-74C-16-90 16-90 20-74Z', '#8a4526'), c(0, -90, 5, C.goldLt), s('M-26-30Q0-22 26-30', C.goldLt, 3))] },

  { id: id + 'slave-trade',
    alt: 'A dark sea chart. An iron chain makes a triangle between three shores: Britain, West Africa, and the Caribbean with sugar cane. At its foot is an empty iron shackle, and in the centre a silver spoon heaped with white sugar.',
    look: 'Britain, West Africa, the Caribbean: a triangle of chains, all for a spoon of sugar.',
    draw: () => { const link = (a, b, n) => { const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; return range(n, i => [a[0] + (b[0] - a[0]) * (i + .5) / n, a[1] + (b[1] - a[1]) * (i + .5) / n, 1, ` rotate(${ang.toFixed(1)})`]); };
      const A = [204, 84], Bf = [318, 230], Cb = [84, 230];
      return [K.sky('#14202f', '#22384a', { steps: 5 }), s('M20 40H70M330 60H380M30 130H60M20 284H60M150 290H200', '#3d566a', 3),
        p(curve(G.britain(226, 64, 13), true, .5), '#e2c98f'), p(curve(G.ireland(226, 64, 13), true, .6), '#8f8468'),
        form('M400 160C376 156 352 160 334 176C312 190 296 210 298 228C302 246 322 252 342 248C362 244 370 252 376 268C380 280 382 292 384 300H400Z', '#c08a3f', 'M370 140H400V300H384C390 250 380 190 370 140Z'),
        form('M10 226C30 210 62 212 90 226C112 236 108 254 90 250C62 246 34 246 12 242Z', '#5f9a56', 'M0 238H120V260H0Z'), p('M104 262C116 258 130 264 132 272C120 276 108 274 104 262ZM60 264C70 260 80 264 82 270C72 276 64 272 60 264Z', '#5f9a56'),
        K.repeat([[24, 226], [44, 222, 1.15], [64, 224]], [s('M0 0V-46', '#8fb84a', 5), p('M0-44C-10-56-20-54-26-46C-16-46-6-40 0-34C6-48 16-52 24-46C16-44 6-40 0-34Z', '#8fb84a')]),
        K.repeat([...link(A, Bf, 9), ...link(Cb, A, 9), ...link(Cb, [168, 240], 4), ...link([236, 240], Bf, 4)], [e(0, 0, 13, 7, 'none', 'stroke="#8696a1" stroke-width="5"'), s('M8 0H17', '#b9c6cd', 5)]),
        // open shackle at the foot of the triangle
        s('M184 226C172 246 180 268 202 268C224 268 232 246 220 226', '#93a3ad', 11), s('M187 234C180 248 186 262 202 263', '#d3dce0', 3), s('M176 226H228', '#93a3ad', 8), c(182, 226, 8, '#b9c6cd'), c(222, 226, 8, '#b9c6cd'), c(182, 226, 3, '#22384a'), c(222, 226, 3, '#22384a'),
        // spoon of sugar
        s('M248 176C290 166 330 134 372 122C386 118 396 118 404 120', '#cfd8dc', 11), s('M250 172C290 162 330 130 372 118', C.white, 3),
        form('M146 174C156 140 180 118 202 118C224 118 246 140 256 174Q202 190 146 174Z', C.white, 'M210 100H290V194H200Z', '#8fa4b0', .4), K.dots([[186, 140], [202, 130], [174, 158], [196, 154], [216, 146], [230, 162], [212, 166]], '#cfd9dd', 5.5), form('M140 174Q202 192 262 174C258 196 232 206 202 206C170 206 144 196 140 174Z', '#cfd8dc', 'M216 160H290V220H206Z', C.ink, .3), s('M142 177Q202 194 260 177', C.white, 3)]; } },

  { id: id + 'great-exhibition',
    alt: 'A palace built like a gigantic greenhouse, with a great arched glass roof, stands in a green park. Inside, instead of flowers, inventions grow from plant pots: a cog, a clock, a telescope and a steam engine. Tiny visitors in top hats and wide skirts queue at the door.',
    look: 'A greenhouse as big as a palace, and what grows inside is the world\'s inventions.',
    draw: () => [K.sky('#6fc3c9', '#d8f0dc', { to: 220 }), c(60, 50, 24, C.goldLt), K.cloud(338, 40, .8, C.white), p('M0 214C100 196 300 196 400 214V300H0Z', '#6aa84f'), K.oak(24, 226, .6, '#3f8a4c'), K.oak(382, 226, .6, '#3f8a4c'),
      // building
      p('M36 240V150H86V104H122V94A78 78 0 0 1 278 94V104H314V150H364V240Z', '#e4f8f4'), p('M278 94V104H314V150H364V240H240V20A78 78 0 0 1 278 94Z', '#8fc9d0', 'opacity=".5"'), p('M150 40L200 16V240H150ZM56 150H70V240H56Z', '#ffffff', 'opacity=".5"'),
      s('M36 240V150H364V240M86 150V104H314V150M122 240V94A78 78 0 0 1 278 94V240', '#2f6f86', 6), s('M138 240V94A62 62 0 0 1 262 94V240M200 16V150M122 94H278M156 36V150M244 36V150M36 194H122M278 194H364M61 150V240M94 104V240M306 104V240M339 150V240', '#5fa5b3', 2.5), range(5, i => s(`M200 94L${200 + 78 * Math.cos(Math.PI * (1 + (i + .5) / 5))} ${94 + 78 * Math.sin(Math.PI * (1 + (i + .5) / 5))}`, '#5fa5b3', 2)), 
      s('M200 16V2', '#2f6f86', 3), p('M200-2h24v14h-24Z', C.red), s('M104 104V86M296 104V86', '#2f6f86', 3), p('M104 84h18v11h-18ZM296 84h18v11h-18Z', C.gold),
      // big central plant: cog flower
      s('M200 226C196 190 206 170 200 140', '#3f8a4c', 9), p('M198 196C170 196 160 176 158 164C182 162 196 176 198 196ZM202 180C230 180 240 160 242 150C218 148 204 160 202 180Z', '#58a85c'), p(M.cog(200, 108, 42, 12), C.gold), c(200, 108, 26, C.goldDk), c(200, 108, 18, '#fff3c4'), c(200, 108, 6, C.ink),
      form('M172 214H228L220 244H180Z', '#c0563c', 'M206 200H240V250H200Z'), box(168, 208, 64, 9, '#d8704e'),
      // clock flower, telescope flower, engine
      s('M104 232V196', '#3f8a4c', 6), p('M104 216C88 214 82 204 80 196C96 196 104 204 104 216Z', '#58a85c'), F.dial(104, 176, 23, 300, 0), p('M90 226H118L114 244H94Z', '#c0563c'), 
      s('M296 232V206', '#3f8a4c', 6), p('M296 220C312 218 318 208 320 200C304 200 296 208 296 220Z', '#58a85c'), at(296, 190, 1, p('M-26-8L20-14V14L-26 8Z', C.goldDk), p('M16-16H26V16H16Z', C.gold), p('M-36-6H-24V6H-36Z', C.goldLt), { rot: -36 }), p('M282 226H310L306 244H286Z', '#c0563c'),
      // visitors
      p('M150 246H250L290 300H110Z', '#ead2a0'), box(24, 238, 352, 8, '#2f6f86'),
      K.repeat([[30, 290], [98, 290], [310, 290]], K.person(0, 0, 46, { dress: 'gown', c: '#a8326a', hat: 'cap', hatC: C.goldLt, arms: [[[9, -74], [15, -58], [16, -46]]] })), K.repeat([[64, 284], [132, 284], [276, 284], [344, 284]], K.person(0, 0, 46, { dress: 'suit', c: '#2a3350', hat: 'tall' })), K.person(376, 290, 46, { dress: 'gown', c: '#2f7f86', hat: 'cap', skin: C.skin2, hatC: C.white })] },

  { id: id + 'home-rule',
    alt: 'Two green islands of Ireland side by side. The left one has a tall fence right round its shore and no way across. The right one has its own small domed parliament and a bridge joining it to the next island, where a big clock tower stands.',
    look: 'Fenians want the fence all round: out. Parnell wants a parliament of their own, with the bridge to Britain kept.',
    draw: () => { const isle = x => curve(G.ireland(x, 134, 34), true, .7), big = G.ireland(270, 132, 38), pts = big, lone = curve(big, true, .7);
      return [box(0, 0, 400, 300, '#5b4a8a'), box(186, 0, 214, 300, '#f0a08a'), s('M10 40H60M20 270H70M130 20H170M140 262H172', '#8f7fbc', 3.5), s('M210 30H250M280 280H330M206 272H240', '#fbd0bc', 3.5),
        at(0, 9, 1, p(lone, '#33285a')), form(lone, '#58a85c', 'M110 40H200V260H90C120 200 130 120 110 40Z', C.greenDk, .35),
        // fence all round
        K.repeat(range(30, i => { const t = i / 30 * pts.length, a = pts[Math.floor(t)], b = pts[(Math.floor(t) + 1) % pts.length], f = t % 1; return [Math.round(a[0] + (b[0] - a[0]) * f), Math.round(a[1] + (b[1] - a[1]) * f) + 8]; }).sort((a, b) => a[1] - b[1]), p('M-6 0V-28L0-37 6-28V0Z', '#fff3d4') + p('M1 0V-35L6-28V0Z', '#c9ab7a')), s(curve(pts.map(([x, y]) => [x, y - 4]), true, .5), '#a8804a', 3.5),
        at(92, 164, 1.1, G.harp(0, 0, 1, C.goldLt, '#4a9450')),
        // right island with bridge
        at(0, 9, 1, p(isle(386), '#b5604e'), p('M400 60C376 70 372 100 384 120C366 150 380 190 362 220C370 250 390 260 400 262Z', '#b5604e')), p('M400 50C376 62 372 94 384 114C366 144 380 184 362 214C370 244 390 254 400 256Z', '#e8d29a'), form(isle(386), '#58a85c', 'M278 40H380V260H258C288 200 296 120 278 40Z', C.greenDk, .35),
        G.bigBen(386, 206, .72),
        form('M296 196C312 164 360 164 378 196L378 208H366C354 184 320 184 308 208H296Z', '#c8563c', 'M290 200H390V210H290Z'), s('M294 190C314 160 358 160 380 190', '#8c2f22', 4), s('M312 176V190M326 169V182M342 168V181M358 174V188', '#8c2f22', 3),
        at(260, 176, 1, form('M-42 0V-30H42V0Z', C.white, 'M12-40H50V0H12Z'), p('M-46-30H46L38-38H-38Z', '#d9cda8'), form('M-16-38V-50H16V-38Z', C.white, 'M4-60H20V-30H4Z'), form('M-18-50C-18-76 18-76 18-50Z', '#2f8f7a', 'M4-90H30V-40H4Z'), s('M0-70V-86', C.ink, 2.5), box(0, -88, 20, 12, '#2f8f4a'), at(10, -82, .2, G.harp(0, 0, 1, C.goldLt, '#2f8f4a')), s('M-32 0V-26M-20 0V-26M-8 0V-26M8 0V-26M20 0V-26M32 0V-26', '#9a9078', 4), box(-48, 0, 96, 6, '#d9cda8'))]; } },
];
