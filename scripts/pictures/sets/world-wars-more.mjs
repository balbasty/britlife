// The rest of "The world wars". Restrained: no Nazi emblems, no gore. See ../kit.mjs, ../props/global-power.mjs.
import * as K from '../kit.mjs';
import * as B from '../props/battles.mjs';
import * as G from '../props/government.mjs';
import * as F from '../props/festivals.mjs';
import * as M from '../props/makers.mjs';
import * as L from '../props/landmarks.mjs';
import * as H from '../props/global-power.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const id = 'world-wars.';
/** Ireland to scale, in two parts. */
const eire = ([a, b]) => [Math.round(436 + a * 31), Math.round(134 - (b - 54) * 54)];
const border = [[-7.1, 55.1], [-7.45, 54.8], [-7.9, 54.62], [-8.15, 54.45], [-7.6, 54.15], [-7.2, 54.3], [-6.95, 54.38], [-6.6, 54.05], [-6.15, 54.03]];
const south = 'M' + [[-7.35, 55.35], ...border, [-6.05, 53.3], [-6.3, 52.3], [-8, 51.9], [-9.8, 51.5], [-10.3, 52.1], [-9.3, 52.6], [-9.4, 53.1], [-10, 53.5], [-9.9, 54.2], [-8.6, 54.3], [-8.5, 54.8]].map(eire).join('L') + 'Z';
const north = 'M' + [[-6.1, 55.2], [-5.5, 54.5], ...[...border].reverse()].map(eire).join('L') + 'Z';

export default [
  { id: id + 'social-progress',
    alt: 'A giant silver ladle hangs over a long table and serves four people. A child gets a bowl of hot food; a worker\'s upturned cap, a grandmother\'s open handbag and a politician\'s upturned top hat each fill with gold coins.',
    look: 'One big ladle, four helpings: school meals, help for workers, a pension for gran, and pay for MPs.',
    draw: () => [K.sky('#f29a9a', '#fbd9c4', { to: 260 }), K.rays(200, 70, 12, '#ffffff', { opacity: .16 }),
      [[50, 188, .56, '#4f86b8', { hair: 'short' }], [150, 180, .62, '#6b5a40', { hair: 'short', hairC: '#3a2a20', beard: 'moustache' }], [250, 182, .6, '#5d3f6b', { hair: 'swept', hairC: '#dfe3e4', old: true }], [350, 180, .62, '#22303c', { hair: 'short', hairC: '#7a7468' }]].map(([x, y, k, col, h]) => F.bust(x, y, k, { c: col, down: 150, h, collar: C.white })),
      box(0, 232, 400, 68, '#8f4a2c'), box(0, 232, 400, 10, '#b5663c'), 
      // four vessels
      at(50, 244, 1, e(0, -26, 34, 8, '#e88b3a'), form('M-36-28H36C34-8 20 0 0 0C-20 0-34-8-36-28Z', C.white, 'M6-40H50V10H0Z'), s('M-33-20Q0-10 33-20', '#4f86b8', 4), s('M-10-42q-6-8 0-16M10-42q-6-8 0-16', C.white, 4)),
      at(150, 244, 1, p('M-40-26C-34 4 34 4 40-26Z', '#7a6a4a'), p('M4-26H40C34 0 20-2 4-3Z', C.ink, 'opacity=".25"'), e(0, -26, 40, 8, '#4a3f2c'), p('M38-28L56-20 40-14Z', '#5d5038')),
      at(250, 244, 1, s('M-22-28C-22-62 22-62 22-28', '#3f2a4a', 5), form('M-32-30H32L38 0H-38Z', '#7a3f6b', 'M8-40H50V10H8Z'), p('M-32-30H32L28-22H-28Z', C.gold)),
      at(350, 244, 1, form('M-26-46H26L22 0H-22Z', C.ink, 'M4-50H40V10H4Z', '#000000', .4), p('M-38-52Q0-38 38-52Q30-38 0-38T-38-52Z', C.ink), e(0, -46, 26, 5, '#39465a'), s('M-25-36Q0-30 25-36', C.red, 5)),
      K.repeat([[138, 214], [156, 210], [148, 202], [168, 217], [240, 214], [258, 210], [248, 203], [342, 200], [360, 197], [350, 189]], e(0, 0, 11, 7, C.goldDk) + e(0, -2, 11, 7, C.goldLt)), 
      // ladle
      at(66, -22, .86, s('M262 62C310 54 350 20 420-10', '#8696a1', 18), s('M262 58C308 50 348 16 420-14', '#eef3f5', 6), form('M70 52Q180 78 290 52C286 104 238 122 180 122C122 122 74 104 70 52Z', '#cfd8dc', 'M210 40H300V130H190Q226 96 210 40Z', C.ink, .28), e(180, 53, 110, 13, '#eef3f5'), e(180, 54, 98, 9, C.gold), s('M88 72Q96 100 128 110', C.white, 6), K.dots([[120, 53], [150, 57], [186, 53], [216, 57], [244, 53]], C.goldLt, 10), K.repeat([[104, 146], [122, 128, .8], [180, 150], [196, 132, .8], [250, 146], [270, 118, .8]], e(0, 0, 10, 10, C.goldDk) + e(-1, -1, 8, 8, C.goldLt)))] },

  { id: id + 'franz-ferdinand',
    alt: 'A green-plumed officer\'s hat lies on the ground beside a wisp of gun smoke. Next to it a row of six giant dominoes topples one after another, each painted with a flag: Austria, Serbia, Russia, Germany, France, Britain.',
    look: 'One shot at the Archduke, and country after country falls into war like dominoes.',
    draw: () => [K.sky('#c4512c', '#f2b25a', { to: 236 }), K.rays(60, 240, 26, '#ffe0a0', { opacity: .22 }), p('M0 232H400V300H0Z', '#6b2a20'), p('M0 232H400V244H0Z', '#8a3a28'), 
      s('M20 206C4 186 40 176 26 154C12 134 46 126 36 100', '#fbe6c2', 7, 'opacity=".8"'), s('M36 210C28 196 50 188 42 170', '#fbe6c2', 5, 'opacity=".6"'),
      ...[[356, 3, 'union'], [306, 11, 'france'], [254, 20, ['#1d1d22', C.white, C.red]], [202, 28, [C.white, '#2b4f94', C.red]], [149, 34, [C.red, '#2b4f94', C.white]], [96, 38, 'austria']].map(([x, rot, kind]) => [e(x + 20 + rot * .7, 270, 26 + rot * .5, 5, C.ink, 'opacity=".35"'), at(x, 268, 1, p('M-14 0V-124L-5-130H36V-5L27 0Z', '#3a1712'), box(-5, -130, 41, 125, '#fff6e0'), B.flag(kind, -2, -126, 35, { h: 58, wave: 0 }), s('M0-62H31', '#b9a58a', 3), K.dots([[7, -48], [24, -48], [7, -16], [24, -16], [15.5, -32]], C.ink, 9), { rot })]),
      // plumed hat
      e(52, 286, 48, 7, C.ink, 'opacity=".35"'), at(50, 280, 1.15, form('M-40 0C-40-20-30-32 0-34C28-34 40-20 40 0Q0 10-40 0Z', '#1f3158', 'M6-40H50V10H4Z'), s('M-39-2Q0 7 39-2', C.gold, 4), p('M-16-30C-34-46-28-66-10-60C-12-78 14-80 16-64C34-68 38-46 22-40C42-36 44-20 32-16C24-30 4-36-16-30Z', '#3f9a5a'), p('M-4-36C-10-48 0-58 8-50C16-58 26-48 20-40C30-34 32-26 28-22C20-32 8-36-4-36Z', '#8fd08a'), c(-22, -14, 6, C.goldLt), { rot: -14 })] },

  { id: id + 'ww1-causes',
    alt: 'A giant lit match hovers over three gunpowder barrels. One barrel carries a waving banner, one crossed rifles and a helmet, one a globe wearing a crown. Behind them the ground is split by a deep crack, with a blue camp of tents on one side and a red camp on the other.',
    look: 'Three barrels of gunpowder (flag-waving, weapons, empire) between two camps. The assassination was only the match.',
    draw: () => [box(0, 0, 200, 300, '#3a6a9a'), box(200, 0, 200, 300, '#a8382f'), K.rays(200, 66, 24, '#ffd98a', { opacity: .2 }), box(0, 176, 200, 124, '#2b4f78'), box(200, 176, 200, 124, '#7d2622'),
      [0, 1].map(j => at(j * 400, 0, 1, K.repeat([[112, 158, .52], [58, 170, .62], [128, 186, .7], [30, 196, .86]], F.tent(0, 0, 1, j ? '#e07a5a' : '#8fbbe0', j ? '#4a1614' : '#16304d') + s('M0-84V-112', C.ink, 3) + p('M0-112L26-104 0-96Z', j ? '#ffd9a0' : C.white)), { flip: !!j })),
      p('M200 150L190 176 206 200 186 226 210 250 192 276 200 300H232L222 276 240 250 214 224 230 200 212 176Z', '#120d14'), p('M200 150L190 176 206 200 186 226 210 250 192 276 200 300 206 276 220 250 198 226 216 200 200 176Z', '#3a2a2a'),
      // barrels
      [84, 200, 316].map((x, i) => [e(x, 288, 54, 8, C.ink, 'opacity=".4"'), at(x, 286, 1, form('M-40 0C-54-30-54-72-40-102H40C54-72 54-30 40 0Z', '#5a3a26', 'M12-110H70V10H10Q24-50 12-110Z', '#140c0a', .45), s('M-22-2C-30-34-30-68-22-100M0 0V-102M22-2C30-34 30-68 22-100', '#3f2618', 2.5), e(0, -102, 40, 8, '#2a1a14'), e(0, -106, 34, 9, '#17131a'), s('M-46-84Q0-72 46-84M-46-18Q0-6 46-18', '#8b98a0', 7), c(0, -50, 27, '#f3dfb0'))]),
      at(84, 236, 1, s('M-14 18V-18', C.brownDk, 4), p('M-12-18Q-2-24 6-17T20-16V6Q12 2 4 6T-12 5Z', '#6d4b86'), c(4, -6, 6, C.goldLt)),
      at(200, 236, 1, s('M-17 14L15-12M17 14L-15-12', '#5a3a26', 5), s('M-8 7L18-15M8 7L-18-15', '#5d6b75', 2.5), at(0, -3, .62, B.brodie(0, 0, 1, '#6c7550'))),
      at(316, 236, 1, c(0, 5, 17, '#3f8c98'), p('M-13-5C-4-12 4-8 2 0C-4 6-14 6-13-5ZM4 4C12-2 18 4 14 12C8 16 2 12 4 4Z', '#7fae55'), K.crown('small', 0, -9, 22, { light: C.gold })),
      // match
      p('M206 118L212 124 342 6 334-4Z', '#e8c98a'), p('M209 121L212 124 342 6 338 1Z', '#a8743c'), c(204, 100, 62, '#ffc84a', 'opacity=".25"'), F.flame(204, 126, 96, '#f0702a', '#ffe08a'), at(206, 124, 1, e(0, 0, 9, 13, '#3a1712'), { rot: 48 })] },

  { id: id + 'empire-ww1',
    alt: 'Seven soldiers stand shoulder to shoulder behind the sandbags of a trench at dawn. In the middle and tallest are two Indian soldiers in turbans. Around them are a Canadian with a maple leaf badge, an Australian in a turned-up slouch hat, a New Zealander in a pointed hat, an African in a red fez and a West Indian in a peaked cap.',
    look: 'One trench, every hat of the Empire: Indian turbans tallest, over a million strong, with five others alongside.',
    draw: () => { const pale = [[38, 164, .5], [92, 148, .56], [256, 132, .6]], dark = [[308, 148, .56], [362, 164, .5]], ind = [[148, 122, .7], [208, 118, .7]], cap = form('M-40-30C-46-66-24-76 0-76C24-76 46-66 40-30Q0-42-40-30Z', '#8f7f55', 'M6-90H60V0H6Z') + p('M-40-30Q0-44 40-30L36-20Q0-32-36-20Z', C.ink);
      return [K.sky('#d9632f', '#fbd37a', { steps: 5, to: 220 }), c(200, 150, 92, '#ffe6a0', 'opacity=".8"'), K.rays(200, 150, 20, '#fff3c4', { opacity: .3 }), s('M0 130L60 118M30 92V150M340 118L400 130M372 92V150', '#5a2a1c', 5), s('M0 104q10-10 20 0t20 0 20 0M340 104q10-10 20 0t20 0 20 0M0 122q10-10 20 0t20 0M352 122q10-10 20 0t20 0', '#5a2a1c', 2.5),
        K.repeat([[38, 164, .5], [362, 164, .5], [92, 148, .56], [308, 148, .56], [256, 132, .6], [148, 122, .7], [208, 118, .7]], [form('M-14 30C-30 40-62 44-66 78L-70 190H70L66 78C62 44 30 40 14 30Z', '#93834f', 'M8 20H90V200H18Z'), s('M-34 48L34 130', '#5a3a26', 9), s('M-60 82V180M60 82V180', '#5d5230', 3), K.dots([[8, 80], [12, 106]], C.goldLt, 6)]),
        K.repeat(pale, K.head({ hair: 'short', hairC: '#8a4a26' })), K.repeat(dark, K.head({ hair: 'short', hairC: '#1d1512', skin: C.skin3, dk: C.skin3Dk, lips: '#6b2e2a' })), K.repeat(ind, K.head({ hair: 'none', beardC: '#1d1512', skin: C.skin2, dk: C.skin2Dk, lips: '#8f4438', beard: 'moustache' })), at(148, 122, .7, p('M-30 0C-24 14-16 14 0 12C16 14 24 14 30 0C34 40 18 64 0 66C-18 64-34 40-30 0Z', '#1d1512'), s('M-6 22H6', '#8f4438', 3.5), p('M0 12C-8 6-16 14-25 10C-20 22-8 22 0 17C8 22 20 22 25 10C16 14 8 6 0 12Z', '#33231c')),
        K.repeat([[38, 164, .5], [362, 164, .5]], cap), at(38, 138, .52, p('M0-20L4-12 10-15 9-4 18-7 15 0 20 5 8 11 9 16H-9L-8 11-20 5-15 0-18-7-9-4-10-15-4-12Z', '#e0482a')), c(362, 138, 4.5, C.goldLt),
        at(92, 148, .56, p('M-32-32C-34-78 34-78 32-32Z', '#8a6a3c'), p('M-70-42C-40-24 30-22 38-34L48-74C30-60 20-48 0-44C-30-40-52-44-70-42Z', '#a8824c'), s('M-32-38Q0-30 33-42', '#5a3a26', 6), c(40, -56, 6, C.goldLt), p('M30-62C38-96 62-104 74-96C70-80 54-66 36-58Z', '#5a4636')),
        at(308, 148, .56, form('M-32-32L-26-84H26L32-32Q0-24-32-32Z', '#b8302b', 'M6-100H50V0H8Z'), s('M0-84Q30-92 34-60V-44', C.ink, 4)),
        at(256, 132, .6, form('M-30-32C-34-60-14-74 0-92C14-74 34-60 30-32Z', '#a08a58', 'M4-100H50V0H6Z'), s('M0-88L-6-60M0-88L8-60', '#7a6a40', 3), p('M-64-30Q0-54 64-30Q0-16-64-30Z', '#a08a58'), s('M-31-38Q0-46 31-38', C.red, 7)),
        [[148, 122, '#c79a48', '#8a6426'], [208, 118, '#6f7c4a', '#47522c']].map(([x, y, a, b], i) => at(x, y, .7, form('M-38-8C-56-50-34-84 0-86C34-84 56-50 38-8C34-26 16-34 0-34C-16-34-34-26-38-8Z', a, 'M8-100H70V10H20Z'), s('M-40-24C-30-50-10-64 22-78M-42-40C-32-62-16-74 4-84M38-20C30-42 14-56-14-70', b, 4), { flip: !!i })),
        // sandbags
        box(0, 232, 400, 68, '#6b4a2c'), K.repeat([...range(7, i => [i * 66 + 2, 244]), ...range(7, i => [i * 66 - 30, 268]), ...range(7, i => [i * 66 + 2, 292])], p('M-34-6C-34-15 34-15 34-6V8C34 14-34 14-34 8Z', '#c9a868') + p('M-34 2Q0 10 34 2V8C34 14-34 14-34 8Z', '#8a6a3c') + s('M-26-6v12', '#8a6a3c', 2.5))]; } },

  { id: id + 'armistice',
    alt: 'A pale sun rises over a quiet battlefield, and the sun is a clock showing eleven o\'clock. Eleven birds fly across it, eleven red poppies stand in the grass, and a bird has perched on the barrel of a silent field gun.',
    look: 'Eleven on the clock, eleven birds, eleven poppies: 11th hour, 11th day, 11th month, and the guns are silent.',
    draw: () => [K.sky('#8fc2d6', '#fbdcc0', { steps: 5, to: 230 }), K.rays(200, 128, 30, '#ffffff', { opacity: .22 }), F.dial(200, 122, 96, 330, 0, { face: '#fff3cc', rim: '#f0b24a' }),
      K.repeat([[34, 60], [66, 36, .8], [92, 74, .9], [30, 112, .7], [70, 116, .9], [104, 26, .6], [300, 34, .7], [332, 62, .9], [366, 40, .8], [318, 104, .7], [366, 98]], s('M-13-6Q-6-10 0 0Q6-10 13-6', '#33475a', 4)),
      p('M0 214C80 196 140 210 210 204C290 196 350 210 400 200V300H0Z', '#8a9a6a'), p('M0 236C90 222 200 238 280 230C340 224 380 230 400 226V300H0Z', '#5d7f4a'),
      s('M20 214v-22M44 210v-26M16 200l34-6', '#5a4a3a', 3),
      // silent gun
      at(290, 244, 1.05, s('M0-12L78 14', '#3f4a3a', 9), at(-6, -22, 1, form('M-96-5L10-9V9L-96 4Z', '#5d6b4e', 'M-100 1H20V20H-100Z'), box(-102, -7, 10, 13, '#3f4a3a'), box(4, -12, 26, 24, '#3f4a3a'), { rot: 10 }), p('M-30-46L-14-50-6-2-22 2Z', '#4c5a40'), M.wheel(4, -4, 28, 10, '#4a3a2c', '#8a7a5a')),
      at(214, 194, 1, p('M-20 4C-14-12 0-14 8-12C12-20 24-18 24-10L32-6 24-4C22 6 6 10-4 6L-26 12Z', '#7a4a2b'), p('M-6-2C4-8 12-6 14 0C8 6-2 6-14 6Z', '#4a2a1c'), c(18, -11, 1.8, C.white), s('M4 7v8M10 6v8', '#4a2a1c', 2)),
      range(11, i => at(20 + i * 36, 272 + i % 2 * 14, 1, s('M0 0Q3 14 0 30', '#33552f', 3), B.poppy(0, 0, 1.45)))] },

  { id: id + 'casualties',
    alt: 'A street of terraced houses at dusk. A telegram boy walks his bicycle up the middle, seen from behind. Every single house on both sides has a black ribbon on the door and one candle burning in the window. Two large poppies lie in front.',
    look: 'A candle in every window: hardly a street was untouched. Two big poppies for the two million British killed and wounded.',
    draw: () => { const row = [p('M0 40L160 122V204L0 262Z', '#7a5a68'), p('M0 40L160 122V130L0 56Z', '#4a3a4c'), p('M0 20L160 116V122L0 40Z', '#382c40'),
        [[8, 50, 46], [64, 40, 36], [110, 30, 28]].map(([x, w, h], i) => { const t = q => [40 + q * .52, 262 - q * .36], [a, b] = t(x), [a2, b2] = t(x + w * .36), [a3, b3] = t(x + w * .5), [a4, b4] = t(x + w * .92), hh = b - a, h2 = b2 - a2, h3 = b3 - a3, h4 = b4 - a4;
          return [p(`M${x} ${b}V${b - hh * .46}L${x + w * .36} ${b2 - h2 * .46}V${b2}Z`, ['#2f4a5a', '#5a2f3a', '#3a4a34'][i]), s(`M${x + w * .18 - 3} ${b - hh * .38}l3 8 3-8M${x + w * .18} ${b - hh * .36}v${hh * .1}`, '#0d0b12', 5 - i), p(`M${x + w * .5} ${b3 - h3 * .2}V${b3 - h3 * .46}L${x + w * .92} ${b4 - h4 * .46}V${b4 - h4 * .2}Z`, '#f3b95a'), at(x + w * .7, (b3 + b4) / 2 - h3 * .2, .8 - i * .2, box(-3, -16, 6, 16, C.white), F.flame(0, -17, 14, '#e2622a', '#fff3c4')), p(`M${x + w * .5} ${b3 - h3 * .62}V${b3 - h3 * .84}L${x + w * .92} ${b4 - h4 * .84}V${b4 - h4 * .62}Z`, '#2c2438')]; })];
      return [K.sky('#4a4466', '#c98a90', { to: 190 }), c(200, 150, 40, '#f0c0a0', 'opacity=".5"'), p('M170 170V130L182 120 194 130 206 118 218 130 230 122V170Z', '#5a4a60'), p('M160 160H240L400 262V300H0V262Z', '#6b6474'), p('M160 160H168L60 300H0V262ZM240 160H232L340 300H400V262Z', '#8f8794'), row, at(400, 0, 1, row, { flip: true }),
        // telegram boy
        e(204, 268, 40, 6, C.ink, 'opacity=".35"'), at(196, 268, 1, B.soldier(0, 0, 112, 'kepi', '#1f2a44', { dress: 'suit', c: '#27345a', legs: '#1c2438', back: true, c2: '#27345a', arms: [[[9, -74], [20, -60], [28, -50]], [[-9, -74], [-15, -58], [-14, -42]]] }), form('M-14-62H8V-42H-14Z', '#8a5a34', 'M0-70H20V-30H0Z'), s('M-12-62L10-92', '#5a3a26', 3)), 
        s('M232 268V228M232 216V196', '#17131a', 7), s('M216 206Q232 196 248 206M232 200V214', '#aab4bb', 4), p('M225 216H239L236 208H228Z', '#5a3a26'),
        F.poppy(84, 262, 33), F.poppy(320, 262, 33)]; } },

  { id: id + 'home-rule-1913',
    alt: 'A big desk drawer is being pushed shut by a hand in a khaki army sleeve. Inside lies a little white parliament with a green harp flag. An army cap sits on top of the desk, and a second hand, in an orange cuff, is held up to say stop.',
    look: 'Ireland\'s promised parliament is shut in a drawer: the north says no, and the war says later.',
    draw: () => [K.sky('#2f5a4a', '#4a7a5f', { to: 130 }), range(9, i => box(i * 46 - 4, 0, 18, 130, '#ffffff', 'opacity=".07"')), box(0, 104, 400, 196, '#7a4526'), box(0, 104, 400, 16, '#a8683c'), box(0, 120, 400, 6, C.ink, 'opacity=".3"'), 
      // cap on the desk
      at(300, 104, 1, form('M-62-34C-70-64-34-72 0-72C38-72 70-60 62-34C40-26-40-26-62-34Z', '#8a7a4e', 'M10-80H80V-20H6Z'), form('M-46-34C-30-28 30-28 46-34V-14C30-8-30-8-46-14Z', '#6b5d38', 'M8-40H60V0H8Z'), p('M-46-14C-30-8 30-8 46-14C54 2 30 4 0 2C-30 4-54 2-46-14Z', '#3a2a1c'), c(0, -26, 8, C.goldLt)),
      // drawer opening
      box(26, 142, 348, 120, '#1c0f0c'), p('M26 142H374L338 176H62Z', '#120907'), p('M62 176H338V240H62Z', '#4a2a1a'),
      at(200, 222, 1.05, form('M-86 0V-44H86V0Z', C.white, 'M20-50H100V0H20Z'), p('M-92-44H92L84-54H-84Z', '#d9cda8'), form('M-28-54V-68H28V-54Z', C.white, 'M6-70H40V-50H6Z'), form('M-26-68C-26-98 26-98 26-68Z', '#2f8f7a', 'M6-100H40V-60H6Z'), s('M0-92V-120', C.ink, 3), box(0, -122, 36, 22, '#2f9a55'), at(18, -111, .34, G.harp(0, 0, 1, C.goldLt, '#2f9a55')), s(range(9, i => `M${-72 + i * 18} 0V-40`).join(''), '#a39a84', 5)),
      // drawer front, pushed up over it
      form('M10 206H390V286H10Z', '#9a5a32', 'M260 200H400V300H280Z'), s('M24 218H376V274H24Z', '#6b3a20', 4), box(10, 206, 380, 7, '#c07a48'), c(108, 246, 9, C.gold), c(292, 246, 9, C.gold), c(105, 243, 3, C.goldLt), c(289, 243, 3, C.goldLt),
      G.arm([[190, 330], [196, 292]], '#8a7a4e', 48, { pose: 'open', k: 1.3, cuff: '#6b5d38' }),
      // stop hand
      G.arm([[-20, 176], [52, 126]], '#33435c', 40, { pose: 'palm', k: 1.35, cuff: '#f0862a', turn: -34 })] },

  { id: id + 'partition',
    alt: 'A map of Ireland is cut by big scissors into two pieces. The large green piece stays put. The small north-eastern piece, with six gold buttons on it, moves away and is tied by a red thread to the coast of Great Britain. A signed and sealed treaty lies beside them.',
    look: 'Treaty signed, then snip: two countries. The piece with six buttons, six counties, stays tied to the UK.',
    draw: () => [K.sky('#e9b04a', '#f6d88c'), K.foam([[14, 40, 50], [30, 150, 40], [20, 268, 46], [270, 178, 36], [150, 20, 40]], '#fff3d0', 3.5, .8),
      at(7, 9, 1, p(south, '#b57a26')), form(south, '#4f9a58', 'M220 40H400V300H190C230 220 240 150 220 40Z', C.greenDk, .28), at(162, 206, 1.7, G.harp(0, 0, 1, C.goldLt, '#4f9a58')),
      // Great Britain's coast
      p('M400 24C372 34 366 56 378 72C356 80 352 96 372 106C360 124 376 140 370 158C384 170 372 190 386 204C380 214 390 226 400 230Z', '#b57a26', 'transform="translate(-6 8)"'), p('M400 24C372 34 366 56 378 72C356 80 352 96 372 106C360 124 376 140 370 158C384 170 372 190 386 204C380 214 390 226 400 230Z', '#f7ecd2'), K.rose(388, 122, 9, C.red, C.greenDk),
      at(52, -8, 1, at(7, 9, 1, p(north, '#b57a26')), form(north, '#e2703a', 'M240 30H300V150H232Z', '#7a2a14', .3), K.repeat([[211, 92], [232, 84], [252, 92], [214, 114], [236, 108], [246, 126]].map(([x, y]) => [x - 0, y]), c(0, 0, 8, C.goldDk) + c(-1, -1, 7, C.goldLt) + K.dots([[-3, -1], [2, -1]], '#8a5a1c', 2.6))),
      s('M312 96Q342 70 372 88', C.red, 4), c(312, 96, 5, C.red), c(372, 88, 5, C.red),
      H.scissors(214, 58, .9, 196, { handle: C.navy, open: 17 }),
      // treaty
      at(326, 246, 1, form('M-58-40H52V42H-58Z', '#fffaf0', 'M30-50H70V50H36Z', '#8a6a3a', .2), p('M-64-46H56V-36H-64ZM-64 38H56V48H-64Z', '#d9bf8a'), H.print(-46, -24, 86, 3, 11), s('M-46 20q6-14 10 0t10 0 10-4M-2 22q6-14 12 0t10-6', '#1f3158', 3.5), c(38, 24, 12, '#a81f28'), c(37, 23, 7, '#d0453f'), { rot: 6 })] },

  { id: id + 'free-state',
    alt: 'On an Irish street corner a hand with a wide brush paints an old red British pillar box bright green, with a gold harp on its door. The royal crown that sat on top floats off into the sky. Dark rain clouds gather at one side.',
    look: 'First the red box is painted green: Free State, 1922. Then the crown comes off the top: republic, 1949.',
    draw: () => [K.sky('#7fb0cc', '#e6efd8', { to: 236 }), K.puffs, p('M0 0H190C200 30 170 46 148 40C140 66 100 70 84 54C66 76 26 74 18 52L0 54Z', '#55606f'), p('M0 0H150C150 20 124 30 104 24C88 44 50 44 40 28L0 32Z', '#3f4957'), s('M30 84l-8 22M66 92l-8 22M104 86l-8 22M138 66l-8 22M46 128l-8 22', '#6f8494', 4),
      K.house(-20, 236, 76, 96, '#e0c078', '#5a4a4a', '#fbe9b0'), K.house(60, 236, 70, 84, '#d98a7a', '#4a3a44', '#fbe9b0'), K.house(290, 236, 76, 100, '#8fbcc4', '#4a5060', '#fbe9b0'), K.house(370, 236, 70, 84, '#f0e0b8', '#7a4a3a', '#fbe9b0'), box(0, 234, 400, 66, '#8a8f8a'), s('M0 236H400M0 262H400M80 236V262M200 262V300M320 236V262', '#6b7070', 3),
      e(212, 286, 70, 9, C.ink, 'opacity=".3"'),
      // pillar box
      clip('M150 284V120C150 76 266 76 266 120V284Z', box(140, 60, 140, 240, '#c8302a'), p('M140 60H290V196L266 184 254 210 238 192 222 218 206 190 190 224 176 196 160 214 140 200Z', '#2f8f4a'), p('M222 60H290V300H222Z', C.ink, 'opacity=".2"'), s('M162 130V280', C.white, 5, 'opacity=".3"')),
      form('M142 118C142 74 274 74 274 118Z', '#37a558', 'M226 70H290V130H226Z'), box(140, 112, 136, 12, '#257a3c'), box(142, 278, 132, 14, C.ink), box(180, 138, 56, 9, C.ink), p('M176 158H240V184H176Z', '#257a3c'), at(208, 182, 1.15, G.harp(0, 0, 1, C.goldLt, '#2f8f4a')),
      s('M178 226H238V268H178Z', '#8c1f1c', 3),
      // crown lifting off
      K.crown('arched', 226, 72, 78, { rot: 14 }), s('M176 88l-10-12M204 84l-4-10M264 90l12-8', C.white, 4),
      // painter
      at(312, 214, 1, form('M-8-9H54V9H-8Z', '#c99a4a', 'M-10 1H60V20H-10Z'), box(-22, -26, 16, 52, '#aab4bb'), form('M-22-26H-50L-56-18-50-10-58-2-50 8-56 16-48 26H-22Z', '#2f8f4a', 'M-60 4H0V40H-60Z'), { rot: 14 }), G.arm([[440, 270], [376, 238]], '#5a6b4a', 40, { pose: 'grip', k: 1.35 }), s('M254 220v14M246 222v22', '#2f8f4a', 6)] },

  { id: id + 'great-depression',
    alt: 'A picture in two halves. On the left, in grey, a half-built rusting ship stands on a silent slipway and a long queue of men in flat caps waits with hands in pockets. On the right, in bright yellow, a shiny red car stands in a showroom window and an aeroplane flies overhead.',
    look: 'Same years, two Britains: the shipyard falls silent while cars and planes take off.',
    draw: () => [box(0, 0, 214, 300, '#7f8b94'), box(0, 90, 214, 100, '#98a2a8'), K.cloud(70, 40, 1, '#6b7680'), K.cloud(170, 64, .7, '#6b7680'), box(0, 224, 214, 76, '#555e66'),
      // crane and hull
      s('M26 224V70M46 224V70M26 90L46 110M46 90L26 110M26 130L46 150M46 130L26 150M26 170L46 190M46 170L26 190M10 70H150M36 70V46L130 70M36 46L10 70M136 70V96', '#4a535b', 5), s('M136 96q-8 8 0 14', '#4a535b', 4),
      form('M66 214C70 190 66 160 58 134L176 146 206 150V214Z', '#8a5a48', 'M50 186H214V220H50Z', '#2a2a30', .35), p('M150 144L206 150V214H150Z', '#6b7680'), s('M150 146V214M162 146V214M174 147V214M186 148V214M198 149V214M66 164H206M70 190H206', '#3a4248', 3.5),
      // queue
      K.repeat([[24, 292, 1.02], [58, 288, .98], [90, 292, .96], [122, 288, .92], [152, 291, .88], [180, 288, .84]], B.soldier(0, 0, 84, 'flat', '#2f363c', { dress: 'coat', c: '#474f56', c2: '#6b747b', legs: '#2f363c', skin: '#c9b2a0', hair: '#3a3a3a', arms: [[[-9, -74], [-17, -58], [-10, -46]], [[9, -74], [17, -58], [10, -46]]] })),
      // right: bright
      p('M214 0H400V300H196Z', '#f7c63a'), K.rays(306, 150, 24, '#fff3b0', { opacity: .4, r: 0 }), p('M214 0H400V96H208Z', '#58b6dc'), K.cloud(376, 70, .6, C.white),
      at(300, 46, .62, p('M-6-4L-30 40H-14L22 0ZM-60-6L-76-34H-62L-42-6Z', '#a8261f'), form('M-78-4C-50-14 30-18 62-12C76-8 76 4 62 8C20 14-50 10-78-4Z', C.white, 'M-90 0H90V20H-90Z'), p('M-4-10L-26-52H-10L26-10Z', '#d0342c'), K.dots([[-24, -4], [-10, -4], [4, -4], [18, -4]], C.ink, 6), p('M40-13C50-13 60-11 64-8L44-4Z', '#2f5f7a'), s('M74-24V22', C.stoneDk, 4), { rot: -10 }),
      p('M207 96H400V112H206Z', '#d0342c'), p('M205 112H400V122H205Z', '#8c1f1c'), box(216, 130, 170, 120, '#fff6d8'), p('M240 130H280L232 250H216V190ZM310 130H326L280 250H264Z', '#ffffff', 'opacity=".7"'), s('M216 130H386V250H216Z', '#8c1f1c', 6), p('M200 256H400V300H196Z', '#d99a2b'),
      e(302, 246, 78, 6, C.ink, 'opacity=".25"'), H.oldCar(302, 246, 1.24, '#d0342c', { roof: '#6b1a1a' }), F.star(372, 146, 13, C.white, 4, .3), F.star(236, 160, 9, C.white, 4, .3), p('M212 0H217L200 300H195Z', C.ink)] },

  { id: id + 'cars-and-houses',
    alt: 'A brand-new pair of semi-detached houses with big bay windows and a sunny sky. On the drive of the left house stands one cream car. On the drive of the right house stand two cars, a red one and a blue one.',
    look: 'New semis, and next door the cars have doubled: one million, then two.',
    draw: () => [K.sky('#3fa9dc', '#c9ecf2', { to: 200 }), K.cloud(56, 44, .9, C.white), K.cloud(346, 34, .9, C.white), box(0, 196, 400, 104, '#7fc05a'), K.repeat([[14, 206, .7], [386, 206, .7]], L.bush(0, 0, 1, '#3f8a4c')),
      form('M50 210V94H350V210Z', '#fbeed0', 'M50 150H350V152H50Z', '#c98a5a', .4), box(50, 150, 300, 60, '#c0563c'), s('M50 162H350M50 174H350M50 186H350M50 198H350', '#d8785a', 2), form('M34 98L82 34H318L366 98Z', '#a8382f', 'M200 30H380V100H200Z', C.ink, .16), s('M48 80H352M62 62H338', '#8a2a24', 3), box(184, 12, 32, 34, '#c0563c'), box(180, 8, 40, 7, '#8a2a24'), box(188, 0, 9, 10, '#e2a05a'), box(203, 0, 9, 10, '#e2a05a'),
      [0, 1].map(j => at(j * 400, 0, 1, form('M70 210V88L108 56 146 88V210Z', '#fff9ea', 'M116 60H150V210H116Z'), p('M64 90L108 50 152 90 146 94 108 62 70 94Z', '#6b2a22'), form('M76 150V104H140V150Z', C.white, 'M120 100H146V160H120Z'), p('M81 109H97V145H81ZM101 109H115V145H101ZM119 109H135V145H119Z', '#8fd0e4'), form('M76 210V160H140V210Z', C.white, 'M120 150H146V215H120Z'), p('M81 165H97V200H81ZM101 165H115V200H101ZM119 165H135V200H119Z', '#8fd0e4'), p(K.arch(158, 158, 32, 52), ['#2d6f4a', '#2d4f86'][j]), K.dots([[184, 188]], C.goldLt, 5), c(174, 172, 6, C.goldLt), { flip: !!j })), s('M200 94V210', '#a8743c', 3),
      p('M20 210H190L176 300H-20Z', '#d9d3c4'), p('M210 210H380L420 300H224Z', '#d9d3c4'), p('M190 210H210L224 300H176Z', '#4f9a4a'), s('M200 212V296', '#3f7a3c', 14, 'stroke-dasharray="3 16"'),
      e(98, 276, 68, 7, C.ink, 'opacity=".28"'), H.oldCar(98, 276, 1.1, '#f0dca8', { roof: '#4a3a30' }), e(316, 244, 60, 5, C.ink, 'opacity=".28"'), H.oldCar(320, 244, .92, '#2f6fae'), e(302, 290, 70, 7, C.ink, 'opacity=".28"'), H.oldCar(300, 290, 1.12, '#d8342c', { roof: '#6b1a1a' })] },

  { id: id + 'bbc',
    alt: 'On a sideboard stand two old sets. The large one in front on the left is a wooden radio with two big pink ears sticking out of its sides. The one behind on the right is an early television with a giant blue eye on its little screen.',
    look: 'Radio first, for the ears (1922). Then television, for the eyes (1936).',
    draw: () => { const ear = p('M0 0C4-46 62-60 66-10C68 24 34 30 28 52C20 76-6 66 0 40Z', '#efb18f') + p('M12 0C20-30 50-34 50-8C50 10 30 14 24 32C16 24 26 8 18 4Z', '#c9785a') + s('M10 34Q18 26 12 16', '#c9785a', 5);
      return [K.sky('#5a3f8a', '#8a6ab0', { to: 230 }), K.repeat([[60, 40], [150, 70], [240, 34], [340, 60], [30, 130], [380, 150]], K.rays(0, 0, 8, '#ffffff', { r: 26, opacity: .16 })), box(0, 228, 400, 72, '#c98a3a'), box(0, 228, 400, 9, '#e8b05a'), s('M0 268H400', '#9a6426', 3),
        // television behind
        s('M300 60L272 18M300 60L334 14', '#d9dfe2', 4), c(272, 18, 5, C.goldLt), c(334, 14, 5, C.goldLt), form('M226 60H376C382 60 384 64 384 70V236H218V70C218 64 220 60 226 60Z', '#7a4526', 'M330 50H400V250H330Z'), box(230, 72, 142, 108, '#2a1a1a'), form('M236 80Q301 70 366 80V172Q301 182 236 172Z', '#d8f0f0', 'M320 60H380V190H320Z', '#3f7a8a', .2),
        p('M244 128Q301 70 358 128Q301 184 244 128Z', C.white), c(301, 127, 28, '#2d7fc0'), c(301, 127, 28, 'none', 'stroke="#1f4f86" stroke-width="4"'), c(301, 127, 13, C.ink), c(293, 118, 6, C.white), s('M244 126Q301 68 358 126', C.ink, 6), s('M258 104l-9-10M276 92l-6-12M301 88v-13M326 92l6-12M344 104l9-10', C.ink, 5), s('M236 206H296M236 216H296', '#4a2a1a', 4), c(322, 210, 9, C.gold), c(350, 210, 9, C.gold),
        // radio in front
        at(56, 178, 1.12, ear, { flip: true }), at(204, 178, 1.12, ear),
        e(130, 276, 92, 8, C.ink, 'opacity=".3"'), form('M46 274V158C46 104 80 82 130 82C180 82 214 104 214 158V274Z', '#a8602f', 'M160 70H230V280H160C182 210 180 130 160 70Z'), s('M56 268V160C56 114 86 92 130 92C174 92 204 114 204 160V268Z', '#d98f4a', 4),
        clip('M78 190V158C78 126 100 112 130 112C160 112 182 126 182 158V190Z', box(70, 100, 120, 100, '#f0d089'), s('M70 124H190M70 138H190M70 152H190M70 166H190M70 180H190', '#d9b060', 3), p('M126 100H134V200H126Z', '#7a3f20'), s('M130 160L80 116M130 160L180 116', '#7a3f20', 7)), s('M78 190V158C78 126 100 112 130 112C160 112 182 126 182 158V190Z', '#6b3a20', 5),
        form('M84 204H176V228H84Z', '#fff3cc', 'M84 218H176V230H84Z', '#c98a3a', .3), s(range(9, i => `M${92 + i * 9.5} 209v7`).join(''), '#8a5a26', 2.5), s('M118 206V226', C.red, 4), c(98, 250, 11, '#4a2618'), c(130, 250, 11, '#4a2618'), c(162, 250, 11, '#4a2618'), s('M98 250V241M130 250l6-7M162 250l-7-6', C.goldLt, 3)]; } },

  { id: id + 'churchill-speeches',
    alt: 'A giant old microphone stands on a beach at sunset. Its sound waves turn into sea waves. Exactly four coloured drops fall from it, red, brown, blue and clear, and three small fighter planes fly high above.',
    look: 'Four drops: blood, toil, tears and sweat. Below, the beaches. Up above, "the few".',
    draw: () => [K.sky('#e8622f', '#fbd884', { steps: 5, to: 190 }), c(82, 168, 48, '#fff0b0'), box(0, 170, 400, 130, '#2f7f8c'), s('M46 184H118M58 196H106', '#ffe6a0', 4),
      // sound waves becoming sea waves
      s('M272 84A60 60 0 0 1 272 156M292 66A88 88 0 0 1 292 174', '#fff3cc', 8, 'opacity=".9"'), s('M128 84A60 60 0 0 0 128 156M108 66A88 88 0 0 0 108 174', '#fff3cc', 8, 'opacity=".9"'),
      p('M400 150C350 138 316 160 312 192C330 178 346 182 350 196C360 180 384 176 400 182V250H280C300 232 306 214 312 192C300 216 276 230 240 236H0V220C40 226 80 206 96 196C70 232 130 230 160 246V260H400Z', '#4fa8b0'), s('M400 150C350 138 316 160 312 190M400 166C370 158 344 166 334 180', C.white, 6), s('M20 214Q60 216 92 198', C.white, 5),
      p('M0 246C70 232 150 244 220 240C290 236 350 226 400 236V300H0Z', '#f0cf8a'), s('M0 246C70 232 150 244 220 240C290 236 350 226 400 236', C.white, 7), p('M0 276C100 262 260 280 400 266V300H0Z', '#d9ad5c'),
      // beach defences
      K.repeat([[44, 270], [88, 280, .8], [330, 266], [372, 276, .8]], s('M-14 0L14-26M14 0L-14-26M0 4V-30', '#5a3a2c', 5)),
      // the few
      K.repeat([[60, 44, .2], [110, 28, .16], [346, 38, .2]], B.spitfire(0, 0, 1, { rot: -14 })),
      // microphone
      e(200, 284, 60, 9, C.ink, 'opacity=".3"'), form('M150 284C150 264 180 262 194 260V210H206V260C220 262 250 264 250 284Z', '#33404a', 'M204 200H260V290H204Z', '#000000', .35),
      s('M134 116V160C134 206 266 206 266 160V116', '#33404a', 11), form('M152 74C152 10 248 10 248 74V150C248 204 152 204 152 150Z', '#cfd8dc', 'M212 20H260V210H190C220 160 224 80 212 20Z', C.ink, .3), box(146, 98, 108, 16, '#6b7680'), s('M154 56H246M152 70H248M152 84H248M152 128H248M152 142H248M154 156H246M160 170H240M166 42H234M180 28H220', '#7f8e98', 4), s('M176 26V94M200 20V94M224 26V94M176 118V182M200 118V188M224 118V182', '#7f8e98', 3), c(200, 106, 11, C.gold),
      // four drops
      [['#c8282a', 98], ['#7a4a22', 124], ['#3f8fd8', 276], ['#eaf7fa', 302]].map(([col, x], i) => at(x, 236 - (i === 1 || i === 2 ? 0 : 10), 1.05, form('M0-34C10-16 15-8 15 2A15 15 0 0 1-15 2C-15-8-10-16 0-34Z', col, 'M2-40H20V20H-4C10 10 10-10 2-40Z', C.ink, .2), s('M-7 2Q-7 8-1 10', C.white, 3, 'opacity=".8"')))] },

  { id: id + 'blitz',
    alt: 'Night over a bombed city. The empty shell of a cathedral stands with its tall window arches open to the sky and only its spire whole. A huge yellow lightning bolt strikes down through searchlight beams. Small bombers fly high up and two firemen aim a hose at the glow.',
    look: 'Blitz means lightning, and it falls at night. Coventry\'s cathedral is left open to the sky.',
    draw: () => [K.sky('#1a1830', '#c4482a', { steps: 6, to: 250 }), p('M40 250L-10 0H40L70 250ZM330 250L300 0H350L352 250Z', '#ffe6a0', 'opacity=".22"'), K.dots([[30, 40], [110, 24], [150, 70], [270, 40], [380, 50], [366, 110]], '#ffe6c0', 3),
      K.repeat([[112, 52], [150, 34], [262, 22], [300, 44], [262, 72, .8]], p('M-18 0H14L20 3 14 6H-18L-24-4H-20ZM-4 2L-14-12H-8L6 2 -8 18H-14Z', '#0c0b14')),
      B.smoke(20, 240, 1.2, '#2a1c2a'), B.smoke(366, 246, 1.1, '#2a1c2a'),
      // skyline
      p('M0 250V196H24V180H46V206H70V250ZM330 250V204H352V188H374V210H400V250Z', '#17101c'),
      // lightning
      p('M236-6H296L254 86H290L196 226 222 118H186Z', '#ffd93a'), p('M262-6H296L254 86H290L196 226 236 104H214Z', '#fff6c4'),
      // spire, still whole
      form('M58 252V150H102V252Z', '#5a4250', 'M82 140H110V256H82Z', '#120c14', .4), p('M54 152L58 134 62 150H98L102 134 106 152Z', '#5a4250'), form('M64 150L80 34 96 150Z', '#6b4f5a', 'M80 30L96 150H82Z', '#120c14', .4), p(K.arch(72, 166, 16, 34), '#1a1220'),
      // shell: wall with empty arches, glow behind
      `<path fill="#4a3442" fill-rule="evenodd" d="M102 252V130L116 122 124 136 142 128 156 140 176 134 190 146 214 140 232 150 250 138 268 146 284 134 300 142 312 130 330 138V252Z${[118, 170, 222, 274].map(x => L.pointed(x, 156, 38, 78)).join('')}"/>`, s([118, 170, 222, 274].map(x => `M${x + 19} 234V186M${x + 2} 186H${x + 36}`).join(''), '#4a3442', 4), s([118, 170, 222, 274].map(x => L.pointed(x, 156, 38, 78)).join(''), '#f08a4a', 2.5),
      p('M0 244H400V300H0Z', '#241722'), p('M96 262L116 240 140 250 156 238 190 252 220 242 250 254 280 240 310 252 340 242 356 262Z', '#3a2632'), s('M150 250L190 232M262 254L300 238', '#120c14', 6),
      // firemen
      at(0, 0, 1, K.repeat([[52, 290], [86, 292]], B.soldier(0, 0, 66, 'brodie', '#d9b13a', { dress: 'coat', c: '#2f4a6b', c2: '#2f4a6b', legs: '#1a2436', arms: [[[-8, -72], [6, -58], [24, -60]], [[8, -72], [18, -62], [26, -66]]] })), s('M0 292Q30 262 66 256T118 248', '#c9a25a', 5), p('M118 245C160 220 200 214 236 226C200 222 160 232 120 251Z', '#cfeaf2', 'opacity=".85"'))] },

  { id: id + 'stood-alone',
    alt: 'One small island with white cliffs and a shining lighthouse stands alone in a black stormy sea, flying a single Union flag. Exactly twelve moons cross the night sky above it. A few tiny lit ships steam towards it from far away.',
    look: 'One island, twelve moons: a whole year almost alone, with only the Empire\'s ships coming to help.',
    draw: () => [K.sky('#0c1430', '#2c4a7a', { steps: 6, to: 210 }), 
      range(12, i => { const a = Math.PI * (1 + (i + .5) / 12), x = 200 + 180 * Math.cos(a), y = 168 + 144 * Math.sin(a), k = (i % 12) / 12, f = Math.sin(Math.PI * ((i + .5) / 12)); return c(x, y, 12.5, '#fff3cc') + (f < .98 ? p(`M${x} ${y - 13}A13 13 0 0 ${i < 6 ? 0 : 1} ${x} ${y + 13}A${13 / Math.max(.25, f)} ${13 / Math.max(.25, f)} 0 0 ${i < 6 ? 1 : 0} ${x} ${y - 13}Z`, '#1c2c54') : ''); }),
      p('M206 104L-10 60V130Z', '#ffe9a0', 'opacity=".3"'), p('M206 104L410 60V130Z', '#ffe9a0', 'opacity=".3"'),
      p('M0 186C30 176 50 190 80 184C120 178 150 192 200 186C260 180 300 192 340 184C370 178 390 186 400 182V300H0Z', '#16264a'),
      K.repeat([[52, 190], [350, 188], [104, 184, .7], [304, 184, .7]], p('M-18-6H20L14 2H-14Z', '#080c1c') + p('M-8-6V-13H6V-6ZM-2-13V-20H2V-13Z', '#080c1c') + K.dots([[-10, -2], [-2, -2], [6, -2]], C.goldLt, 3)),
      // island
      form('M98 262C104 240 96 226 108 214C120 204 130 210 144 204C166 194 236 194 258 204C274 210 288 206 296 220C306 232 298 244 306 262Z', '#fdf8ea', 'M226 190H320V270H214C234 244 236 214 226 190Z', '#7f94b8', .5), s('M124 222V250M148 216V240M172 214V252M200 218V242M232 216V250M262 220V244M284 226V250', '#c9cfd8', 3), p('M104 220C108 200 130 204 144 198C166 186 236 186 258 198C276 204 292 200 298 222C280 212 264 216 250 212C226 204 176 204 152 212C136 216 120 212 104 220Z', '#5aa050'),
      K.house(140, 204, 22, 18, '#f3e2b8', '#a8382f'), K.house(240, 206, 24, 18, '#f3e2b8', '#a8382f'),
      // lighthouse
      form('M188 200L194 118H218L224 200Z', C.white, 'M208 110H230V204H210Z'), p('M191 160L192.500 140H219.500L221 160ZM189 188L190 176H222L223 188Z', C.red), box(188, 112, 36, 7, C.ink), box(196, 92, 20, 21, '#ffeb9a'), p('M192 93L206 76 220 93Z', C.red), c(206, 102, 24, '#fff3b0', 'opacity=".4"'),
      s('M268 206V148', C.ink, 3.5), B.flag('union', 269, 150, 46),
      // storm waves
      p('M0 250C20 230 44 232 52 248C70 232 100 236 108 254C140 244 170 262 200 254C230 262 262 246 292 254C300 236 330 232 348 248C360 232 384 230 400 250V300H0Z', '#0d1836'), s('M4 248C22 232 42 234 52 248M56 248C72 236 98 238 108 254M294 254C302 238 328 234 348 248M350 248C362 234 382 232 398 248M120 256Q150 250 170 260M230 262Q256 252 280 256', '#7f9ac4', 4), s('M30 280H90M150 284H230M300 278H360', '#3a5486', 4)] },

  { id: id + 'singapore-east',
    alt: 'A map of south-east Asia. A thick red arrow sweeps up from a fallen stone lion on the tip of a long peninsula, past a golden pagoda, and points straight at the next country, where an elephant looks back in alarm.',
    look: 'Follow the arrow: Singapore\'s lion falls, then Burma\'s pagoda, and next door is India\'s elephant.',
    draw: () => [K.sky('#1f8a8f', '#3fa9a0', { steps: 4 }), K.foam([[150, 210, 44], [176, 252, 40], [20, 250, 34], [340, 150, 40], [356, 240, 34], [120, 284, 40]], '#a9e0d0', 3.5),
      at(6, 8, 1, p('M0 0H400V92C380 100 372 124 350 122C330 120 322 100 310 108C318 130 330 150 324 172C330 200 346 224 340 250C326 262 312 246 308 226C296 200 292 180 284 164C270 160 262 146 250 128C238 118 226 122 214 104C200 96 188 108 176 120C160 132 146 146 138 170C132 196 122 226 106 246C92 230 84 200 72 172C64 152 40 150 20 128L0 120Z', '#0f5a60')),
      p('M0 0H400V92C380 100 372 124 350 122C330 120 322 100 310 108C318 130 330 150 324 172C330 200 346 224 340 250C326 262 312 246 308 226C296 200 292 180 284 164C270 160 262 146 250 128C238 118 226 122 214 104L200 60 230 0Z', '#e8c94f'), p('M210 0H400V92C380 100 372 124 350 122C330 120 322 100 310 108C318 130 330 150 324 172C322 150 300 130 300 100C300 70 330 40 320 0Z', '#c9a83a'),
      p('M0 0H232C214 30 200 60 214 104C200 96 188 108 176 120C160 132 146 146 138 170C132 196 122 226 106 246C92 230 84 200 72 172C64 152 40 150 20 128L0 120Z', '#8fbf5a'), s('M232 0C214 30 200 60 214 104', '#5d7f36', 4, 'stroke-dasharray="2 9"'),
      p('M124 256C134 250 142 262 136 276C126 280 118 268 124 256Z', '#8fbf5a'), p('M250 236C270 232 300 262 316 292L300 300H290C276 280 256 260 250 236Z', '#c9a83a'),
      // arrow
      s('M398 292C372 290 352 280 340 262C322 226 316 180 288 144C268 118 246 96 212 84', '#8c1a1c', 25), s('M398 288C372 286 352 276 340 258C322 222 316 176 288 140C268 114 246 92 212 80', '#d8302a', 23), p('M224 40L160 68 214 114Z', '#d8302a'), p('M224 46L160 74 214 120 214 114 166 72 224 44Z', '#8c1a1c'),
      // pagoda
      at(276, 116, 1.05, e(0, 2, 40, 7, C.ink, 'opacity=".25"'), form('M-38 0V-8H-30V-15H-23C-20-32-14-38-9-46C-5-56-3-72 0-88C3-72 5-56 9-46C14-38 20-32 23-15H30V-8H38V0Z', '#ffd84a', 'M3-90H50V4H6C14-24 8-50 3-90Z', '#a8641c', .55), s('M-22-20H22M-15-34H15M-8-48H8', '#c9861c', 3)),
      // fallen lion of Singapore
      at(366, 262, .92, e(-46, 24, 44, 6, C.ink, 'opacity=".3"'), at(0, 0, 1, box(-26, -10, 52, 12, '#8d9ca6'), form('M-17-10C-19-30-14-42-8-50H10C20-40 22-24 19-10Z', C.white, 'M4-90H40V0H4Z'), c(0, -62, 27, '#d9a441'), s('M0-88v-4M-19-81l-3-3M19-81l3-3M-27-62h-4M27-62h4M-19-43l-3 3M19-43l3 3', '#d9a441', 9), form('M-16-66C-16-84 16-84 16-66C16-50 8-44 0-44C-8-44-16-50-16-66Z', C.white, 'M4-90H40V-40H4Z'), s('M-11-67q4 4 7 0M4-67q4 4 7 0', C.ink, 2.5), p('M-4-59H4L0-54Z', C.ink), s('M-6-10V-24M8-10V-24', '#a9b4ba', 3), { rot: -96 })),
      // elephant
      at(82, 92, 1.12, e(-6, 32, 50, 6, C.ink, 'opacity=".25"'), p('M-40-6H-24V32H-40ZM8-6H24V32H8Z', '#6b7884'), form('M-54-20C-56-52-20-56 0-50C6-66 30-72 44-56C54-44 50-24 48-10C50 4 60 4 62-6L70-4C70 16 44 20 38 0L34-16C30-6 26-2 20 2V32H4V6H-18V32H-34V6C-48 2-54-8-54-20Z', '#8d9ba6', 'M-60 0C-20 10 20 0 60-30V40H-60Z', C.ink, .18), p('M20-56C2-58-6-40 2-24C10-14 24-20 28-32Z', '#6b7884'), c(38, -42, 6.500, C.white), c(39, -42, 3, C.ink), s('M32-54L44-52', '#4a5560', 3), p('M36-16C44-12 52-14 56-20C52-8 42-6 36-10Z', C.white), p('M-40-52C-28-60-8-60 0-50L-4-14H-36Z', '#d8562f'), s('M-36-18H-6M-40-48Q-20-56-2-48', C.goldLt, 4))] },

  { id: id + 'victory-1945',
    alt: 'Two halves. On the left a sunny May street party: bunting, white blossom, a table with cakes and people cheering. On the right a silent August evening: two paper lanterns float on dark water below the bare iron frame of a ruined dome, and a white paper crane hangs in the sky.',
    look: 'Two endings. May: street parties for victory over Germany. August: Japan, and two lanterns for Hiroshima and Nagasaki.',
    draw: () => [box(0, 0, 202, 300, '#58b6e0'), box(0, 130, 202, 100, '#a9dcec'), c(40, 46, 26, '#ffe27a'),
      [[-10, 62, '#d8674a'], [50, 74, '#e8b060'], [122, 82, '#c9563f']].map(([x, w, col]) => K.house(x, 232, w, 104, col, '#5a3a44')), box(0, 230, 202, 70, '#b9b4a8'),
      s('M0 66Q100 116 202 60M0 104Q100 140 202 100', C.white, 3), p([[14, 74], [46, 86], [80, 93], [116, 92], [150, 82], [182, 70]].map(([x, y]) => `M${x - 9} ${y}H${x + 9}L${x} ${y + 20}Z`).filter((_, i) => i % 2).join(''), '#24407a'), p([[14, 74], [80, 93], [150, 82]].map(([x, y]) => `M${x - 9} ${y}H${x + 9}L${x} ${y + 20}Z`).join('') + [[62, 122], [132, 122]].map(([x, y]) => `M${x - 8} ${y}H${x + 8}L${x} ${y + 18}Z`).join(''), '#d0302c'), p([[28, 112], [98, 126], [168, 112]].map(([x, y]) => `M${x - 8} ${y}H${x + 8}L${x} ${y + 18}Z`).join(''), C.white),
      s('M-6 6C40 10 70 24 112 18', '#5a3a2c', 7), K.repeat([[20, 14], [46, 6], [66, 24], [90, 10], [110, 24], [36, 30], [132, 12]], K.dots(range(5, i => [8 * Math.cos(i * 1.257), 8 * Math.sin(i * 1.257)]), C.white, 9) + c(0, 0, 3.5, '#e8829a')),
      [[34, '#d0302c', 'gown'], [78, '#2f5fa8', 'suit'], [122, '#e8a83a', 'gown'], [166, '#4a8a5a', 'suit']].map(([x, col, dress], i) => K.person(x, 278, 88, { dress, c: col, hair: ['#8a4a26', '#3a2a20', '#d9a04a', '#241a18'][i], skin: i === 3 ? C.skin3 : C.skin, arms: [[[-9, -74], [-19, -90], [-17, -108]], [[9, -74], [19, -90], [17, -108]]] })),
      p('M-4 256H202V300H-4Z', C.white), p('M-4 256H202V262H-4Z', '#d0302c'), p('M0 262h22v38h-22ZM44 262h22v38h-22ZM88 262h22v38h-22ZM132 262h22v38h-22ZM176 262h22v38h-22Z', '#f0b8b0'), K.repeat([[36, 256, 1.2], [110, 256, 1.2], [176, 256, 1.2]], p('M-16 0V-14H16V0Z', '#8a4a26') + p('M-17-12C-14-20 14-20 17-12V-8H-17Z', C.white) + c(0, -20, 4, C.red)),
      // August, Japan
      box(202, 0, 198, 300, '#3a3a6b'), box(202, 60, 198, 60, '#6b5a8a'), box(202, 120, 198, 56, '#c98a8a'), box(202, 172, 198, 128, '#1f2a4a'),
      p('M250 174V120H268V112H336V120H354V174Z', '#2a2440'), p('M262 130H272V146H262ZM282 126H292V146H282ZM312 126H322V146H312ZM332 130H342V146H332ZM262 154H272V168H262ZM332 154H342V168H332Z', '#c98a8a'), s('M276 112C276 70 328 70 328 112M286 112C288 86 294 80 302 80C310 80 316 86 318 112M302 80V112M279 98H325M286 86H318', '#2a2440', 3.5),
      s('M262 178H342M276 190H328', '#4a4a7a', 4),
      // crane
      s('M316 0V22', '#b9b0d0', 1.5), at(308, 48, .9, p('M-6 0L-44-26-52-12-54-18-44-34-2 8Z', '#dfe3f0'), p('M4 2L46-30 8 12Z', '#dfe3f0'), p('M-10 6L18-44 14 14Z', '#b9c0dc'), p('M-14 4L-22-46 8 12Z', C.white), p('M-16 2L10 0 14 10 -2 22Z', C.white), p('M-2 22L14 10 10 0Z', '#dfe3f0')),
      [[258, 242, 1], [340, 256, 1.15]].map(([x, y, k]) => at(x, y, k, e(0, 8, 46, 11, '#ffb84a', 'opacity=".25"'), c(0, -20, 42, '#ffc86a', 'opacity=".22"'), form('M-20 0V-46H20V0Z', '#ffd98a', 'M6-50H30V4H6Z', '#d8742a', .4), F.flame(0, -6, 30, '#ff9a3a', '#fffbe6'), s('M-20-46H20M-20 0H20M-20-46V0M20-46V0', '#7a3a26', 3), box(-26, 0, 52, 7, '#5a2f26'), s('M-14 18H16M-8 26H10', '#ffc86a', 4))), box(200, 0, 4, 300, C.ink)] },
];
