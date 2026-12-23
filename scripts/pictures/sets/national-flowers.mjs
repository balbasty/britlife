// The four national flowers (contrast "national-flowers"). One huge flower each, on its own colour.
import * as K from '../kit.mjs';
import * as F from '../props/festivals.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const L = 'leisure-places.';

export default [
  { id: L + 'rose', cue: 'England, red meets white', quiz: true,
    alt: 'A white bud on a crimson half and a red bud on a cream half bend in from each side to one enormous flower in the middle: five red outer petals, five white inner petals and a gold heart.',
    look: 'Red and white fought a war, then grew into one: the double Tudor rose of England.',
    draw: () => { const bud = col => [p('M-20 6C-34-4-34-26-22-40C-10-52 10-52 22-40C34-26 34-4 20 6Q0 16-20 6Z', col), p('M-8-44C10-40 22-20 14 10Q24 6 28-6C34-20 30-34 20-42Q6-52-8-44Z', C.ink, 'opacity=".16"'), s('M-14-38C-2-22 0-10-2 8M16-40C8-28 4-20 2-10', mix(col, '#5a0f18', .35), 2.5), p('M-22 0C-10 10 10 10 22 0C22 14 10 20 0 20C-10 20-22 14-22 0Z', C.greenDk), p('M-22 2L-32-16-14 4ZM22 2L32-16 14 4Z', C.greenDk)];
      const leaf = 'M0 0C6-20 26-28 46-22C40-4 22 8 0 0Z';
      return [box(0, 0, 200, 300, '#a3202c'), box(200, 0, 200, 300, '#f3e2bf'), K.rays(200, 146, 20, '#ffffff', { opacity: .13 }), K.rays(200, 146, 20, C.gold, { opacity: .16, from: 9 }),
        s('M200 320C120 300 60 230 58 132', '#2a5a3f', 9), s('M200 320C280 300 340 230 342 132', '#2a5a3f', 9), s('M72 200l-14-4M92 240l-15 2M328 200l14-4M308 240l15 2', '#2a5a3f', 5),
        K.repeat([[64, 188, 1, ' rotate(10)'], [98, 250, 1.1, ' rotate(170)'], [336, 188, 1, ' rotate(10) scale(-1 1)'], [302, 250, 1.1, ' rotate(10)']], form(leaf, '#3f7a4c', 'M0 0L46-22 50 10Z', '#123024', .35)),
        at(58, 104, 1.05, bud(C.white), { rot: 8 }), at(342, 104, 1.05, bud('#c42f32'), { rot: -8 }),
        c(200, 146, 128, C.gold), c(200, 146, 121, '#1f3f36'), F.tudorRose(200, 146, 108)]; } },

  { id: L + 'thistle', cue: 'Scotland, prickly', quiz: true,
    alt: 'Night on a purple moor. A huge spiky plant with a bristling purple head towers up, and a bare foot has just come down on its thorns, toes curled, with sparks of pain. Tiny longships wait in the bay.',
    look: 'A barefoot raider treads on a thistle in the dark, yells, and wakes the Scots.',
    draw: () => [K.sky('#241f45', '#5f4a80', { to: 210 }), c(338, 54, 24, '#f2e6c4'), K.dots([[30, 30], [84, 60], [226, 24], [282, 50], [380, 110], [250, 90], [20, 100]], '#cfc4e6', 4),
      p('M0 190L60 150 120 184 190 140 260 180 330 146 400 184V230H0Z', '#41336a'), box(0, 200, 400, 30, '#39507d'), K.repeat([[322, 214, .36], [372, 220, .46]], K.longship(0, 0, 1)),
      p('M0 226C80 206 180 222 260 224C320 220 360 234 400 230V300H0Z', '#3b2456'), K.dots([[20, 246], [40, 270], [180, 250], [222, 282], [16, 288], [196, 276], [240, 244]], '#a05fa6', 7),
      // the thistle
      s('M118 300C122 250 112 210 118 170', '#3d7a5a', 14), range(2, i => at(118, 262 - i * 6, 1, form('M0 6L-14-10-34-6-34-22-58-22-54-38-84-46-60-58-66-70-40-58-34-70-20-46-6-50 0-20Z', i ? '#2f6549' : '#4a8f69', 'M0 8L-84-46-66-76 0-30Z', '#123024', .35), { flip: !!i })), K.repeat([[118, 238, 1], [116, 210, 1, ' scale(-1 1)'], [118, 290, 1, ' scale(-1 1)']], p('M4-6L22-14 6 8Z', '#5fa37c')),
      form('M118 6L108 40 96 14 94 46 72 26 80 58 54 48 72 84H164L182 48 156 58 164 26 142 46 140 14 128 40Z', '#a34fae', 'M122 0H190V90H132Z', C.plum, .4), s('M88 50L98 84M118 36V84M148 50L138 84M104 40L108 84M132 40L128 84', '#d58fd4', 3),
      form('M74 80C60 110 66 160 96 176H140C170 160 176 110 162 80C130 92 106 92 74 80Z', '#4a8f69', 'M130 70H190V190H116C140 160 140 110 130 70Z', '#123024', .35),
      K.repeat([[80, 104], [102, 108], [126, 108], [148, 104], [90, 128], [114, 132], [138, 128], [100, 152], [124, 154]], p('M-9-6L0 14 9-6 0-1Z', '#9bd0a8')), p('M68 104L42 96 66 116ZM66 130L42 134 72 146ZM168 104L196 96 170 116ZM170 130L194 134 164 146Z', '#9bd0a8'),
      // ouch, and the foot
      F.star(192, 152, 46, '#ffd45c', 9, .5), F.star(192, 152, 28, '#fff3c4', 9, .5),
      form('M400 18V104C372 108 352 118 334 134C312 154 280 168 238 172C214 174 200 168 200 156C200 144 214 140 236 134C262 126 280 104 296 76C312 48 350 22 400 18Z', C.skin, 'M400 80C360 86 336 108 314 128C290 148 250 160 200 158V190H400Z', C.skinDk, .75),
      s('M296 158C320 146 326 130 346 122', C.skinDk, 3), [[210, 146, 14, 17], [226, 130, 9, 13], [240, 121, 8, 12], [252, 113, 7.5, 11], [263, 104, 7, 10]].map(([x, y, a, b], i) => e(x, y, a, b, i % 2 ? '#f4cba6' : C.skin, `transform="rotate(${-18 + i * 4} ${x} ${y})"`)), s('M203 135q6-5 11-2M222 119q4-3 8-1M237 111q3-3 7-1', C.white, 3.5),
      form('M344 0H400V112C384 108 360 60 344 0Z', '#6b4a35', 'M376 0H400V120Z'), s('M348 8L396 26M356 34L398 52M368 60L398 78', '#d9b98a', 5),
      s('M206 192L200 216M228 188L232 214M250 184L262 204M190 116L180 98M206 106L204 88', '#ffd45c', 6)] },

  { id: L + 'daffodil', cue: 'Wales, golden trumpet', quiz: true,
    alt: 'One gigantic yellow flower with six petals and an orange trumpet blows like a horn over green mountains and a little castle. Two sheep look up at it.',
    look: 'A daffodil trumpets the first of March over the Welsh hills.',
    draw: () => [K.sky('#5fb6d9', '#d3eef0', { to: 230 }),
      p('M0 220L50 170 96 204 160 160 230 214 300 176 356 204 400 180V300H0Z', '#5a9a86'), p('M160 160L230 214 190 230 168 200Z', '#457d70'),
      K.castle(340, 236, .62, '#5d6b75'), p('M0 236C90 214 180 236 250 240C310 232 360 236 400 226V300H0Z', '#4f9a4c'), p('M0 268C110 244 240 268 400 262V300H0Z', '#3a7d3f'),
      K.rays(196, 101, 6, '#fff6cf', { from: -31, sweep: 60, w: .5, opacity: .8, r: 260 }),
      s('M120 320C116 270 104 250 104 200C104 160 116 130 150 116', '#2f6d3a', 13), form('M112 304C60 260 50 190 62 130C84 180 104 230 122 300Z', '#5cab52', 'M62 130C84 180 104 230 122 300H150V120Z', '#1c4a2c', .3), form('M130 304C140 262 168 220 214 196C204 240 176 280 152 304Z', '#469347', 'M214 196C190 230 170 260 150 310H230Z', '#1c4a2c', .3),
      F.daffodil(172, 106, 1.95, { side: true, rot: -4 }),
      K.repeat([[292, 284, .42], [366, 288, .36, ' scale(-1 1)']], F.sheep(0, 0, 1, { flip: true }))] },

  { id: L + 'shamrock', cue: 'Northern Ireland, three leaves', quiz: true,
    alt: 'A hand in a cream and gold embroidered sleeve holds up a giant three-leaved plant against a green sky with golden rays.',
    look: 'St Patrick holds up three leaves on one stem: three in one, his picture of the Trinity.',
    draw: () => [box(0, 0, 400, 300, '#0f6b4a'), K.rays(206, 122, 24, '#e8d98a', { opacity: .3 }), c(206, 122, 132, '#1f8a5b'), c(206, 122, 118, '#f1e4ad'),
      p('M0 262C90 240 160 262 240 268C310 270 360 256 400 262V300H0Z', '#0b4a37'),
      F.shamrock(206, 128, 88, { leaf: '#2f9a4e', dark: '#0f4a33', vein: '#a9df9a', stem: [.12, 1.5] }),
      form('M276 300C270 280 262 270 250 262L228 238 196 268C200 284 206 292 210 300Z', '#f3e7c6', 'M250 240L290 300H236C236 280 226 262 214 252Z', '#b08a4a', .5), s('M196 264L230 234', C.gold, 13), K.dots([[202, 259], [213, 249], [224, 239]], '#b93a2c', 6),
      at(214, 250, 1.2, K.hand('grip'), { rot: -112, flip: false })] },
];
