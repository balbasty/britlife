// Prime Ministers (contrast "prime-ministers"): objects and settings, not likenesses. See ../kit.mjs.
import * as K from '../kit.mjs';
import * as G from '../props/government.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix } = K;

export default [
  { id: 'democracy.prime-minister', cue: 'Captain picks the team', quiz: true,
    alt: 'A big hand in a suit sleeve with a captain’s armband sets a little figure in a suit onto a football pitch. The other small suited figures already stand in formation, and one place is still marked with a ring.',
    look: 'The captain picks the team: the Prime Minister places each minister in the cabinet. The armband can pass to someone else in the party mid-season.',
    draw: () => [box(0, 0, 400, 300, '#5aa85f'), range(5, i => p(`M${i * 80} 0h40v300h-40Z`, '#4d9753')), s('M24 -10V276H376V-10M24 150H376M130 276V226H270V276M200 -10V150', '#e6f3dc', 4), s('M246 150a46 46 0 0 1-92 0a46 46 0 0 1 92 0', '#e6f3dc', 4),
      K.repeat([[72, 116], [330, 116], [110, 196], [290, 196], [56, 264], [148, 268], [252, 268], [344, 264]], [e(0, 0, 25, 8, '#2f6b3d'), e(0, -3, 21, 7, C.white), K.person(0, -4, 66, { dress: 'suit', c: '#2a3550', legs: '#2a3550', hair: '#4a3026', arms: [[[-10, -78], [-17, -60], [-13, -44]], [[10, -78], [17, -60], [13, -44]]] }), p('M-2-54h4l1 11-3 4-3-4Z', C.goldLt)]),
      e(200, 210, 30, 10, 'none', 'stroke="#f7d374" stroke-width="4"'),
      // hand with the new player
      e(200, 184, 23, 8, C.white), K.person(200, 182, 76, { dress: 'suit', c: '#7a2a3a', legs: '#7a2a3a', hair: '#2a201e' }), p('M198 125h4l1 11-3 4-3-4Z', C.goldLt),
      s('M330 -30L258 62', '#1f2a44', 54), s('M302 6L286 27', C.gold, 58, 'stroke-linecap="butt"').replace('stroke-linecap="round" ', ''), 
      s('M264 54L254 67', C.white, 46), at(250, 72, 1.5, K.hand('grip'), { rot: 130, flip: false })] },

  { id: 'global-power.walpole', cue: 'Props up the king’s wall', quiz: true,
    alt: 'A stout minister in a long curly wig and a green coat holds a giant striped pole that props up a leaning brick wall. A golden crown wobbles on top of the wall, and a black front door is set into it.',
    look: 'Wall plus pole: Walpole, the first to do the job, holds up the king’s wall. The black door is Downing Street, his new address.',
    draw: () => [K.sky('#f3b27a', '#fbe6c0', { steps: 4 }), K.cloud(330, 50, .8, '#fff3df'), box(0, 262, 400, 38, '#8a5a3a'), box(0, 262, 400, 6, '#a9744c'),
      at(14, 264, 1, form('M-30 0V-196H150V0Z', '#b8482f', 'M120-200H154V4H120Z'), K.brick(-30, -196, 180, 196, 12, 5, '#d9795a', 2.5), box(-34, -208, 190, 14, '#e6d3b0'), box(-34, -196, 190, 4, '#a98f68'), G.blackDoor(56, 0, .82), { rot: 8 }),
      K.crown('arched', 108, 72, 96, { cap: '#6d2f8a', rot: 14 }),
      // the minister
      form('M330 160C296 162 282 190 282 226L284 286H380L376 226C376 188 364 162 330 160Z', '#2f7a5a', 'M338 150H390V290H346Z'), form('M316 170H344L352 286H308Z', '#f0dfb8', 'M332 160H370V290H334Z'), K.dots(range(4, i => [330, 192 + i * 24]), C.goldDk, 7), p('M316 168H344L338 196 330 188 322 196Z', C.white), p('M292 284h34v12h-42ZM336 284h34l8 12h-42Z', '#2a201e'),
      at(330, 126, .78, K.head({ hair: 'periwig', hairC: '#b9a58f', turn: -1 })),
      // pole
      e(278, 288, 26, 7, '#5f3a24'), s('M202 104L276 282', '#7a2a2a', 26), s('M202 104L276 282', C.white, 20), s('M202 104L276 282', '#c0322b', 20, 'stroke-dasharray="14 34"'), c(201, 100, 16, C.gold), c(197, 96, 6, C.goldLt),
      G.arm([[362, 188], [330, 246], [288, 252]], '#1f543e', 25, { pose: 'grip', k: .95 }), G.arm([[298, 184], [276, 208], [262, 200]], '#256349', 25, { pose: 'grip', k: .95 })] },

  { id: 'world-wars.churchill', cue: 'Searchlight V, cigar', quiz: true,
    alt: 'Two searchlights cross a dark blue night sky in a giant V above a domed cathedral. In front, a dark hat, a spotted bow tie and a smoking cigar hang in the air, next to a raised hand with two fingers in a V.',
    look: 'Hat, bow tie, cigar and a V for victory, even in the sky: the wartime Prime Minister from 1940.',
    draw: () => [box(0, 0, 400, 300, '#101b38'), box(0, 150, 400, 150, '#1a2a50'), p('M196 262L20-20H110L212 262Z', '#f7e6a4', 'opacity=".85"'), p('M204 262L380-20H290L188 262Z', '#fdf3cc', 'opacity=".75"'), p('M200 262L110-20H64L196 262ZM200 262L336-20H380L204 262Z', C.white, 'opacity=".3"'),
      K.dots([[30, 90], [66, 140], [200, 24], [236, 60], [164, 70], [372, 110], [350, 160], [24, 180], [200, 96]], C.goldLt, 3.5),
      // St Paul's and rooftops
      p('M0 300V214h22v-10h16v14h28v-22h12v22h36v34H400V300Z', '#0a1226'), p('M286 236h20v-14h14v18h30v-26h18v20h32V300H286Z', '#0a1226'), at(200, 262, 1, p('M-62 20V-14H-46V-42L-38-54-30-42V-14H-26V-26H26V-14H30V-42L38-54 46-42V-14H62V20ZM-24-26V-46H24V-26ZM-26-46C-26-78-10-84-5-86V-98H5V-86C10-84 26-78 26-46ZM-1.500-98V-112H1.500V-98Z', '#0a1226'), s('M-6-106H6', '#0a1226', 3), s('M-14-30V-42M0-30V-42M14-30V-42', '#33456f', 3)), p('M0 268H400V300H0Z', '#0a1226'),
      // hat, cigar, bow tie
      at(116, 150, 1.25, e(0, 0, 66, 13, '#2b2f3d'), form('M-42-2C-46-34-44-52-26-52Q0-42 26-52C44-52 46-34 42-2Q0 8-42-2Z', '#3a3f50', 'M6-60H60V20H12Z', C.ink, .45), p('M-43-14Q0-4 43-14V-2Q0 9-43-2Z', '#14161f'), s('M-64-2Q0 14 64-2', '#565d73', 3)),
      s('M84 206L150 194', '#5f3a22', 15), s('M88 205L112 201', '#8a5a35', 5), s('M108 210L106 196', C.gold, 6), s('M154 193L156 193', '#ff8a3c', 15), s('M166 186C184 176 160 162 178 148C192 136 176 124 188 112', '#dfe6ea', 5, 'opacity=".7"'),
      at(116, 250, 1.15, form('M0-4C-14-22-34-26-44-20Q-50 0-44 20C-34 26-14 22 0 4C14 22 34 26 44 20Q50 0 44-20C34-26 14-22 0-4Z', '#2f5fa8', 'M4-30H60V30H4Z'), K.dots([[-34, -10], [-34, 10], [-22, 0], [-16, -10], [-16, 10], [34, -10], [34, 10], [22, 0], [16, -10], [16, 10]], C.white, 5.5), box(-8, -9, 16, 18, '#24498a')),
      // V hand, palm outwards
      form('M268 300L274 258H336L344 300Z', '#2b2f3d', 'M312 250H350V300H316Z'), box(272, 246, 66, 15, C.white), s('M292 200L272 122M316 200L340 124', C.skin, 21), form('M280 250C270 226 272 204 282 194H326C338 206 340 228 330 250Z', C.skin, 'M316 180H350V256H322Z', C.skinDk, .6), s('M326 204V222M310 202V224', C.skin, 18), s('M317 200V226M333 202V222', C.skinDk, 2.2), s('M278 232Q300 208 326 218', C.skin, 18), s('M286 240Q306 224 328 228', C.skinDk, 2.2)] },

  { id: 'since-1945.attlee', cue: 'Builds the welfare state', quiz: true,
    alt: 'A quiet man in a waistcoat with a pipe lays bricks in the morning light. His wall holds four big tiles: a green cross, a baby’s cradle, a steam train and a pit wheel. An upturned army helmet now serves as a flowerpot.',
    look: 'War helmet turned into a flowerpot: he builds the peace, with health care, family support, railways and coal for the nation.',
    draw: () => [K.sky('#9fd8cf', '#fdf0c9', { steps: 4, to: 240 }), c(60, 60, 34, '#fbe08a'), K.cloud(150, 44, .6, C.white), box(0, 256, 400, 44, '#7fa663'), box(0, 256, 400, 7, '#9cc07c'),
      // wall
      form('M150 262V104H232V74H316V104H380V262Z', '#d98a54', 'M356 60H390V270H356Z'), K.brick(150, 104, 230, 158, 9, 6, '#f0b080', 2.5), p('M232 74h42v15h-42Z', '#c9743f'), s('M232 89H316M274 74V104', '#f0b080', 2.5),
      [[164, 118], [270, 118], [164, 192], [270, 192]].map(([x, y]) => box(x, y, 94, 62, C.white) + box(x + 5, y + 5, 84, 52, ['#cfe9d3', '#f7d9cf', '#cfe3ef', '#f3e3b4'][(x > 200) + (y > 150) * 2])),
      p('M202 126h18v14h14v18h-14v14h-18v-14h-14v-18h14Z', '#2f8a56'), 
      at(317, 152, 1, s('M-24 12Q0 26 24 12', '#8a4a2b', 5), form('M-22-6H22L16 14H-16Z', '#c9743f', 'M4-10H30V20H4Z'), p('M-22-6C-24-24-6-26-2-6Z', '#8a4a2b'), c(4, -9, 6, C.skin), p('M8-6H22V-10Q14-14 8-6Z', C.white)),
      at(211, 226, 1, box(-30, -12, 40, 18, '#2f6b5c'), box(-32, -24, 18, 28, '#1f4a3f'), box(-28, -20, 10, 9, C.goldLt), box(2, -22, 7, 12, '#1f4a3f'), p('M10 6h12l-12-14Z', '#1f4a3f'), K.dots([[-22, 10], [-6, 10], [8, 10]], C.ink, 13), s('M10-24q6-6 12-2', C.stone, 5)),
      at(317, 226, 1, s('M-18 22L0-8 18 22M-9 8H9', '#5a4636', 4.5), c(0, -8, 12, 'none', 'stroke="#5a4636" stroke-width="4"'), s('M-12-8H12M0-20V4', '#5a4636', 2)),
      // the builder
      p('M66 200H112L110 284H92L88 226 82 284H62Z', '#4a5264'), p('M58 282h26v10h-34ZM90 282h26l6 10h-32Z', C.ink), form('M88 126C64 128 54 146 54 170L60 214H116L122 168C120 146 110 128 88 126Z', C.white, 'M94 120H130V220H98Z'), form('M74 130L88 160 102 130 112 140 114 212H62L66 140Z', '#5f4a63', 'M92 120H120V220H92Z'), K.dots([[88, 172], [88, 186], [88, 200]], C.gold, 5), p('M80 128H96L90 140 93 158 88 164 83 158 86 140Z', '#8a2f3a'), 
      at(88, 94, .66, K.head({ hair: 'none', beard: 'moustache', beardC: '#4a3a34', old: true }), p('M-33-2C-36-22-32-30-27-34L-26-12ZM33-2C36-22 32-30 27-34L26-12Z', '#4a3a34'), c(-13, -5, 10, 'none', `stroke="${C.ink}" stroke-width="2.6"`), c(13, -5, 10, 'none', `stroke="${C.ink}" stroke-width="2.6"`), s('M6 26L24 32 28 40', C.brownDk, 6), box(22, 24, 13, 18, C.brown)), s('M112 102C122 90 108 82 118 68C124 58 116 52 122 44', '#ffffff', 4, 'opacity=".7"'),
      s('M64 142L50 178 62 204', '#e9e2d2', 18), c(63, 208, 9, C.skin), G.arm([[112, 144], [136, 158], [168, 104]], '#fffaf0', 20, { pose: 'grip', k: .8, cuff: '#dcd3bf' }), p('M176 84L214 74 218 90 180 98Z', '#c9743f'), 
      // helmet flowerpot
      at(36, 276, 1, s('M0-14Q-4-34-12-46M0-14Q4-34 8-54M0-14Q10-28 22-36', leaf, 3.5), [[-12, -48], [8, -58], [24, -38]].map(([x, y]) => [K.dots(range(6, i => [x + 7 * Math.cos(i * 1.047), y + 7 * Math.sin(i * 1.047)]), C.white, 8), c(x, y, 4.500, C.gold)]), form('M-34-16H34C34 8 18 20 0 20C-18 20-34 8-34-16Z', '#6b7350', 'M6-20H40V24H6Z'), s('M-38-16H38', '#525a3c', 6))] },

  { id: 'since-1945.macmillan-nato', cue: 'Wind of change', quiz: true,
    alt: 'A fierce wind sweeps over a golden African savannah. It bends a flat-topped tree, tears an old faded flag off its pole, and flaps the long raincoat of a man holding onto his hat, while three bright new flags fly from other poles.',
    look: 'A MAC flapping in the wind of change: old flags blow away and new countries raise their own.',
    draw: () => [K.sky('#2fa3a8', '#f9d98a', { steps: 5, to: 210 }), c(330, 150, 40, '#fbe7a8'), p('M0 206C60 196 140 200 200 196L240 176H270L300 198C340 200 370 194 400 198V300H0Z', '#c98a3c'), p('M0 226C100 214 260 236 400 220V300H0Z', '#e0a84a'), p('M0 268C120 252 280 280 400 262V300H0Z', '#c98a3c'),
      // wind
      s('M-10 60H150C186 60 186 22 160 24C142 26 146 46 158 44M-10 96H250C300 96 300 46 266 48C244 50 248 76 264 72M-10 136H120M180 130H330C360 130 362 100 342 100M150 170H260M-10 168H70', '#e4f5ee', 7), 
      // acacia bent right
      s('M52 232Q54 196 82 168M62 200Q70 184 104 178', '#5f3a22', 7), p('M40 160C44 140 90 134 120 144C150 146 166 164 158 172C130 180 60 178 40 160Z', '#4f7a3a'), p('M80 178C100 170 160 172 172 188C150 196 100 194 80 178Z', '#3f6630'),
      // new flags
      [[232, 74, 1], [292, 96, .86], [348, 80, .96]].map(([x, y, k], i) => at(x, y, k, s(`M0 0V${(232 - y) / k}`, '#f3ead2', 5), c(0, -3, 4.5, C.gold), form('M0 4C20-6 34 14 62 2V40C36 52 20 32 0 42Z', ['#3f9a4e', '#f2c230', '#d8453a'][i], 'M40-10H70V60H40Z'), p('M0 16C20 6 34 26 62 14V28C36 40 20 20 0 30Z', ['#f7d64a', '#2a2430', '#ffffff'][i]), i === 0 && c(30, 23, 9, '#d8453a'), i === 1 && p('M0 4L24 22 0 42Z', '#3f9a4e'), i === 2 && c(30, 23, 6, '#2f7f4e'))),
      // bare pole, old flag torn off
      s('M196 130V240', '#8f9a9c', 5), c(196, 126, 4.5, C.stoneDk), s('M196 134l10 6-7 5', '#6f8790', 3), at(196, 34, 1, form('M-30-8C-10-22 8 4 40-12L48 22C16 38-4 12-26 26Z', '#9fb0b4', 'M20-20H60V40H20Z'), s('M-28 9Q8 0 44 5M4-6L10 24', '#e8eef0', 7), s('M-28 9Q8 0 44 5M4-6L10 24', '#a8685f', 3), { rot: -14 }),
      // the man in the mac
      e(116, 286, 60, 7, '#9a6428'), p('M98 236H114L110 284H94ZM118 236H132L142 282H126Z', '#3b4152'), p('M88 282h24v9h-28ZM126 280h20l10 8-28 3Z', C.ink),
      form('M112 142C92 146 86 166 86 190L82 252C104 260 128 252 146 256C174 260 206 236 232 246C216 222 178 226 146 196C146 164 134 146 112 142Z', '#e6cf9f', 'M118 138H150V196C178 226 216 222 236 250H130Z', '#8a6a3a', .35), s('M146 206C170 232 196 230 222 240', '#b89a62', 3), s('M88 200L146 204', '#b08a4a', 8), box(112, 196, 12, 14, C.brown), p('M100 144H124L114 170Z', C.white), p('M109 148h7l22 16-4 8-23-14Z', '#8a2f3a'),
      at(112, 116, .58, K.head({ hair: 'swept', hairC: '#a9a49a', beard: 'moustache', old: true })), p('M90 100C90 74 130 72 132 98Z', '#5a5f52'), p('M78 100Q110 88 144 96Q148 102 142 104Q110 96 82 106Z', '#454a3f'), 
      s('M94 158L70 138', '#d8bf8c', 19), s('M70 138L88 106', '#d8bf8c', 19), at(88, 104, .62, K.hand('grip'), { rot: -50 }), s('M134 160L156 186 140 204', '#cdb27a', 18), c(138, 206, 8, C.skin)] },

  { id: 'since-1945.thatcher', cue: 'Iron handbag, grocer’s shop', quiz: true,
    alt: 'An enormous handbag made of riveted steel plates stands on the counter of an old grocer’s shop. A string of pearls hangs over it. Behind are shelves of tins, jars and a brass weighing scale, all on deep blue.',
    look: 'Iron Lady, grocer’s daughter: a handbag of iron on the shop counter, with eleven rivets for eleven years.',
    draw: () => [box(0, 0, 400, 300, '#1f4b8f'), box(0, 0, 400, 20, '#163a72'), box(14, 34, 8, 200, '#8a5a35'), box(378, 34, 8, 200, '#8a5a35'), [92, 158].map(y => box(14, y, 372, 9, '#a9703f') + box(14, y + 9, 372, 4, '#163a72')),
      K.repeat([[40, 92], [40, 158], [360, 92], [360, 158]], [form('M-12 0V-34H12V0Z', C.red, 'M4-40H14V4H4Z'), box(-12, -25, 24, 14, C.cream), e(0, -34, 12, 3, C.snow)]), K.repeat([[70, 92], [332, 158]], [form('M-13 0V-28Q-13-34-8-36H8Q13-34 13-28V0Z', '#f0b84a', 'M4-40H16V4H4Z'), box(-10, -43, 20, 8, C.brown)]), K.repeat([[70, 158], [332, 92]], [p('M-14 0L-12-30H12L14 0Z', C.cream), p('M-12-30L-6-38H6L12-30Z', '#d9c493'), s('M-6-16H6', C.green, 5)]), 
      box(0, 234, 400, 66, '#7a4327'), box(0, 226, 400, 14, '#c98a52'), range(6, i => box(12 + i * 66, 250, 54, 50, '#693820')),
      // bag
      s('M138 116C138 6 262 6 262 116', '#5a6670', 19), s('M138 116C138 6 262 6 262 116', '#aeb9c0', 11), s('M144 90C150 42 176 32 200 32', '#e2e9ec', 4),
      form('M112 108H288L312 224Q312 236 300 236H100Q88 236 88 224Z', '#8c99a2', ['M222 100H320V240H236Z', 'M80 218H320V240H80Z'], C.ink, .28), p('M112 108H288L296 148Q200 176 104 148Z', '#aab6bd'), p('M200 108H288L296 148Q250 163 206 163Z', '#8c99a2'), s('M104 148Q200 176 296 148', '#56626b', 5), s('M200 168V234', '#56626b', 3), 
      K.dots([[126, 122], [156, 122], [244, 122], [274, 122], [108, 180], [104, 214], [148, 214], [200, 214], [252, 214], [296, 214], [292, 180]], '#3f4a54', 11), K.dots([[125, 121], [155, 121], [243, 121], [273, 121], [107, 179], [103, 213], [147, 213], [199, 213], [251, 213], [295, 213], [291, 179]], '#d5dde1', 6), p('M182 150H218V180H182Z', C.gold), p('M200 150H218V180H200Z', C.goldDk), c(200, 165, 6, C.goldLt), 
      s('M118 110C110 190 176 212 184 112', C.white, 11, 'stroke-dasharray="0.1 12.5"'), 
      // greengrocery and scale
      at(46, 228, 1, p('M-30 0H30L22-12H-22Z', C.goldDk), box(-4, -34, 8, 24, C.gold), p('M-34-38H34Q26-24 0-24Q-26-24-34-38Z', C.goldLt), c(-14, -44, 11, '#5f9a4a'), c(10, -45, 12, C.red), c(-2, -58, 11, '#e9b43c')), at(356, 226, 1, p('M-32 0L-36-26H36L32 0Z', '#a9703f'), s('M-35-14H35', '#6b4027', 3), [[-22, -30], [0, -32], [22, -30], [-11, -44], [12, -45]].map(([x, y], i) => c(x, y, 12, i % 2 ? '#c0392b' : C.orange)), box(-36, -26, 72, 10, '#c98a52'))] },

  { id: 'since-1945.major-conflicts', cue: 'Peace talks and Kuwait', quiz: true,
    alt: 'A man in a plain grey suit, seen from behind, lets a large white dove fly. On the left are green hills and two huge yellow shipyard cranes; on the right a desert with two spiked blue-ball towers under a hot sun.',
    look: 'The quiet man in grey sends out a dove: talks begin in Northern Ireland (Belfast’s yellow cranes), and Kuwait (its blue-ball towers) is set free.',
    draw: () => [box(0, 0, 200, 300, '#bcd9dc'), box(200, 0, 200, 300, '#f2c27a'), K.sky('#a9cfd6', '#dbe9dc', { steps: 3, to: 200 }).join('').replaceAll('h400', 'h200'), range(3, i => box(200, i * 67, 200, 68, ['#f0b25f', '#f5c67f', '#fadca4'][i])), c(352, 52, 28, '#fff0c0'),
      p('M0 186C40 158 90 164 130 178L200 190V300H0Z', '#5f9a5a'), p('M0 214C60 196 140 206 200 214V300H0Z', '#4a8450'), 
      K.repeat([[52, 214, 1], [118, 222, .74]], [p('M-40-104H44V-88H-40Z', '#f2c230'), p('M-34-90L-40 0H-32L-27-90ZM-24-90L-18 0H-26ZM28-90L24 0H31L36-90Z', '#d9a21f'), s('M-6-88V-54M4-88V-54', '#5a4a2a', 2), box(-10, -56, 18, 6, '#5a4a2a')]),
      p('M200 206C260 186 330 200 400 190V300H200Z', '#e0a04e'), p('M200 236C270 220 330 240 400 226V300H200Z', '#cc8838'),
      [[330, 204, 1], [372, 208, .78]].map(([x, y, k], i) => at(x, y, k, p('M-9 0L-2.500-128H2.500L9 0Z', '#f4f0e2'), p('M0-160L2-120H-2Z', '#f4f0e2'), c(0, -66, 20, '#2f7fa8'), p('M0-86A20 20 0 0 1 0-46Z', '#1f5f84'), K.dots([[-10, -72], [-4, -60], [-12, -60], [-3, -76]], '#8fd0dc', 4), !i && [c(0, -108, 10, '#2f7fa8'), p('M0-118A10 10 0 0 1 0-98Z', '#1f5f84')])),
      p('M0 270H400V300H0Z', '#5a6458'), 
      G.dove(204, 92, 1.5, { rot: -10 }),
      // the man in grey, from behind
      at(200, 300, 1, s('M-34-84L-66-124-44-158', '#727a82', 26), s('M34-84L66-124 44-158', '#5f676f', 26), s('M-49-150L-45-157M49-150L45-157', C.white, 23), at(-44, -158, .85, K.hand('open'), { rot: -66 }), at(44, -158, .85, K.hand('open'), { rot: 66, flip: true }), form('M0-108C-36-106-52-88-54-60L-56 0H56L54-60C52-88 36-106 0-108Z', '#7f8890', 'M8-120H70V10H8Z'), s('M0-60V0', '#5f676f', 3), p('M-18-106Q0-94 18-106L14-118H-14Z', C.white), p('M-10-124H10V-106H-10Z', C.skinDk), form('M-22-142C-24-176 24-176 22-142C20-122 12-112 0-112C-12-112-20-122-22-142Z', '#8f9298', 'M4-180H30V-100H4Z'), e(-23, -138, 4, 7, C.skin), e(23, -138, 4, 7, C.skinDk))] },

  { id: 'since-1945.coalition-2010', cue: 'Blue and yellow share', quiz: true,
    alt: 'A blue sleeve and a yellow sleeve meet in a big handshake in a sunny garden. Behind them two speakers’ stands are placed side by side on the lawn, and the winner’s platform is empty.',
    look: 'Nobody won outright, so the winner’s platform stays empty: blue Conservatives and yellow Liberal Democrats shake hands in the garden.',
    draw: () => [K.sky('#bfe4ea', '#eaf5e2', { steps: 2, to: 120 }), box(0, 62, 400, 90, '#4f8a4a'), K.repeat(range(9, i => [i * 50, 62]), c(0, 0, 30, '#4f8a4a')), K.dots([[20, 60], [60, 90], [96, 50], [344, 52], [376, 90], [304, 84], [130, 96], [270, 48]], '#f3a7b0', 12), K.dots([[40, 108], [320, 116], [84, 74], [364, 62], [290, 106], [14, 86]], C.white, 11), box(0, 140, 400, 160, '#a6cf6e'), range(4, i => p(`M${20 + i * 110} 140h50l${(i - 1.5) * 34 + 10} 160h${-70}Z`, '#97c25f')),
      // empty platform
      form('M168 60H232V146H168Z', C.white, 'M212 50H240V150H212Z'), form('M104 96H168V146H104Z', '#e6e0cf', 'M150 90H170V150H150Z'), form('M232 106H296V146H232Z', '#e6e0cf', 'M276 90H300V150H276Z'), p('M200 74l6.500 13 14 2-10 10 2.500 14-13-7-13 7 2.500-14-10-10 14-2Z', C.gold),
      // lecterns
      K.repeat([[62, 164], [338, 164]], [p('M-22-56L22-56 26-46H-26Z', '#8a5a35'), box(-7, -48, 14, 44, '#6b4027'), box(-18, -6, 36, 7, '#6b4027'), s('M0-56V-68', C.ink, 3), c(0, -69, 4, C.ink)]),
      e(200, 286, 130, 9, '#7fae4b'),
      // handshake
      form('M0 178L118 184V260L0 280Z', '#2a5fb0', 'M0 232L120 228V290H0Z'), form('M400 178L282 184V260L400 280Z', '#f5c531', 'M400 232L280 228V290H400Z', '#8a5a10', .3), p('M114 182H136V262H114Z', C.white), p('M286 182H264V262H286Z', C.white), K.dots([[104, 246], [90, 247]], C.goldLt, 6), K.dots([[296, 246], [310, 247]], C.brownDk, 6),
      form('M264 192C240 188 222 190 206 198L186 216 190 236 222 254H264Z', C.skin2, 'M264 226H200L186 260H270Z', C.skin2Dk, .45), form('M136 192C160 186 180 184 196 190L228 212C238 222 230 230 220 226L200 216C204 232 198 246 184 252H136Z', C.skin, 'M136 232C170 236 190 226 200 214L210 260H130Z', C.skinDk, .45), s('M198 214L236 232M190 226L228 244M182 238L214 252', C.skin, 14), s('M200 224L230 238M192 236L220 249', C.skinDk, 2.2), s('M160 206Q182 184 204 180', C.skin, 17), s('M168 208Q186 196 200 195', C.skinDk, 2.2)] },

  { id: 'since-1945.recent-pms', cue: 'Five blue coats, two red', quiz: true,
    alt: 'A hallway beside a shiny black front door. Seven coats hang in a row on brass pegs: five blue, then two red. A steaming bowl of soup waits on the bench below.',
    look: 'Behind the famous black door: five Conservative coats in blue, then two Labour coats in red. The soup is for “Can Mother Just Try Some Soup, Boys?”',
    draw: () => { const coat = (x, y, col, i) => at(x, y, 1, s('M0-14V-4', C.gold, 5), c(0, -15, 4.5, C.goldLt), form(`M-8-4H8C18 0 21 10 22 24L25 78H17L15 40 16 104H-16L-15 40-17 78H-25L-22 24C-21 10-18 0-8-4Z`, col, ['M4-10H30V110H4Z']), p('M-8-4L0 24 8-4 4-8H-4Z', mix(col, '#101820', .4)), K.dots([[0, 38], [0, 54], [0, 70]], C.goldLt, 4.5), s('M-15 34V76M15 34V76', mix(col, '#101820', .35), 2)); return [box(0, 0, 400, 300, '#f0dcb4'), range(14, i => box(i * 30, 0, 14, 212, '#e9d0a0')), box(0, 212, 400, 50, '#d8b980'), box(0, 206, 400, 8, C.white), box(0, 254, 400, 46, '#8a4a35'), p(range(10, i => `M${i * 44} 254l22 23-22 23-22-23Z`).join(''), '#d9a878'),
      G.blackDoor(64, 256, 1.22), box(118, 58, 276, 14, '#8a5a35'), box(118, 58, 276, 4, '#b07a48'),
      ['#2f6cb3', '#4a8fd0', '#1f4b8f', '#5fa3dd', '#285fa3', '#d8453a', '#b52d2a'].map((col, i) => coat(142 + i * 38.500, 86, col, i)),
      // bench and soup
      box(140, 232, 244, 11, '#a9703f'), box(140, 243, 244, 4, '#6b4027'), box(154, 246, 12, 42, '#8a5a35'), box(358, 246, 12, 42, '#8a5a35'),
      at(262, 232, 1, form('M-30-22H30C28-4 14 0 0 0C-14 0-28-4-30-22Z', C.white, 'M6-30H40V6H6Z'), e(0, -22, 30, 6, '#e37a2b'), s('M14-24L36-42', C.stoneDk, 4), s('M-10-32q-6-8 0-14t0-14M4-32q-6-8 0-14t0-14', C.white, 3.500))]; } },
];
const leaf = '#4f8a4a';
