// The UK and the world: Commonwealth, EEC and EU, Council of Europe, UN, NATO. Each body has its own scene and colour, never a globe or a logo.
import * as K from '../kit.mjs';
import * as F from '../props/festivals.mjs';
import * as G from '../props/government.mjs';
import * as L from '../props/landmarks.mjs';
import * as M from '../props/makers.mjs';
import * as B from '../props/battles.mjs';
import * as P from '../props/leisure-places.mjs';
const { C, p, s, c, e, box, at, form, range, mix, clip, repeat, dots } = K;
const I = 'world-role.';
const SKIN = [C.skin, C.skin3, C.skin2, C.skin3, C.skin2, C.skin, C.skin3, C.skin2];

export default [
  { id: I + 'commonwealth-what', cue: 'Mostly former Empire countries', quiz: true,
    alt: 'A sunny garden party seen from straight above. Ten people in bright clothes stand round a big round table full of food, arms across each other’s shoulders. A leafy young plant grows from a pot in the middle. Two more guests come in through the open gate carrying presents.',
    look: 'A family reunion by choice: everyone holds everyone up, and a few friends who were never family have joined the party.',
    draw: () => { const cx = 168, cy = 156, q = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)], col = ['#d8315b', '#2f8f8a', '#6d3f9a', '#f2f0e6', '#2f5fb0', '#c4302b', '#3f9a4a', '#e8408a', '#23405a', '#7a3fb0'], hair = ['#2b1d1a', '#1d1715', '#7a4a2b', '#1d1715', '#c98b3e', '#1d1715', '#a9a29a', '#2b1d1a', '#8a3a22', '#1d1715'];
      return [box(0, 0, 400, 300, '#f7a531'), K.rays(cx, cy, 20, '#fcc45a', { opacity: .7 }), p('M330 0H400V130Q360 120 330 60Z', '#7fb84a'), p('M400 170V300H300Q330 220 400 170Z', '#7fb84a'), s('M322 0Q330 90 400 132M296 300Q326 214 400 168', '#5a8f35', 5),
        s('M0 34Q60 60 120 0M0 250Q40 250 70 300', C.white, 2.5), repeat([[18, 40], [52, 40, 1, ' rotate(-14)'], [84, 26, 1, ' rotate(-34)'], [106, 10, 1, ' rotate(-46)'], [18, 252, 1, ' rotate(10)'], [46, 266, 1, ' rotate(38)']], p('M-9-2H9L0 16Z', '#d8315b')),
        c(cx + 7, cy + 9, 128, '#a85f10', 'opacity=".3"'),
        // people round the table, arms linked
        range(10, i => { const a = i * Math.PI / 5 - 1.4, b = a + Math.PI / 5; return s(`M${q(112, a).join(' ')}Q${q(126, (a + b) / 2).join(' ')} ${q(112, b).join(' ')}`, col[i], 11); }), range(10, i => { const [x, y] = q(110, i * Math.PI / 5 - 1.4); return P.fromAbove(x, y, .98, (i * 36 - 80 + 90), col[i], hair[i]); }),
        c(cx, cy, 86, '#fffaf0'), c(cx, cy, 86, 'none', 'stroke="#e8d3a4" stroke-width="5"'),
        range(10, i => { const [x, y] = q(66, i * Math.PI / 5 - 1.4); return [c(x, y, 14, i % 2 ? '#bfe0e4' : '#f7d0c0'), c(x, y, 9, ['#e2453a', '#f7b22c', '#7fb84a', '#a8623a', '#f0dcb4'][i % 5])]; }), dots(range(20, i => q(i % 2 ? 44 : 40, i * .628)), '#d9a441', 7),
        // young plant in its pot
        c(cx, cy, 24, '#b5562a'), c(cx, cy, 19, '#5a3420'), range(7, i => M.leaf(cx, cy, 34, i * 51 + 10, i % 2 ? '#4fa04a' : '#2f7f3f', '#a9d98a')), c(cx, cy, 5, '#d9e58a'),
        // the friends
        P.fromAbove(350, 122, 1.05, -72, '#2f8f8a', '#1d1715'), P.fromAbove(350, 184, 1.05, -100, '#d8315b', '#c98b3e'), s('M340 102L322 108M348 143L326 138M348 164L328 170M340 205L326 198', '#8a5738', 7), at(312, 122, 1, box(-14, -14, 28, 28, '#6d3f9a'), box(-3, -14, 6, 28, '#f7d374'), box(-14, -3, 28, 6, '#f7d374')), at(314, 184, 1, box(-13, -13, 26, 26, '#2f5fb0'), box(-3, -13, 6, 26, C.white), box(-13, -3, 26, 6, C.white)), s('M394 128L372 78M392 172L368 226', '#fffaf0', 6), dots([[394, 128], [372, 78], [392, 172], [368, 226]], '#8a5630', 11)]; } },

  { id: I + 'commonwealth-head',
    alt: 'A long banquet table in a purple hall, seen from behind the person at its head. All we see is a jewelled crown, a white fur collar and a red cloak, and one hand lifting a golden goblet. Along both sides guests raise their own goblets in reply. An unused megaphone, tied up with a bow, hangs on the wall.',
    look: 'The King sits at the top of the table and proposes the toast. The megaphone stays tied up: he gives no orders.',
    draw: () => { const cup = (x, y, k) => at(x, y, k, p('M-12-30H12C12-14 6-8 2-6V6H10V11H-10V6H-2V-6C-6-8-12-14-12-30Z', C.gold), e(0, -30, 12, 3.5, '#7a1a2c'), s('M-7-24Q-7-15-3-12', C.goldLt, 3));
      const coat = ['#2f8f8a', '#d9732a', '#3f6fb0', '#4f8f4a', '#c4508a', '#e0b13a', '#2b5f7a', '#a83a3a'], hair = ['#6b3f22', '#1d1715', '#1d1715', '#a9a29a', '#1d1715', '#c98b3e', '#1d1715', '#2b1712'], H = ['M-15-2C-18-28 18-28 15-2C10-14-10-14-15-2Z', 'M-17 16C-22-32 22-32 17 16L11 14C14-8 8-14 0-16C-8-14-14-8-11 14Z', 'M-16-4C-22-32 22-32 16-4Q0-16-16-4Z'];
      const list = [[148, 118, .56, 0, -1], [252, 118, .56, 4, 1], [118, 142, .74, 1, -1], [282, 142, .74, 5, 1], [76, 178, .98, 2, -1], [324, 178, .98, 6, 1], [24, 232, 1.24, 3, 1], [376, 232, 1.24, 7, -1]];
      const guests = [list.map(([x, y, k, i, side], n) => at(x, y, k, p('M-34 60C-34 16-22 4 0 2C22 4 34 16 34 60Z', coat[i]), box(-6, -8, 12, 16, mix(SKIN[i], '#3a1a10', .3)), at(0, -20, 1.15, p('M-14-6C-14-26 14-26 14-6C14 12 6 20 0 20C-6 20-14 12-14-6Z', SKIN[i]), p(H[[0, 1, 0, 2, 1, 0, 1, 0][i]], hair[i])), n < 6 && [s(`M${side * 24} 26L${side * 36} 4L${side * 30}-14`, mix(coat[i], '#101820', .15), 13), c(side * 29, -18, 6.5, SKIN[i])])), repeat(list.map(([x, y, k]) => [x, y, k]), at(0, -20, 1.15, p('M2-12L4 4 2 20C8 19 14 10 14-3Q8-12 2-12Z', C.ink, 'opacity=".16"'), dots([[-6, 0], [6, 0]], C.ink, 3.6), s('M-4 10Q0 12 4 10', '#8a3a34', 2))), repeat(list.slice(0, 6).map(([x, y, k, , side]) => [Math.round(x + side * 29 * k), Math.round(y - 20 * k), +(.62 * k).toFixed(2)]), cup(0, 0, 1))];
      return [box(0, 0, 400, 300, '#5a2f86'), K.rays(200, 90, 14, '#8a5fc0', { opacity: .4, r: 300 }), repeat([[20, 0], [312, 0]], [box(0, 0, 68, 112, '#46226e')]), p(K.arch(150, 8, 100, 110), C.goldDk), clip(K.arch(156, 14, 88, 104), K.sky('#ffd98a', '#f7a86a', { to: 120 })), s('M200 14V118M156 66H244', C.goldDk, 4),
        at(56, 52, 1, s('M0-34V-14', C.gold, 3), p('M-26-8L14-22V22L-26 8Z', '#c9ced6'), box(-38, -8, 14, 16, '#8f9aa6'), e(14, 0, 7, 22, '#eef1f4'), p('M-6 0L-20-15V15ZM-6 0L8-15V15Z', '#d8315b'), c(-6, 0, 5, '#f0708a'), { rot: 14 }),
        // guests far to near
        guests,
        p('M168 128H232L372 300H28Z', '#fffaf0'), p('M232 128L372 300H290L214 128Z', '#d9cfe4'), dots([[186, 146], [214, 146], [160, 172], [240, 172], [128, 208], [272, 208]], '#f7d374', 11), dots([[200, 140], [200, 160], [180, 190], [220, 190]], '#d8315b', 9),
        // the head of the table, from behind
        form('M96 300C100 254 140 238 200 238C260 238 300 254 304 300Z', '#b5202f', 'M210 220H320V310H226Z'), p('M128 262C136 222 170 214 200 214C230 214 264 222 272 262C250 282 150 282 128 262Z', C.white), dots([[150, 254], [172, 264], [200, 268], [228, 264], [250, 254], [164, 240], [200, 246], [236, 240]], C.ink, 6), p('M172 226C164 180 236 180 228 226Q200 236 172 226Z', '#a9a29a'), K.crown('arched', 200, 206, 92, { cap: '#6d1f3a' }),
        F.arm([[284, 278], [316, 262], [302, 228]], '#a31a28', { w: 32, k: .78, pose: 'grip', cuff: C.white }), cup(301, 204, 1.2)]; } },

  { id: I + 'commonwealth-members',
    alt: 'A big green field on a bright day. Fifty-six little people in seven rows of eight march with fifty-six flags, a different bright pattern for every row. At the back a white gate stands wide open with nobody guarding it.',
    look: 'Seven rows of eight: 56 flags for 56 member states. The gate is open, because joining is voluntary.',
    draw: () => { const des = [['#d8315b', p('M4-49L18-31H4Z', '#f7d374')], ['#2f5fb0', c(18, -40, 6, C.white)], ['#f7b22c', p('M4-49L18-40 4-31Z', '#2f7a4a')], ['#fffaf0', p('M18-46L26-40 18-34 10-40Z', '#d8315b')], ['#6d3f9a', p('M4-49h8v18h-8Z', '#7fe0d0')], ['#23262e', p('M4-43h28v6h-28Z', '#f08228')], ['#2f9a8e', p('M4-37h28v6h-28Z', C.white)]];
      return [K.sky('#4fa8e8', '#cfeaf5', { to: 90 }), K.cloud(70, 34, .7, C.white), K.cloud(330, 40, .8, C.white), p('M0 66H400V300H0Z', '#58a84a'), range(4, i => p(`M0 ${88 + i * 60}H400V${118 + i * 60}H0Z`, '#66b856')),
        box(148, 22, 9, 50, C.white), box(243, 22, 9, 50, C.white), p('M143 22L152 12 161 22ZM239 22L248 12 257 22Z', '#e5a52f'), s('M148 34L108 44V80L148 66ZM128 39V73M148 34L108 80M252 34L292 44V80L252 66ZM272 39V73M252 34L292 80', C.white, 4), s('M0 60H100M300 60H400M20 50V72M60 50V72M340 50V72M380 50V72', C.white, 4), p('M157 68H243L262 96H138Z', '#e8dca8'),
        des.map(([col, mark], r) => repeat(range(8, i => [20 + i * 47 + (r % 2 ? 6 : 0), 112 + r * 30.500]), [s('M3 0V-50', '#5a3420', 2.2), box(4, -49, 28, 18, col), mark, p('M-9 0L-7-18Q-4-22 1-18L4 0Z', ['#8a1f3f', '#1f3a7a', '#a8661a', '#c9bfa4', '#46226e', '#3a3f4a', '#1f6b62'][r]), c(-3, -25, 5, SKIN[r])]))]; } },

  { id: I + 'commonwealth-power',
    alt: 'In a rosy pink room a row of chairs with cheerful emblems stands at a long table held up by three sturdy columns. One chair, with a golden sun on its back, has been hoisted high into the air on a rope and hook and dangles over its empty place.',
    look: 'The table has no power over the chairs, but it can suspend one. Three columns carry it: democracy, good government, rule of law.',
    draw: () => { const chair = (col, em) => [s('M-22 0V38M22 0V38', mix(col, '#101820', .45), 7), form('M-27-72Q0-86 27-72V-4H-27Z', col, 'M8-90H34V0H8Z'), p('M-20-66Q0-76 20-66V-14H-20Z', mix(col, '#ffffff', .5)), at(0, -41, 1, em), form('M-32-8H32V6H-32Z', col, 'M8-10H34V8H8Z')];
      return [box(0, 0, 400, 300, '#f2a0a8'), range(9, i => box(i * 48, 0, 24, 220, '#f6b3b8')), box(0, 214, 400, 86, '#a84a62'), box(0, 210, 400, 7, '#fbe0de'), c(200, 100, 92, '#fff0ea', 'opacity=".6"'),
        // hoist
        s('M200 0V26', '#5a4a4a', 5), box(178, 0, 44, 12, '#5a4a4a'), s('M200 26C214 30 212 46 200 46C194 46 192 42 192 38', '#8a7a7a', 6), s('M200 42L174 64M200 42L226 64', '#e8c88a', 4.5),
        at(200, 138, 1.12, chair('#e8a02c', [F.star(0, 0, 17, '#e2552a', 12, .6), c(0, 0, 9, '#f7d374')]), { rot: 7 }), s('M150 110q-10 14-4 28M252 104q10 14 4 28', '#fffaf0', 4), 
        // seated row
        at(46, 226, .98, chair('#2f8f8a', p('M0 16C-20 4-16-14 0-20C16-14 20 4 0 16Z', '#2f7a4a') + s('M0 16V-10', '#d9f0c8', 2.5))), at(120, 226, .98, chair('#3f6fc0', F.star(0, 0, 18, '#1f3a7a'))), at(280, 226, .98, chair('#7a4fa8', s('M-16-6q8-8 16 0t16 0M-16 6q8-8 16 0t16 0', '#46226e', 5))), at(354, 226, .98, chair('#4f9a4a', p('M-16 4Q-6-14 0 0Q6-14 16 4Q6-4 0 8Q-6-4-16 4Z', '#1f5a2a'))), 
       
        // table on three columns
        ...[74, 200, 326].map(x => [form(`M${x - 17} 240H${x + 17}V290H${x - 17}Z`, C.white, `M${x + 5} 230H${x + 30}V300H${x + 5}Z`, '#7a5a6a', .35), s(`M${x - 9} 246V284M${x} 246V284M${x + 9} 246V284`, '#d9c4c8', 3), box(x - 23, 286, 46, 12, C.white), box(x - 22, 236, 44, 9, C.white)]),
        form('M8 218H392V240H8Z', '#7a3a2a', 'M8 231H392V245H8Z'), box(8, 218, 384, 5, '#b5663f')]; } },

  { id: I + 'eec-rome', cue: 'Became the EU', quiz: true,
    alt: 'Under a terracotta sky a long white sheet of parchment rolls out of a huge ruined stone arena with rows of arches and comes towards us like a road. Six squiggled signatures cross it, one beside each of six giant fountain pens that stand along its edges like milestones.',
    look: 'All roads lead to Rome, and this one starts there: a treaty as a road, with six pens for the six who signed.',
    draw: () => { const pen = (x, y, k, col) => at(x, y, k, e(4, 0, 14, 4, C.ink, 'opacity=".3"'), p('M-7-30L0 0 7-30Z', C.goldLt), s('M0-22V-3', C.goldDk, 1.8), form('M-10-92C-10-102 10-102 10-92V-34L7-28H-7L-10-34Z', col, 'M2-110H20V-20H2Z'), box(-10.500, -62, 21, 6, C.gold), s('M6-90V-68', C.gold, 3));
      const arches = (y, n, a, w, h) => p(range(n, i => { const t = (i + .5) / n * 2 - 1, x = 200 + a * Math.sin(t * 1.35), ww = w * Math.cos(t * 1.2), yy = y - 9 * t * t; return `M${x - ww / 2} ${yy}v${-h * .6}q${ww / 2} ${-h * .55} ${ww} 0v${h * .6}Z`; }).join(''), '#6b2f22');
      return [K.sky('#e2643a', '#fbd08a', { to: 180 }), c(330, 56, 26, '#fff0c0'), p('M0 148Q100 126 200 140T400 136V300H0Z', '#b5793a'), p('M0 186Q200 156 400 186V300H0Z', '#8f9a4a'), 
        // Colosseum
        form('M66 150V84C90 74 120 70 140 70V44C200 34 270 38 334 60V150Q200 178 66 150Z', '#e8b27a', ['M230 20H350V180H230Z'], '#7a3420', .28), s('M66 116Q200 138 334 116M140 78Q220 68 334 88', '#b56a42', 5), s('M140 70L132 78 124 72 112 84 96 78 82 88 66 86', '#c98a58', 5), arches(152, 13, 134, 15, 26), arches(118, 13, 134, 14, 26), p(range(9, i => `M${152 + i * 20} ${76 - 8 * Math.sin(i / 2.6) + i * .8}v-13q6-8 12 0v13Z`).join(''), '#6b2f22'),
        // parchment road
        p('M186 150H214L226 160C250 190 300 200 316 300H60C70 220 160 200 176 162Z', '#7a5a2a', 'opacity=".4"'), p('M184 150H216C222 196 292 210 310 300H52C66 214 176 200 184 150Z', '#fff6dc'), p('M216 150C222 196 292 210 310 300H270C250 220 206 200 206 150Z', '#dcc48a', 'opacity=".55"'), s('M184 150C176 200 66 214 52 300M216 150C222 196 292 210 310 300', '#c9a45a', 3),
        [[176, 178, .5], [200, 192, .62], [150, 210, .85], [212, 226, 1], [108, 252, 1.3], [206, 276, 1.45]].map(([x, y, k], i) => at(x, y, k, s(['M0 0q6-16 10-4t10-2 10 0 14-4', 'M0 0q2-18 10-10t4 10 12-10 16 6', 'M0-6q10-10 8 4t12-6 8 6 16-6', 'M0 0q10-20 14-6t8-2 8 6 14-10', 'M0-4q8 12 12-2t10 4 8-8 14 6', 'M0 0q4-14 12-6t8 0 6 4 18-10'][i], '#1f3158', 3.2))),
        pen(160, 186, .46, '#2f6fa8'), pen(244, 190, .5, '#7a2438'), pen(108, 222, .78, '#2f7a5a'), pen(294, 224, .82, '#3a2f6a'), pen(38, 284, 1.25, '#23262e'), pen(352, 286, 1.3, '#a83a2a')]; } },

  { id: I + 'eec-six',
    alt: 'Six tall houses stand wall to wall on a harbour, each painted in the stripes of a flag: black, yellow and red; green, white and red; black, red and gold; blue, white and red; red, white and pale blue; red, white and blue. Washing lines join them. Across the water, on a white cliff, a man with a bowler hat and umbrella has turned his back.',
    look: 'Six next-door neighbours, BIG FLN: Belgium, Italy, Germany, France, Luxembourg, Netherlands. Britain stays on its own side of the water.',
    draw: () => { const H = [['v', '#23262e', '#f7cf3a', '#d8322c', 128, 0], ['v', '#2f8f4f', '#fffaf0', '#d8322c', 112, 1], ['h', '#23262e', '#d8322c', '#f7c52f', 140, 0], ['v', '#2b4f9f', '#fffaf0', '#d8322c', 122, 1], ['h', '#e03a3f', '#fffaf0', '#4fb8e8', 104, 0], ['h', '#c4242f', '#fffaf0', '#24479a', 132, 1]];
      return [K.sky('#6fc4ea', '#e8f4ee', { to: 200 }), K.cloud(60, 44, .8, C.white), c(354, 44, 22, '#fff0a8'), box(0, 214, 400, 86, '#1f7f9a'), K.foam([[130, 236, 40], [200, 262, 50], [150, 284, 30], [300, 280, 44], [350, 250, 30]], '#8fd8e4', 3.5),
        p('M118 210H400V226H126Z', '#a8886a'), box(122, 220, 278, 10, '#6b5240'),
        H.map(([dir, a, b, d, h, step], i) => { const x = 124 + i * 46, y = 212 - h; return [p(step ? `M${x} ${y}h7v-9h8v-9h8v-8h-1h2v0h8v8h8v9h7v9Z` : `M${x - 1} ${y}L${x + 23} ${y - 28} ${x + 47} ${y}Z`, '#8a4a34'), dir === 'v' ? [box(x, y, 15.500, h, a), box(x + 15, y, 16, h, b), box(x + 30.500, y, 15.500, h, d)] : [box(x, y, 46, h / 3 + 1, a), box(x, y + h / 3, 46, h / 3 + 1, b), box(x, y + h * 2 / 3, 46, h / 3, d)], p(`M${x + 38} ${y}h8v${h}h-8Z`, C.ink, 'opacity=".18"'), box(x + 16, 182, 14, 30, '#5a2f22'), c(x + 27, 198, 1.6, C.goldLt)]; }),
        repeat(H.flatMap((h, i) => [[132 + i * 46, 212 - h[4] + 12], [153 + i * 46, 212 - h[4] + 12], [132 + i * 46, 212 - h[4] + 44], [153 + i * 46, 212 - h[4] + 44]]), [box(0, 0, 10, 15, '#fff3c4'), s('M0 0H10V15H0ZM5 0V15', '#6b5240', 1.6)]),
        // joined by washing lines and one table on the quay
        s(range(5, i => `M${158 + i * 46} 168q12 9 24 0`).join(''), C.white, 2.5), dots(range(5, i => [170 + i * 46, 176]), '#e8408a', 8),
        // the cliff
        form('M0 300V196L40 188 84 194 94 214 88 236 100 262 92 300Z', '#fffaf0', 'M58 180L50 230 66 262 58 310H120V180Z', '#7f9aa6', .5), p('M0 200V186Q44 176 90 190L88 200Q40 190 0 200Z', '#5fa04a'),
        at(44, 192, 1.24, K.person(0, 0, 100, { dress: 'coat', c: '#23303c', c2: '#23303c', legs: '#4a5560', back: true, hair: '#6b3f22', arms: [[[-9, -74], [-17, -58], [-19, -42]], [[9, -74], [16, -58], [18, -44]]], armC: '#1a242e' }), p('M-14-95Q0-90 14-95L10-98C10-112-10-112-10-98Z', '#14181d'), s('M-20-46V-4', '#14181d', 5), s('M-20-44v-6q-6-6-9 1', '#a8713f', 3))]; } },

  { id: I + 'uk-joined-left',
    alt: 'A blue room scattered with gold stars has two open doors. From the sunny door on the left, forty-seven footprints wind across the floor to the door on the right, where a man in a bowler hat with a suitcase and a red, white and blue umbrella steps out into a snowy January night.',
    look: 'In by the sunny door in 1973, out by the snowy one on 31 January 2020: 47 footprints for 47 years.',
    draw: () => { const path = [[70, 214], [84, 262], [130, 284], [178, 268], [188, 240], [174, 220], [196, 200], [238, 202], [260, 222], [250, 250], [272, 280], [318, 272], [326, 232], [322, 212]], fine = []; 
      for (let i = 0; i < path.length - 1; i++) { const g = k => path[Math.max(0, Math.min(path.length - 1, k))], [a, b, d, f] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; for (let t = 0; t < 1; t += .05) fine.push([0, 1].map(k => .5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - f[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + f[k]) * t ** 3))); }
      const len = [0]; fine.slice(1).forEach((q, i) => len.push(len[i] + Math.hypot(q[0] - fine[i][0], q[1] - fine[i][1])));
      const steps = range(47, i => { const L0 = len.at(-1) * i / 46, j = Math.max(1, len.findIndex(v => v >= L0 - 1e-6)), [x, y] = fine[j], [u, v] = fine[j - 1], a = Math.atan2(y - v, x - u), o = i % 2 ? 4.5 : -4.5; return [Math.round(x - Math.sin(a) * o), Math.round(y + Math.cos(a) * o), 1, ` rotate(${Math.round(a * 180 / Math.PI)})`]; });
      return [box(0, 0, 400, 300, '#24479f'), repeat(range(21, i => [(i % 7) * 60 + (Math.floor(i / 7) % 2 ? 50 : 20), 22 + Math.floor(i / 7) * 46]), F.star(0, 0, 8, '#f7cf4a')), p('M0 176H400V300H0Z', '#c9d8f0'), p('M0 176H400V182H0Z', '#1a357a'),
        // sunny door
        p('M20 176V34H108V176Z', '#fff6dc'), clip('M28 176V42H100V176Z', box(20, 40, 90, 140, '#ffd34d'), K.rays(64, 110, 14, '#fff0a8', { opacity: .8 }), c(64, 92, 20, '#fffbe0'), p('M20 150Q60 136 110 150V180H20Z', '#7fb84a')), form('M20 34L-8 22V200L20 176Z', '#e88a2c', 'M0 0Z'), p('M28 176H100L124 214H4Z', '#fff0b0', 'opacity=".8"'),
        // snowy door
        p('M286 176V26H388V176Z', '#fff6dc'), clip('M294 176V34H380V176Z', box(290, 30, 100, 150, '#1b2350'), c(362, 56, 10, '#e8ecf8'), p('M280 150Q330 134 390 146V180H280Z', C.white), dots([[304, 50], [322, 72], [312, 100], [344, 44], [370, 84], [374, 112], [304, 130], [350, 78], [366, 134]], C.white, 5)), form('M388 26L408 14V206L388 176Z', '#7a2f4a', 'M0 0Z'), 
        repeat(steps, [e(1, 0, 4.6, 2.5, '#1f3a7a'), c(-5, 0, 1.900, '#1f3a7a')]),
        // the leaver
        at(334, 200, 1.12, K.person(0, 0, 100, { dress: 'coat', c: '#3a4352', c2: '#3a4352', legs: '#23262e', back: true, hair: '#6b3f22', arms: [[[-9, -74], [-17, -58], [-19, -40]], [[9, -74], [18, -76], [18, -92]]] }), p('M-14-95Q0-90 14-95L10-98C10-112-10-112-10-98Z', '#0f1216'), form('M-34-38H-8V-18H-34Z', '#a8623a', 'M-16-50H0V-10H-16Z'), s('M-26-38v-4h10v4', '#5a2f1c', 2.5), s('M18-92V-122', '#5a3420', 3)), clip('M296 66C304 20 404 20 412 66Q398 58 384 66 368 58 354 66 338 58 324 66 310 58 296 66Z', box(290, 20, 130, 60, '#24407a'), s('M290 74L354 26 418 74', C.white, 13), s('M290 74L354 26 418 74', '#d8322c', 5), box(343, 20, 22, 60, C.white), box(348, 20, 12, 60, '#d8322c'))]; } },

  { id: I + 'council-europe', cue: 'Human rights, not the EU', quiz: true,
    alt: 'Two identical twin sisters stand back to back. On the glowing magenta side one twin shelters a little crowd of very different people inside her wide open coat, with a candle held high. On the dull grey side the other twin looks away and carries a crate full of goods and coins.',
    look: 'Twins, but not the same: the Council of Europe is the conscience, sheltering people and their rights. The EU was the one with the trade.',
    draw: () => { const mini = (x, y, h, o) => K.person(x, y, h, o);
      return [box(0, 0, 400, 300, '#c42a7a'), K.rays(116, 120, 22, '#f27fb4', { opacity: .55, r: 340 }), p('M252 0H400V300H252Z', '#8a949e'), range(4, i => box(262 + i * 38, 0, 19, 300, '#96a0a9')), p('M252 0H258V300H252Z', C.white),
        // sheltering twin
        form('M126 128C80 130 60 160 40 200L10 300H232L206 196C196 156 176 130 126 128Z', '#5a1a4f', 'M0 0Z'), p('M122 142C92 160 72 210 58 300H196C186 214 164 160 130 142Z', '#ffd98a'), 
        mini(86, 298, 84, { dress: 'gown', c: '#2f8f8a', c2: '#7fd0c0', skin: C.skin3, hair: '#1d1715', hat: 'hood', hatC: '#1f6b68' }), mini(166, 298, 86, { dress: 'coat', c: '#3f6fb0', c2: C.white, hair: '#c98b3e' }), at(126, 300, 1, mini(0, 0, 100, { dress: 'coat', c: '#d9732a', c2: C.cream, skin: C.skin2, hair: '#a9a29a', legs: '#4a3a2a' }), s('M20 0V-46l-6-3', '#5a3420', 3.5)), at(104, 302, 1, mini(0, 0, 52, { dress: 'tunic', c: '#4f9a4a', c2: '#2f6b3a', hair: '#2b1d1a', skin: C.skin3 })), at(150, 302, 1, mini(0, 0, 50, { dress: 'gown', c: '#e8408a', c2: '#fbd0de', hair: '#8a3a22' })),
        s('M62 190C44 220 34 250 26 290M190 186C206 220 214 250 220 290', '#7a2a6a', 7), 
        at(126, 84, .92, K.head({ hair: 'bob', hairC: '#3a1a2a', eyes: 'open' })), p('M104 130L126 154 148 130 156 142 126 172 96 142Z', '#e8408a'),
        F.arm([[176, 156], [218, 130], [214, 92]], '#6b2460', { w: 28, k: .72, pose: 'grip', cuff: '#e8408a' }), c(218, 32, 30, '#ffe9a8', 'opacity=".5"'), box(212, 50, 13, 44, C.white), F.flame(218.5, 50, 32),
        // trading twin
        form('M322 138C290 140 276 160 270 200L262 300H396L386 196C380 158 356 138 322 138Z', '#5f6b76', 'M330 120H400V300H344Z'), at(322, 92, .92, K.head({ hair: 'bob', hairC: '#3f454c', eyes: 'open', skin: '#c9b8aa', dk: '#a39588', lips: '#7f6a66' })), p('M300 138L322 162 344 138 352 150 322 180 292 150Z', '#c9d0d6'),
        repeat([[300, 212], [318, 206], [310, 200]], [box(-9, -16, 18, 18, '#a8b0b6'), s('M-9-7H9', '#6b757e', 3)]), dots([[336, 214], [350, 212], [344, 204], [358, 214], [330, 206]], '#d9c27a', 14), form('M280 214H372V262H280Z', '#a89684', 'M340 200H380V270H340Z'), s('M280 230H372M280 246H372', '#7f7060', 3), F.arm([[278, 188], [266, 234], [290, 250]], '#525d67', { w: 26, k: .6, pose: 'fist', skin: '#c9b8aa', dk: '#a39588' }), F.arm([[378, 188], [390, 234], [362, 250]], '#48525b', { w: 26, k: .6, pose: 'fist', skin: '#c9b8aa', dk: '#a39588' })]; } },

  { id: I + 'council-no-laws',
    alt: 'On a turquoise desk a giant hand with a fountain pen signs a big cream card. A chain of little paper people holding hands runs across the card, above a crowd of signatures in different coloured inks. Behind it a wooden judge’s hammer sits unused under a glass dome, covered with a cobweb.',
    look: 'It writes the promise card and countries sign it. The hammer stays under glass: a pen, not a gavel.',
    draw: () => [box(0, 0, 400, 300, '#1f9a9a'), K.rays(150, 180, 22, '#5fc4bc', { opacity: .4 }), box(0, 246, 400, 54, '#0f6b70'), box(0, 242, 400, 6, '#7fdcd0'),
      // gavel under glass
      p('M282 178H394V190H282Z', '#5a3420'), at(338, 142, .92, at(0, 0, 1, box(-6, -4, 11, 66, '#a8663a'), form('M-34-26H34V6H-34Z', '#8a4a28', 'M-34-6H34V8H-34Z'), box(-38, -29, 11, 38, '#6b3420'), box(27, -29, 11, 38, '#6b3420'), { rot: 52 })), p('M290 178V90C290 26 386 26 386 90V178Z', '#e4fbf7', 'opacity=".3"'), s('M290 178V90C290 26 386 26 386 90V178M302 96C302 66 318 52 334 48', '#e4fbf7', 4), c(338, 36, 7, '#e4fbf7'), s('M290 90C310 96 330 84 338 44M290 118C330 120 352 90 356 50M290 146C340 146 372 108 372 62M290 90L340 110M310 60L350 130M322 48L364 100', '#ffffff', 1.8, 'opacity=".85"'),
      // the card
      at(158, 158, 1, box(-130, -112, 268, 236, '#0b4a4f', 'opacity=".35"'), form('M-138-120H130V116H-138Z', '#fff6dc', 'M20-130H140V130H-30Z', '#c9a45a', .22), s('M-128-110H120V106H-128Z', '#e8b84a', 4),
        [['#d8315b', -100], ['#2f6fa8', -60], ['#e88a2c', -20], ['#4f9a4a', 20], ['#7a4fa8', 60], ['#c4302b', 98]].map(([col, x], i) => at(x, -40, 1, c(0, -34, 10, col), p(i % 2 ? 'M-9-22H9L16 24H-16Z' : 'M-10-22H10V4H8V26H1V6H-1V26H-8V4H-10Z', col), s('M-8-16L-20-4M8-16L20-4', col, 7))),
        s('M-112 22q8-20 14-4t12-2 10 0 14-6M-108 60q4-18 12-8t10 6 10-8 16 6', '#2f4f9a', 3.5), s('M-34 26q4-20 14-10t6 8 14-10 16 8M-40 90q10-14 14-2t14-2 12 2 18-8', '#a82a4a', 3.5), s('M48 22q10-20 14-6t10-2 10 6 18-10M-112 92q6-14 14-4t10 0 8 2 14-8', '#2f7a4a', 3.5), s('M-34 62q8-18 16-4t12-4 12 4 14-8 16 2', '#1d2f38', 4.5), { rot: -4 }),
      // the pen
      at(186, 214, 1, p('M0 0L22-20 30-10Z', C.gold), s('M4-3L20-13', '#7a4a10', 1.8), form('M20-24L112-78Q124-80 128-68L34-8Z', '#23303c', 'M30-10L126-66 134-50 34 0Z', '#000', .5), p('M52-43L60-48 74-32 66-28Z', C.gold), { rot: 4 }), F.arm([[414, 276], [336, 246], [284, 206]], '#7a2f5a', { w: 58, k: 1.42, pose: 'grip', cuff: C.white, turn: -16 })] },

  { id: I + 'un', cue: 'World peace, 190+ countries', quiz: true,
    alt: 'Out of grey wartime rubble, with a broken wall and an old helmet, rises a tall slab of a building shining pale blue in the sunrise, with a low curved hall beside it. A long row of different coloured flags runs out to both sides, and a white dove with an olive twig flies over.',
    look: 'From the ruins of the Second World War the nations raise one tall hall and a long, long row of flags.',
    draw: () => { const cols = ['#d8315b', '#f7b22c', '#2f8f4f', '#fffaf0', '#e2622a', '#6d3f9a', '#23262e', '#f7d9a0'];
      return [K.sky('#4f9fdc', '#e4f3f7', { to: 220 }), K.rays(236, 230, 22, '#ffffff', { opacity: .35 }), c(236, 226, 96, '#fff6d0', 'opacity=".55"'),
        form('M192 214V22H282V214Z', '#bfe4f4', 'M254 10H290V220H254Z', '#2f6f9a', .35), box(186, 16, 8, 200, '#f4f8f8'), box(280, 16, 8, 200, '#dfe8ea'), s(range(15, i => `M196 ${34 + i * 12}H280`).join(''), '#6fb4d8', 3), s('M213 22V214M230 22V214M247 22V214M264 22V214', '#8fcbe6', 2), box(186, 12, 102, 10, '#f4f8f8'),
        form('M286 214V176Q340 150 396 182V214Z', '#eef4f4', 'M340 150H400V220H350Z', '#2f6f9a', .3), p('M318 166Q340 146 362 166Z', '#a9c4d0'),
        box(0, 212, 400, 88, '#8fb0a8'), 
        // flags
        s(range(20, i => `M${10 + i * 20} 224V${178}`).join(''), '#f4f8f8', 2.8), cols.map((col, j) => repeat(range(20, i => i).filter(i => i % 8 === j).map(i => [11 + i * 20, 178]), [p('M0 0Q5-3 9 0T18 0V13Q13 16 9 13T0 13Z', col), j % 3 === 0 ? c(9, 6.5, 3, '#fff3c4') : j % 3 === 1 ? p('M0 4Q5 1 9 4T18 4V9Q13 12 9 9T0 9Z', '#2b4f8f') : p('M0 0L8 6 0 13Z', '#c4302b')])),
        // rubble
        p('M0 300V240L26 246 40 226 66 250 90 240 116 262 150 250 190 268 226 256 262 270 300 250 330 262 356 238 380 252 400 236V300Z', '#6b7078'), p('M0 300V266L40 256 76 272 120 262 170 282 230 272 280 284 330 270 400 278V300Z', '#4a4e57'), form('M10 246V150L26 156 34 142 48 164 62 158 70 186 84 194V252Z', '#8f8078', 'M50 130H90V260H50Z'), p('M26 176h16v26h-16ZM54 206h14v24h-14Z', '#3a3d45'), K.brick(12, 214, 40, 34, 4, 2, '#6b5f5a', 2),
        repeat([[110, 268, 1, ' rotate(12)'], [146, 286, 1.2, ' rotate(-20)'], [300, 282, 1.2, ' rotate(16)'], [352, 270, 1, ' rotate(-10)'], [196, 288, .9]], form('M-14-9H14V9H-14Z', '#9a6a58', 'M2-12H18V12H2Z')), s('M96 280L160 244M330 290L384 258', '#5a4436', 6), B.brodie(246, 288, .95, '#5f6b4a'),
        G.dove(120, 84, 1.12)]; } },

  { id: I + 'security-council',
    alt: 'A deep red hall seen from above with a big horseshoe-shaped table. Fifteen chairs stand round it: ten are light and plain, five are heavy golden armchairs held to the floor by big bolts. One of the golden ones wears the British flag. In the middle of the horseshoe a small fire is burning.',
    look: 'Count 15 chairs round the crisis: five are bolted to the floor for good, and one of those is the UK’s.',
    draw: () => { const pos = range(15, i => { const a = Math.PI * (1.08 - i * 1.16 / 14 + 0) ; return [200 - 158 * Math.cos(a) * -1, 184 - 128 * Math.sin(a), a]; });
      const cx = 200, cy = 172, pt = (a, rx, ry) => `${cx + rx * Math.cos(a)} ${cy + ry * Math.sin(a)}`;
      const seats = range(15, i => { const a = Math.PI * (.83 + i * 1.34 / 14); return [cx + 172 * Math.cos(a), cy + 124 * Math.sin(a), a * 180 / Math.PI + 90]; }), big = [5, 6, 7, 8, 9];
      return [box(0, 0, 400, 300, '#9a1f2c'), c(200, 172, 190, '#b52a36'), c(200, 172, 100, '#c93a42'), K.rays(200, 176, 20, '#f0705a', { opacity: .28, r: 180 }),
        // table
        p(`M${pt(Math.PI * .8, 138, 98)}A138 98 0 1 1 ${pt(Math.PI * 2.2, 138, 98)}L${pt(Math.PI * 2.2, 96, 64)}A96 64 0 1 0 ${pt(Math.PI * .8, 96, 64)}Z`, '#5a1018', 'transform="translate(5 9)" opacity=".6"'), p(`M${pt(Math.PI * .8, 138, 98)}A138 98 0 1 1 ${pt(Math.PI * 2.2, 138, 98)}L${pt(Math.PI * 2.2, 96, 64)}A96 64 0 1 0 ${pt(Math.PI * .8, 96, 64)}Z`, '#e8c48a'), s(`M${pt(Math.PI * .8, 130, 91)}A130 91 0 1 1 ${pt(Math.PI * 2.2, 130, 91)}`, '#fff0cf', 4),
        range(15, i => { const a = Math.PI * (.83 + i * 1.34 / 14); return at(cx + 117 * Math.cos(a), cy + 81 * Math.sin(a), 1, box(-7, -9, 14, 18, C.white), s('M-3-4H3M-3 0H3', C.stone, 2), { rot: Math.round(a * 180 / Math.PI + 90) }); }),
        // chairs
        repeat(seats.filter((q, i) => !big.includes(i)).map(([x, y, r]) => [Math.round(x), Math.round(y), 1, ` rotate(${Math.round(r)})`]), [p('M-12-8H12V12H-12Z', '#5f7f9a'), p('M-14-14Q0-20 14-14V-6H-14Z', '#b9d3e0')]),
        repeat(seats.filter((q, i) => big.includes(i)).map(([x, y, r]) => [Math.round(x), Math.round(y - 6), 1, ` rotate(${Math.round(r)})`]), [box(-22, -14, 44, 34, '#4a0c14', 'opacity=".5"'), dots([[-20, -18], [20, -18], [-20, 18], [20, 18]], '#e4ecef', 9), dots([[-20, -18], [20, -18], [-20, 18], [20, 18]], '#6b7678', 4), p('M-15-12H15V16H-15Z', '#8a5316'), p('M-18-24Q0-32 18-24V-8H-18Z', C.gold), s('M-17-8V14M17-8V14', C.goldLt, 6)]),
        at(Math.round(seats[8][0]), Math.round(seats[8][1] - 6), 1, F.unionFlag(-18, -25, 36), { rot: Math.round(seats[8][2]) }),
        // the crisis
        e(200, 206, 40, 9, '#5a1018', 'opacity=".6"'), s('M178 206L222 196M178 196L222 206', '#4a2416', 8), B.fire(200, 200, .72), s('M200 244V232M168 236L174 226M232 236L226 226', '#ffe08a', 4)]; } },

  { id: I + 'nato', cue: 'Help each other if attacked', quiz: true,
    alt: 'A thick rope is stretched right across a stormy dark ocean, from a shore of skyscrapers and pine trees on the left to a shore with a castle and a windmill on the right. Under a black thundercloud one small person on the right shore tugs the rope, and a whole line of people with bright shields comes running along it to help.',
    look: 'North Atlantic: one tug on the rope across the ocean and everybody comes running. An attack on one is an attack on all.',
    draw: () => { const run = (x, y, col, sk, i) => at(x, y, .94, s('M0-26L-12-14-22-18', '#23303c', 6), s('M0-26L12-18 8 0H13', '#2f3f4d', 6), form('M-8-52L8-54 5-24H-7Z', ['#e8b04a', '#d9e4e0', '#d8605a', '#9fd07a', '#c98fd8', '#7fc4e8'][i], 'M2-60H12V-20H0Z'), c(4, -61, 7, sk), p('M-4-61C-5-73 12-73 12-65L4-66 0-58Z', '#2b1d1a'), s('M4-48L18-42', sk, 5), form('M12-58H34V-40C34-30 27-24 23-22C19-24 12-30 12-40Z', col, 'M23-60H40V-20H23Z'), s('M12-58H34V-40C34-30 27-24 23-22C19-24 12-30 12-40Z', C.white, 2.5));
      return [K.sky('#1c3a3a', '#6f9a8a', { to: 210 }), p('M0 196H400V300H0Z', '#0f4a4f'), p('M0 220Q50 204 100 220T200 220T300 220T400 220V300H0Z', '#15606a'), p('M0 252Q50 236 100 252T200 252T300 252T400 252V300H0Z', '#1f7a80'), s('M110 236q14-10 28 0M190 274q14-10 28 0M250 240q14-10 28 0M130 286q14-10 28 0', '#a8dcd4', 3.5), 
        // cloud and lightning
        p('M236 0H400V74C380 92 356 82 350 72C336 90 306 86 302 68C284 80 256 70 258 48C236 46 226 20 236 0Z', '#0f1c22'), p('M270 0H400V40C380 60 350 52 346 38C326 52 296 44 292 26C280 24 272 12 270 0Z', '#20343c'), p('M322 78L300 116H314L302 146 336 106H320L334 78Z', '#ffd84a'), 
        P.rain([[270, 86], [288, 104], [350, 100], [376, 92], [394, 116], [260, 116], [350, 130]], '#a8dcd4', 16, 3, .8),
        // left shore
        p('M12 200V90H34V200ZM38 200V60L48 46 58 60V200ZM62 200V108H82V200Z', '#c9b48a'), p('M24 90H34V200H24ZM48 46L58 60V200H48ZM72 108H82V200H72Z', '#8a7a5a'), p('M16 100h6v8h-6ZM16 120h6v8h-6ZM16 140h6v8h-6ZM42 72h5v8h-5ZM42 92h5v8h-5ZM42 112h5v8h-5ZM42 132h5v8h-5ZM66 120h5v8h-5ZM66 140h5v8h-5Z', '#ffe08a'), form('M0 300V194L88 190 100 214 92 244 104 300Z', '#5a7a52', 'M60 180L52 240 64 300H120V180Z'), L.pine(12, 200, .6, '#1f4a3a'), L.pine(90, 198, .5, '#1f4a3a'),
        // right shore
        K.castle(352, 192, .56, '#b9a894'), at(394, 194, .7, form('M-12 0L-8-44H8L12 0Z', '#e8dcc0', 'M0-50H14V0H0Z'), s('M0-44L-22-62M0-44L22-26M0-44L18-66M0-44L-18-22', '#e8dcc0', 5)), form('M400 300V190L306 192 294 216 304 246 292 300Z', '#6b8a4a', 'M306 192L294 216 304 246 292 300H330L340 240 326 190Z'),
        // the rope with runners
        s('M44 188Q200 226 320 172', '#4a2f1c', 14), s('M44 186Q200 224 320 170', '#e0b56a', 9), s('M50 190Q200 226 318 173', '#a8783a', 9, 'stroke-dasharray="2 11"'), 
        run(110, 198, '#d8315b', C.skin, 0), run(148, 203, '#2f6fc0', C.skin2, 1), run(186, 203, '#f7b22c', C.skin3, 2), run(224, 199, '#7a4fa8', C.skin, 3), run(262, 191, '#3f9a5a', C.skin2, 4),
        at(326, 194, .84, K.person(0, 0, 100, { dress: 'coat', c: '#e8552c', c2: '#f7d374', legs: '#23303c', hair: '#8a4a24', arms: [[[-8, -74], [-16, -58], [-12, -34]], [[8, -74], [2, -52], [-8, -30]]] })), s('M300 122l-8-8M296 136l-10-2M346 112l8-8', '#ffffff', 3.5)]; } },
];
