// The values topic, facts without look-alike sets. One oversized object and one dominant colour each; see ../kit.mjs.
import * as K from '../kit.mjs';
import * as G from '../props/government.mjs';
import * as F from '../props/festivals.mjs';
import * as V from '../props/values.mjs';
const { C, p, s, c, e, box, at, form, curve, range, repeat, mix, clip, dots } = K;
const SK = V.SK;

export default [
  { id: 'values.five-principles',
    alt: 'A giant open hand rises in front of green rays. A round badge sits on each of its five fingertips: a voting paper with a cross, a judge’s hammer, a white bird in flight, two clasped hands of different skin colours, and a party cake under bunting.',
    look: 'Five principles, five fingers: vote on the thumb, then the law’s hammer, a free bird, clasped hands for tolerance, and a street party cake.',
    draw: () => { const tips = [[62, 158, '#1f3158'], [124, 66, '#b93a2c'], [204, 42, '#3f9ccf'], [284, 70, '#7a4a94'], [342, 146, '#e5a52f']];
      return [box(0, 0, 400, 300, '#0f4a4a'), K.rays(204, 220, 20, '#1f6b62', { opacity: .9 }),
        s('M164 262C130 240 104 210 68 168', C.skinDk, 46), s('M160 262C128 238 100 206 66 166', C.skin, 40),
        s('M172 210L130 86M204 204V70M236 210L278 88M262 236L334 158', C.skin, 40), s('M188 196L160 116M220 196L222 112M250 206L272 142M273 224L306 188', C.skinDk, 4),
        form('M142 196C150 176 262 178 284 214C290 250 266 270 262 300H156C152 268 132 250 142 196Z', C.skin, 'M226 180H300V300H214C240 270 246 230 226 180Z', C.skinDk, .55), s('M168 262C196 250 200 226 186 208M178 214Q220 200 262 226', C.skinDk, 4),
        p('M146 288H272V300H146Z', C.white),
        tips.map(([x, y, col]) => c(x, y, 41, C.goldLt) + c(x, y, 36, col)),
        V.ballot(62, 158, .95, -6), V.gavel(116, 64, .72, '#e0a35c'), G.dove(206, 50, .44), V.shake(284, 70, .56, [SK[0], '#3fae9a'], [SK[2], '#f0b43c'], { len: 62 }),
        V.bunting([310, 124], [374, 124], 5, 4, [C.red, C.white], 13), V.cake(342, 172, .56)]; } },

  { id: 'values.no-extremism',
    alt: 'A woman in the doorway of a bright house swings a giant broom and sweeps a heap of spiky black balls with angry eyes off the step. Neighbours of different ages and faiths watch from the lit windows.',
    look: 'Everyone in the house belongs; hatred, the spiky black burrs, is swept off the step.',
    draw: () => { const burr = at(0, 0, 1, F.star(0, 0, 40, '#17131f', 13, .62), c(0, 0, 25, '#2b2438'), p('M-15-8L-3-2-14 3ZM15-8L3-2 14 3Z', '#ff5a45'), s('M-9 13Q0 6 9 13', '#ff5a45', 3));
      const win = (x, y, o, col, hat) => box(x - 27, y - 32, 54, 64, C.white) + clip(`M${x - 22} ${y - 27}h44v54h-44Z`, box(x - 22, y - 27, 44, 54, '#ffd970'), F.bust(x, y + 22, .42, { c: col, h: o }), hat);
      return [K.sky('#4b5fa8', '#a8b7dd', { steps: 4, to: 250 }), p('M0 262H400V300H0Z', '#5d6b7a'), p('M0 262H400V270H0Z', '#78889a'),
        box(146, 0, 254, 262, '#e2683f'), K.brick(146, 0, 254, 262, 13, 6, '#cf5631', 2),
        win(184, 52, { hair: 'none', beard: 'full', beardC: '#2b2226', ...SK[1] }, '#3f7d4e', p('M170 34C166 10 202 10 198 34Q184 24 170 34Z', '#3f78ab')), win(254, 52, { hair: 'bob', hairC: '#d9dde0', old: true, ...SK[2] }, '#f3c23c'), win(362, 52, { hair: 'none' }, '#2f7f86', p('M344 84C336 14 388 14 380 84L374 84C378 34 346 34 350 84Z', '#8a5fb0') ),
        // door
        p(K.arch(256, 100, 86, 164), C.white), p(K.arch(264, 108, 70, 156), '#fbe08a'), p('M264 262L232 272H366L334 262Z', '#fff2bd'), p('M334 262V140L352 128V274Z', '#1f5f6b'), box(240, 262, 118, 12, '#d9d3c3'), box(228, 274, 142, 12, '#bfb8a6'),
        // sweeper
        K.person(296, 264, 142, { dress: 'gown', c: '#2f7f86', c2: C.white, hair: '#5a2f1c', long: true, }),
        s('M338 146L128 236', '#8a5a2e', 9), s('M338 144L128 234', '#d59a52', 4), at(128, 232, 1, form('M-6-22H10V22H-6Z', C.red, 'M0 0H20V30H0Z'), form('M-6-24L-58-40C-66-10-62 26-54 44L-6 24Z', '#f0bd55', 'M-80 6H10V60H-80Z', C.goldDk, .6), s('M-12-14L-56-24M-12-4L-60-4M-12 6L-58 14M-12 16L-55 32', C.goldDk, 3), { rot: -23 }),
        s('M284 158L262 184', '#24646a', 11), c(260, 182, 6.5, C.skin), s('M308 158L320 172 310 160', '#24646a', 11), c(309, 159, 6.5, C.skin),
        repeat([[40, 118, .83, ' rotate(-20)'], [34, 196, 1.13, ' rotate(14)'], [96, 156, .7, ' rotate(24)'], [84, 276, .87, ' rotate(-10)'], [16, 272, .73, ' rotate(8)']], burr), s('M118 172L104 178M66 144l-14-6M70 236l-16 4', C.white, 4)]; } },

  { id: 'values.rule-of-law',
    alt: 'A golden coach with a coronet on its roof and a duke at the window waits beside a green dustcart driven by a dustman. Both have stopped at the same huge red traffic light, which has a small golden Lady Justice with level scales on top.',
    look: 'The duke’s golden coach and the dustman’s lorry must stop at the same red light.',
    draw: () => { const wh = (x, y, r, col) => c(x, y, r, C.ink) + c(x, y, r * .55, col);
      return [K.sky('#cfd9ee', '#eef1f7', { steps: 3, to: 150 }), p('M0 150V92h22V70h26v30h30V62h34v44h26V80h30v24h34V58h26v36h34v56Z', '#b3c0dd'), box(0, 142, 400, 158, '#6b7286'), box(0, 142, 400, 9, '#cdd2dd'), s('M10 206H70M100 206H160M190 206H240', C.white, 5), box(270, 151, 12, 149, C.white),
        // coach and horse
        F.horse(222, 192, .52, { col: C.white }), s('M206 142Q190 152 152 152', C.goldDk, 4), 
        at(84, 190, 1, s('M-60-22Q0-2 62-24', C.goldDk, 6), wh(-42, -12, 21, C.gold), wh(46, -8, 17, C.gold), form('M-54-90H54C62-60 48-32 32-22H-32C-48-32-62-60-54-90Z', C.gold, 'M14-100H70V0H10Z', C.goldDk, .7), box(-58, -96, 116, 9, C.goldLt), p('M-26-82H26V-46H-26Z', '#5b2333'), clip('M-26-82H26V-46H-26Z', F.bust(0, -44, .36, { c: C.red, h: { hair: 'swept', hairC: '#c9c4ba', old: true }, collar: C.white })), s('M-44-80Q-46-56-36-36M44-80Q46-56 36-36', C.goldLt, 3), K.crown('coronet', 0, -97, 46)),
        // dustcart
        at(120, 284, 1, form('M-112-20V-92L-96-104H34V-20Z', '#2f9a5c', 'M-112-46H40V-10H-112Z'), s('M-84-96V-28M-56-96V-28M-28-96V-28M0-96V-28', '#247a49', 5), p('M-112-92L-128-78V-34L-112-20Z', '#1d6239'), form('M38-20V-92H92L110-54V-20Z', '#f2b632', 'M38-44H120V-10H38Z', C.goldDk, .5), p('M52-84H88L100-54H52Z', '#d7eef2'), clip('M52-84H88L100-54H52Z', F.bust(72, -46, .32, { c: '#f3862b', h: { ...SK[2], hat: 'flat', hatC: '#2b4a3a', trim: '#f2d94a' } })), box(-128, -24, 240, 8, '#29303d'), wh(-78, -8, 19, C.stone), wh(66, -8, 19, C.stone), c(107, -30, 5, C.goldLt)),
        // the light
        c(338, 124, 62, '#ff5a45', 'opacity=".28"'), box(330, 200, 16, 92, '#2b3342'), box(312, 286, 52, 14, '#2b3342'), form('M308 78H368V214H308Z', '#1b222e', 'M344 70H380V220H344Z', '#000000', .4), c(338, 108, 25, '#ff3b2d'), c(330, 100, 8, '#ffb0a0'), c(338, 156, 17, '#4a3d1c'), c(338, 194, 13, '#1d4030'),
        K.person(338, 78, 66, { dress: 'gown', c: C.gold, c2: C.goldLt, skin: C.goldLt, hair: C.goldDk, hat: 'circlet', arms: [[[-8, -78], [-30, -76]], [[8, -78], [30, -76]]] }), s('M318 28V2M313 23H323', C.goldDk, 3.5), s('M358 28V34M346 34H370M346 34L341 48M346 34L351 48M370 34L365 48M370 34L375 48', C.goldDk, 2), p('M339 48H353Q346 56 339 48ZM363 48H377Q370 56 363 48Z', C.goldDk)]; } },

  { id: 'values.community-life',
    alt: 'A big purple armchair stands empty with its slippers left behind. The person who sat there has rolled up her sleeves and is carrying a cake to a long table in the street, where neighbours wave under rows of bunting.',
    look: 'The armchair is empty: she has rolled up her sleeves and joined the street party.',
    draw: () => [K.sky('#ffd45e', '#ffeaa8', { steps: 3, to: 150 }), [[204, '#f08a5d'], [272, '#79b8a6'], [340, '#e9a0a8']].map(([x, w]) => form(`M${x} 160V84L${x + 34} 56 ${x + 68} 84V160Z`, w, `M${x + 44} 40H${x + 70}V170H${x + 44}Z`, C.ink, .12) + p(`M${x + 12} 92h14v20h-14ZM${x + 40} 92h14v20h-14Z`, C.white)), box(0, 156, 400, 144, '#f6c24a'), p('M0 156H400V166H0Z', '#e0a02e'),
      V.bunting([0, 20], [210, 16], 18, 9, [C.red, C.white, '#2f7f86'], 18), V.bunting([210, 16], [400, 26], 16, 8, ['#2f7f86', C.red, C.white], 18),
      // neighbours and table
      [[284, SK[2], '#3f78ab', '#1d1a20', 0], [326, SK[0], '#b0467a', '#d9dde0', 1], [370, SK[1], '#4f8f53', '#2b2226', 0]].map(([x, k, col, h, l], i) => K.person(x, 262, 130, { dress: 'suit', c: col, c2: C.white, skin: k.skin ?? C.skin, hair: h, long: l, arms: i === 1 ? [[[9, -78], [20, -90], [18, -112]]] : [[[-9, -78], [-20, -92], [-17, -113]]] })),
      form('M250 208H400V288H262Z', C.white, 'M250 208H400V218H250Z', '#8fa2bd', .4), s('M276 222V284M304 222V288M332 222V288M360 222V288M388 222V288', '#d8453a', 9, 'opacity=".55"'), V.mug(284, 210, .46, '#79b8a6'), V.cake(340, 208, .42, '#fff3c4', '#8a4f2b'), V.mug(386, 210, .46, '#f08a5d'),
      e(88, 288, 92, 11, C.goldDk, 'opacity=".5"'), V.armchair(86, 288, 1.12),
      p('M106 284C106 276 124 274 134 280C140 284 138 290 130 290H112C106 290 106 288 106 284ZM70 292C70 284 88 282 98 288C104 292 102 298 94 298H76C70 298 70 296 70 292Z', '#e4573f'),
      // she carries the cake
      K.person(214, 292, 186, { dress: 'tunic', c: '#2f7f86', c2: '#1c4b56', legs: '#31405f', hair: '#7a3b1e', long: true }), V.cake(256, 178, .78),
      s('M202 148L208 184 234 182', '#24626a', 16), s('M212 186L238 182', C.skinDk, 12), s('M212 184L238 180', C.skin, 11), c(242, 180, 8, C.skin), s('M205 178l8 13', C.white, 6)] },

  { id: 'values.respect-law',
    alt: 'In a dark green pub two people face each other across a table with two glasses of beer. Their speech bubbles clash, red triangles against blue dots, but below them their hands are clasped in a big handshake.',
    look: 'The opinions in the bubbles clash, but the hands still shake: everyone has the right to their own.',
    draw: () => { const pint = x => at(x, 288, 1, form('M-15-58H15L11 0H-11Z', '#e39a2e', 'M4-60H20V4H2Z', '#8a4f16', .4), p('M-17-60C-20-74 20-74 17-60C16-52-16-52-17-60Z', C.white));
      return [box(0, 0, 400, 300, '#1f4a3c'), range(9, i => box(i * 46, 120, 40, 120, '#285a49')), box(0, 112, 400, 8, '#d0a04a'), c(200, 0, 90, '#f4d27a', 'opacity=".18"'), c(200, 0, 52, '#f4d27a', 'opacity=".25"'),
        // bubbles
        p('M30 10H172L196 34 176 48 200 66 178 84H112L96 106 90 84H30Q14 84 14 68V26Q14 10 30 10Z', '#fff4dc'), p('M370 10H214L236 32 214 48 238 68 220 84H288L304 106 310 84H370Q386 84 386 68V26Q386 10 370 10Z', '#1d3f66'),
        p('M34 66L52 34 70 66ZM78 66L96 34 114 66ZM122 66L140 34 158 66Z', '#d8402f'), dots([[262, 48], [306, 48], [350, 48]], '#7cc8ee', 30),
        // the two
        form('M-10 300V230C0 196 44 190 82 192C118 200 124 240 126 300Z', '#c2542f', 'M80 180H140V300H84Z'), form('M410 300V230C400 196 356 190 318 192C282 200 276 240 274 300Z', '#5a7fb8', 'M330 180H420V300H336Z'),
        at(80, 150, 1.02, K.profile(), p('M-40 8C-52-30-30-56 2-54C18-54 26-40 22-30C8-36-6-30-8-14L-14 0-16 14H-36Z', '#e0a13c')), at(322, 150, 1.02, K.profile(SK[2]), p('M-38 10C-50-28-34-54 0-53C18-52 24-40 22-32C6-36-4-28-8-12L-18-2-20 14H-36Z', '#17131a'), p('M-10 20C0 30 8 32 26 27L23 34C27 44 20 54 6 50C-6 46-10 36-10 20Z', '#17131a'), { flip: true }),
        box(0, 284, 400, 16, '#7a4422'), box(0, 284, 400, 5, '#b06c38'), pint(36), pint(364), V.shake(200, 238, 1.35, [SK[0], '#c2542f'], [SK[2], '#5a7fb8'], { len: 92 })]; } },

  { id: 'values.fairness',
    alt: 'A tidy queue at a pink and mint ice cream van. A tiny girl is at the front and gets her cone first. A very tall guardsman in a bearskin hat waits behind her, then an old lady with a stick, a man in a suit, a cook and, last of all, a corgi.',
    look: 'The smallest is first in the queue, so even the giant guardsman waits his turn.',
    draw: () => [K.sky('#ffc2cf', '#ffe3e6', { steps: 3, to: 230 }), box(0, 256, 400, 44, '#c9798c'), box(0, 256, 400, 8, '#e59aa9'), c(330, 50, 30, '#fff3d6'),
      // van
      form('M-20 66H118Q132 66 132 80V252H-20Z', '#7fd1bd', 'M-20 180H140V260H-20Z', '#2f7f86', .35), box(-20, 176, 152, 8, C.white), p('M6 86H112V160H6Z', '#1f5560'), F.bust(58, 162, .62, { c: C.white, h: { ...SK[1], hairC: '#2b2226', hat: 'flat', hatC: C.white, trim: '#e8607a' }, down: 0 }), box(-20, 158, 140, 22, '#7fd1bd'), box(0, 156, 118, 8, C.white),
      p('M-4 84H122L130 104Q120 114 109 104 99 114 88 104 78 114 67 104 57 114 46 104 36 114 25 104 15 114 4 104-6 114-14 104Z', '#e8607a'), p('M25 84H46V104Q36 114 25 104ZM67 84H88V104Q78 114 67 104Z', C.white), c(38, 254, 22, C.ink), c(38, 254, 10, C.white),
      at(66, 64, 1, p('M-14-18H14L0 26Z', '#d99a4e'), c(0, -26, 19, '#fff3d6'), c(-10, -14, 11, '#fff3d6'), c(11, -14, 11, '#fff3d6'), c(4, -46, 6, C.red)),
      s('M90 140L128 160', C.white, 14), c(136, 164, 7, C.skin2), at(140, 162, .62, p('M-9-6H9L0 24Z', '#d99a4e'), c(0, -12, 12, '#ff8fa3')),
      // queue
      K.person(166, 280, 92, { dress: 'gown', c: '#f2b632', c2: '#ffe39a', hair: '#7a3b1e', long: true, arms: [[[-8, -78], [-20, -96], [-24, -112]]] }),
      K.person(214, 282, 172, { dress: 'coat', c: '#cf2f2a', c2: '#cf2f2a', legs: '#1b1f2b', hair: '#1b1f2b' }), s('M213 144V236', C.goldLt, 3), box(188, 196, 52, 8, C.white), p('M196 128C186 60 242 60 232 128Q214 114 196 128Z', '#1b1a22'), s('M202 128Q214 146 226 128', C.goldDk, 2.5),
      K.person(262, 282, 122, { dress: 'gown', c: '#7a4a94', c2: '#b79ac0', hair: '#e3e3e3', long: true, arms: [[[-9, -76], [-18, -58], [-22, -46]]] }), s('M235 282V220q0-8-8-8', C.brownDk, 4),
      K.person(300, 282, 140, { dress: 'suit', c: '#31405f', c2: C.white, legs: '#232c42', skin: C.skin3, hair: '#17131a' }), K.person(334, 282, 132, { dress: 'coat', c: C.white, c2: '#dfe8ea', legs: '#4a5a6a', hair: '#d98a3d' }), p('M324 158C314 130 354 130 344 158Z', C.white),
      K.corgi(367, 288, .6, '#d98a3d', C.white), s('M150 293H392', '#a95a6e', 3, 'stroke-dasharray="8 8"')].flat() },

  { id: 'values.family',
    alt: 'Inside an aeroplane yellow oxygen masks hang from the ceiling. A father already has his own mask on and is holding a second mask to the face of the little girl beside him, while her grandmother wears a third.',
    look: 'His own mask first, then his family’s: look after yourself and those beside you.',
    draw: () => { const mask = (x, y, k) => at(x, y, k, s('M-30-14Q0-2 30-14', '#f4f1e6', 4), form('M-17-8H17L12 20Q0 28-12 20Z', '#ffc928', 'M3-14H24V30H3Z', '#c0750c', .4), e(0, -8, 17, 5, '#ffe074'), c(0, 25, 5, '#c0750c')), hose = (x, y) => s(`M${x} 26C${x - 8} 60 ${x + 8} ${y - 60} ${x} ${y}`, '#f4f1e6', 4);
      return [box(0, 0, 400, 300, '#c3d9e6'), box(0, 0, 400, 28, '#8fb0c4'), box(0, 24, 400, 6, '#6f94ab'), [40, 200, 360].map(x => form(`M${x - 28} 84C${x - 28} 48 ${x + 28} 48 ${x + 28} 84V112C${x + 28} 148 ${x - 28} 148 ${x - 28} 112Z`, '#e9f2f6', 'M0 0Z') + p(`M${x - 20} 84C${x - 20} 58 ${x + 20} 58 ${x + 20} 84V110C${x + 20} 138 ${x - 20} 138 ${x - 20} 110Z`, '#4fa3d9')), K.cloud(200, 122, .3, C.white), K.cloud(42, 100, .3, C.white), K.cloud(358, 118, .3, C.white),
        [[52, 100], [186, 128], [322, 86]].map(([x, w]) => form(`M${x - w / 2} 300V166Q${x - w / 2} 140 ${x - w / 2 + 24} 140H${x + w / 2 - 24}Q${x + w / 2} 140 ${x + w / 2} 166V300Z`, '#2f6f95', `M${x + w * .2} 130H400V300H${x + w * .2}Z`)),
        [52, 186, 306].map(x => box(x - 16, 24, 32, 10, '#4d7389')), hose(52, 176), hose(186, 140), hose(306, 214),
        F.bust(52, 238, .82, { c: '#8a5fb0', h: { hair: 'swept', hairC: '#e6e3dc', old: true } }), mask(52, 204, .82), F.bust(186, 214, 1.06, { c: '#e2603f', wide: 58, h: { hairC: '#3b2219' } }), mask(186, 170, 1.06),
        F.bust(312, 284, .8, { c: '#4fae7a', wide: 46, h: { hair: 'long', hairC: '#7a3b1e' } }), mask(312, 252, .82),
        F.arm([[240, 262], [262, 282], [282, 270]], '#e2603f', { w: 30, k: .62, pose: 'grip', turn: 10 })]; } },

  { id: 'values.area',
    alt: 'A small green and blue planet with a whole street wrapped round the top: houses, trees and a lamp post. A neighbour sweeps the pavement, another picks up litter, and a giant hand waters it all from a red watering can.',
    look: 'Care for your street and you care for the planet it stands on.',
    draw: () => { const R = 158, on = (a, ...k) => at(200, 322, 1, at(0, -R, 1, k), { rot: a });
      return [K.sky('#8fdcc4', '#dff5e4', { steps: 4 }), c(200, 322, 230, C.white, 'opacity=".25"'), c(200, 322, 196, C.white, 'opacity=".3"'),
        on(-52, K.oak(0, 2, .5, '#3f8f4a')), on(-40, K.house(-19, 2, 38, 40, '#f3a13a', '#8a3b2a')), on(-24, K.house(-19, 2, 38, 48, '#e2603f', '#31405f')), on(-10, K.oak(0, 2, .46, '#5fa845')), on(4, K.house(-19, 2, 38, 42, '#f6dc8a', '#2f7f86')), on(19, K.house(-19, 2, 38, 50, '#b0467a', '#3b2547')), on(33, s('M0 0V-52', C.ink, 4), p('M-7-52H7L4-68H-4Z', C.goldLt), p('M-9-68H9L0-76Z', C.ink)), on(47, K.oak(0, 2, .6, '#3f8f4a')),
        form(`M${200 - R} 322A${R} ${R} 0 0 1 ${200 + R} 322Z`, '#3a93c9', 'M250 100H400V330H290C320 260 300 200 250 160Z', '#123a5a', .35),
        clip(`M${200 - R} 322A${R} ${R} 0 0 1 ${200 + R} 322Z`, c(200, 322, R - 5, 'none', 'stroke="#c9c3b4" stroke-width="11"'), p('M78 214C120 190 168 204 160 232C150 250 176 268 150 300H96C100 270 60 250 78 214Z', '#57a84c'), p('M210 196C250 184 330 210 322 236C300 230 292 250 296 270C280 290 250 280 246 256C222 256 206 226 210 196Z', '#57a84c'), p('M196 274C214 266 226 284 218 300H190Z', '#57a84c')),
        // two neighbours on the near pavement
        on(-31, K.person(0, 13, 48, { dress: 'coat', c: '#1f3158', c2: '#f3f0e6', skin: C.skin3, hair: '#17131a', arms: [[[8, -76], [20, -62], [28, -58]]] }), s('M8-24L24 12', C.brownDk, 3), p('M18 6L30 8 34 18 18 16Z', C.gold)), on(12, K.person(0, 13, 48, { dress: 'gown', c: '#cf2f2a', c2: '#cf2f2a', hair: '#e0a13c', long: true, arms: [[[-8, -76], [-20, -60], [-28, -56]]] }), s('M-13-12L-24 12', C.ink, 2.5), p('M-32 6h12v9h-12Z', C.white)),
        // watering can
        s('M330 34C380-6 412 40 372 84', '#8a2a22', 12), form('M296 34H366L374 104H290Z', '#d8402f', 'M340 20H390V110H336Z'), e(331, 34, 35, 8, '#8a2a22'), s('M294 88L250 52', '#d8402f', 14), p('M258 38L238 58 226 40 248 24Z', '#8a2a22'), G.arm([[420, 20], [386, 34]], '#e5a52f', 30, { pose: 'grip', k: 1.05, turn: 20 }),
        s('M228 56L216 84M236 62L228 96M222 48L202 70M244 64L242 90M214 100l-3 10M200 86l-4 10', '#3a93c9', 4)]; } },

  { id: 'values.belief-speech',
    alt: 'At sunset in a park a woman stands on a wooden soapbox and speaks to a listening crowd. Her giant speech bubble holds a church, a mosque, a temple, a synagogue and, last, a plain bench under a tree with someone reading.',
    look: 'One soapbox, one huge bubble: say what you like, and believe in any faith or none, like the reader on the bench.',
    draw: () => [K.sky('#f27a3d', '#fcc777', { steps: 4, to: 230 }), p('M0 206C70 186 130 200 200 196C280 190 340 184 400 200V300H0Z', '#3f7a44'), K.oak(24, 214, .8, '#2f5f3b'), K.oak(388, 216, .7, '#2f5f3b'),
      p('M104 8H364Q392 8 392 36V120Q392 148 364 148H166L108 172 122 146Q92 142 92 120V24Q92 8 104 8Z', C.white), p('M104 128H380V136H104Z', '#d8e6d0'),
      at(134, 128, 1, form('M-22 0V-40H-6V-62L4-92 14-62V-40H22V0Z', '#b93a2c', 'M4-100H30V0H4Z'), K.cross(4, -88, 18, '#b93a2c'), p('M-1 0V-16a5 5 0 0 1 10 0V0Z', C.white)),
      at(190, 128, 1, form('M-26 0V-40H16V0Z', '#2f7f86', 'M-2-90H30V0H-2Z'), form('M-22-40C-34-66-12-70-5-82C2-70 24-66 12-40Z', '#3f9ca0', 'M-3-90H30V0H-3Z'), form('M20 0V-74H28V0Z', '#2f7f86', 'M24-80H30V0H24Z'), p('M18-74L24-88 30-74Z', '#3f9ca0'), F.crescent(-5, -90, 6, C.gold, 0), p('M-10 0V-18a5 6 0 0 1 10 0V0Z', C.white)),
      at(246, 128, 1, form('M-24 0V-22H-14C-16-52-8-76 0-88C8-76 16-52 14-22H24V0Z', '#e38a2b', 'M0-100H30V0H0Z', '#8a3b12', .4), s('M-14-34H14M-12-48H12M-9-62H9', '#b9601a', 3), s('M0-88V-102', C.goldDk, 2.5), p('M0-102L14-97 0-92Z', C.red), p('M-5 0V-14a5 5 0 0 1 10 0V0Z', C.white)),
      at(296, 128, 1, form('M-20 0V-52Q0-72 20-52V0Z', '#4a5fa8', 'M2-80H30V0H2Z'), c(0, -40, 10, C.white), s('M-6-37H6L0-47ZM-6-43H6L0-33Z', '#4a5fa8', 1.8), p('M-10 0V-14a4 4 0 0 1 8 0V0ZM2 0V-14a4 4 0 0 1 8 0V0Z', C.white)),
      K.oak(350, 130, .66, '#57a84c'), s('M330 116H360M332 116V128M358 116V128M330 104H360', '#7a4a2b', 4), K.person(346, 128, 42, { dress: 'suit', c: '#7a4a94', c2: '#7a4a94', legs: '#31405f', hair: '#3b2219' }), box(338, 104, 15, 9, C.goldLt),
      // speaker
      form('M34 270V214H100V270Z', '#b9793c', 'M76 210H110V280H76Z'), s('M34 232H100M34 251H100', '#7a4a2b', 3), K.person(66, 214, 128, { dress: 'coat', c: '#7a1f4a', c2: '#ffe39a', legs: '#2b1a2f', skin: C.skin2, hair: '#17131a', long: true, arms: [[[8, -78], [22, -88], [30, -104]], [[-8, -78], [-20, -66], [-16, -52]]] }),
      // crowd
      [[132, '#31405f', 0, '#3b2219'], [176, '#c2542f', 2, '#17131a'], [222, '#2f7f86', 0, '#d9dde0'], [268, '#e5a52f', 1, '#17131a'], [314, '#5a7fb8', 0, '#c98a3a'], [360, '#8f4a6a', 2, '#2b2226']].map(([x, col, k, h], i) => at(x, 246 + i % 2 * 8, 1, p('M-24 64C-26 28-14 20 0 20C14 20 26 28 24 64Z', col), box(-5, 10, 10, 14, SK[k].dk ?? C.skinDk), e(0, 0, 14, 17, h)))] },

  { id: 'values.no-discrimination',
    alt: 'A person with a white blindfold sits at a desk against a purple wall, holding out a house key in one hand and a briefcase in the other. Five hands of different skin colours reach up with five identical envelopes.',
    look: 'Blindfolded, you see only the envelope, never the person: jobs and homes must be handed out fairly.',
    draw: () => { const env = p('M-25-16H25V16H-25Z', C.white) + s('M-24-15L0 5 24-15', '#a99bc4', 3.5) + c(0, 4, 5, C.red);
      return [box(0, 0, 400, 300, '#6a3f96'), c(200, 96, 150, '#7f52ab'), c(200, 96, 104, '#9a6fc2'),
        G.arm([[150, 176], [92, 170], [74, 116]], '#26304a', 32, { pose: 'grip', k: 1.05 }), G.arm([[250, 176], [308, 170], [326, 116]], '#26304a', 32, { pose: 'grip', k: 1.05, up: true }),
        F.bust(200, 146, 1.12, { c: '#26304a', h: { hair: 'swept', hairC: '#b5602a', eyes: 'none' }, collar: C.white }), p('M196 168L200 160 204 168 208 210 200 220 192 210Z', '#f2b632'),
        p('M164 62Q200 74 236 62V84Q200 96 164 84Z', C.white), p('M234 64L262 54 256 70 270 82 236 80Z', '#e4dcef'), s('M170 74Q200 84 230 74', '#d5cbe2', 2.5),
        G.key(68, 42, .86, C.goldLt, { rot: 0 }), at(330, 96, 1, s('M-13-44V-54H13V-44', '#5a2f16', 6), form('M-38-44H38V6H-38Z', '#c2783a', 'M10-50H44V10H10Z'), s('M-38-22H38', '#8a4f22', 4), box(-7, -27, 14, 11, C.goldLt)), at(326, 104, 1, K.hand('fist'), { rot: -90 }),
        box(0, 208, 400, 92, '#3d2160'), box(0, 208, 400, 7, '#8a5fb0'),
        [[[40, 232], [280, 232]], [[120, 232], [360, 232]], [[200, 232]]].map((at2, i) => repeat(at2, [G.arm([[0, 90], [0, 46]], ['#3fae9a', '#f2b632', '#e2603f'][i], 30, { pose: 'open', k: 1, cuff: C.white, ...SK[[0, 2, 1][i]] }), at(2, -4, 1.12, env, { rot: i * 3 - 3 }), s('M-14 12V2M-4 16V4M8 16V4M18 12V2', SK[[0, 2, 1][i]].skin ?? C.skin, 8)]))]; } },

  { id: 'values.fair-trial',
    alt: 'A judge in a white wig and red robe sits at a high bench with a hand cupped behind each enormous ear. Two barristers in wigs, one on either side, speak at the same time with speech bubbles of the same size. A small figure waits in the dock between them.',
    look: 'The judge cups an ear to each side: both are heard equally before anyone decides.',
    draw: () => { const bar = o => [form('M-60 90C-60 34-30 22 0 22C34 22 44 50 46 90Z', '#16171f', 'M0 0Z'), at(0, -12, .74, K.profile(o), p('M-42 26C-54-20-36-56 0-54C20-52 26-40 22-30L4-26C-8-14-12 6-14 26Z', '#efe9da'), s('M-42 0H-16M-42 13H-17M-40-14H-12M-32-30H-2', '#b9b09a', 5)), G.bands(16, 22, .7)];
      return [box(0, 0, 400, 300, '#8a4f2b'), repeat(range(6, i => [8 + i * 67, 10]), [box(0, 0, 56, 170, '#9d5f36'), box(6, 6, 44, 158, '#8f5530')]), p('M120 0H280V200H120Z', '#5d1a2b'), p('M128 0H272V200H128Z', '#7a2338'), 
        // arms behind, judge
        s('M150 178L98 176 116 136M250 178L302 176 284 136', '#a81f24', 34), s('M110 149L116 136M290 149L284 136', C.white, 30), at(120, 128, 1.2, K.hand('palm'), { rot: -78 }), at(280, 128, 1.2, K.hand('palm'), { rot: 78, flip: true }),
        F.bust(200, 146, 1.08, { c: '#c42a2c', h: { hair: 'powdered', hairC: '#f2ece0', old: true }, collar: C.white }), [[-1, 146], [1, 254]].map(([d, x]) => at(x, 88, 1, p('M12-16C-4-34-24-22-20 0C-18 20-4 34 12 22Z', d < 0 ? C.skin : C.skinDk), s('M4-10C-8-18-14-8-10 4Q-6 12 2 10', d < 0 ? C.skinDk : '#a86a48', 3.5), { flip: d > 0 })), p('M186 158H214L218 220H182Z', '#16171f'), G.bands(200, 152, 1),
        // bench
        form('M84 196H316V262H84Z', '#5a2f1a', 'M84 196H316V204H84Z', '#ffffff', .2), box(76, 188, 248, 11, '#c9813f'),
        [[1], [-1]].map(([d]) => V.say(200 - d * 154, 92, 76, 54, [d * 14, 56], C.white) + s(`M${200 - d * 154 - 20} 82h40M${200 - d * 154 - 20} 92h40M${200 - d * 154 - 20} 102h26`, '#8a7f74', 5)),
        at(54, 206, 1.05, bar({})), at(346, 206, 1.05, bar(SK[2]), { flip: true }),
        // dock
        F.bust(200, 268, .56, { c: '#3f8fb5', h: { ...SK[1], hairC: '#2b2226' } }), box(146, 268, 108, 10, '#e0a35c'), box(146, 278, 108, 22, '#a5622f'), s('M160 280V300M180 280V300M200 280V300M220 280V300M240 280V300', '#6b3a1c', 5)]; } },

  { id: 'values.join-election',
    alt: 'A giant hand with a very short pencil on a string marks a bold cross in the box on a voting paper. The paper runs away into the distance like a road and ends at a shiny black front door with a fanlight.',
    look: 'Your cross is the first step on the road to the black door: voters choose the government with a stubby pencil.',
    draw: () => [box(0, 0, 400, 300, '#ffcb2e'), K.rays(200, 96, 22, '#ffe27a', { opacity: .9 }), p('M0 110H400V300H0Z', '#f0a81e'), p('M0 110H400V116H0Z', '#d98f12'),
      p('M172 114H232L372 300H20Z', '#c47a10', 'opacity=".5"'), form('M168 110H228L352 300H0Z', C.white, 'M214 100H400V310H300Z', '#b9b09a', .35), s('M150 142H176M140 156H172M128 172H166', '#b9b8ae', 5), p('M196 134H226L232 150H198ZM198 158H236L244 178H200Z', 'none', 'stroke="#1b222e" stroke-width="3"'),
      p('M60 200H226L248 284H28Z', 'none', 'stroke="#1b222e" stroke-width="7"'), s('M94 216L196 270M176 214L74 272', '#1b222e', 15),
      G.blackDoor(198, 112, .6), 
      // pencil and hand
      s('M296 176C340 130 372 150 384 0', '#a86a10', 4), at(196, 270, 1, p('M0 0L14-26 34-8Z', '#f2d3a0'), p('M0 0L6-11 13-4Z', '#1b222e'), form('M14-26L82-94 102-76 34-8Z', '#d8402f', 'M24-17L92-85 110-70 34 0Z', '#5a0f14', .4), p('M82-94L90-102Q104-102 110-84L102-76Z', '#e9e3d3')),
      s('M430 318L372 276', '#26304a', 66), G.arm([[430, 318], [350, 262]], '#26304a', 60, { pose: 'grip', k: 2.3, cuffW: 1, up: true, turn: 4 }), s('M288 208L262 232', C.skin, 18), s('M296 212L272 236', C.skinDk, 2.5)] },

  { id: 'values.test-format',
    alt: 'A football pitch seen from above with twenty-four balls laid out in four rows of six. Three whole rows, eighteen balls, are gold with ticks and the last row of six is plain. A huge stopwatch beside them is shaded three quarters of the way round.',
    look: '24 balls, 18 of them ticked, and a half-time watch at 45 minutes: three quarters of the balls, three quarters of the clock.',
    draw: () => { const at2 = (i) => [34 + i % 6 * 38, 58 + Math.floor(i / 6) * 60];
      return [range(8, i => box(i * 50, 0, 50, 300, i % 2 ? '#3f9a4a' : '#4aab55')), s('M12 12H388V288H12ZM252 12V288', C.white, 4, 'opacity=".75"'),
        range(24, at2).map(([x, y]) => e(x + 3, y + 5, 17, 16, '#1d5a2b', 'opacity=".45"')).join(''),
        repeat(range(18, at2), [c(0, 0, 17, '#ffc928'), p('M6-16A17 17 0 0 1 6 16C14 6 14-6 6-16Z', '#d98a12'), s('M-8 0L-2 7 8-7', '#5a2f0c', 5)]), repeat(range(6, i => at2(18 + i)), [c(0, 0, 17, C.white), p('M0-7L7-2 4 6H-4L-7-2Z', '#2b3342'), s('M0-7V-16M7-2L16-5M4 6L10 14M-4 6L-10 14M-7-2L-16-5', '#2b3342', 2.500)]),
        // stopwatch
        e(326, 236, 56, 8, '#1d5a2b', 'opacity=".4"'), box(315, 62, 18, 18, '#26304a'), box(306, 52, 36, 13, '#d8402f'), box(364, 88, 18, 12, '#26304a', 'transform="rotate(45 372 94)"'), c(324, 146, 72, '#26304a'), c(324, 146, 62, C.white), p('M324 146V88A58 58 0 1 1 266 146Z', '#ff8a3d'),
        s(range(12, i => { const a = i * Math.PI / 6; return `M${324 + 50 * Math.cos(a)} ${146 + 50 * Math.sin(a)}L${324 + 58 * Math.cos(a)} ${146 + 58 * Math.sin(a)}`; }).join(''), '#26304a', 4), s('M324 146H274', '#26304a', 6), c(324, 146, 7, '#26304a')]; } },

  { id: 'values.english',
    alt: 'Two hands push two big tickets into the two sides of a station barrier. The blue ticket shows a speech bubble and an open book, the red one a cup of tea and a red pillar box. The glass gates swing open on to a sunny street with a house.',
    look: 'Two tickets open the gate: one for speaking and reading English, one for knowing life in the UK.',
    draw: () => { const tick = (col, ...k) => form('M-52-36H52V-10A9 9 0 0 0 52 10V36H-52V10A9 9 0 0 0-52-10Z', C.white, 'M0 0Z') + p('M-46-30H46V-15A14 14 0 0 0 46 15V30H-46V15A14 14 0 0 0-46-15Z', col) + k.join('');
      return [box(0, 0, 400, 300, '#16305c'), K.brick(0, 0, 400, 200, 8, 8, '#234378', 2), p('M112 0H288V214H112Z', '#ffd970'), clip('M112 0H288V214H112Z', K.rays(200, 90, 18, '#fff2bd', { opacity: .9 }), c(200, 70, 40, '#fffbe6'), p('M100 160C150 146 250 146 300 160V220H100Z', '#5fa845'), p('M186 158H214L240 220H160Z', '#f4e3b8'), K.house(172, 160, 56, 48, '#e2603f', '#7a2a2a')), s('M108 0V214M292 0V214', '#c9d3dc', 9),
        p('M0 206H400V300H0Z', '#8493a8'), p('M160 206H240L280 300H120Z', '#b8c3d1'),
        p('M118 118L150 134V236L118 226Z', '#bfe6f2', 'opacity=".85"'), p('M282 118L250 134V236L282 226Z', '#bfe6f2', 'opacity=".85"'), s('M150 134V236M250 134V236', C.white, 4),
        form('M34 142H118V300H34Z', '#e9eef3', 'M88 130H130V300H88Z', '#26405f', .3), form('M282 142H366V300H282Z', '#e9eef3', 'M336 130H380V300H336Z', '#26405f', .3), box(28, 132, 96, 14, '#26304a'), box(276, 132, 96, 14, '#26304a'), box(46, 158, 58, 8, C.ink), box(296, 158, 58, 8, C.ink), c(76, 188, 11, '#3fc26a'), c(324, 188, 11, '#3fc26a'),
        at(84, 82, 1.24, tick('#2f7fd0', V.say(-20, -8, 38, 28, [-8, 22]) + s('M-30-12H-10M-30-5H-16', '#2f7fd0', 4), p('M2-10Q12-16 21-8Q30-16 40-10V18Q30 12 21 20Q12 12 2 18Z', C.white) + s('M21-8V19M7-2l9 2M7 6l9 2M26 0l9-2M26 8l9-2', '#2f7fd0', 2.5)), { rot: -8 }), at(316, 82, 1.24, tick('#d8402f', V.mug(-22, 16, .68, C.white), F.pillbox(20, 22, .56)), { rot: 8 }),
        G.arm([[-40, 176], [6, 128]], '#e5a52f', 40, { pose: 'grip', k: 1.15, cuff: C.white, turn: 10, ...SK[1] }), G.arm([[440, 176], [394, 128]], '#4fae7a', 40, { pose: 'grip', k: 1.15, up: true, turn: -10 })]; } },

  { id: 'values.test-language',
    alt: 'Three animals sit a computer test wearing headsets. A big golden lion with a rose in its speech bubble sits in front. Behind it a red dragon has a daffodil in its bubble and a white unicorn has a thistle.',
    look: 'The lion’s English is the usual voice; the Welsh dragon and Scottish unicorn may use Welsh or Scottish Gaelic by arrangement.',
    draw: () => [box(0, 0, 400, 300, '#f9d9b8'), range(5, i => box(i * 84 - 4, 0, 42, 300, '#fbe4ca')), box(0, 232, 400, 68, '#a5622f'), box(0, 232, 400, 8, '#d28a4c'),
      G.dragon(74, 236, .98, { arm: false }), s('M84 104C82 76 104 68 118 78', C.ink, 6), p('M80 98h14v23h-14Z', C.ink), s('M88 121Q112 136 136 124', C.ink, 3.5),
      V.unicorn(346, 240, 1), s('M312 104C312 86 350 82 352 110', C.ink, 6), p('M342 108h15v24h-15Z', C.ink), s('M346 132Q320 176 290 180', C.ink, 3.5),
      V.say(54, 40, 70, 54, [44, 42]), G.daffodil(54, 39, 20), V.say(362, 34, 66, 52, [-22, 46]), K.thistle(362, 54, .58, { stem: 20 }), V.say(208, 54, 92, 72, [-6, 64]), K.rose(208, 53, 21, C.red),
      V.lion(200, 190, 1), V.headset(200, 186, 52),
      p('M118 238H282V300H118Z', '#26304a'), p('M126 246H274V300H126Z', '#3a4a6c'), c(200, 274, 9, '#8fa2bd'), p('M22 246H104V300H22Z', '#26304a'), p('M296 246H378V300H296Z', '#26304a'), c(63, 274, 6, '#8fa2bd'), c(337, 274, 6, '#8fa2bd')] },

  { id: 'values.ceremony',
    alt: 'Three new citizens stand in a hall with red curtains, their hands raised. Speech bubbles rise from them, each with a small crown inside, towards one enormous golden crown. An old luggage-style label has dropped to the floor.',
    look: 'Hands up, the promise rises to the crown: loyalty to the King, and the old applicant’s label falls away.',
    draw: () => [box(0, 0, 400, 300, '#a01f2a'), repeat(range(8, i => [i * 52, 0]), p('M20 0H44L34 250H12Z', '#841824')), c(200, 76, 120, '#e4573f', 'opacity=".45"'), c(200, 76, 84, '#f7a35c', 'opacity=".5"'), box(0, 246, 400, 54, '#6b3a1c'), box(0, 246, 400, 7, '#b9793c'),
      K.crown('arched', 200, 112, 122, { cap: '#5b2f86' }),
      [[84, '#2f7f86', {}, 'long', '#7a3b1e', 0], [204, '#f2b632', SK[2], 'short', '#17131a', 0], [324, '#e8e2f2', SK[1], 'none', '#17131a', 1]].map(([x, col, k, hair, hc, sc], i) => [
        F.bust(x + 8, 246, .7, { c: col, h: { ...k, hair, hairC: hc } }), sc && at(x + 8, 246, .85, p('M-28-2C-46-102 46-102 28-2L19-10C44-86-44-86-19-10ZM-28-2Q0 24 28-2L16-16Q0-2-16-16Z', '#7a4a94')),
        G.arm([[x - 30, 306], [x - 52, 280], [x - 48, 222]], mix(col, '#101820', .14), 22, { pose: 'palm', k: .84, cuff: C.white, ...k })]),
      repeat([[122, 158], [242, 152], [360, 158]], [V.say(0, 0, 54, 42, [-22, 34]), p('M-16 11L-20-11-9-1 0-15 9-1 20-11 16 11Z', '#d98a12')]),
      at(146, 284, 1, form('M-26-12H18L30 0 18 12H-26Z', '#e9cf9a', 'M4-20H40V20H4Z', C.goldDk, .3), c(18, 0, 4, '#6b3a1c'), s('M18 0Q34-14 44-2', C.white, 2.5), s('M-18-4H6M-18 4H0', '#a5804a', 3), { rot: 14 })] },

  { id: 'values.pledge',
    alt: 'A large hand rests flat on a golden map of the United Kingdom, as if swearing an oath on it. Down the left side are four round seals: a heart, a flying bird, a voting paper and a judge’s hammer.',
    look: 'Hand on the map, not the crown: this promise is to the country, with four seals for loyalty, freedoms, democracy and law.',
    draw: () => { const gb = curve(G.britain(312, 160, 33), true, .7), n = curve(V.ni(303, 160, 33), true, .7);
      return [K.sky('#0f5c86', '#2a8fb5', { steps: 5 }), K.foam([[130, 40, 44], [330, 40, 40], [350, 90, 30], [130, 250, 40], [120, 130, 26], [350, 280, 30]], '#8fd0e0', 4), `<g transform="translate(7 8)">${p(gb, '#0a3f5e')}${p(n, '#0a3f5e')}</g>`, form(gb, '#f4cf6a', 'M310 0H400V300H300C330 200 300 120 310 0Z', C.goldDk, .35), p(n, '#f4cf6a'),
        at(404, 212, 1.75, p('M20-19H-10V19H20Z', '#e2603f'), p('M-10-16H-17V16H-10Z', C.white), at(-16, 0, 1.15, K.hand('palm', SK[1]), { rot: 180 }), { rot: 4 }),
        [[60, 44, '#d8405f'], [60, 114, '#2f9a8a'], [60, 184, '#31405f'], [60, 254, '#7a4a94']].map(([x, y, col]) => c(x, y, 33, C.goldLt) + c(x, y, 28.5, col)), p('M60 62C24 36 42 20 60 34C78 20 96 36 60 62Z', C.white), G.dove(60, 122, .36), V.ballot(60, 184, .76, -5), V.gavel(55, 252, .6, '#e0a35c'), s('M60 78V80M60 148V150M60 218V220', C.goldLt, 6)]; } },
];
