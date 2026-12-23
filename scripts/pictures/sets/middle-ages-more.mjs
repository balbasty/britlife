// The Middle Ages: the facts outside the contrast sets.
import * as K from '../kit.mjs';
import { flag } from '../props/battles.mjs';
import { arm, bust, halo, dragon as walkingDragon, tudorRose, shamrock } from '../props/festivals.mjs';
import { dragon, daffodil } from '../props/government.mjs';
import { sheep, tower, bush } from '../props/landmarks.mjs';
import { quill, openBook } from '../props/makers.mjs';
import { wheat, cow, timber, sheet, wax, lion, lionFlag, purse } from '../props/early-britain.mjs';
const { C, p, s, c, e, box, at, form, curve, range, mix, clip, repeat, dots } = K;
const T = 'middle-ages.';

export default [
  { id: T + 'statute-rhuddlan',
    alt: 'A red dragon sits wound round and round by the end of an enormous parchment. A hand in a red and gold royal sleeve presses a big red wax seal on to the sheet. Three gold lions stand at the top of it.',
    look: 'Edward the First ties up the Welsh dragon with a law, and seals it.',
    draw: () => [box(0, 0, 400, 300, '#1f3d7a'), K.rays(130, 150, 16, '#7fa6dc', { opacity: .2 }), box(0, 262, 400, 38, '#152a58'),
      form('M222 24H372V236C372 262 340 262 336 240L222 236Z', C.paper, 'M344 20H380V260H340Z', C.tan, .4), p('M214 14H380V34H214Z', '#d8bc84'), e(214, 24, 7, 10, '#b98f55'), e(380, 24, 7, 10, '#b98f55'),
      repeat([[256, 62, .72], [300, 62, .72], [344, 62, .72]], lion(0, 0, 1, '#c98a22')), s('M240 92H354M240 108H346M240 124H354M240 140H300', C.tan, 4),
      e(140, 268, 100, 9, '#0e1d40'), dragon(128, 266, 1.42, { arm: false }),
      // parchment bands
      s('M226 214C200 236 90 250 74 214M74 214C96 190 170 176 186 186M186 186C176 160 110 158 88 170', '#c9a566', 30), s('M226 212C200 234 92 248 76 212', C.paper, 25), s('M80 206C100 186 164 174 184 184', '#e6d2a2', 25), s('M184 182C174 160 112 158 92 168', C.paper, 25), s('M110 230H160M104 176L160 172', C.tan, 3),
      wax(300, 176, 30, '#b3262c'), lion(302, 184, .7, '#6d1420'),
      s('M420 252L352 214', '#a02430', 50), s('M372 226L358 218', C.white, 48), dots([[370, 212], [362, 226], [378, 236], [364, 238]], C.ink, 5), at(346, 210, 1.05, K.hand('fist'), { flip: true, rot: 28 }), K.ring(322, 192, 7, null)] },

  { id: T + 'welsh-rebellions-end',
    alt: 'A quiet, misty green valley. A broken spear leans in the grass with a torn banner of a red dragon hanging limp. Daffodils grow through an old helmet and a sheep grazes beside it. On the hill behind stands a grey castle with an English flag.',
    look: 'The last dragon banner droops, flowers grow through the helmet, and the English castle stays: by the mid-1400s the revolts are over.',
    draw: () => [K.sky('#b9c7c4', '#eef0e0', { to: 190 }), c(110, 84, 32, '#fbf8e6'), p('M0 170L70 104 130 150 190 96 270 160 330 120 400 160V300H0Z', '#9db3ae'), K.land([[0, 196], [100, 176], [220, 190], [310, 160], [400, 168]], '#86a48c'),
      K.castle(318, 172, .98, '#7d8a90', '#3c474e'), s('M328 78V44', C.brownDk, 3), flag('george', 328, 44, 40), box(0, 172, 400, 16, '#eef0e0', 'opacity=".45"'), p('M0 196C80 188 200 204 400 186V206C260 216 120 204 0 212Z', '#eef0e0', 'opacity=".6"'),
      K.land([[0, 226], [120, 212], [260, 224], [400, 208]], '#6f9a5c'), K.land([[0, 262], [140, 250], [280, 262], [400, 246]], '#4f7f45'),
      // broken spear and banner
      s('M96 276L120 66', '#4a2d1f', 7), p('M116 68L112 52 120 58 124 48 125 70Z', '#7a4a2b'), s('M150 278L196 262', '#4a2d1f', 6), p('M194 256L218 254 198 268Z', C.stone),
      form('M118 78C140 92 190 84 222 98C214 124 226 146 216 176L204 164 198 190 184 172 172 196 158 178 146 204 134 186 107 190Z', '#f6f1e0', 'M160 70C152 110 166 150 158 220H190C196 160 184 120 190 70Z'), form('M112 136C140 146 190 134 219 148L216 176L204 164 198 190 184 172 172 196 158 178 146 204 134 186 107 190Z', '#4d8a4f', 'M160 70C152 110 166 150 158 220H190C196 160 184 120 190 70Z'),
      walkingDragon(166, 172, .42, { wing: '#8c1f25', spikes: false }),
      // helmet with daffodils
      s('M262 262L252 214M272 262V204M284 262L298 218', '#3f7a3f', 5), daffodil(250, 206, 15), daffodil(272, 194, 16), daffodil(300, 210, 15), form('M236 280C232 244 250 236 270 236C292 236 308 246 304 280Z', '#8b989f', 'M276 230H310V290H284Z'), s('M232 280H308', '#626e76', 6), s('M250 260H290', '#2b3338', 5),
      sheep(356, 268, 1.45, { flip: true }), s('M20 280l4-12M60 290l4-12M200 292l4-10M330 290l-4-10', '#8fbf6a', 4)] },

  { id: T + 'the-pale',
    alt: 'A high fence of pointed wooden stakes curves from shore to shore, shutting off a walled town by the sea. Soldiers in chain-mail hoods look out over the stakes under red flags with gold lions. Outside, on wide green land with a round tower, an Irish king throws up his hands.',
    look: 'A pale is a fence post. The English came as guests, then lived behind their own fence around Dublin.',
    draw: () => { const post = form('M-13 0V-58L0-76 13-58V0Z', '#a9743f', 'M3-90H20V4H3Z'), arcAt = (a) => { const r = a * Math.PI / 180; return [388 + 238 * Math.cos(r), 172 + 92 * Math.sin(r)]; };
      const back = range(12, i => { const [x, y] = arcAt(272 - i * 8); return [x, y, .36 + (y - 80) / 330]; }).filter(q => q[0] < 335), front = range(12, i => { const [x, y] = arcAt(176 - i * 7.4); return [x, y + 14, .72 + (y - 172) / 170]; }).filter((_, i) => i < 11);
      return [K.sky('#8fd0c8', '#e6f3d6', { steps: 3, to: 110 }), box(330, 74, 70, 226, '#2f8296'), p('M0 96C80 70 160 78 250 78C320 76 352 92 344 120C338 160 366 190 352 230C346 262 360 280 356 300H0Z', '#3f9a55'), p('M0 96C80 70 160 78 250 78C200 96 80 100 0 140Z', '#62b36a'), K.foam([[366, 130, 24], [370, 220, 24]], '#bfe4e2'),
        // round tower and cattle
        form('M40 146V72L52 50 64 72V146Z', '#c9ccc0', 'M54 40H70V150H54Z'), p('M38 74L52 48 66 74Z', '#7d857f'), p('M48 86h7v12h-7Z', C.ink), bush(86, 148, .5, '#2f7a46'), bush(20, 150, .6, '#2f7a46'), 
        repeat(back, post),
        // Dublin
        form('M236 176V132H340V176Z', '#c9bfa8', 'M300 120H350V180H300Z'), p('M236 134L262 112 288 134ZM292 134L316 112 340 134Z', '#b0482f'), tower(290, 176, 40, 84, '#b3a78e', { n: 4 }), repeat([[240, 0], [338, 0]], tower(0, 178, 24, 54, '#c9bfa8', { n: 3 })), s('M290 86V54', C.brownDk, 3), lionFlag(290, 54, 44),
        // soldiers behind the fence
        repeat([[206, 142, .95], [264, 152, 1], [326, 160, 1.05]], [s('M30 40V-42', C.brownDk, 4), p('M30-62l6 20h-12Z', C.snow), p('M-26 40C-22 14 22 14 26 40V56H-26Z', '#b3262c'), at(0, 0, .46, K.head({ hair: 'none' }), p('M-40 70C-46-10-44-54 0-56C44-54 46-10 40 70H26C36 30 34-26 0-28C-34-26-36 30-26 70Z', '#8b989f'), p('M-26 34C-20 60 20 60 26 34L34 72H-34Z', '#73818a'))]),
        repeat(front, post), s(curve(front.map(([x, y, k]) => [x, y - 26 * k])), '#6b4027', 9),
        // Irish king outside
        at(76, 292, 1, K.person(0, 0, 134, { dress: 'cloak', c: '#1f6b42', c2: '#e0a13a', hair: '#b5552b', long: true, hat: 'saxon', arms: [[[-8, -76], [-28, -70], [-38, -92]], [[8, -76], [28, -70], [38, -92]]], armC: '#e0a13a' }))]; } },

  { id: T + 'feudalism',
    alt: 'A huge ladder against a golden sky with a king on the top rung, two lords in the middle and four peasants at the bottom. Down the left side come blocks of green land with castles and cottages. Up the right side go three swords.',
    look: 'Land comes down the ladder from the king; fighting men go up it from the lords.',
    draw: () => { const turf = (x, y, k, thing) => at(x, y, k, p('M-40 0C-36 26-14 40 2 40C22 38 38 22 40 0Z', '#7a4a2b'), p('M0 0H40C38 22 22 38 2 40Z', C.ink, 'opacity=".2"'), e(0, 0, 40, 9, '#5f9a4a'), thing), up = (x, y) => s(`M${x} ${y}l-10 10M${x} ${y}l10 10M${x} ${y}v22`, '#8c2f22', 6);
      return [K.sky('#e9a02c', '#fbdf96'), K.rays(200, 40, 18, '#fff3c4', { opacity: .35 }), box(0, 284, 400, 16, '#6f8f3f'),
        s('M126 300L140 60M274 300L260 60', '#6b3a20', 13), s('M133 112H267M128 200H272M122 288H278', '#8a4f2a', 12), s('M136 156H264M126 244H274', '#6b3a20', 8),
        K.person(200, 107, 98, { dress: 'cloak', c: '#b3262c', c2: C.white, hair: '#8a5a2c', hat: 'fleur', arms: [[[-8, -74], [-30, -56], [-50, -62]], [[8, -74], [30, -60], [48, -66]]] }),
        repeat([[228, 195], [172, 195, 1, ' scale(-1 1)']], K.person(0, 0, 74, { dress: 'coat', c: '#2f5f8c', c2: C.goldLt, hat: 'cap', hatC: C.navy, hair: C.brownDk, arms: [[[8, -74], [26, -62], [40, -76]]] })),
        repeat([[146, 283], [182, 283], [218, 283], [254, 283]], K.person(0, 0, 62, { dress: 'tunic', c: '#6f8550', c2: '#4a3a28', hat: 'hood', hatC: '#5f4a34', legs: '#5f4a34', arms: [[[-8, -72], [-16, -52], [-12, -36]], [[8, -72], [16, -52], [12, -36]]] })),
        turf(66, 70, 1.3, K.castle(0, -2, .42, '#a9a596')), turf(66, 164, 1.02, [K.house(-24, -2, 22, 16, C.paper, '#8f4a2c'), K.oak(16, -2, .3)]), turf(66, 246, .75, K.house(-12, -2, 24, 18, C.paper, '#8f4a2c')),
        s('M22 130v16M110 130v16M30 212v14M102 212v14', '#8c2f22', 5),
        repeat([[336, 8], [336, 106], [336, 204]], [K.sword(0, 62, 56, 180), s('M-16 63H16', '#8c5a18', 7), up(-30, 26), up(30, 26)])]; } },

  { id: T + 'serfs',
    alt: 'A peasant in a hood digs with a wooden spade at dusk. The long strip of ploughed field he works on is also a ribbon: one end is knotted round his ankle, and the other end is held in a huge hand with jewelled rings, against the evening sky. A castle stands on the hill behind.',
    look: 'His strip of land is a home and a leash: the lord holds the other end.',
    draw: () => { const rib = 'M344 92C300 56 220 62 214 104C208 150 330 150 336 196C340 246 210 268 118 274';
      return [K.sky('#6d5a8c', '#e9a98c', { to: 210 }), c(166, 70, 30, '#fbdca8'), p('M0 190C60 160 120 170 180 176C260 150 330 120 400 116V300H0Z', '#4f4a63'), K.land([[0, 214], [120, 200], [260, 206], [400, 190]], '#5b6b45'), K.castle(44, 196, .72, '#38324a', '#f7d374'),
        s(rib, '#2f2433', 48, 'opacity=".35" transform="translate(5 9)"'), s(rib, '#7fa852', 46), s(rib, '#7a4a2b', 36), s(rib, '#5a3420', 22), s(rib, '#7a4a2b', 14), s(rib, '#c9a24a', 4, 'stroke-dasharray="0.1 11"'),
        // hand of the lord
        s('M420 50L372 78', '#8c1f3a', 58), s('M380 74L366 82', C.white, 52), at(352, 92, 1.25, K.hand('grip'), { flip: true, rot: -28 }), K.ring(330, 106, 8, '#2f7f86'), K.ring(346, 118, 7, C.red),
        // serf
        form('M96 208L92 280H112L118 232 128 280H148L142 206Z', '#8a7350', 'M120 200H150V290H126Z'), p('M88 276H113V288H82C80 282 84 278 88 276ZM126 276H150V288H120C118 282 122 278 126 276Z', '#3a261c'), 
        s('M92 268C100 276 114 274 116 266', '#7fa852', 13), s('M92 268C100 276 114 274 116 266', '#7a4a2b', 8), p('M112 262l24-8-6 16 10 12-26-8Z', '#7a4a2b'),
        form('M100 128C82 140 80 190 86 226H154C160 190 156 140 140 128Z', '#b0713a', 'M126 120H170V230H130Z'), s('M86 194H154', '#4a2d1f', 6),
        s('M176 132L196 262', '#5a3a22', 7), form('M186 250L206 247 212 280C206 290 196 292 192 284Z', '#8d9aa2', 'M200 240H220V300H202Z'),
        s('M102 146L118 180 168 168', '#c98548', 19), s('M144 142L172 150 178 142', '#c98548', 17), at(172, 168, .52, K.hand('fist')), at(172, 146, .5, K.hand('fist')),
        at(120, 96, .64, K.head({ hair: 'short', hairC: '#6b4027', beard: 'full', eyes: 'down' })), p('M88 128C80 70 96 54 122 54C148 54 162 72 152 128C146 134 134 136 140 122C148 90 142 72 120 72C98 72 92 92 100 122C104 136 92 134 88 128Z', '#5b6b45')]; } },

  { id: T + 'clans',
    alt: 'A red-haired chief in a saffron-yellow tunic stretches out his arms and his checked cloak flows down and becomes the whole landscape: hills with cottages, cattle and a stone tower. A thistle grows on one side of him and a shamrock on the other.',
    look: 'The land is the family’s own cloak: clans owned it, in the north of Scotland (thistle) and in Ireland (shamrock).',
    draw: () => { const cloak = 'M150 118C110 110 74 100 44 74C30 120 14 160-10 180V300H410V180C386 160 370 120 356 74C326 100 290 110 250 118Z';
      return [K.sky('#f0a868', '#fbe3b8', { to: 200 }), c(200, 84, 74, '#fff1c9'), p('M0 190L40 130 90 176V300H0ZM400 190L352 124 300 180V300H400Z', '#c98a78'),
        clip(cloak, box(-10, 60, 420, 250, '#2a6470'), range(5, i => s(`M-10 ${152 + i * 38}C80 ${120 + i * 38} 130 ${190 + i * 30} 200 ${166 + i * 36}C280 ${140 + i * 38} 330 ${190 + i * 34} 410 ${150 + i * 38}`, i % 2 ? '#7fae5a' : '#173f52', i % 2 ? 8 : 16, 'opacity=".8"')), range(9, i => s(`M${120 + i * 20} 60C${90 + i * 27} 140 ${20 + i * 45} 200 ${-60 + i * 65} 310`, i % 2 ? '#7fae5a' : '#173f52', i % 2 ? 6 : 14)), s('M-10 210C80 180 130 246 200 222C280 196 330 246 410 206M150 60C130 140 100 200 70 310M260 60C290 140 330 200 360 310', '#e0b04c', 2.500)),
        s('M150 118C110 110 74 100 44 74M250 118C290 110 326 100 356 74', '#e0b04c', 4),
        // chief
        form('M200 104C166 106 154 122 152 150L146 218C170 230 230 230 254 218L248 150C246 122 234 106 200 104Z', '#e6a92f', 'M208 100H260V230H216Z', '#7a4a10', .4), s('M168 128L160 214M184 134L180 222M216 134L220 222M232 128L240 214', '#c4821f', 3), s('M150 186H250', '#5a3420', 8),
        arm([[160, 126], [104, 118], [62, 84]], '#e6a92f', { w: 24, k: .62, pose: 'grip' }), arm([[240, 126], [296, 118], [338, 84]], '#c98a22', { w: 24, k: .62, pose: 'grip' }), 
        p('M152 128C170 112 230 112 248 128L200 160Z', '#2a6470'), c(200, 150, 9, C.goldLt), c(200, 150, 4, '#2a6470'),
        at(200, 70, .74, K.head({ hair: 'long', long: .55, hairC: '#c4532a', beard: 'full' })),
        // land on the cloak
        repeat([[74, 236, 1], [282, 246, 1.05]], [box(-20, -20, 40, 20, '#f0e6cc'), p('M-26-18L-14-40H14L26-18Z', '#b98f45'), box(-5, -13, 10, 13, C.ink)]), tower(338, 226, 24, 58, '#b9bfb4', { n: 3 }), repeat([[126, 278], [212, 286, 1.15]], cow(0, 0, .56, { col: '#b5602c', shag: '#d98a3d' })),
        K.thistle(20, 296, 1.1, { stem: 58, leaf: '#7fb47a', flower: '#c58ad0' }), shamrock(372, 266, 24, { leaf: '#5fc06a' })]; } },

  { id: T + 'black-death',
    alt: 'A dark street under a sickly yellow moon. A man in a hood and a woman in a white headscarf stand side by side with eyes lowered. Beside them is a third person’s shape, but only as an empty dotted outline. A candle burns in front of it and a rat sits on the ground.',
    look: 'Count three people, then take one away: the Black Death killed about one third of England.',
    draw: () => { const out = 'M310 126C286 130 268 146 264 166L258 262H392L386 166C382 146 364 130 340 126C356 112 364 92 362 70C358 26 292 26 288 70C286 92 294 112 310 126Z';
      return [K.sky('#1b2420', '#4c5a34', { to: 280 }), c(138, 30, 44, '#6b7a3a'), c(138, 30, 28, '#d9d06a'), [[0, 70, 60], [66, 46, 70], [274, 56, 60], [344, 40, 66]].map(([x, y, w]) => p(`M${x - 6} ${y + 40}L${x + w / 2} ${y} ${x + w + 6} ${y + 40}H${x + w}V270H${x}V${y + 40}Z`, '#141b19')),
        box(0, 250, 400, 50, '#0e1413'),
        bust(76, 136, 1.02, { c: '#7a4a2f', h: { hair: 'short', hairC: '#4a2d1f', beard: 'full', eyes: 'down' }, down: 130 }), p('M30 150C20 50 40 14 76 14C112 14 132 50 122 150C112 164 96 168 102 146C116 90 110 40 76 40C42 40 36 90 50 146C56 168 40 164 30 150Z', '#5a3322'),
        bust(200, 138, .98, { c: '#3f6a72', h: { hair: 'none', eyes: 'down' }, down: 130 }), p('M160 150C146 60 162 22 200 22C238 22 254 60 240 150C226 168 174 168 160 150ZM173 72C170 104 186 124 200 124C214 124 230 104 227 72C226 44 174 44 173 72Z', C.paper, 'fill-rule="evenodd"'), p('M210 24C238 30 252 66 240 150C234 158 222 162 212 162C234 130 236 60 210 24Z', C.ink, 'opacity=".2"'),
        p(out, '#0a0f0f', 'opacity=".55"'), s(out, '#e9e3b0', 4.500, 'stroke-dasharray="2 11"'),
        K.candle(325, 288, 34, { w: 14 }), c(325, 232, 30, '#f7d374', 'opacity=".22"'),
        at(232, 288, 1, s('M22-4C40 0 44-14 56-8', '#8a7a72', 4), p('M-26-6C-20-22 0-26 14-18C26-12 26 0 18 2H-16C-24 2-28-2-26-6Z', '#5a504a'), c(-10, -18, 5, '#8a7a72'), c(-17, -9, 2, C.goldLt))]; } },

  { id: T + 'black-death-effects',
    alt: 'One peasant in a straw hat stands with folded arms in a huge field of ripe wheat, his sickle over his shoulder. From the right, three rich sleeves push in, each holding out a bag of money. On the road behind, small figures walk to a town.',
    look: 'One worker left and three lords begging him: fewer hands meant higher wages, and people moved to town.',
    draw: () => [K.sky('#56b3b8', '#dff0da', { to: 170 }), K.cloud(110, 40, .6, C.white), K.land([[0, 160], [120, 146], [260, 152], [400, 140]], '#8fb45c'),
      // town and road
      at(262, 146, .62, repeat([[0, 0], [44, 2], [-42, 2]], timber(0, 0, 44, { roof: '#b0482f' })), form('M16 0V-84L30-112 44-84V0Z', '#c9bfa8', 'M30-120H50V4H30Z')), s('M262 150C236 160 206 156 176 172', '#efdcae', 9), repeat([[236, 160, 1], [218, 164, 1.1], [198, 170, 1.2]], K.person(0, 0, 22, { dress: 'tunic', c: '#7a3b3b', c2: C.paper })),
      p('M0 178C100 164 260 176 400 160V300H0Z', '#c98a22'), repeat(range(16, i => [6 + i * 27, 306 - (i % 2) * 14, 1]), wheat(0, 0, 118, { col: '#edb53c' })), 
      // sickle
      s('M58 204L36 126', '#6b4027', 9), p('M34 128C10 96 30 44 84 40C54 58 38 88 46 122Z', '#c6d2d6'), 
      bust(122, 154, 1.08, { c: '#4f7a52', h: { hair: 'bob', hairC: '#8a5227', turn: .6 }, down: 150 }), 
      p('M56 60C90 40 156 40 192 60C156 74 90 74 56 60Z', '#e0b04c'), form('M94 54C94 14 152 14 152 54C134 62 112 62 94 54Z', '#f0c868', 'M128 10H160V64H132Z'), s('M94 52C112 60 134 60 152 52', '#a3402c', 6),
      s('M66 196L84 236 150 226', '#628f62', 30), s('M180 196L164 242 96 244', '#3f6645', 30), at(162, 222, .72, K.hand('fist')), at(84, 246, .72, K.hand('fist'), { flip: true }),
      [[196, '#8c1f3a', '#6b2436', 96], [272, '#4a3a86', '#8a5430', 158], [226, '#1f5f7a', '#4a6b3a', 228]].map(([x, col, bag, y], i) => [s(`M420 ${y - 8}L${x + 74} ${y}`, col, 40), s(`M${x + 80} ${y}L${x + 70} ${y}`, C.white, 40), purse(x + 34, y + 12, i === 1 ? .8 : .95, bag)]), repeat([[254, 96], [330, 158], [284, 228]], at(0, 0, .92, K.hand('grip'), { flip: true }))] },

  { id: T + 'magna-carta',
    alt: 'In a bright green meadow by a river a gigantic parchment covered in lines stands like a wall. Beneath it, small and hunched, sits a crowned king with a great red seal hanging right over his head. Six barons with swords stand on each side of him.',
    look: 'The Great Charter hangs over King John: from now on even the king is under the law. Twelve barons see to it.',
    draw: () => [K.sky('#9fd6df', '#eaf6e4', { steps: 3, to: 150 }), box(0, 146, 400, 40, '#4b9db4'), K.foam([[14, 160, 40], [330, 164, 46], [350, 174, 30]], C.white), K.oak(28, 156, .5), K.oak(374, 154, .5), K.land([[0, 184], [200, 174], [400, 184]], '#6fb04f'), p('M0 250C130 236 270 236 400 250V300H0Z', '#54923f'),
      s('M96 236V6M304 236V6', '#6b4027', 9), sheet(200, 10, 208, 206, { rows: 9, lw: 4 }), box(90, 2, 220, 14, '#c9a566'), 
      wax(200, 164, 26, '#c02c30'),
      // king
      at(-60, -87, 1.3, e(200, 290, 46, 6, '#3b6e2e'), box(174, 262, 52, 26, '#7a4a2b'), form('M200 240C178 242 172 256 168 288H232C228 256 222 242 200 240Z', '#7a2f86', 'M204 236H240V290H208Z'), at(200, 236, .32, K.head({ hair: 'bob', hairC: '#6b4027', beard: 'pointed', eyes: 'down' })), K.crown('fleur', 200, 226, 28), s('M178 260L190 274 200 272M222 260L210 274 202 272', '#99509f', 9), at(198, 272, .22, K.hand('fist'))),
      // barons
      ['#b3262c', '#2f5f8c'].map((col, i) => repeat((i ? [[62, 250], [42, 292, 1.2], [122, 292, 1.2]] : [[24, 248], [100, 248], [82, 294, 1.2]]).flatMap(([x, y, k]) => [[x, y, k], [400 - x, y, k, ' scale(-1 1)']]), at(0, 0, .8, s('M26-64L34-124', C.snow, 5), s('M19-70L33-66', C.gold, 4), K.person(0, 0, 100, { dress: 'tunic', c: col, c2: C.brownDk, legs: '#73818a', arms: [[[8, -74], [22, -58], [26, -62]]], armC: '#8b989f' }), p('M-8-82C-12-106 12-106 8-82L5-86C6-98-6-98-5-86Z', '#8b989f'))))] },

  { id: T + 'magna-carta-terms',
    alt: 'A frowning crowned king pulls back both hands. On one side is an open chest of gold coins, on the other a rolled law with a seal, and above each stands a huge raised steel glove, palm out, blocking him.',
    look: 'Two steel gloves say stop: hands off our money and hands off our laws.',
    draw: () => { const glove = at(0, 0, 1, form('M-22 60L-18 14H20L26 60Z', '#8b989f', 'M6 0H40V70H8Z'), form('M-18 18C-24-8-20-24-16-28H18C24-22 26 4 20 18Z', '#a9b6bd', 'M6-30H40V20H6Z'), s('M-12-28V-62M0-30V-70M12-28V-64M22-22L26-50M-18-2L-36-24', '#c6d2d6', 11), s('M-12-40H-12.1M-12-52H-12.1M0-46V-46.1M0-58V-58.1M12-42V-42.1M12-54V-54.1', '#73818a', 4), s('M-20 20H22M-20 34H24', '#626e76', 4));
      return [box(0, 0, 400, 300, '#8c1a2c'), K.rays(200, 110, 18, '#e0565a', { opacity: .28 }), box(0, 246, 400, 54, '#4a1420'), box(0, 246, 400, 6, '#6b2432'),
        // king
        form('M200 140C150 142 122 160 112 200L104 300H296L288 200C278 160 250 142 200 140Z', '#2f3f86', 'M210 130H300V300H222Z'), p('M160 146C176 170 224 170 240 146L252 158C232 192 168 192 148 158Z', C.white), dots([[164, 166], [184, 176], [204, 178], [224, 172], [238, 162]], C.ink, 5),
        arm([[136, 184], [122, 234], [124, 176]], '#3f52a3', { w: 32, k: .85, pose: 'palm', cuff: C.white }), arm([[264, 184], [278, 234], [276, 176]], '#2a3775', { w: 32, k: .85, pose: 'palm', cuff: C.white, under: true }),
        at(200, 96, .92, K.head({ hair: 'bob', hairC: '#6b4027', beard: 'pointed' })), K.crown('fleur', 200, 68, 78), s('M182 78L194 84M218 78L206 84', '#3a2217', 4),
        // chest and law
        form('M16 286V232H112V286Z', '#7a4a2b', 'M76 220H120V290H76Z'), K.hoard([[34, 234, 1], [58, 236, 1], [82, 234, 1], [100, 236, 1], [46, 218, 1], [72, 216, 1]], 26, 6), p('M12 228H116V242H12Z', '#5a3420'), s('M34 242V286M94 242V286', C.gold, 6), box(57, 240, 14, 16, C.gold),
        form('M292 210H380V286H292Z', C.paper, 'M350 200H390V290H352Z', C.tan, .4), form('M284 200H388V216H284ZM284 276H388V290H284Z', '#d8bc84', 'M350 190H400V296H356Z'), s('M306 230H366M306 242H366M306 254H346', C.tan, 4), wax(364, 262, 12, '#c02c30'),
        at(52, 138, 1.15, glove), at(348, 138, 1.15, glove, { flip: true })]; } },

  { id: T + 'common-law',
    alt: 'Two halves. On the left, on golden sand, a judge in a red robe and white cap carefully puts his feet into a long line of footprints left by the judges walking ahead. On the right, on Scottish blue, another judge looks up a page in an enormous book with a thistle on it.',
    look: 'England follows in earlier judges’ footsteps. Scotland looks it up, because it is written down.',
    draw: () => [box(0, 0, 200, 300, '#f2c56e'), K.sky('#f7dc9c', '#fbeec8', { steps: 2, to: 120 }), box(0, 110, 200, 190, '#e2a94e'), p('M0 110C60 100 140 116 200 106V130H0Z', '#efc070'),
      repeat(range(9, i => { const q = i / 8; return [104 + q * 62 + (i % 2 ? 15 : 0) * (1 - q * .6), 286 - q * 136, 1 - q * .62]; }), p('M-9 4C-11-4-4-12 2-13C8-13 9-6 6 0C4 4 5 8 1 10C-4 11-8 9-9 4Z', '#a86f2a')),
      repeat([[158, 146], [176, 134, .8], [190, 126, .6]], K.person(0, 0, 44, { dress: 'cloak', c: '#b3262c', back: true, hair: C.white })), at(-4, 58, .8,
      e(66, 290, 60, 7, '#a86f2a'), form('M66 118C44 122 34 150 32 190L22 268H112L102 190C100 150 90 122 66 118Z', '#c02c30', 'M72 110H120V270H80Z'), p('M44 130C54 142 80 142 90 130L98 146C80 162 54 162 36 146Z', C.white), p('M44 266H64V284H36C34 276 38 270 44 266ZM78 262H98L108 278H82Z', '#2b1a14'), 
      s('M40 156L20 190 34 204', '#d9484a', 18), s('M94 156L112 188 130 184', '#a02430', 18), at(36, 204, .5, K.hand('fist')), at(134, 183, .56, K.hand('open'), { rot: 10 }),
      at(68, 90, .66, K.head({ hair: 'none', hairC: C.stoneDk, old: true, eyes: 'down' })), p('M44 92C36 46 50 34 68 34C86 34 100 46 92 92L86 84C88 62 80 58 68 58C56 58 48 62 50 84Z', C.white)),
      // Scotland
      box(200, 0, 200, 300, '#1f5a9c'), p('M200 0H214L400 270V300H386L200 32ZM400 0H386L200 270V300H214L400 32Z', '#dbe8f0', 'opacity=".28"'), box(196, 0, 8, 300, C.white),
      form('M300 96C268 98 254 118 250 150L244 240H356L350 150C346 118 332 98 300 96Z', '#2b2438', 'M306 90H360V240H312Z', '#000000', .4), p('M286 104L300 130 314 104Z', C.white),
      at(300, 70, .7, K.head({ hair: 'bob', hairC: '#8a4a26', beard: 'full', eyes: 'down' })), p('M262 56C254 30 276 22 300 22C324 22 346 30 338 56C322 46 278 46 262 56Z', '#17131f'),
      form('M214 176C240 162 280 164 300 180C320 164 360 162 386 176V276C360 262 320 264 300 280C280 264 240 262 214 276Z', '#7a2f3a', 'M300 150H390V290H300Z'), p('M222 172C246 158 282 160 300 176C318 160 354 158 378 172V262C354 250 318 252 300 268C282 252 246 250 222 262Z', C.paper), p('M300 176C318 160 354 158 378 172V262C354 250 318 252 300 268Z', '#e6d2a2'), s('M300 176V266', C.tan, 3),
      s(range(5, i => `M314 ${190 + i * 14}Q340 ${178 + i * 14} 366 ${184 + i * 14}`).join(''), '#a98d5a', 4), K.thistle(260, 246, .82, { stem: 28 }),
      s('M352 140L378 190 362 208', '#3d3350', 20), s('M372 202L362 208', C.white, 17), at(358, 210, .62, K.hand('open'), { flip: true, rot: -14 }), p('M286 300L292 274H308L314 300Z', '#4a2d1f')] },

  { id: T + 'two-languages',
    alt: 'A peasant with a hoe stands next to a brown and white cow; opposite, a lord and lady in rich clothes stroll beside roses and a peacock-blue hedge. A green speech bubble grows from the peasant and a pink one from the lord. Where the two overlap, a feather pen writes on a parchment.',
    look: 'Peasant’s COW on one side, lord’s PARK and BEAUTY on the other. The two languages overlap and become English.',
    draw: () => [box(0, 0, 400, 300, '#cfe8c4'), p('M200 0H400V300H200Z', '#f7d3cf'), 
      // bubbles
      p('M70 176L92 132 124 150Z', '#5b9a4a'), p('M330 176L276 150 308 130Z', '#d8577a'), c(148, 90, 82, '#5b9a4a'), c(252, 90, 82, '#d8577a'), clip('M170 90A82 82 0 0 1 200 26.600A82 82 0 0 1 230 90A82 82 0 0 1 200 153.400A82 82 0 0 1 170 90Z', box(160, 0, 80, 180, '#f2c14e')),
      s('M84 66H118M84 84H106M84 102H122M96 120H118', '#d8efc4', 7), s('M282 66q8-10 16 0t16 0M290 86q8-10 16 0t16 0M282 106q8-10 16 0t16 0', '#fbd9dc', 6),
      p('M200 26.600A82 82 0 0 1 200 153.400A82 82 0 0 1 200 26.600Z', '#f2c14e'), sheet(200, 58, 42, 58, { rows: 4 }), quill(206, 106, 76, 16, C.white),
      p('M0 250C70 236 140 240 200 250V300H0Z', '#6b9a3f'), p('M200 250C270 238 340 240 400 248V300H200Z', '#3f7f66'),
      cow(142, 278, 1.05, { col: '#8c4a2a', patch: C.paper }),
      s('M30 284L44 170', '#5a3a22', 5), p('M34 170L62 162 60 172 42 178Z', '#8d9aa2'), K.person(62, 286, 124, { dress: 'tunic', c: '#a9743f', c2: '#4a3a28', legs: '#5b6b45', hair: '#6b4027', hat: 'hood', hatC: '#4f6b35', arms: [[[-8, -72], [-20, -60], [-22, -72]], [[8, -72], [24, -56], [36, -60]]], armC: '#a9743f' }),
      // lord and lady
      bush0(228, 266), K.repeat([[222, 246], [240, 236], [246, 256], [390, 250], [376, 238]], K.rose(0, 0, 8, '#d8304a', '#2f6d4a')),
      K.person(300, 286, 124, { dress: 'gown', c: '#7a3f8c', c2: '#e9c46a', hair: '#c98b3e', long: true, arms: [[[-8, -74], [-18, -58], [-8, -48]], [[8, -74], [20, -60], [30, -58]]], armC: '#93549f' }), K.crown('circlet', 300, 166, 20), 
      K.person(346, 286, 130, { dress: 'coat', c: '#1f4f8c', c2: '#e9c46a', legs: '#b3262c', hair: '#3a261c', hat: 'coronet', arms: [[[-8, -74], [-22, -60], [-34, -60]], [[8, -74], [22, -62], [30, -76]]], armC: '#2f65a8' })] },

  { id: T + 'tudor-rose',
    alt: 'An enormous rose, red outside and white inside, opens like a sun. Its green stem grows up between a bridegroom in red and a bride in white, who stand on its two leaves and join hands.',
    look: 'A wedding drawn as a flower: red Lancaster puts its petals round white York.',
    draw: () => [box(0, 0, 400, 300, '#a9d2b4'), K.rays(200, 108, 20, '#e4f3dc', { opacity: .55 }), 
      s('M200 300C196 260 204 220 200 180', '#2f6b42', 12), form('M196 290C150 300 90 296 50 268C90 244 160 252 196 290Z', '#3f8a52', 'M50 268L196 290V310H50Z'), form('M204 290C250 300 310 296 350 268C310 244 240 252 204 290Z', '#3f8a52', 'M350 268L204 290V310H350Z'), 
      tudorRose(200, 92, 84),
      at(142, 276, 1, K.person(0, 0, 116, { dress: 'coat', c: '#b3262c', c2: '#e9c46a', legs: '#5a1420', hair: '#6b4027', long: true, hat: 'cap', hatC: '#1d1a26', arms: [[[-8, -74], [-20, -58], [-14, -46]], [[8, -74], [22, -58], [44, -56]]], armC: '#c93a3a' })),
      at(258, 276, 1, K.person(0, 0, 112, { dress: 'gown', c: C.white, c2: '#e9d9a6', hair: '#d08a3a', long: true, hat: 'circlet', arms: [[[8, -74], [20, -58], [14, -46]], [[-8, -74], [-22, -60], [-46, -58]]], armC: '#eee6d4' })), c(199, 211, 5, C.goldLt)] },
];
function bush0(x, y) { return bush(x, y, 1.1, '#1f7a7a') + bush(384, 262, 1, '#1f7a7a'); }
