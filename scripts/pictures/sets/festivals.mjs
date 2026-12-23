// Festivals, feast days and summer shows (contrast "festivals"). Each has its own colour and one oversized object; see ../kit.mjs.
import * as K from '../kit.mjs';
import * as F from '../props/festivals.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const D = 'customs.', A = 'arts.', brass = '#d9972b';

export default [
  { id: A + 'proms', cue: 'BBC concerts, eight weeks', quiz: true,
    alt: 'Inside a round red concert hall with a huge golden organ. A conductor seen from behind throws both arms up. Eight pale blue discs hang from the ceiling and people standing in front wave flags.',
    look: 'Eight discs hang under the Albert Hall roof, one for each week. The crowd in front stands up: that is the promenade.',
    draw: () => [box(0, 0, 400, 300, '#7d1722'), p('M0 60Q200 150 400 60V230H0Z', '#a3202c'), p('M0 104Q200 190 400 104V230H0Z', '#7d1722'), p('M0 148Q200 230 400 148V300H0Z', '#a3202c'),
      s('M0 60Q200 150 400 60M0 104Q200 190 400 104M0 148Q200 230 400 148', C.gold, 5), K.dots([...range(9, i => { const x = 10 + i * 47, t = x / 400; return [x, 82 + 180 * t * (1 - t)]; }), ...range(9, i => { const x = 10 + i * 47, t = x / 400; return [x, 126 + 172 * t * (1 - t)]; })], '#f7d08a', 11),
      // organ
      form('M112 214V96Q200 26 288 96V214Z', '#5a2c1c', 'M210 20H300V220H210Z'), K.repeat(range(9, i => [128 + i * 18, 214 - 0, 1, ` scale(1 ${1 + (4 - Math.abs(i - 4)) * .1})`]), [form('M-7 0V-104H7V0Z', C.gold, 'M1-110H9V4H1Z', C.goldDk, .7), p('M-4-14L0-26 4-14Z', '#5a2c1c')]),
      K.repeat([[34, 34, 1], [78, 20, .9], [122, 36, .8], [166, 18, .8], [232, 18, .8], [276, 36, .8], [320, 20, .9], [366, 34, 1]], [e(0, 0, 25, 8, '#5f93b8'), e(0, -4, 25, 8, '#bfe0ec')]),
      // conductor
      F.arm([[172, 172], [132, 152], [112, 108]], '#17161f', { w: 25, k: .62, pose: 'fist', cuff: C.white }), F.arm([[228, 172], [268, 152], [288, 104]], '#17161f', { w: 25, k: .62, pose: 'grip', cuff: C.white }), s('M288 92L322 52', C.white, 4.5),
      form('M200 142C172 144 158 154 156 176L166 240 152 300H248L234 240 244 176C242 154 228 144 200 142Z', '#17161f', 'M206 140H260V300H206Z', '#000000', .5), p('M187 142H213L211 152H189Z', C.white), box(191, 126, 18, 20, C.skinDk), e(200, 104, 24, 29, '#4b2e20'), e(175, 108, 5, 8, C.skin), e(225, 108, 5, 8, C.skinDk), s('M190 82Q200 76 210 82', '#7a5138', 3),
      // prommers
      p('M0 300V270Q20 240 40 268Q58 236 80 266Q100 244 120 270Q132 250 150 274L156 300ZM400 300V270Q380 240 360 268Q342 236 320 266Q300 244 280 270Q268 250 250 274L244 300Z', '#2a0b12'),
      s('M48 292L36 214M104 292L112 224M296 292L288 224M352 292L364 214', '#2a0b12', 6), K.repeat([[36, 196], [112, 206], [240, 206], [316, 196]], F.unionFlag(0, 0, 48))] },

  { id: A + 'music-festivals', cue: 'Mud, tents, the dome', quiz: true,
    alt: 'Two giant yellow wellington boots stand deep in mud under rain, with little tents and a glowing pyramid-shaped stage behind. Far off, across a bright river, sits a dry white dome with yellow poles sticking out.',
    look: 'Muddy boots and tents at Glastonbury; dry feet under the white dome of The O2.',
    draw: () => [K.sky('#5b5488', '#b48bb0', { to: 200 }), p('M250 0H400V200H214Z', '#f5c98f'), K.rays(312, 150, 14, '#fff0cc', { from: 180, sweep: 180, opacity: .5, r: 160 }),
      // the dome
      s('M264 128L252 84M288 118L282 70M314 114L316 64M340 118L350 70M362 128L378 84', '#e5a52f', 5), s('M252 84L282 118M282 70L314 114M316 64L340 118M350 70L362 128', '#a98a6a', 1.2), form('M238 150C250 104 376 104 392 150Z', C.white, 'M320 100H400V152H300Q340 130 320 100Z', '#7d8f9b', .35), box(232, 148, 168, 8, '#c9d3d8'), p('M220 156H400V186H204Z', '#5fa0b4'), K.foam([[250, 166, 40], [320, 172, 50]], C.white),
      // pyramid stage
      K.rays(88, 74, 9, '#f6e58a', { from: 200, sweep: 140, w: .4, opacity: .5, r: 190 }), form('M20 178L88 74 156 178Z', '#2b2550', 'M88 60H170V190H100Z'), p('M52 178L88 122 124 178Z', '#ff8f5a'), p('M70 178L88 150 106 178Z', '#ffe08a'),
      p('M0 172C100 160 200 182 400 184V300H0Z', '#7d5a3a'), K.repeat([[30, 206, .5], [216, 214, .62], [300, 212, .5]], F.tent(0, 0, 1, '#e2553f')), F.tent(362, 226, .7, '#2f9a8e'), F.tent(258, 236, .74, '#f0b33c'),
      p('M0 236C80 222 300 236 400 226V300H0Z', '#5a3d28'), e(320, 268, 60, 9, '#8a6a4e'), e(30, 272, 44, 8, '#8a6a4e'),
      // boots
      K.repeat([[96, 286], [186, 290]], [form('M-28-176H28L26-66C30-52 72-50 78-24C80-10 78 0 76 0H-26C-32-50-30-110-28-176Z', '#f6c52f', 'M8-180H60V-60C70-50 80-30 80 6H0C14-60 12-120 8-180Z', '#b5731f', .55), box(-31, -180, 62, 13, '#fbe08a'), p('M-26 0C-30-14-30-32-29-52C-18-38-10-62 2-46C12-34 22-50 34-34C46-22 54-34 66-26C78-20 80-10 78 0Z', '#6b4527'), K.dots([[-12, -78], [14, -92], [-18, -108], [36, -56]], '#6b4527', 9), s('M-16-160V-96', '#fff2b8', 4)]),
      p('M50 292C90 274 260 276 290 294V300H50Z', '#5a3d28'), s('M20 20l-8 26M60 8l-8 26M120 14l-8 26M160 40l-8 26M30 90l-8 26M170 100l-8 26M200 30l-8 26M212 110l-8 26M146 96l-8 26M10 150l-8 26', '#d8dcf0', 3, 'opacity=".75"')] },

  { id: A + 'eisteddfod', cue: 'Welsh, poet in a chair', quiz: true,
    alt: 'A poet in a purple robe sits proudly in an enormous carved oak chair on a stage. Two long trumpets with red banners blow from the sides, and a harp stands beside it.',
    look: 'Eistedd means sit: the winning Welsh poet gets the grand chair.',
    draw: () => [box(0, 0, 400, 300, '#1d4d3c'), K.curtain(0, 0, 400, 240, '#23604a', 9), K.rays(200, 120, 16, '#f7d374', { opacity: .16 }), box(0, 240, 400, 60, '#a8703c'), p('M0 240H400V246H0Z', '#6b4027'), p('M96 262H304L318 300H82Z', '#7a4a2b'), p('M96 262H304V270H94Z', '#b98048'),
      // chair
      form('M126 262V74L142 58 200 14 258 58 274 74V262H252V190H148V262Z', '#8a5630', 'M206 10H290V270H206Z', '#2a120a', .35), p('M146 190V82L200 36 254 82V190Z', '#5e3519'), s('M200 46V62M184 50L174 66M216 50L226 66', C.goldLt, 6), c(134, 62, 10, C.gold), c(266, 62, 10, C.gold), c(200, 14, 11, C.gold), 
      form('M106 164H146V178H138V262H116V178H106ZM254 164H294V178H284V262H262V178H254Z', '#6b3d1f', 'M120 160H150V270H126ZM270 160H300V270H274Z', '#1d0d06', .4),
      // poet
      form('M200 132C168 134 154 146 152 172L156 206 140 256C170 266 230 266 260 256L244 206 248 172C246 146 232 134 200 132Z', '#7a3f94', 'M208 130H270V270H226C228 220 224 170 208 130Z', C.plum, .5), p('M186 134L200 156 214 134Z', C.white), s('M156 208Q200 222 244 208', '#a56cc0', 3), p('M160 256H188V266H156ZM212 256H240L244 266H212Z', C.ink),
      F.arm([[160, 156], [136, 176], [132, 162]], '#8f52aa', { w: 22, k: .5, pose: 'fist', cuff: C.goldLt, turn: 60 }), F.arm([[240, 156], [264, 176], [268, 162]], '#6a3582', { w: 22, k: .5, pose: 'fist', cuff: C.goldLt, turn: -60 }),
      at(200, 104, .64, K.head({ hair: 'bob', hairC: '#7a3f22', lips: '#b93a2c' })), s('M178 78Q200 64 222 78', '#4f8a3c', 6), K.dots([[182, 74], [194, 69], [206, 69], [218, 74]], '#f8d749', 8),
      // trumpets
      K.repeat([[0, 74], [400, 74, 1, ' scale(-1 1)']], [p('M8 4H62V62L48 54 35 62 22 54 8 62Z', '#c4302b'), s('M0-2L94 -14', C.gold, 6), p('M88-20L116-32V8L90-8Z', C.gold), e(116, -12, 5, 20, C.goldDk)]),
      // harp
      form('M318 262C314 220 320 180 332 148C348 164 372 150 382 172L374 178C362 164 350 174 340 168L330 262Z', C.gold, 'M326 262L338 160 390 170V180L340 172 332 270Z', C.goldDk, .6), s('M378 174L334 262', C.goldDk, 8), s('M344 172V240M352 172V226M360 170V208M368 172V194', C.paper, 1.8)] },

  { id: A + 'fringe', cue: 'Edinburgh, odd little shows', quiz: true,
    alt: 'A hot pink curtain with a long gold fringe hangs from a black castle rock. Odd things dangle from the tassels: a laughing mask, a banana, a unicycle, an umbrella, a clown and a fish in a top hat.',
    look: 'The Fringe hangs off the edge of the Edinburgh Festival: hundreds of odd little shows on the tassels.',
    draw: () => { const x = [36, 102, 166, 232, 300, 364], d = [214, 250, 196, 248, 200, 232];
      return [box(0, 0, 400, 300, '#ffd2c4'), K.rays(200, 60, 24, '#fff0dc', { opacity: .7 }), p('M0 76L60 60 90 34H310L346 62 400 74V110H0Z', '#2b2438'), K.castle(196, 40, .5, '#2b2438', '#ffd76a'), box(116, 22, 40, 20, '#2b2438'), box(234, 26, 50, 14, '#2b2438'),
        form('M0 72H400V132Q367 156 334 132 300 156 267 132 234 156 200 132 167 156 134 132 100 156 67 132 34 156 0 132Z', '#d81f6e', range(6, i => `M${i * 67 + 40} 66h22v90h-22Z`), '#5a0c38', .35), box(0, 68, 400, 9, C.gold),
        s('M0 134Q34 158 67 134 100 158 134 134 167 158 200 134 234 158 267 134 300 158 334 134 367 158 400 134', C.gold, 7), K.repeat(range(33, i => [6 + i * 12.2, 142 + 10 * Math.abs(Math.sin((6 + i * 12.2) / 66.700 * Math.PI))]), s('M0 0V16', C.goldDk, 5)),
        s(x.map((a, i) => `M${a} 150V${d[i] - 26}`).join(''), C.goldDk, 3), K.repeat(x.map(a => [a, 160]), p('M-6-8H6L9 12H-9Z', C.gold)),
        // mask
        at(x[0], d[0], 1, form('M-26-26Q0-34 26-26C28 10 14 30 0 34C-14 30-28 10-26-26Z', C.white, 'M4-40H30V40H4Z', '#8a5a70', .3), p('M-16-8q7-9 13 0q-7-4-13 0ZM3-8q7-9 13 0q-7-4-13 0ZM-14 6Q0 12 14 6Q10 24 0 24Q-10 24-14 6Z', C.ink)),
        at(x[1], d[1], 1, form('M-4-28L6-30C10-18 26 4 6 26C-6 38-26 34-32 26C-10 24 2 4-4-28Z', '#ffd93b', 'M6-30C20-10 26 10 4 28L-32 26C-4 28 14 0 2-30Z', '#a8701a', .4), p('M-5-32L6-34 7-26-4-25Z', C.brownDk)),
        at(x[2], d[2], 1, c(0, 26, 22, 'none', `stroke="${C.ink}" stroke-width="6"`), s('M0 26V-12M0 26L15 42M0 26L-15 42M0 26L-19 14M0 26L19 14', '#59636f', 2.5), s('M0 26V-14', '#2f7f86', 6), p('M-18-24Q0-12 18-24V-14Q0-6-18-14Z', '#2f7f86')),
        at(x[3], d[3], 1, form('M-36 6C-32-26 32-26 36 6Q27-2 18 6Q9-2 0 6Q-9-2-18 6Q-27-2-36 6Z', '#2f7fb0', 'M6-26H40V10H18Q16-14 6-26Z'), s('M0 4V30q0 9 9 7', C.brownDk, 4)),
        at(x[4], d[4], 1, c(-20, -2, 13, '#f08a24'), c(20, -2, 13, '#f08a24'), c(0, 4, 23, '#fbe3d0'), c(0, 6, 7.5, '#e0282e'), K.dots([[-9, -4], [9, -4]], C.ink, 6), s('M-11 14Q0 24 11 14', '#e0282e', 4), p('M-10-18L0-42 12-17Z', '#4f9a4c'), c(0, -42, 5, C.white)),
        at(x[5], d[5], 1, form('M-28 8C-14-14 10-14 20 4L34-8V26L20 14C10 30-14 30-28 8Z', '#8a5bb0', 'M-30 10H40V34H-30Z'), c(-14, 4, 3.6, C.white), c(-14, 4, 1.8, C.ink), p('M-22-10H8V-6H-22ZM-15-10V-28H1V-10Z', C.ink), s('M4 2q6 6 0 12', '#5b3580', 3))]; } },

  { id: A + 'chelsea', cue: 'Gardens, scarlet coats', quiz: true,
    alt: 'An old soldier with a white beard, medals and a bright red coat and black three-cornered hat stands up to his chest in a garden of giant pink roses, blue spires and white daisies, smelling one rose.',
    look: 'A Chelsea pensioner in his scarlet coat among the roses.',
    draw: () => { const bloom = [c(0, 0, 34, '#e88aa6'), form('M-30-6C-28-34 10-40 26-20C40 2 22 34-4 32C-26 30-34 12-30-6Z', '#f2a9bd', 'M6-40H44V40H-10C22 22 24-10 6-40Z', '#a83a62', .35), s('M-14 8C-22-14 4-26 16-10C24 6 6 18-4 8C-10-2 4-10 8-2', '#c9527a', 4)];
      return [box(0, 0, 400, 300, '#cdeccf'), K.rays(200, 90, 20, '#f2fbe6', { opacity: .7 }), p('M20 300V110A180 150 0 0 1 380 110V300H350V120A150 120 0 0 0 50 120V300Z', '#6fae6a'), K.repeat(range(11, i => { const a = Math.PI * (1 + i / 10); return [200 + 166 * Math.cos(a), 116 + 122 * Math.sin(a), .3 + (i % 2) * .08]; }), bloom),
        // delphiniums
        K.repeat([[74, 262], [330, 258], [38, 280, .9], [366, 284, .9]], [s('M0 30V-90', '#3f7a4c', 5), K.dots(range(15, i => [(i % 3 - 1) * (4 + i * .5), -98 + i * 7]), '#5468c4', 15), K.dots(range(7, i => [(i % 3 - 1) * 6, -84 + i * 13]), '#c4cdf5', 5)]),
        // pensioner
        F.bust(200, 158, 1, { c: '#d2232a', down: 160, h: { hair: 'short', hairC: '#eceae4', beard: 'full', old: true, eyes: 'down' }, dark: '#5a0a14', front: [p('M-17-4H17L14 10H-14Z', '#8a1520'), s('M0 10V140', '#8a1520', 2.5), K.dots([[-10, 30], [10, 30], [-10, 56], [10, 56], [-10, 82], [10, 82]], C.goldLt, 8), s('M22 44H50', '#3f78ab', 9), s('M31 44H41', C.white, 9), K.repeat([[26, 58], [36, 60], [46, 58]], [c(0, 0, 5.5, C.gold)])] }),
        p('M138 72C140 44 176 40 200 26C224 40 260 44 262 72C236 60 164 60 138 72Z', '#17171e'), s('M142 69C170 58 230 58 258 69', C.gold, 4), c(168, 54, 6, '#d2232a'),
        F.arm([[146, 196], [112, 244], [156, 216]], '#b81d26', { w: 30, k: .7, pose: 'grip', cuff: '#8a1520', turn: 0 }),
        s('M178 204C172 230 170 260 172 300', '#2f6d3a', 6), at(182, 176, .8, bloom),
        p('M0 300V262C40 246 70 270 110 262C150 280 250 280 290 262C330 270 360 246 400 262V300Z', '#3f8a4a'), K.repeat([[60, 278, .9], [130, 288, .95], [270, 286, 1], [346, 276, .8], [8, 292, .7]], bloom), K.repeat([[200, 284], [98, 256, .8], [306, 252, .8], [234, 266, .7]], [K.dots(range(9, i => [13 * Math.cos(i * .698), 13 * Math.sin(i * .698)]), C.white, 9), c(0, 0, 7, C.gold)])]; } },

  { id: D + 'christmas', cue: 'Eve and Day, Jesus born', quiz: true,
    alt: 'One tall fir tree split down the middle. The left half stands in a dark church lit by candles; the right half in a bright red room with presents and torn wrapping paper. A baby lies in a straw manger at its foot, under a gold star.',
    look: 'One tree, two days: candles in a dark church on the Eve, wrapping paper on the floor on the Day. The baby in the manger is the reason for both.',
    draw: () => { const tree = 'M200 34L236 92H220L262 146H242L292 210H108L158 146H138L180 92H164Z';
      return [box(0, 0, 200, 300, '#17264f'), box(200, 0, 200, 300, '#d63a30'), range(4, i => box(224 + i * 50, 0, 22, 236, '#e04b3e')), p(K.arch(36, 30, 76, 130), '#0d1838'), clip(K.arch(42, 36, 64, 118), box(40, 30, 70, 130, '#3f6bb0'), p('M40 30H74V90H40Z', '#6d4b9a'), p('M74 90H110V160H74Z', '#d9973a'), s('M74 30V160M40 90H110', '#0d1838', 5), F.star(74, 66, 14, '#ffe08a', 4, .3)),
        box(0, 236, 200, 64, '#0f1a3a'), box(200, 236, 200, 64, '#f3d9ab'),
        // window with daylight
        box(312, 42, 66, 84, C.white), box(318, 48, 54, 72, '#a9dcef'), s('M345 48V120M318 84H372', C.white, 5), p('M312 126C330 116 360 118 378 126Z', C.white),
        clip('M0 0H200V300H0Z', p(tree, '#1b4a42')), clip('M200 0H400V300H200Z', p(tree, '#3f9a4e')), box(190, 210, 10, 30, '#3a2318'), box(200, 210, 10, 30, '#7a4a2b'),
        K.repeat([[128, 200, .8], [158, 196, .8], [186, 200, .8], [152, 138, .8], [182, 142, .8], [182, 88, .8]], [box(-3, -14, 6, 14, C.paper), F.flame(0, -14, 17)]), K.dots([[222, 88], [214, 130], [240, 138], [222, 170], [216, 200], [248, 192], [272, 202]], '#ffd34d', 13), K.dots([[212, 66], [230, 112], [252, 166]], '#e23b36', 12),
        F.star(200, 30, 27, '#ffd34d', 5, .45), 
        // church candles, presents and paper
        [[24, 262, 52], [52, 262, 34], [80, 262, 60]].map(q => [c(q[0], q[1] - q[2] - 16, 20, '#ffd97a', 'opacity=".2"'), K.candle(...q, { w: 9, stick: C.gold })]),
        F.gift(304, 264, 50, 42, '#2f7f86', C.goldLt), F.gift(352, 270, 38, 58, '#7a3f94', C.white), p('M296 284L320 272 344 282 366 276 392 290 360 298 330 292 306 298Z', '#f7d04e'), p('M296 284L320 272 326 284 306 298ZM366 276L392 290 372 288Z', '#c98a2a'), K.dots([[336, 286], [352, 290]], '#d63a30', 6), s('M282 286q8-14 14 0t12-2', '#2f9a4e', 4),
        // manger
        c(200, 252, 38, '#ffe9a8', 'opacity=".5"'), s('M160 292L184 248M240 292L216 248', '#6b4027', 8), form('M152 252H248L232 282H168Z', '#8a5630', 'M206 250H250V290H206Z'), p('M150 254Q160 238 176 246Q200 232 224 246Q240 238 250 254Z', '#f0c95a'), p('M182 250C190 238 232 238 238 252Z', C.white), c(180, 243, 12, C.skin), s('M175 243q2 2 4 0M182 243q2 2 4 0', C.ink, 1.6)]; } },

  { id: D + 'boxing-day', cue: 'Empty gift boxes', quiz: true,
    alt: 'A toppling tower of empty gift boxes with their lids off, ribbon spilling out, against a pale mint wall. A ginger cat sleeps in the bottom one.',
    look: 'No fighting: just the empty boxes piled up the day after Christmas, and a cat with the day off.',
    draw: () => { const open = (x, y, w, h, col, inside, rot) => at(x, y, 1, p(`M${-w / 2} ${-h}L${-w / 2 + 10} ${-h - 16}H${w / 2 - 10}L${w / 2} ${-h}Z`, inside), form(`M${-w / 2} 0V${-h}H${w / 2}V0Z`, col, `M${w * .2} ${-h - 9}H${w}V9H${w * .2}Z`), p(`M${-w / 2} ${-h}L${-w / 2 - 22} ${-h + 12} ${-w / 2 - 14} ${-h + 22} ${-w / 2} ${-h + 12}ZM${w / 2} ${-h}L${w / 2 + 22} ${-h + 10} ${w / 2 + 14} ${-h + 22} ${w / 2} ${-h + 12}Z`, mix(col, '#ffffff', .3)), { rot });
      return [box(0, 0, 400, 300, '#bfe6da'), range(8, i => box(i * 54, 0, 26, 240, '#cdeee3')), box(0, 240, 400, 60, '#e8c79a'), box(0, 236, 400, 8, C.white), e(200, 284, 170, 10, '#a97f55', 'opacity=".5"'),
        open(212, 122, 86, 58, '#d63a30', '#7a1520', -9), at(212, 122, 1, box(-9, -58, 16, 58, '#ffe08a'), { rot: -9 }),
        open(190, 196, 128, 76, '#2f7f86', '#163f4a', 5), at(190, 196, 1, box(-10, -76, 20, 76, C.white), { rot: 5 }),
        // bottom box with the cat
        p('M112 196L126 180H288L302 196Z', '#5a3420'), form('M124 200C120 176 152 164 186 170C226 160 280 168 288 200Z', '#e08a35', 'M120 186C180 196 240 190 300 176V210H120Z', '#7a3a10', .3), s('M206 170l4 12M224 168l4 12M242 169l3 12', '#a8561c', 5), c(154, 178, 22, '#f0a04c'), p('M136 168L134 146 152 158ZM158 157L172 146 173 168Z', '#f0a04c'), s('M142 180q4 4 8 0M158 180q4 4 8 0', C.ink, 2.6), p('M151 185h6l-3 4Z', '#b8455a'), s('M138 188l-14-2M138 192l-12 4M170 188l14-2M170 192l12 4', C.white, 1.8), s('M288 190C318 176 324 204 306 216', '#e08a35', 13),
        form('M112 284V196H302V284Z', '#c4965c', 'M232 190H310V290H232Z'), p('M112 196L82 212 92 226 112 212ZM302 196L334 210 326 226 302 212Z', '#e0b87e'), box(196, 196, 22, 88, '#d63a30'), 
        // lids and ribbon
        at(56, 262, 1, form('M-44 12V-8H44V12Z', '#7a3f94', 'M14-10H50V20H14Z'), box(-8, -8, 16, 20, C.goldLt), s('M0-8c-24-22-34 2 0 0c34 2 24-22 0 0', C.goldLt, 6), { rot: -8 }), at(356, 270, 1, form('M-36 12V-8H36V12Z', '#2f7f86', 'M10-10H50V20H10Z'), box(-8, -8, 16, 20, C.white), { rot: 14 }),
        s('M250 66C286 40 296 86 318 70C338 56 330 104 352 100C368 96 360 130 376 134', '#ffe08a', 7), s('M118 124C90 116 96 146 72 142C54 140 60 170 40 172', C.white, 7)]; } },

  { id: D + 'hogmanay', cue: 'Scotland, 31 December', quiz: true,
    alt: 'A giant piper in a purple and green kilt towers over a snowy town and a castle at night, blowing his pipes. Beside his boot stands a tiny decorated Christmas tree, no higher than his ankle.',
    look: 'In Scotland the giant party is Hogmanay, 31 December. Christmas looks tiny beside it.',
    draw: () => [K.sky('#3b2360', '#a0568f', { to: 270 }), K.rays(196, 120, 22, '#f0b6d8', { opacity: .16 }), c(196, 110, 96, '#c987b8', 'opacity=".35"'), p('M0 238L30 226 60 190H150L190 236 400 240V270H0Z', '#241640'), K.castle(98, 194, .62, '#241640', '#ffd76a'),
      range(5, i => K.house(262 + i * 29, 262, 26, 34 + (i % 2) * 10, '#352056', '#241640', '#ffd76a')), p('M0 262C100 248 300 254 400 256V300H0Z', '#e9e6f4'), e(200, 288, 90, 8, '#9a86bb'),
      // legs and kilt
      box(164, 216, 22, 62, C.white), box(212, 216, 22, 62, C.white), s('M164 222H186M212 222H234', '#c4302b', 5), p('M152 286C150 272 162 268 186 270V286ZM246 286C248 272 236 268 212 270V286Z', '#17171e'),
      form('M156 162H242L258 222H140Z', '#2f6b52', 'M210 160H260V226H216Z'), s('M168 162L158 222M186 162L182 222M204 162V222M222 162L228 222M150 182H248M145 204H253', '#b07ad0', 4), s('M177 162L170 222M213 162L217 222M148 193H251', '#f0c95a', 1.8), form('M184 176H212L216 204Q198 218 180 204Z', C.white, 'M200 170H220V220H200Z', '#6b7678', .3), s('M190 200V212M198 202V215M206 200V212', C.ink, 3),
      // jacket
      form('M200 92C170 94 156 104 154 128L156 168H244L246 128C244 104 230 94 200 92Z', '#1c2440', 'M206 90H250V170H210Z', '#000000', .4), p('M186 94L200 122 214 94Z', C.white), K.dots([[186, 134], [186, 150], [214, 134], [214, 150]], C.goldLt, 6), form('M158 106L178 96 250 166 238 172Z', '#2f6b52', 'M158 110L236 176H150Z'), 
      // pipes
      s('M246 112L292 38M238 106L268 24M230 102L244 18', '#3a2318', 7), s('M288 44L292 38M265 32L268 24M242 27L244 18', C.white, 9), form('M196 128C216 106 262 106 268 130C268 154 222 162 200 148Z', '#a3202c', 'M196 142C230 150 256 140 270 122V160H196Z'), s('M206 76L228 114', '#3a2318', 5), s('M200 144L176 178', '#3a2318', 7),
      F.arm([[164, 112], [150, 146], [176, 156]], '#28335a', { w: 21, k: .5, pose: 'grip' }), F.arm([[238, 116], [252, 150], [206, 160]], '#161d36', { w: 21, k: .5, pose: 'grip', cuff: C.white }),
      at(198, 62, .62, K.head({ hair: 'short', hairC: '#c4602a', beard: 'full', eyes: 'down' })), p('M170 48C166 28 226 22 230 44C222 38 180 38 170 48Z', '#1c2440'), s('M172 46Q200 36 228 44', '#c4302b', 5), c(200, 27, 6, '#c4302b'),
      // tiny Christmas tree
      p('M106 284V276H112V284ZM90 278L109 236 128 278Z', '#3f9a4e'), K.dots([[104, 262], [114, 270], [109, 252], [100, 273]], '#ffd34d', 5), F.star(109, 235, 7, '#ffd34d'),
      K.dots([[30, 40], [70, 90], [120, 30], [330, 60], [376, 110], [310, 130], [350, 190], [20, 150], [286, 200], [60, 290], [330, 286], [384, 30]], C.white, 6)] },

  { id: D + 'new-year', cue: '1 January, midnight', quiz: true,
    alt: 'A great clock tower at night, both hands pointing straight up, with fireworks bursting all round it. Below, someone in a paper party hat is fast asleep under a big quilt.',
    look: 'Fireworks at midnight on the 31st, then a sleepy day off on 1 January.',
    draw: () => [K.sky('#0d1a4a', '#2c4fa0', { to: 230 }), F.firework(66, 70, 52, '#ff7ab0'), F.firework(338, 60, 56, '#7ae0e8'), F.firework(306, 158, 34, '#ffd34d', 12), F.firework(92, 164, 36, '#8df09a', 12),
      form('M158 300V34L166 22 200-18 234 22 242 34V300Z', '#c99a4a', 'M212-20H250V300H212Z', '#4a2a10', .4), s('M158 164H242M158 32H242M176 170V240M200 170V240M224 170V240', '#8a5f22', 5), F.dial(200, 98, 58, 0, 0, { rim: '#8a5f22', face: '#fff6d8' }),
      // bed
      p('M36 300V214C36 184 88 176 120 196H300C330 176 370 188 370 214V300Z', '#6b3420'), form('M58 224C60 200 176 196 184 224L180 256H62Z', C.white, 'M120 250L190 220V260H110Z', '#8d9cc4', .4),
      at(122, 218, .5, K.head({ hair: 'short', hairC: '#7a4a2b', eyes: 'shut', neck: false }), p('M-28-34L-6-94 26-38Q0-30-28-34Z', '#e8408a'), s('M-20-54L18-52M-14-70L10-68', '#ffe08a', 6), c(-6, -96, 9, '#ffe08a'), { rot: -14 }),
      form('M0 300V262C30 236 90 240 130 246C200 232 330 226 400 258V300Z', '#f07a4a', 'M150 240C230 230 330 230 400 262V300H200C260 280 220 250 150 240Z', '#8a2a1a', .35), s('M20 254C70 236 330 226 392 258', C.white, 9), K.dots([[60, 270], [120, 276], [180, 264], [240, 276], [300, 264], [356, 280], [90, 292], [270, 294], [210, 292]], '#ffe08a', 11), s('M150 262q10-12 18 0t18 0t18 0M300 282q10-12 18 0t18 0t18 0', '#7ae0e8', 4)] },

  { id: D + 'shrove-tuesday', cue: 'Pancakes before Lent', quiz: true,
    alt: 'A golden pancake as big as a cartwheel flips high above a black frying pan in a sunny yellow kitchen. A milk bottle and cracked eggshells lie beside the pan, and the fridge stands open and bare.',
    look: 'Eggs, milk and fat all go into the pan: tomorrow the fast begins.',
    draw: () => [box(0, 0, 400, 300, '#ffd44a'), s(range(8, i => `M${i * 54 + 10} 0V230`).join('') + 'M0 54H400M0 108H400M0 162H400M0 216H400', '#f7c22e', 3), 
      // bare fridge
      form('M16 230V26Q16 16 26 16H112V230Z', '#eaf2f4', 'M100 0H120V240H100Z'), box(28, 30, 74, 190, '#a9d3e0'), s('M28 78H102M28 126H102M28 174H102', C.white, 5), p('M112 16L150 34V244L112 230Z', '#c9d8dd'), s('M42 122q6-10 12 0', '#7fb0c0', 2), 
      box(0, 230, 400, 70, '#2f7fb0'), box(0, 226, 400, 10, C.white), range(5, i => box(i * 88 + 10, 252, 66, 60, '#2a6d99')),
      // the pancake
      s('M176 196C166 168 166 140 176 116M330 196C342 168 342 140 332 116M202 180C196 166 196 150 200 138M306 180C312 166 312 150 308 138', '#fff3c0', 7),
      at(254, 78, 1, form('M-104-6C-96-38-40-46 10-40C64-36 108-20 104 6C98 32 30 40-26 34C-76 28-110 18-104-6Z', '#e9a63c', 'M-110 6C-60 32 60 34 110-6V50H-110Z', '#8a4a12', .5), p('M-90-6C-80-30-30-36 14-32C60-28 94-16 90 2C84 20 24 26-24 22C-66 18-96 10-90-6Z', '#f7cf74'), p('M-50-14C-36-24-10-20-14-10C-20 0-52 0-50-14ZM16-20C34-28 60-16 50-8C38 0 10-8 16-20ZM-6 8C10 0 40 4 34 12C24 20-10 18-6 8Z', '#d98f2c', 'opacity=".75"'), { rot: -12 }),
      // pan and arm
      e(254, 214, 88, 17, '#14181f'), p('M166 214C170 246 200 252 254 252C308 252 338 246 342 214C330 234 178 234 166 214Z', '#2b343d'), e(254, 213, 76, 11, '#3a444d'), p('M334 222L400 206V222L336 238Z', '#14181f'),
      at(384, 218, 1, form('M-4-20H40V22H-4Z', '#d63a30', 'M-10 6H50V30H-10Z'), at(-2, 0, .7, K.hand('fist'), { flip: true, rot: -12 })),
      // used up
      at(140, 226, .8, form('M-14 0V-52C-14-60-8-62-8-70V-84H8V-70C8-62 14-60 14-52V0Z', '#f3fbfd', 'M4-90H20V4H4Z', '#6aa3b8', .4), box(-10, -90, 20, 8, '#d63a30'), box(-14, -8, 28, 8, C.white), { rot: 0 }),
      p('M36 226C34 206 62 206 60 226L54 219 48 226 42 219Z', '#f6d9b8'), p('M66 208C68 228 94 226 90 208L84 214 78 208 72 214Z', '#e8bd92', 'transform="translate(0 2)"')] },

  { id: D + 'lent', cue: 'Ash cross, 40 days', quiz: true,
    alt: 'A calm face with closed eyes and a dark ash cross on the forehead, on a deep purple ground. Beside it five rows of eight grey stones lead to one bright painted egg.',
    look: 'The ash cross on Ash Wednesday, then 40 stones for 40 days, and Easter at the end.',
    draw: () => [box(0, 0, 400, 300, '#4b3166'), c(120, 130, 150, '#5b3f78'), c(120, 130, 110, '#6d5089'),
      form('M112 226C60 228 20 250 8 300H226C214 250 170 228 112 226Z', '#2e2438', 'M126 220H240V310H140Z', '#000000', .4), at(114, 134, 1.75, K.head({ hair: 'short', hairC: '#3a2822', eyes: 'shut', skin: C.skin2, dk: C.skin2Dk })),
      p('M107 70L120 68 121 82 135 81 134 92 121 93 122 112 108 113 109 94 95 95 94 84 108 83Z', '#26222b'), K.dots([[100, 108], [131, 104], [126, 72], [97, 78]], '#26222b', 3.5),
      K.repeat(range(40, i => [247 + (i % 8) * 18.8, 40 + (i >> 3) * 38, i % 3 ? 1.08 : .92]), form('M-7 3C-9-5-3-9 2-8C8-7 9 1 6 5C1 8-5 8-7 3Z', '#b9acc9', 'M0-10H10V10H-10L2 2Z', '#2e2438', .4)),
      at(356, 258, 1, c(0, 0, 36, '#ffe08a', 'opacity=".25"'), form('M0-30C16-30 24-4 24 6C24 20 14 28 0 28C-14 28-24 20-24 6C-24-4-16-30 0-30Z', '#ffd34d', 'M6-40H30V40H6Z', '#a8561c', .35), s('M-21-4L-12 4-3-4 5 4 13-4 21 4', '#e8408a', 5), s('M-19 17Q0 24 19 17', '#2f9a8e', 5))] },

  { id: D + 'easter', cue: 'Good Friday to Monday', quiz: true,
    alt: 'Seen from inside a dark stone cave: the round stone has been rolled away and a blazing sunrise pours in. Three crosses stand small on a far hill. White lilies grow at the mouth and folded cloth lies on the stone bench.',
    look: 'Dark Friday, bright Sunday: three crosses on the hill, then the tomb open and empty at sunrise.',
    draw: () => { const mouth = 'M104 262C84 180 108 66 200 48C292 58 330 150 312 262Z';
      return [box(0, 0, 400, 300, '#2e2a3c'), p('M0 0H400V40L330 24 260 40 180 18 100 44 40 30 0 60ZM0 120L50 140 70 200 40 260 0 280Z', '#3d3850'), p('M400 100L366 130 380 200 350 250 400 270Z', '#211d2e'),
        clip(mouth, K.sky('#ffb45c', '#fff0b8', { to: 230 }), c(208, 176, 62, '#fffbe0'), K.rays(208, 176, 24, '#fffbe0', { opacity: .55 }), p('M90 220C130 200 160 176 190 178C240 184 290 206 330 214V270H90Z', '#b8774a'), p('M90 240C160 222 250 226 330 236V270H90Z', '#8fae5a'), K.repeat([[152, 196, .8], [186, 182, 1.1], [222, 188, .8]], K.cross(0, 0, 44, '#5a3424'))),
        s('M104 262C84 180 108 66 200 48C292 58 330 150 312 262', '#ffd98a', 6, 'opacity=".6"'), p('M104 262H312L372 300H36Z', '#ffd98a', 'opacity=".6"'), p('M0 262H104L36 300H0ZM312 262H400V300H372Z', '#4a4560'),
        // the stone
        c(336, 190, 78, '#6a6478'), form('M336 112A78 78 0 1 0 336 268A78 78 0 1 0 336 112Z', '#8f879b', 'M350 100H420V280H300C360 250 380 180 350 100Z'), s('M292 160q12-24 34-28M300 232q14 14 34 16M330 180l22 14', '#5a546a', 4),
        // empty bench with folded cloth
        form('M0 236H92L104 252V276H0Z', '#6a6478', 'M0 256H110V280H0Z'), p('M10 236C14 220 60 220 70 236Z', C.white), p('M16 236C40 228 56 230 70 236V240H12Z', '#cfd0dc'),
        // lilies
        K.repeat([[86, 296, 1], [128, 300, .8], [298, 300, .9]], [s('M0 0V-54M0-24L-16-44M0-30L16-52', '#4f8a4a', 4), p('M0-20Q-14-22-22-10Q-8-6 0-12ZM0-14Q14-16 22-4Q8 0 0-6Z', '#4f8a4a'), ...[[0, -56], [-17, -46], [17, -54]].map(([x, y]) => at(x, y, 1, p('M0 6L-12-14-4-10 0-20 4-10 12-14Z', C.white), c(0, -9, 2.5, C.gold)))])]; } },

  { id: D + 'diwali', cue: 'Five days, Hindu and Sikh', quiz: true,
    alt: 'Seen from above: a floor pattern of coloured powder like a huge flower in pink, orange and yellow. Five clay lamps burn evenly round it, and the darkness is pushed back into the corners.',
    look: 'Five lamps on a rangoli for the five days of the Festival of Lights. Darkness loses.',
    draw: () => { const lamp = range(5, i => { const a = (i * 72 - 90) * Math.PI / 180; return [200 + 112 * Math.cos(a), 150 + 104 * Math.sin(a)]; }), ringOf = (n, r, d, fill) => K.repeat(range(n, i => [200, 150, 1, ` rotate(${i * 360 / n})`]), p(d.replaceAll('R', r), fill));
      return [box(0, 0, 400, 300, '#2a0f3a'), c(200, 150, 186, '#5a1450'), c(200, 150, 160, '#8c1a63'), c(200, 150, 138, '#c22a70'),
        ringOf(20, 0, 'M-15-116Q0-150 15-116Z', '#f7a53a'), c(200, 150, 118, '#fbe3c0'), c(200, 150, 111, '#d9336f'),
        ringOf(10, 0, 'M0-40C-34-62-26-96 0-108C26-96 34-62 0-40Z', '#f7b733'), ringOf(10, 0, 'M0-52C-18-66-14-84 0-94C14-84 18-66 0-52Z', '#e2562c'), c(200, 150, 54, '#fbe3c0'), c(200, 150, 48, '#2f9a8e'),
        ringOf(8, 0, 'M0-6C-18-20-14-36 0-44C14-36 18-20 0-6Z', '#fbe3c0'), ringOf(8, 0, 'M0-10C-9-20-7-28 0-34C7-28 9-20 0-10Z', '#d9336f'), c(200, 150, 10, '#f7b733'),
        K.repeat(lamp, [c(0, 0, 44, '#ffe08a', 'opacity=".45"'), c(0, 0, 31, '#7a2f16'), c(0, 0, 25, '#d97a35'), c(0, 0, 18, '#ffd76a'), F.flame(0, 13, 42, '#f0641e', '#fff3b8')]),
        K.dots([[30, 30], [66, 20], [20, 70], [370, 30], [334, 20], [380, 70], [30, 270], [66, 280], [20, 230], [370, 270], [334, 280], [380, 230]], '#f7b733', 8)]; } },

  { id: D + 'diwali-leicester', cue: 'The Leicester street party', quiz: true,
    alt: 'A row of brick shops at dusk strung from end to end with garlands of coloured lamps. A fox sits on the pavement in front beside a line of little oil lamps, its tail curled, gazing up at the lights.',
    look: 'Leicester lights: a whole street strung with lamps. The fox is Leicester’s own animal, and the football club’s nickname.',
    draw: () => [K.sky('#0f3f52', '#2f8a8a', { to: 160 }), F.firework(60, 40, 28, '#ffd34d', 12), F.firework(352, 36, 26, '#ff8ab8', 12),
      [[0, 78, '#a8452f'], [100, 60, '#8a3a34'], [200, 84, '#b5573a'], [300, 66, '#96402f']].map(([x, y, col], i) => [box(x, y, 100, 200 - y, col), p(`M${x} ${y}H${x + 100}V${y - 8}H${x}Z`, '#4a2028'), i % 2 ? p(`M${x + 20} ${y - 8}L${x + 50} ${y - 34} ${x + 80} ${y - 8}Z`, col) : box(x + 66, y - 26, 16, 20, '#4a2028'), box(x + 6, 158, 88, 12, ['#d9336f', '#f7a53a', '#2f9a8e', '#7a4f9a'][i])]),
      K.repeat([[18, 104], [60, 104], [118, 96], [160, 96], [218, 106], [260, 106], [318, 98], [360, 98]], [box(0, 0, 24, 36, '#4a2028'), box(3, 3, 18, 30, '#ffd97a'), box(11, 3, 2, 30, '#4a2028')]), K.repeat([[8, 172], [108, 172], [208, 172], [308, 172]], [box(0, 0, 54, 40, '#ffe6a0'), box(60, 0, 24, 48, '#4a2028')]),
      box(0, 214, 400, 86, '#3b4a5c'), box(0, 210, 400, 10, '#6b7b8a'), p('M0 262H400V300H0Z', '#2d3a4a'),
      // strings of lights
      s('M0 60Q100 120 200 62 300 120 400 60M0 104Q66 168 134 108 200 168 268 108 334 168 400 104', '#1d2f38', 2.5),
      ...['#ffd34d', '#ff7ab0', '#7ae0e8', '#ffa04a'].map((col, k) => K.dots([...range(18, i => { const x = 11 + i * 22.200, u = (x % 200) / 200; return [x, 64 + 112 * u * (1 - u) * 1, i]; }), ...range(18, i => { const x = 11 + i * 22.200, u = (x % 133.500) / 133.500; return [x, 110 + 122 * u * (1 - u), i + 1]; })].filter(q => q[2] % 4 === k), col, 13)),
      // lamps on the pavement
      K.repeat([[30, 252, .72], [80, 252, .72], [130, 252, .72], [360, 252, .72]], F.diya(0, 0, 1)),
      // the fox
      e(248, 290, 84, 8, '#17202b'), form('M276 284C330 288 356 256 340 222C332 206 316 214 318 228C318 246 300 254 276 250Z', '#e0762b', 'M270 270C320 280 346 250 338 214H360V300H270Z', '#7a3010', .35), p('M340 222C332 206 316 214 318 228C320 232 334 238 342 232Z', C.white),
      form('M214 176C202 206 208 246 214 286H284C300 262 290 224 262 204C250 194 246 184 248 172Z', '#e0762b', 'M244 170H310V300H262C274 260 262 220 244 200Z', '#7a3010', .35), p('M214 180C204 206 210 232 222 246C236 226 240 202 238 186Z', C.white), p('M212 246L218 286H232L232 240ZM240 250L238 286H252L256 252Z', '#c45f1f'), p('M206 280H233V290H206ZM236 280H256V290H234Z', '#2b1c1a'),
      at(230, 150, 1, p('M4-28L20-64 36-20Z', '#c45f1f'), p('M12-28L21-52 30-20Z', '#2b1c1a'), form('M-46-22C-34-40 10-42 30-20C36 2 22 26 4 32C-10 30-18 14-46-10Z', '#e0762b', 'M10-40H40V40H0C20 20 22-10 10-40Z', '#7a3010', .35), p('M-46-10C-22 6-14 26 4 32C16 26 18 14 10 8C-6 6-24-4-44-20Z', C.white), p('M-14-28L-14-64 10-32Z', '#e0762b'), p('M-9-32L-10-52 3-34Z', '#2b1c1a'), c(-47, -16, 5.500, C.ink), c(-10, -12, 4, C.ink), c(-11, -13.500, 1.300, C.white), { rot: 14 })] },

  { id: D + 'hanukkah', cue: 'Eight candles, Jewish', quiz: true,
    alt: 'A gold candlestick with curved arms stands on a windowsill against a deep blue night with snow. Eight candles burn level, four each side, and a ninth in the middle stands higher. A small clay oil jug and a spinning top sit beside it.',
    look: 'Eight candles for eight days. The taller one in the middle only lights the others.',
    draw: () => [box(0, 0, 400, 300, '#123a7a'), K.sky('#0f2f6b', '#3a78c0', { to: 236 }), K.rays(200, 90, 20, '#a8d4f5', { opacity: .12 }), p('M0 236V210L60 196 110 214 170 200 240 214 300 194 360 212 400 200V240H0Z', '#8fb8dd'), K.dots([[20, 30], [60, 130], [30, 176], [110, 40], [370, 30], [380, 140], [300, 24], [340, 180], [14, 96], [386, 84], [150, 20], [250, 26]], C.white, 6),
      box(0, 236, 400, 64, '#e6dcc4'), box(0, 232, 400, 10, C.white), p('M0 262H400V268H0Z', '#c7b994'),
      range(4, i => c(200 - 136 + i * 34, 82, 26, '#ffe08a', 'opacity=".22"') + c(200 + 34 + i * 34, 82, 26, '#ffe08a', 'opacity=".22"')), c(200, 52, 40, '#ffe08a', 'opacity=".25"'),
      // arms
      s(range(4, i => { const r = 34 * (i + 1); return `M${200 - r} 138A${r} ${r * .72} 0 0 0 ${200 + r} 138`; }).join(''), '#b5731f', 13), s(range(4, i => { const r = 34 * (i + 1); return `M${200 - r} 136A${r} ${r * .72} 0 0 0 ${200 + r} 136`; }).join(''), C.gold, 9),
      form('M194 108H206V250H194Z', C.gold, 'M201 100H210V260H201Z', C.goldDk, .7), c(200, 162, 9, C.goldLt), c(200, 188, 9, C.goldLt), c(200, 212, 9, C.goldLt), c(200, 236, 10, C.goldLt), form('M150 276C156 256 184 254 194 244H206C216 254 244 256 250 276Z', C.gold, 'M206 240H260V280H212Z', C.goldDk, .7),
      K.repeat([64, 98, 132, 166, 234, 268, 302, 336].map(x => [x, 140]), [p('M-11 0L-8-9H8L11 0Z', C.goldLt), form('M-5.500-8V-42H5.500V-8Z', C.white, 'M1-50H8V0H1Z', '#5a86b8', .5), F.flame(0, -44, 25)]), p('M187 110L191 100H209L213 110Z', C.goldLt), form('M193.500 101V62H206.500V101Z', '#7ab0e0', 'M201 60H210V102H201Z', '#123a7a', .4), F.flame(200, 60, 34),
      // jug and dreidel
      form('M300 286C286 268 296 250 308 246V234H326V246C340 250 348 268 336 286Z', '#b4632f', 'M318 230H350V290H322Z'), s('M328 240C346 238 350 256 340 264', '#b4632f', 6), s('M298 266Q318 274 340 266', '#f0cf9a', 4), at(84, 280, 1, form('M-15-32H15V-10L0 8-15-10Z', '#2f7fb0', 'M3-40H20V10H3Z'), box(-3, -46, 6, 14, C.goldLt), s('M-15-10H15', C.white, 3), { rot: 18 })] },

  { id: D + 'vaisakhi', cue: 'Sikhs, 14 April', quiz: true,
    alt: 'A bearded man in a bright orange turban beats a big barrel drum slung from his neck, one stick high. Behind him, in spring sunshine, five people in orange robes walk in procession under a tall orange flag with a blue emblem of swords and a ring.',
    look: 'Orange turbans and drums in April sunshine. The five in front of the parade stand for the first five of the Khalsa.',
    draw: () => [K.sky('#56bfe0', '#d8f1ee', { to: 220 }), c(60, 50, 30, '#ffe48a'), K.rays(60, 50, 16, '#ffe48a', { opacity: .4, r: 130 }), p('M0 210C100 190 300 200 400 192V300H0Z', '#e9c24a'), s(range(22, i => `M${6 + i * 19} 222v-22`).join(''), '#c99a2a', 4), box(0, 236, 400, 64, '#b9c2c4'), box(0, 232, 400, 6, C.white),
      // flag of the parade
      s('M330 240V6', '#e07a1f', 8), p('M334 14L398 20 384 60 398 104 334 118Z', '#f08a1d'), p('M330 0l7 14h-14Z', C.stone),
      at(362, 66, .72, c(0, 0, 18, 'none', 'stroke="#1f3f8a" stroke-width="5"'), p('M0-44C6-34 5-24 4-14V26L0 34-4 26V-14C-5-24-6-34 0-44Z', '#1f3f8a'), p('M-14-34C-40-14-36 20-6 34L4 40 8 34-4 28C-28 14-28-12-14-34ZM14-34C40-14 36 20 6 34L-4 40-8 34 4 28C28 14 28-12 14-34Z', '#1f3f8a')),
      K.repeat([[26, 252], [70, 252], [262, 252], [306, 252], [350, 252]], [K.person(0, 0, 92, { dress: 'coat', c: '#f08a1d', c2: '#2b55a8', legs: C.white, skin: C.skin2, hair: '#2b1d1a', arms: [[[-9, -72], [-14, -56], [-6, -46]], [[9, -72], [14, -56], [6, -46]]] }), p('M-8.500-82C-13-103 13-103 8.500-82Q0-92-8.500-82Z', '#2b55a8')]),
      e(168, 290, 84, 9, '#7d8a8f'),
      // drummer
      p('M136 236H164L162 286H140ZM176 236H204L202 286H180Z', C.white), p('M130 292C130 280 142 278 163 280V292ZM212 292C212 280 200 278 179 280V292Z', '#7a4a2b'),
      form('M168 118C138 120 124 132 122 156L118 252C150 262 194 262 222 252L216 156C214 132 200 120 168 118Z', '#2b55a8', 'M176 110H230V270H186Z', '#0e2350', .4), p('M122 224L219 224 220 238H121Z', '#f7c23a'), s('M156 120L168 142 182 120', '#f7c23a', 5),
      F.arm([[204, 138], [246, 118], [250, 80]], '#3b6bc4', { w: 26, k: .66, pose: 'grip', skin: C.skin2, dk: C.skin2Dk }), 
      s('M138 126L206 170', C.white, 8), at(166, 192, 1, form('M-50-34C-20-44 20-44 50-34V34C20 44-20 44-50 34Z', '#c4412b', 'M-60 8Q0 18 60 8V50H-60Z', '#4a0f0a', .4), s('M-46-32L-28 38-10-40 8 40 26-39 46 33', '#ffe08a', 3.500), e(-52, 0, 15, 37, C.goldDk), e(-54, 0, 11, 31, '#fbe9c8'), e(52, 0, 9, 36, C.goldDk), { rot: 8 }),
      F.arm([[134, 142], [92, 160], [74, 176]], '#3b6bc4', { w: 26, k: .62, pose: 'grip', skin: C.skin2, dk: C.skin2Dk }), s('M58 178C70 196 90 206 108 196', '#8a5630', 6), s('M250 66L282 34M250 66l-10 10', '#8a5630', 6),
      at(168, 80, .82, K.head({ hair: 'none', hairC: '#2b1d1a', beard: 'full', skin: C.skin2, dk: C.skin2Dk })), form('M138 70C122 34 142 10 170 10C198 10 216 34 200 70C190 50 178 44 170 42C160 44 148 50 138 70Z', '#f08a1d', 'M176 0H220V80H190C196 50 188 20 176 0Z', '#8a3a0a', .4), s('M159 101Q168 108 177 101', '#ffffff', 4), s('M136 52C146 34 160 28 171 40M200 54C192 38 182 32 171 40M142 34C156 20 180 18 196 34M152 20Q170 10 188 20', '#ffb45c', 4)] },

  { id: D + 'eid-fitr', cue: 'Ramadan is finished', quiz: true,
    alt: 'A golden new moon fills a deep green night above domes and minarets. In front, hands of different people reach in from both sides to a table full of food: dates, pastries, rice, fruit and a steaming teapot.',
    look: 'Fitr: finished fasting. The new moon appears and the food comes out.',
    draw: () => [K.sky('#063d33', '#1c7a5c', { to: 200 }), F.crescent(206, 84, 76, '#ffd76a', -28), F.star(238, 74, 15, '#fff3c4'), K.dots([[30, 30], [70, 70], [120, 24], [310, 30], [356, 80], [386, 30], [96, 110], [300, 116]], '#c9ecd0', 4.500),
      p('M0 200V150H18V118L24 104 30 118V150H56C56 122 78 110 90 98C102 110 124 122 124 150H140V200ZM400 200V160H386V128L380 114 374 128V160H350C350 136 334 126 322 114C310 126 294 136 294 160H276V200Z', '#04291f'), K.dots([[24, 134], [90, 134], [322, 146], [380, 144]], '#ffd76a', 8),
      p('M36 186H364L400 256V300H0V256Z', '#f6ead0'), p('M36 186H364L368 194H32Z', '#c9b88e'), s('M8 262H392', '#d9336f', 5, 'stroke-dasharray="0.1 14"'), s('M0 276H400', '#2f9a6a', 6),
      // dishes
      e(200, 232, 62, 25, '#b5731f'), e(200, 228, 62, 24, '#ffe08a'), form('M148 224C160 196 184 188 200 188C218 188 242 196 252 224C230 236 170 236 148 224Z', '#fff6dc', 'M206 180H260V240H212Z', '#c98a2a', .35), K.dots([[176, 210], [196, 200], [214, 214], [230, 216], [186, 222], [206, 226], [222, 202]], '#d9732a', 8), K.dots([[188, 208], [208, 206], [168, 220], [226, 224]], '#4f8a3c', 6),
      e(98, 218, 36, 13, '#2f7fb0'), e(98, 215, 36, 12, '#a8dcf0'), K.dots([[78, 212], [92, 208], [106, 212], [118, 214], [86, 218], [102, 220]], '#5a2618', 13), K.dots([[76, 209], [90, 205], [104, 209]], '#a8563a', 4),
      e(306, 218, 38, 13, '#8a2f63'), e(306, 215, 38, 12, '#f0b6d8'), p('M276 218L288 194 302 218ZM296 220L310 192 324 220ZM314 218L326 198 338 218Z', '#e09a3a'), p('M288 194L302 218H292ZM310 192L324 220H314ZM326 198L338 218H330Z', '#a8601f'),
      form('M126 288C116 262 130 254 148 254C166 254 178 262 170 288Z', '#d9a63a', 'M150 250H180V290H156Z', '#7a4a10', .5), s('M170 268L186 256', '#d9a63a', 7), s('M126 262C108 258 110 284 124 282', '#d9a63a', 5), c(148, 251, 5, '#7a4a10'),
      c(250, 272, 13, '#e0402f'), c(268, 276, 13, '#f08a24'), c(258, 262, 13, '#8fbf3a'),
      F.arm([[-6, 264], [36, 246], [60, 234]], '#d9336f', { w: 28, k: .72, pose: 'open', cuff: C.goldLt, skin: C.skin2, dk: C.skin2Dk }), F.arm([[406, 270], [372, 252], [350, 238]], '#2f7fb0', { w: 28, k: .72, pose: 'open', cuff: C.white, skin: C.skin3, dk: C.skin3Dk }), F.arm([[330, 310], [300, 286], [290, 272]], '#7a4f9a', { w: 26, k: .66, pose: 'open', cuff: C.goldLt }), F.arm([[60, 310], [84, 288], [98, 262]], '#f7a53a', { w: 24, k: .6, pose: 'open', skin: C.skin2, dk: C.skin2Dk })] },

  { id: D + 'eid-adha', cue: 'Ibrahim, a sheep instead', quiz: true,
    alt: 'A big ram with curling horns stands calmly on a flat stone on a sunlit desert hill. A small pair of sandals has been left at the stone, and a child’s footprints lead safely away. A half-full moon hangs in the terracotta sky.',
    look: 'A ram stands on the stone in the son’s place; the boy’s footprints lead safely away. Adha: Animal and Abraham.',
    draw: () => [K.sky('#d9653b', '#f8cd8a', { to: 230 }), c(330, 62, 30, '#fff3d6'), p('M330 32A30 30 0 0 0 330 92A46 46 0 0 1 330 32Z', '#e08a58'), K.rays(170, 120, 20, '#ffe9b8', { opacity: .3 }), c(170, 122, 104, '#ffe2a0', 'opacity=".55"'),
      p('M0 220L70 170 130 206 210 180 300 214 400 160V300H0Z', '#b5533a'), p('M0 240C100 214 220 232 400 210V300H0Z', '#e2a45c'), p('M400 210V300H220C240 262 320 226 400 210Z', '#c98242'),
      form('M58 224H278L296 244 288 276H48L42 242Z', '#a39a90', 'M42 244H296V280H40Z'), p('M58 224H278L296 244H42Z', '#cfc7ba'), s('M110 246l10 28M214 246l-8 26', '#7a7068', 3),
      F.sheep(172, 236, 1.42, { horns: true, wool: '#fbf4e2' }),
      // sandals and footprints
      [[312, 278], [330, 282]].map(([x, y]) => at(x, y, 1, e(0, 0, 7, 13, '#6b3a20'), s('M-6-2L0-9 6-2', '#f0c95a', 3), { rot: -20 })), K.repeat([[346, 262, 1, ' rotate(40)'], [356, 254, 1, ' rotate(40) scale(-1 1)'], [364, 240, .85, ' rotate(36)'], [374, 233, .85, ' rotate(36) scale(-1 1)'], [380, 220, .7, ' rotate(30)'], [390, 214, .7, ' rotate(30) scale(-1 1)']], [p('M-3 7C-6 2-5-6 0-7C5-6 4 0 3 3C3 8-2 10-3 7Z', '#8a4a20'), K.dots([[-3, -10], [0.500, -11], [4, -9]], '#8a4a20', 2.600)])] },

  { id: D + 'valentines', cue: '14 February, no name', quiz: true,
    alt: 'A pink envelope sealed with an enormous red heart has just dropped through the letterbox of a pink front door on to the mat. Through the frosted glass, a mysterious figure in a hat holds up a red rose.',
    look: 'A card on the mat, and only a shadow at the door: who sent it?',
    draw: () => [box(0, 0, 400, 300, '#f7a8bd'), range(7, i => range(4, k => p(`M${30 + i * 60 + (k % 2) * 30} ${40 + k * 62}c-14-12-10-22-4-22q4 0 4 5 0-5 4-5c6 0 10 10-4 22Z`, '#f3bccb'))),
      box(88, 0, 224, 244, '#7d1840'), box(100, 0, 200, 240, '#d93a6e'), box(200, 0, 100, 240, '#c42e60'),
      // glass with the figure
      box(118, 10, 164, 118, '#7d1840'), clip('M124 16H276V122H124Z', box(120, 10, 160, 120, '#ffe3c4'), c(200, 70, 70, '#ffc9a0'), p('M178 130C176 96 192 86 210 84C232 86 246 98 246 130Z', '#6b4468'), e(212, 66, 15, 18, '#6b4468'), p('M184 56Q212 46 240 56Q212 62 184 56ZM196 54C194 32 230 32 228 54Z', '#6b4468'), s('M184 104L164 112 152 92', '#6b4468', 12), s('M152 92L146 62', '#4a7a5a', 4), c(146, 54, 11, '#d22a4a'), range(8, i => box(124 + i * 20, 10, 9, 120, C.white, 'opacity=".22"'))), s('M200 16V122', '#7d1840', 5),
      box(150, 146, 100, 22, C.goldDk), box(156, 151, 88, 12, '#3a0c20'), c(284, 186, 8, C.gold), 
      s('M164 176l-6 14M200 178v14M236 176l6 14', C.white, 5),
      box(0, 240, 400, 60, '#9a6040'), box(0, 236, 400, 6, '#fbdfe4'), p('M66 250H334L366 296H34Z', '#6b4a35'), s('M60 262l-8-3M50 276l-8-3M340 262l8-3M350 276l8-3', '#c99a62', 4),
      // the envelope
      at(200, 240, 1, form('M-92-44H92V46H-92Z', '#fff0f0', 'M10-50H100V50H-20Z', '#c9527a', .22), s('M-92-44L0 20 92-44M-92 46L-22 4M92 46L22 4', '#e89ab0', 4), form('M0 40C-54 6-48-34-24-34C-10-34 0-24 0-14C0-24 10-34 24-34C48-34 54 6 0 40Z', '#d8203e', 'M8-40H60V44H-6C22 14 26-10 8-40Z', '#5a0a1c', .35), p('M-30-22C-36-14-34-4-30 2C-28-8-26-16-20-24Z', '#ff8a9a'), { rot: -6 })] },

  { id: D + 'april-fools', cue: 'Jokes until midday', quiz: true,
    alt: 'A grinning jester in a three-pointed hat with bells holds a finger to his lips. Behind his head is a huge clock with both hands pointing straight up, and a pink rubber cushion dangles from his other hand. A big sun shines on lime green.',
    look: 'The clock behind the joker says twelve noon: jokes over, put the whoopee cushion away.',
    draw: () => [box(0, 0, 400, 300, '#b8d93a'), K.rays(200, 128, 26, '#dcf07a', { opacity: .8 }), F.dial(200, 128, 124, 0, 0, { rim: '#e0601f', face: '#fffbe8' }),
      F.bust(200, 214, 1, { c: '#7a3f94', down: 100, h: { hair: 'none', hairC: '#a8482a', lips: '#c4302b' }, collar: null, front: [p('M0-6H-15C-26 6-56 6-62 34L-66 110H0Z', '#e0a72f'), K.dots([[-34, 50], [-34, 84]], '#7a3f94', 12), K.dots([[34, 50], [34, 84]], '#ffd34d', 12)] }),
      // cap
      form('M166 156C160 110 120 96 92 132C84 100 124 62 170 86C176 56 190 30 176 6C214 18 226 56 228 86C276 62 316 100 308 134C280 96 240 110 234 156C222 128 178 128 166 156Z', '#d8315b', 'M200 0H330V170H200Z', '#7a3f94', 1), p('M200 134C214 134 228 142 234 156C240 110 280 96 308 134C316 100 276 62 228 86C226 56 214 18 176 6C196 40 200 80 200 134Z', '#2f9a8e'), K.dots([[92, 138], [174, 6], [308, 140]], '#ffd34d', 20), K.dots([[92, 142], [174, 10], [308, 144]], '#8a5a10', 5),
      p('M140 226L162 212 178 226 200 212 222 226 238 212 260 226 250 250 232 236 218 256 200 238 182 256 168 236 150 250Z', '#fffbe8'), K.dots([[150, 252], [182, 260], [218, 260], [250, 252]], '#ffd34d', 11),
      s('M186 180Q200 194 214 178', '#c4302b', 4.500), K.dots([[176, 172], [224, 172]], '#f08a7a', 11),
      F.arm([[262, 252], [286, 262], [240, 222]], '#7a3f94', { w: 26, k: .1, pose: 'fist', cuff: '#ffd34d' }), at(232, 214, .66, K.hand('fist'), { flip: true, rot: 34 }), s('M213 204L203 184', C.skin, 8.500),
      // whoopee cushion
      F.arm([[136, 258], [104, 278], [84, 262]], '#e0a72f', { w: 26, k: .6, pose: 'grip', cuff: '#7a3f94' }), form('M56 252C20 246 4 214 20 190C38 168 80 170 92 196C100 218 86 246 66 252L70 268H52Z', '#e8608a', 'M64 160H110V280H60C86 240 90 200 64 160Z', '#7a1540', .4), s('M34 206q6-14 20-14', '#ffc0d0', 5)] },

  { id: D + 'mothers-day', cue: 'Three weeks before Easter', quiz: true,
    alt: 'An elderly mother in a long black dress and white lace cap sits in profile against a grey wall, feet on a stool, like a famous painting. A small girl holds up a huge bunch of yellow and purple spring flowers. On the wall hangs a picture of three suns in a row and then a painted egg.',
    look: 'Whistler’s famous painting of his mother, with flowers at last. In the frame: three Sundays, then the Easter egg.',
    draw: () => [box(0, 0, 400, 300, '#a9b0b3'), box(0, 238, 400, 62, '#8a7f74'), box(0, 232, 400, 8, '#2b2a30'), box(0, 0, 58, 240, '#24242c'), K.dots(range(24, i => [10 + (i % 3) * 18 + (i % 2) * 4, 14 + (i / 3 | 0) * 28]), '#7a86a0', 6),
      // the picture on the wall
      box(84, 26, 168, 70, '#1d1c22'), box(92, 34, 152, 54, '#fbf6ea'), K.repeat([[114, 61], [148, 61], [182, 61]], [c(0, 0, 9, '#f0a72a'), K.rays(0, 0, 9, '#f0a72a', { r: 15, opacity: 1 })]), form('M220 40C232 40 236 58 236 66C236 78 228 83 220 83C212 83 204 78 204 66C204 58 208 40 220 40Z', '#b98ad0', 'M224 36H240V90H222Z'), s('M206 60L213 66 220 60 227 66 234 60', '#ffe08a', 4),
      // chair and mother, facing left
      s('M352 150V288M300 214V288M352 214H290', '#4a3020', 8), 
      form('M306 120C282 124 274 146 272 186L214 206C196 214 188 240 172 270C188 284 330 286 352 276L350 176C350 140 334 118 306 120Z', '#1c1b22', 'M310 110H370V290H250C300 250 330 200 310 110Z', '#000000', .5), s('M270 200C240 210 222 232 214 268M300 206C280 226 268 250 262 276', '#3d3b47', 3),
      form('M150 270H196V282H150Z', '#6b4a35', 'M176 260H200V290H176Z'), s('M156 284V292M190 284V292', '#4a3020', 5), p('M160 270C158 258 176 256 188 262V270Z', '#0f0e14'),
      p('M284 124C296 116 322 116 332 128L326 146C312 136 298 138 290 148Z', C.white), s('M318 146L306 184 262 192', '#2b2a33', 20), s('M268 192L256 193', C.white, 17), at(252, 193, .56, K.hand('open'), { flip: true, rot: -6 }), 
      at(306, 88, .72, K.profile({}), { flip: true }), p('M310 126C320 120 332 122 338 132L346 150H306Z', '#1c1b22'), p('M282 66C288 48 322 46 332 62C342 78 338 102 330 116L320 140 312 110C318 96 308 80 296 74Z', C.white), p('M314 58C332 60 338 84 330 116L320 140 314 112C322 96 320 76 314 58Z', '#d5dade'),
      // the child and the flowers
      K.person(112, 288, 116, { dress: 'gown', c: '#e8839f', c2: C.white, hair: '#b5682f', long: true, arms: [[[8, -72], [24, -66], [40, -74]]] }), 
      s('M160 206L176 158M160 206L198 170M160 206L156 150', '#4f8a4a', 6), p('M150 196H172L166 220H156Z', C.white), K.repeat([[152, 146, .3], [180, 140, .34], [204, 164, .3], [172, 170, .28]], F.daffodil(0, 0, 1)), K.repeat([[166, 126], [194, 146], [140, 164], [186, 184], [158, 182], [214, 142]], [K.dots(range(5, i => [6 * Math.cos(i * 1.257), 6 * Math.sin(i * 1.257)]), '#7a4fb0', 8), c(0, 0, 2.500, C.goldLt)])] },

  { id: D + 'fathers-day', cue: 'Third Sunday in June', quiz: true,
    alt: 'A dad in a red checked shirt carries a laughing child on his shoulders in a summer meadow. Three suns cross the blue sky in a row: two small and pale, and the third huge and blazing behind the child. Strawberries grow at the edge.',
    look: 'Two Sundays go by, and the third sun of June is Dad’s.',
    draw: () => [K.sky('#3fa0dc', '#bfe8f2', { to: 220 }), K.rays(262, 96, 20, '#ffe48a', { opacity: .55, r: 170 }), c(262, 96, 84, '#ffd34d'), c(262, 96, 72, '#ffe48a'), K.repeat([[42, 66], [118, 50]], [c(0, 0, 25, '#e2f3ee'), K.rays(0, 0, 12, '#e2f3ee', { r: 38, opacity: 1 })]),
      K.oak(40, 226, .8, '#4f9a4c'), K.oak(378, 224, .7, '#4f9a4c'), p('M0 216C100 196 300 206 400 214V300H0Z', '#6fbf4a'), p('M0 262C120 246 280 256 400 250V300H0Z', '#4a9a3c'),
      // child
      s('M238 118C222 134 224 164 232 186M286 118C302 134 300 164 292 186', '#2f5f9a', 21), s('M232 186L233 198M292 186L291 198', C.white, 15), 
      form('M262 74C240 76 234 90 236 128H288C290 90 284 76 262 74Z', '#f08a24', 'M266 70H300V140H270Z', '#8a3a0a', .35), s('M242 86L214 62 206 36M282 86L310 62 318 36', '#f08a24', 15), at(206, 34, .42, K.hand('open'), { rot: -100, flip: false }), at(318, 34, .42, K.hand('open'), { rot: 100, flip: true }), at(262, 48, .52, K.head({ hair: 'bob', hairC: '#7a4a2b', lips: '#c4302b' })), s('M255 61Q262 69 269 61', '#c4302b', 4),
      // dad
      form('M262 180C214 182 194 200 190 232L184 310H340L334 232C330 200 310 182 262 180Z', '#c9382f', 'M270 170H350V310H280Z'), s('M212 196V300M238 190V300M286 190V300M312 196V300M192 226H332M188 254H336M186 282H338', '#7d1a1a', 3.500), p('M242 182L262 206 282 182 292 194 270 216 262 206 254 216 232 194Z', '#e8584a'),
      s('M200 220L176 250 214 214', '#c9382f', 26), s('M324 220L348 250 310 214', '#a02a26', 26), s('M196 232L222 206', C.skin, 17), s('M328 232L302 206', C.skinDk, 17), at(222, 206, .62, K.hand('fist'), { rot: -36 }), at(302, 206, .62, K.hand('fist'), { flip: true, rot: 36 }),
      at(262, 146, .84, K.head({ hair: 'short', hairC: '#4a2e20', beard: 'full' })), s('M252 164Q262 172 272 164', '#fff', 4),
      // strawberries
      p('M0 300V270C30 250 70 262 96 280L104 300Z', '#2f7a34'), K.repeat([[24, 276], [52, 284, 1.1], [80, 290, .9], [8, 292, .9]], [p('M0 12C-12 4-12-8 0-9C12-8 12 4 0 12Z', '#e0282e'), p('M-8-8L0-14 8-8 0-5Z', '#8fd06a'), K.dots([[-4, -2], [4, -2], [0, 4]], '#ffe08a', 2.200)])] },

  { id: D + 'halloween', cue: '31 October, winter begins', quiz: true,
    alt: 'A giant glowing carved pumpkin grins in the foreground. Behind it, a child dressed as a ghost in a white sheet holds out a sweet bucket at the doorstep. Bare trees, bats and the first snowflakes fill an orange dusk.',
    look: 'Winter knocks at the door dressed as a ghost, asking for sweets.',
    draw: () => [K.sky('#c94a1d', '#f7a53a', { to: 240 }), c(300, 74, 48, '#ffe3a0'), s('M42 260C46 180 30 130 54 60M46 170L10 110M46 150L90 96M52 100L30 60M90 96L96 70M10 110L4 84M380 260C372 190 388 150 372 80M376 170L346 120M378 140L398 100M346 120L344 96', '#3b1c2b', 9),
      K.repeat([[318, 60, 1], [250, 74, .6], [196, 34, .8]], p('M0 4C-6-2-10-6-12-2C-22-14-34-10-40 0C-30-2-26 4-22 10C-16 4-8 8 0 14C8 8 16 4 22 10C26 4 30-2 40 0C34-10 22-14 12-2C10-6 6-2 0 4Z', '#3b1c2b')), 
      ...[[130, 60, 12], [170, 110, 9], [366, 40, 11], [240, 24, 8], [24, 34, 9], [350, 170, 9], [104, 28, 7], [196, 116, 7]].map((q, i, a) => i ? '' : K.repeat(a.map(([x, y, r]) => [x, y, r / 10]), F.flake(0, 0, 10, C.white, 2.200))),
      p('M0 236C100 222 300 230 400 226V300H0Z', '#5a2438'), p('M0 262H400V300H0Z', '#3b1828'),
      // ghost
      form('M264 104C232 104 224 134 222 168C216 200 204 226 196 258L216 250 228 266 246 252 262 268 280 252 296 266 312 250 334 260C326 226 312 200 306 168C304 134 296 104 264 104Z', '#f4f6fa', 'M272 96H350V280H282C292 230 290 160 272 96Z', '#5a5a8a', .4), e(252, 146, 7, 10, '#2b1c2b'), e(276, 146, 7, 10, '#2b1c2b'), e(264, 172, 5.500, 7.500, '#2b1c2b'), p('M236 264H258V276H232ZM270 264H292L296 276H270Z', '#c4302b'),
      s('M298 178L334 196', '#f4f6fa', 26), s('M330 202Q346 184 362 202', C.ink, 4), form('M326 202H366L360 238H332Z', '#7a4fb0', 'M348 200H370V240H350Z'), K.dots([[334, 198], [346, 195], [358, 198]], '#ff7ab0', 11), K.dots([[340, 192], [353, 191]], '#8df09a', 10),
      // pumpkin
      e(118, 286, 104, 11, '#1f0c18'), s('M118 170C116 154 122 146 134 142', '#4f7a3c', 13), e(56, 226, 42, 54, '#c4561a'), e(180, 226, 42, 54, '#a8440f'), e(84, 224, 46, 60, '#e0701f'), e(152, 224, 46, 60, '#c95f18'), e(118, 224, 44, 63, '#f08a2a'),
      p('M62 212L84 178 104 212ZM132 212L152 178 174 212ZM108 228L118 212 128 228ZM46 232L66 238 74 230 84 243 108 246 114 236 124 236 130 246 152 243 162 230 170 238 190 232C182 262 152 274 118 274C84 274 54 262 46 232Z', '#ffe36b'), p('M70 208L84 186 88 208ZM140 208L152 186 156 208Z', '#fffbd0')] },

  { id: D + 'bonfire-night', cue: 'Gunpowder plot, 1605', quiz: true,
    alt: 'A picture cut in two. Above, fireworks burst over the towers of Parliament and a bonfire blazes. Below, in the dark cellar, a man in a tall hat and cloak creeps with a lantern past a row of unlit gunpowder barrels.',
    look: 'Guy Fawkes’s barrels under Parliament never went off, so the fireworks do instead.',
    draw: () => [box(0, 0, 400, 300, '#14131f'), K.sky('#14131f', '#6b2a2a', { to: 176 }), F.firework(200, 50, 54, '#ff7a3a', 16), F.firework(72, 60, 40, '#ffd34d'), F.firework(332, 52, 42, '#8fe0f0'),
      p('M0 178V122H30V104L36 88 42 104V122H92V100L98 84 104 100V122H150V96L157 78 164 96V122H232V70H228V58L244 24 260 58V70H256V122H300V104L306 88 312 104V122H356V94H372V76H396V94H400V178Z', '#2f2a3e'), c(244, 74, 8, '#ffe9a8'), s('M12 134V160M24 134V160M56 134V160M70 134V160M84 134V160M118 134V160M132 134V160M176 134V160M190 134V160M204 134V160M218 134V160M272 134V160M286 134V160M326 134V160M340 134V160M384 134V160', '#ffb84a', 5),
      // bonfire on the bank
      c(316, 158, 52, '#ff8a2a', 'opacity=".35"'), F.flame(292, 178, 62, '#e2451c', '#ff9a2a'), F.flame(340, 178, 58, '#e2451c', '#ff9a2a'), F.flame(316, 178, 92, '#f2641e', '#ffd34d'), s('M280 176L346 160M352 176L286 160', '#3a1c10', 9),
      // cellar
      box(0, 176, 400, 124, '#4a2f2a'), K.brick(0, 176, 400, 124, 5, 8, '#38221f', 2.500), box(0, 172, 400, 10, '#7a6a5a'), p('M0 182H400V300H380V230A60 44 0 0 0 260 230V300H244V230A60 44 0 0 0 124 230V300H108V230A60 44 0 0 0-12 230Z', '#2b1b1a'), box(0, 286, 400, 14, '#1b1112'), c(150, 246, 66, '#ffb84a', 'opacity=".28"'), c(150, 246, 40, '#ffd97a', 'opacity=".35"'),
      K.repeat([[262, 288], [304, 288], [346, 288], [388, 288], [283, 244], [325, 244], [367, 244]], [form('M-18 0Q-25-22-18-44H18Q25-22 18 0Z', '#a8622f', 'M5-50H30V4H5Z'), s('M-21-12H21M-21-32H21', '#3a2a24', 4)]),
      // Guy
      form('M92 212C66 214 58 232 54 288H128C126 250 118 214 92 212Z', '#17141c', 'M98 200H140V300H104Z', '#000000', .5), at(92, 196, .4, K.head({ hair: 'long', long: .5, hairC: '#5a3420', beard: 'pointed', hat: 'tall', hatC: '#17141c', trim: '#d9972b' })), s('M112 226L138 232', '#2b2633', 15), at(142, 232, .4, K.hand('fist')), s('M152 232V238', C.gold, 3), form('M142 238H162L165 262H139Z', '#ffe08a', 'M154 230H170V270H156Z', '#c4561a', .4), s('M142 238H162M139 262H165', C.goldDk, 4), p('M60 280H88V288H52ZM96 280H124L130 288H96Z', '#0d0b10')] },

  { id: D + 'remembrance-day', cue: 'Poppies, 11 November', quiz: true,
    alt: 'A still grey morning. Six tall red poppies stand in three straight pairs. Beyond them, small on the horizon, a soldier bows his head over his reversed rifle.',
    look: 'Three pairs of poppies line up the elevens: the 11th hour of the 11th day of the 11th month.',
    draw: () => { const x = [58, 98, 180, 220, 302, 342];
      return [K.sky('#aab4bb', '#e9e6df', { to: 230 }), c(262, 176, 46, '#f7f1e2'), p('M0 226C100 212 300 216 400 222V300H0Z', '#7d8a80'), 
        p('M0 226L30 214 60 224 100 212 140 220H400V230H0Z', '#8f9a92'), 
        // soldier
        at(262, 224, 1, p('M-11-34H-1V0H-13ZM1-34H11L13 0H1Z', '#3d4a45'), form('M-13-72C-10-78 10-78 13-72L15-30H-15Z', '#4a5852', 'M4-80H20V-20H4Z'), s('M-11-66L-15-48-1-40M11-66L15-48 1-40', '#4a5852', 7), s('M0-42V0', '#3a2a20', 4), e(0, -80, 7, 8, '#b98a6a'), p('M-13-82C-12-96 12-96 13-82Q0-76-13-82Z', '#3d4a45')),
        p('M0 262C120 250 280 256 400 250V300H0Z', '#5f6d64'),
        s(x.map((a, i) => `M${a} 300C${a - 2} 240 ${a + 2} 180 ${a} 110`).join(''), '#3f5a46', 7), K.repeat(x.map((a, i) => [a, 262, 1, i % 2 ? '' : ' scale(-1 1)']), p('M0 20C6 0 22-12 34-14L26-6 36-2 24 4 28 12 14 12Z', '#3f5a46')), K.repeat(x.map(a => [a, 92]), F.poppy(0, 0, 34))]; } },

  { id: D + 'lights-compare', cue: 'Five lamps or eight candles', quiz: true,
    alt: 'Split picture. On the pink left half an open hand has a small flame on each of its five fingertips. On the blue right half a gold candlestick holds eight lit candles with a taller one in the middle.',
    look: 'One hand, five fingers: Diwali. Eight candles round a taller one: Hanukkah.',
    draw: () => [box(0, 0, 200, 300, '#c22a70'), box(200, 0, 200, 300, '#1b4a94'), K.rays(100, 180, 18, '#ffb45c', { opacity: .22, r: 260 }), box(200, 0, 200, 300, '#1b4a94'), K.rays(300, 120, 16, '#a8d4f5', { opacity: .14, r: 98 }),
      // hand
      form('M76 300L80 250H126L132 300Z', '#f7a53a', 'M106 240H140V300H106Z'), s('M78 268H128', '#ffe08a', 7), s('M74 206L40 162M82 180L66 108M101 176L100 92M120 180L134 106M126 214L166 178', C.skin2, 21), p('M66 196C68 168 134 168 136 200C138 232 126 256 104 256C82 256 66 230 66 196Z', C.skin2), s('M78 220C92 210 108 214 114 238M80 204C96 196 112 196 126 202', C.skin2Dk, 3), c(102, 218, 9, '#b5432a', 'opacity=".55"'),
      K.repeat([[36, 148], [64, 92], [100, 76], [137, 90], [173, 164]], [c(0, -18, 23, '#ffe08a', 'opacity=".35"'), p('M-17-6Q0 0 17-6C15 8 8 12 0 12C-8 12-15 8-17-6Z', '#7a2f16'), F.flame(0, -4, 32, '#f0641e', '#ffe08a')]),
      // menorah
      s(range(4, i => { const r = 20 * (i + 1); return `M${300 - r} 144A${r} ${r * .9} 0 0 0 ${300 + r} 144`; }).join(''), C.gold, 7), box(296.500, 116, 7, 140, C.gold), p('M262 272C268 256 290 256 296 246H304C310 256 332 256 338 272Z', C.gold), K.dots([[300, 164], [300, 184], [300, 204], [300, 224]], C.goldLt, 12),
      K.repeat([220, 240, 260, 280, 320, 340, 360, 380].map(a => [a, 144]), [box(-3.500, -32, 7, 32, C.white), F.flame(0, -33, 22), p('M-7 2L-5-5H5L7 2Z', C.goldLt)]), box(296, 82, 8, 36, '#8fc4f0'), F.flame(300, 81, 28), box(197, 0, 6, 300, C.paper)] },
];
