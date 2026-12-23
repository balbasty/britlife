// Population and migration (contrast "population"). Wherever things are counted, one sign always stands for the same number.
import * as K from '../kit.mjs';
import { limb, GLOBE } from '../props/sports.mjs';
const { C, p, s, c, e, box, at, form, curve, range, fade, mix, clip } = K;
const G = 'global-power.', N = 'since-1945.', U = 'uk-today.';
/** Head-and-shoulders counter, 20 wide, 26 tall, base centre at 0,0. */
const bust = (col, skin = C.skin) => p('M-10 0C-10-11-6-14 0-14S10-11 10 0Z', col) + c(0, -19, 6.500, skin);
const mixSkins = [C.skin, C.skin2, C.skin3, '#f3cfae'];
/** Many busts in changing colours, cheaply: one drawing per colour. */
const crowd = (list, cols) => cols.map(([col, skin], k) => { const l = list.filter((_, i) => i % cols.length === k); return l.length ? K.repeat(l, bust(col, skin)) : ''; });
const case_ = (x, y, k, col = '#8a4f2a') => at(x, y, k, s('M-8-26V-32H8V-26', C.brownDk, 4), form('M-20-26H20V0H-20Z', col, 'M4-30H30V4H4Z'), s('M-11-26V0M11-26V0', C.goldLt, 3));

export default [
  { id: G + 'jews-1656', cue: 'Door reopened, 1650s', quiz: true,
    alt: 'A dark blue night street. A huge old studded door in a stone arch stands open for the first time in ages, torn cobwebs on its hinges. Golden light and a seven-branched candlestick shine inside, and a family with bundles walks towards it.',
    look: 'A door shut since the Middle Ages opens again, with a menorah alight inside.',
    draw: () => [box(0, 0, 400, 300, '#22305c'), K.brick(0, 0, 400, 240, 6, 5, '#2f4175', 3), box(0, 236, 400, 64, '#1a2444'), K.repeat([[30, 256], [90, 280], [330, 256], [380, 284], [300, 288], [40, 292]], e(0, 0, 20, 5, '#2f4175')),
      p(K.arch(100, 4, 200, 240), '#566594'), clip(K.arch(116, 20, 168, 222), box(110, 10, 180, 240, '#f0a63a'), c(200, 100, 92, '#f8cf6a'), c(200, 92, 56, '#fdebb0'), box(110, 214, 180, 30, '#c9762a')), s('M116 104A84 84 0 0 1 284 104', '#3c4a7c', 5),
      p('M116 242H284L352 300H48Z', '#f8cf6a', 'opacity=".5"'),
      // menorah
      s('M200 150V80M184 80V88Q184 104 200 104T216 88V80M168 80V90Q168 120 200 120T232 90V80M152 80V92Q152 136 200 136T248 92V80', '#8a5a1c', 6), p('M180 156H220L212 146H188Z', '#8a5a1c'), K.repeat(range(7, i => [152 + i * 16, 78]), [box(-3, -10, 6, 10, C.white), p('M0-26C7-17 4-11 0-11C-4-11-6-17 0-26Z', '#e8622b')]),
      // doors swung outwards
      form('M116 104C114 80 96 50 62 34V270L116 242Z', '#6b3f26', 'M90 20H130V280H90Z'), form('M284 104C286 80 304 50 338 34V270L284 242Z', '#5a3420', 'M310 20H350V280H310Z'), s('M62 92L116 118M62 206L116 200M338 92L284 118M338 206L284 200', '#1a2444', 9), s('M80 48V260M98 66V250M302 66V250M320 48V260', '#3a2114', 2.500),
      s('M62 36L118 26M62 50L128 40M76 30Q82 40 80 48M96 28Q100 36 98 45M338 36L282 26M338 50L272 40M324 30Q318 40 320 48M304 28Q300 36 302 45', '#c3cde6', 2),
      // family from behind
      K.person(162, 284, 104, { dress: 'cloak', c: '#26263a', hat: 'wide', hatC: '#15151f', hair: '#3a2418', back: true, arms: [[[-8, -72], [-24, -54]]] }), K.person(236, 284, 98, { dress: 'gown', c: '#7a2f45', hat: 'hood', hatC: '#d9cdb4', hair: '#d9cdb4', back: true, arms: [[[8, -72], [22, -52]]] }), K.person(200, 288, 62, { dress: 'cloak', c: '#2f6b62', hat: 'cap', hatC: '#15151f', hair: '#8a5a30', back: true, arms: [[[-8, -72], [-26, -84]], [[8, -72], [26, -84]]] }), 
      form('M-20-4C-24-26-8-32-4-34L-8-42H8L4-34C10-32 24-26 20-4Z', '#c9a878', 'M4-50H30V0H4Z', C.ink, .25).replace(/^/, '<g transform="translate(134 264)">') + '</g>', form('M-20-4C-24-26-8-32-4-34L-8-42H8L4-34C10-32 24-26 20-4Z', '#a8bcd0', 'M4-50H30V0H4Z', C.ink, .25).replace(/^/, '<g transform="translate(262 268) scale(.85)">') + '</g>'] },

  { id: G + 'huguenots', cue: 'French weavers', quiz: true,
    alt: 'A small boat crosses a green sea with a great wooden loom standing in it. The pink patterned silk being woven on the loom is the boat’s sail. A family sits aboard; white cliffs lie ahead.',
    look: 'They packed their looms and left: a weaver’s loom for a mast and French silk for a sail.',
    draw: () => [K.sky('#bfe3d9', '#f3f3dc', { to: 200 }), K.cloud(40, 60, .9, C.white), K.cloud(330, 50, .8, C.white), p('M400 118C376 112 356 122 336 118L330 146 336 170 326 204H400Z', '#f7f5ea'), p('M400 112C376 104 352 114 334 116L336 124C356 128 378 118 400 124Z', '#7fb068'), s('M352 134V170M372 130V186M388 140V190', '#cfd2c0', 3), p('M0 190C20 178 40 184 64 200H0Z', '#8fae8a'),
      box(0, 200, 400, 100, '#2f8a7c'), K.foam([[14, 216, 40], [330, 220, 50], [350, 250, 40], [8, 256, 30]], '#a9dccb', 3),
      // silk billowing from the loom
      form('M118 40C150 32 220 34 264 40C300 66 318 110 312 166C296 184 280 190 262 192C220 184 160 184 124 192C104 150 104 84 118 40Z', '#e0567f', 'M118 40C108 90 108 150 124 192H176C150 150 146 90 160 36ZM264 40C286 90 288 150 262 192L330 190V60Z', '#7a1640', .28),
      K.repeat([[172, 74], [222, 74], [197, 104], [247, 104], [172, 134], [222, 134], [197, 164], [247, 164], [276, 134, .9], [148, 104]], [p('M0-13C6-6 5 1 0 8C-5 1-6-6 0-13ZM-2 7C-12 6-15-4-9-9C-7-3-3-1-2 7ZM2 7C12 6 15-4 9-9C7-3 3-1 2 7ZM-5 5H5V9H-5Z', '#fde3b0')]),
      // the loom
      s('M106 226V24M270 226V24', '#6b4027', 11), s('M94 40H284M94 194H284', '#8a5a33', 13), s('M96 40H106M270 40H282', C.gold, 7), s(range(16, i => `M${116 + i * 10} 194V222`).join(''), '#fbeed2', 2), s('M100 214H278', '#8a5a33', 8), form('M182 204C200 198 226 198 244 204C226 212 200 212 182 204Z', '#c9a24e', 'M180 205H250V214H180Z'),
      // hull, family
      K.person(64, 250, 92, { dress: 'coat', c: '#23262f', c2: C.white, hat: 'tall', hatC: '#23262f', arms: [[[8, -74], [22, -66], [36, -80]]] }), K.person(320, 250, 84, { dress: 'gown', c: '#4a5a8c', c2: C.white, hat: 'hood', hatC: C.white, arms: [[[-8, -72], [-14, -52], [-2, -46]]] }), K.person(344, 252, 54, { dress: 'gown', c: '#8a5a33', c2: C.white, hat: 'hood', hatC: C.white }),
      form('M20 218C60 226 340 226 376 214C368 246 344 270 312 272H88C54 270 30 248 20 218Z', '#7a4a2b', 'M10 244H390V280H10Z'), s('M24 224C80 234 320 234 372 220', C.gold, 5), s('M44 246C120 254 280 254 356 244', '#4a2a18', 2.500),
      p('M0 264C24 250 44 250 60 264S100 278 120 264 164 250 184 264 224 278 246 264 290 250 310 264 350 278 372 264 394 256 400 258V300H0Z', '#57b09c'), s('M60 264S100 278 120 264M184 264S224 278 246 264M310 264S350 278 372 264', C.white, 4)] },

  { id: G + 'british-empire', cue: 'Largest empire ever', quiz: true,
    alt: 'A big turning globe with India, Australia and large parts of Africa coloured bright pink. Four suns stand round it, so that every side is lit at once.',
    look: 'All the pink lands: India, Australia, much of Africa. With a sun on every side it was always daytime somewhere.',
    draw: () => [box(0, 0, 400, 300, '#f6c445'), K.rays(200, 150, 28, '#fbe08a', { opacity: .8 }), [[46, 50], [354, 50], [46, 250], [354, 250]].map(([x, y], i, all) => i ? '' : K.repeat(all, [K.rays(0, 0, 12, '#e8762b', { r: 44, opacity: 1, w: .45 }), c(0, 0, 25, '#f6c445'), c(0, 0, 22, '#e8762b')])),
      s('M200 6V22M200 278V296', '#7a4a1c', 9), s('M200 14A136 136 0 0 1 200 286', '#7a4a1c', 7), c(200, 150, 127, '#1c5f7a'), at(200, 150, 1.240, c(0, 0, 100, '#2f8fa8'), p(GLOBE.lands, '#efe3bd'), p(GLOBE.empire, '#e8437f'), s('M-100 0A100 34 0 0 0 100 0M-87-50A87 30 0 0 0 87-50M-87 50A87 30 0 0 0 87 50M0-100V100M0-100A52 100 0 0 0 0 100M0-100A52 100 0 0 1 0 100', C.white, 1, 'opacity=".45"'), p('M34-94A100 100 0 0 1 34 94C70 60 80-50 34-94Z', '#1f3158', 'opacity=".12"'))] },

  { id: G + 'victorian-migration', cue: 'Millions out, thousands in', quiz: true,
    alt: 'Two ships pass on a misty brown river. An enormous steamer heading out is packed with 108 lit portholes; a tiny boat coming in has just one lantern, and a family in shawls.',
    look: 'Every light is the same number of people: 108 leave for each one arriving. 13 million out, 120,000 in.',
    draw: () => [K.sky('#c98d4a', '#f0d9a4', { to: 200 }), c(66, 90, 34, '#f7e6b8'), p('M0 190V160H20V130H26V160H54V150H70V120H92V96L98 80 104 96V120H126V166H160V190ZM300 190V150H330V190ZM340 190V164H400V190Z', '#a8743c'), box(0, 186, 400, 114, '#7a5a3a'),
      s('M150 92C140 60 180 66 160 26M218 86C208 54 248 60 228 20M286 80C276 48 316 54 296 14', '#5a4330', 20, 'opacity=".55"'),
      form('M138 126V92H164V126ZM206 120V86H232V120ZM274 114V80H300V114Z', '#a8322a', 'M154 60H164V130H154ZM222 60H232V130H222ZM290 60H300V130H290Z'), p('M138 92h26v9h-26ZM206 86h26v9h-26ZM274 80h26v9h-26Z', '#1c1f2b'), s('M108 130V54M348 120V44M108 58L30 132M108 58L348 48M348 48L396 104', '#3a2a20', 3),
      form('M88 144V122H366V144Z', '#f3ead6', 'M88 136H366V146H88Z'), K.repeat(range(24, i => [98 + i * 11.300, 124]), [p('M-4 0C-4-7 4-7 4 0Z', '#4a3a4a'), c(0, -8.500, 3.400, '#e9b99a')]),
      form('M20 140L70 144H400V262H76C44 250 24 196 20 140Z', '#1f2942', 'M10 236H400V270H10Z', '#000000', .4), s('M24 150L70 153H400', C.gold, 4), box(66, 244, 334, 18, '#8c2a24'),
      K.repeat(range(6, i => [0, i * 11.500]), K.dots(range(18, i => [92 + i * 17, 166]), '#ffd76a', 9)),
      p('M0 252C60 244 120 262 200 254S340 262 400 252V300H0Z', '#8f6c46'), K.foam([[240, 272, 60], [330, 284, 50], [180, 290, 50]], '#e0c48f', 3),
      // the little boat coming in
      K.person(74, 280, 34, { dress: 'coat', c: '#4a4a5a', c2: '#c9b98a', hat: 'cap', hatC: '#26262e' }), K.person(94, 280, 32, { dress: 'gown', c: '#7a3f55', c2: '#d9cdb4', hat: 'hood', hatC: '#d9cdb4' }), K.person(110, 280, 22, { dress: 'gown', c: '#3f6b6b', hat: 'hood', hatC: '#b9743a' }),
      s('M134 276V250', '#3a2114', 4), c(134, 248, 11, '#1f2942'), c(134, 248, 4.500, '#ffd76a'), form('M46 266H148C144 282 136 288 124 288H70C58 288 50 280 46 266Z', '#6b3a22', 'M40 278H150V290H40Z'), K.foam([[30, 292, 130]], '#e0c48f', 3)] },

  { id: G + 'irish-famine', cue: 'Potato crop failed', quiz: true,
    alt: 'A black field of withered potato plants under a grey sky, with an empty thatched cottage. In front lie two huge potatoes: one blackened, the other cut open and rotten inside. Two plain crosses stand on the hill and three ships sail away.',
    look: 'One crop, one blight. Two crosses and three ships, each for half a million: a million died, a million and a half left.',
    draw: () => [K.sky('#7f8f8f', '#c9cfc0', { to: 170 }), K.cloud(110, 40, 1.500, '#66767a'), K.cloud(320, 60, 1.700, '#66767a'), box(0, 142, 400, 40, '#8fa5a4'), K.repeat([[238, 158, .3], [300, 156, .3], [362, 158, .3]], K.galleon(0, 0, 1, { hull: '#33302e', sail: '#f3efe0', flag: '#8c2a24' })),
      p('M0 130C50 96 110 100 150 130C180 150 200 166 236 172H0Z', '#5f7050'), [[66, 104], [104, 106]].map(([x, y]) => K.cross(x, y, 42, '#efe9da')),
      p('M0 170C100 156 260 176 400 166V300H0Z', '#2b2624'), s('M200 172L-60 300M220 172L60 300M240 172L190 300M262 172L330 300M286 172L440 300M310 172L560 300', '#443a34', 8),
      form('M148 162V130H214V162Z', '#d9d4c0', 'M182 120H220V170H182Z'), p('M142 134L158 106H204L220 134Z', '#8a7a4f'), p('M174 140h13v22h-13ZM156 140h9v9h-9ZM196 140h9v9h-9Z', '#2b2624'),
      K.repeat([[40, 214, .8], [104, 206, .7], [160, 204, .62], [330, 208, .7], [384, 220, .85], [264, 202, .6], [30, 268, 1.150], [370, 280, 1.200]], [s('M0 0C-2-16 4-26 14-30M0-4C-6-16-14-18-22-14M2-14C8-14 16-12 20-6', '#6b6a3c', 4), p('M14-30C22-34 28-26 26-18C18-18 14-22 14-30ZM-22-14C-30-12-32-4-28 0C-22-2-20-8-22-14ZM20-6C28-6 30 2 26 6C20 4 18 0 20-6Z', '#57522c')]),
      e(200, 284, 112, 12, '#120f0e'),
      // two potatoes: one whole and blackened, one cut open, rotten inside
      form('M66 250C60 222 84 202 112 208C132 190 172 196 182 220C192 246 176 274 142 276C112 284 72 276 66 250Z', '#7a5a38', 'M60 262C110 272 160 256 176 210H200V290H60Z'), p('M84 232C92 218 112 218 114 230C114 242 86 250 84 232ZM126 214C140 206 160 212 158 224C150 236 124 230 126 214Z', '#33261c'), s('M96 264q6-6 12 0M136 252q6-6 12 0M164 236q5-5 9 0M118 206L112 192M112 192l-6-5M112 192l6-6', '#c9ad6a', 4),
      form('M186 250C180 214 214 194 252 200C292 194 328 216 328 246C328 276 292 290 256 286C222 290 190 280 186 250Z', '#7a5a38', 'M180 262C240 292 300 280 330 230V295H180Z'), p('M196 246C194 218 222 204 252 209C286 204 318 220 318 243C318 266 288 277 256 273C224 277 198 268 196 246Z', '#efe0ae'), p('M196 246C194 226 210 214 228 210C238 218 226 226 230 236C234 248 218 250 212 262C202 258 197 254 196 246ZM318 243C318 260 304 270 286 273C280 264 290 260 286 250C282 238 298 238 300 226C312 230 318 236 318 243ZM246 230C254 222 268 228 266 238C264 248 250 246 246 254C238 252 238 238 246 230Z', '#211a18'), p('M228 210C238 218 226 226 230 236C234 248 218 250 212 262L220 266C224 254 240 250 238 236C236 226 246 220 240 209Z', '#a8865a')] },

  { id: 'middle-ages.skilled-foreigners', cue: 'Sheep and four crafts', quiz: true,
    alt: 'One very fluffy white sheep stands in the middle. In the four corners around it are a roll of red cloth, a big iron gear wheel, a green glass goblet and a canal with a tall stepped house.',
    look: 'English wool in the middle; French cloth, German gears, Italian glass and a Dutch canal around it.',
    draw: () => [box(0, 0, 200, 150, '#f0c35a'), box(200, 0, 200, 150, '#8f9fa8'), box(0, 150, 200, 150, '#e9b7a0'), box(200, 150, 200, 150, '#9ccbe0'), 
      // cloth
      form('M20 88C40 92 70 84 86 92L104 140H14Z', '#a8242c', 'M56 80H110V145H64Z'), form('M22 34H118V88H22Z', '#c8323a', 'M22 66H118V92H22Z'), e(118, 61, 13, 27, '#8c1a22'), s('M118 45A9 17 0 1 1 112 68M119 54A4 8 0 1 1 116 64', '#e9787a', 3), s('M36 34V88M56 34V88M76 34V88M96 34V88', C.goldLt, 3),
      // gear
      at(330, 68, 1, p(range(10, i => { const a = i * 36, r = q => `${54 * Math.cos((a + q) * Math.PI / 180)} ${54 * Math.sin((a + q) * Math.PI / 180)}`, o = q => `${38 * Math.cos((a + q) * Math.PI / 180)} ${38 * Math.sin((a + q) * Math.PI / 180)}`; return `M${o(-11)}L${r(-7)} ${r(7)} ${o(11)}Z`; }).join(''), '#33424c'), c(0, 0, 41, '#33424c'), c(0, 0, 28, '#5f7480'), s('M-30 0H30M0-30V30M-21-21L21 21M21-21L-21 21', '#33424c', 7), c(0, 0, 11, '#33424c'), c(0, 0, 5, '#c3cdd2')),
      // glass
      at(62, 286, 1.050, p('M-26 0Q0-10 26 0V4H-26Z', '#2f9a78'), s('M0-4V-42', '#2f9a78', 7), c(0, -26, 8, '#5fc7a0'), form('M-30-104H30C32-66 18-42 0-40C-18-42-32-66-30-104Z', '#5fc7a0', 'M8-110H40V-30H0Q18-70 8-110Z', '#14604a', .4), p('M-27-84H27C24-60 14-46 0-45C-14-46-24-60-27-84Z', '#a8242c', 'opacity=".75"'), e(0, -104, 30, 6, '#d3f3e4'), s('M-20-94Q-20-70-10-56', C.white, 5)),
      // canal
      p('M290 264V178H298V168H308V158H318V150H334V158H344V168H354V178H362V264Z', '#a8432f'), p('M308 186h12v18h-12ZM332 186h12v18h-12ZM308 216h12v18h-12ZM332 216h12v18h-12Z', '#fbeed2'), s('M326 166V174', '#fbeed2', 7), form('M362 264V196L382 180 402 196V264Z', '#e3b04a', 'M384 170H410V270H384Z'), box(374, 208, 14, 20, '#7a4a1c'), p('M200 300C240 270 300 258 400 256V300Z', '#2f78a8'), s('M270 282H310M330 272H380M300 294H360', '#a8dcee', 3.500), p('M330 278H384C380 288 374 292 366 292H346C338 292 332 286 330 278Z', '#5a3322'),
      // sheep on its own round field
      c(200, 156, 92, C.white), c(200, 156, 85, '#6fa84f'), e(200, 214, 56, 9, '#4a7d36'), s('M176 190V214M192 194V216M218 194V216M234 190V214', '#33302e', 9),
      K.repeat([[158, 158], [176, 134], [204, 126], [230, 136], [246, 160], [234, 182], [206, 190], [176, 184], [200, 158, 1.700]], c(0, 0, 23, '#f7f3e8')), s('M168 160q8-10 16 0M194 142q8-10 16 0M212 166q8-10 16 0M184 182q8-10 16 0M224 148q8-10 16 0', '#cfc8b4', 4),
      form('M136 116C128 122 126 148 138 160C150 168 166 160 168 146C172 128 160 108 136 116Z', '#33302e', 'M154 100H180V170H158Z'), p('M164 122C176 114 188 118 190 126C180 132 170 132 164 128ZM136 120C126 112 116 114 112 120C118 128 128 130 134 128Z', '#33302e'), c(146, 134, 3.500, C.white), c(158, 134, 3.500, C.white), c(146.500, 134.500, 1.800, C.ink), c(158.500, 134.500, 1.800, C.ink), K.repeat([[142, 112], [156, 110], [150, 102]], c(0, 0, 9, '#f7f3e8'))] },

  { id: N + 'postwar-migration', cue: 'Rebuilding hands, 1948', quiz: true,
    alt: 'A red brick wall full of bomb holes with blue sky and a big white ship showing through. Five brown hands reach in from the edges, each fitting a bright new brick into a gap.',
    look: 'A country full of holes and short of hands. The ships from the West Indies and South Asia brought the hands.',
    draw: () => { const hole = 'M96 64L128 40 160 52 196 30 236 50 270 38 300 66 322 90 306 122 330 150 304 186 270 204 226 196 190 216 150 198 112 206 92 172 70 150 84 118 66 92Z';
      return [box(0, 0, 400, 300, '#a8402c'), K.repeat([[0, 0], [100, 60], [300, 30], [350, 180], [50, 240], [200, 240], [300, 270], [0, 150]], box(1, 1, 48, 28, '#c25a3c')), K.repeat([[50, 0], [250, 0], [350, 90], [0, 90], [100, 270], [250, 240]], box(1, 1, 48, 28, '#8a2f20')), K.brick(0, 0, 400, 300, 10, 8, '#e3c9a8', 3),
        p(hole, '#5f2015', 'transform="translate(-7 -7) scale(1.035)"'), clip(hole, K.sky('#5fc3d0', '#d3f0e4', { to: 160 }), c(262, 74, 20, '#fbe08a'), K.cloud(140, 82, .6, C.white), box(60, 156, 280, 70, '#2c7f96'), 
          form('M96 146L112 148H282L300 140C296 164 284 176 270 178H124C108 176 98 162 96 146Z', '#f3efe4', 'M90 164H310V180H90Z'), p('M130 148V130H258V148ZM144 130V118H242V130Z', C.white), p('M160 118V92H180V118ZM206 118V92H226V118Z', '#e8a33a'), p('M160 92h20v7h-20ZM206 92h20v7h-20Z', '#24333c'), s('M118 146V96M276 144V100', '#5a4a3a', 3), K.dots(range(10, i => [128 + i * 15, 158]), '#24506c', 6), K.dots(range(9, i => [138 + i * 14, 139]), '#24506c', 5), K.foam([[90, 184, 70], [200, 190, 60], [240, 180, 60]], C.white, 3)),
        // hands with bricks
        [[70, 196, -14, 0, C.skin3, C.skin3Dk, '#f0b93a', 1.150], [92, 66, 22, 0, C.skin2, C.skin2Dk, '#2f9a8a', 1], [330, 206, 14, 1, C.skin2, C.skin2Dk, '#e0567f', 1.150], [312, 72, -20, 1, C.skin3, C.skin3Dk, '#f0b93a', 1]].map(([x, y, r, fl, sk, dk, b, k], i) => at(x, y, k, limb([-90, 0], [-6, 0], 19, 13, ['#2c4a7c', '#f3ead6', '#6d3f7c', '#2f6b4f'][i]), form('M16-14H66V16H16Z', b, 'M16 4H66V20H16Z'), at(-2, 2, .95, K.hand('open', { skin: sk, dk })), { rot: r, flip: !!fl })),
        at(200, 300, 1.200, limb([0, 40], [0, -28], 18, 12, '#e8762b'), at(0, -28, 1, K.hand('open', { skin: C.skin2, dk: C.skin2Dk }), { rot: -84 }), form('M-26-104H26V-76H-26Z', '#5a8fd0', 'M-26-88H26V-70H-26Z'), s('M-8-60L-10-78M2-60V-78M10-58L14-76', C.skin2, 8))]; } },

  { id: N + 'uganda', cue: 'One suitcase, new shop', quiz: true,
    alt: 'A giant open suitcase stands on red earth, and out of it rises a cheerful corner shop with a striped awning and baskets of fruit. A family, the mother in a sari, stands beside it. Along the bottom run 28 tiny suitcases; a plane flies over.',
    look: 'They came with a suitcase and unpacked a business. 28 small cases for 28,000 people.',
    draw: () => [K.sky('#e2652f', '#f8c878', { to: 240 }), c(66, 82, 34, '#fbe08a'), at(330, 46, .9, p('M-62 6C-66-4-56-10-44-10H40C56-8 66 0 68 6C60 12 50 12 40 12H-48Z', C.white), p('M-56-8L-70-34H-56L-38-10ZM-6 4L-34 32H-20L22 6ZM2-10L-16-28H-6L22-10Z', '#cfdbe0'), K.dots(range(8, i => [-34 + i * 10, -1]), '#2f5f8f', 4.500), { rot: -8 }),
      p('M0 200C80 184 160 200 240 190C300 184 360 196 400 188V300H0Z', '#a8432a'), p('M0 234H400V300H0Z', '#7a2c1e'),
      // suitcase, open
      form('M98 128H308V60C308 48 300 42 290 42H116C106 42 98 48 98 60Z', '#7a4a2b', 'M90 40H320V56H90Z'), box(108, 52, 190, 80, '#d9a878'), s('M108 52L298 132M298 52L108 132', '#c08a58', 4),
      // shop
      form('M128 200V92H278V200Z', '#f7ecd0', 'M206 80H290V210H212Z', C.ink, .12), form('M120 92L132 66H274L286 92Z', '#2f6b62', 'M206 60H290V100H206Z'), p(range(8, i => `M${122 + i * 20.500} 100h20.500v18a10.250 8 0 0 1-20.500 0Z`).filter((_, i) => i % 2 === 0).join(''), '#c8323a'), p(range(8, i => `M${122 + i * 20.500} 100h20.500v18a10.250 8 0 0 1-20.500 0Z`).filter((_, i) => i % 2).join(''), C.white), box(120, 94, 168, 8, '#8c1a22'),
      box(138, 136, 62, 44, '#5fb3bf'), s('M169 136V180M138 158H200', '#f7ecd0', 3), box(218, 134, 40, 66, '#2f6b62'), box(224, 140, 28, 26, '#fbe08a'), c(252, 172, 3, C.gold), s('M144 156V146M152 156V148M160 156V144M178 156V146M188 156V148M146 178V168M156 178V166M178 178V168M190 178V166', '#e8762b', 6),
      K.repeat([[146, 196], [174, 196]], form('M-13-8H13L10 6H-10Z', '#b9813f', 'M2-10H16V8H2Z')), K.dots([[138, 184], [146, 182], [154, 184], [142, 178], [150, 177]], '#e8762b', 10), K.dots([[166, 184], [174, 182], [182, 184], [170, 178], [178, 177]], '#6fa84f', 10),
      form('M86 190H320V228C320 236 314 240 306 240H100C92 240 86 236 86 228Z', '#9a5f34', 'M86 216H330V244H86Z'), s('M124 190V240M282 190V240', '#5a3322', 9), s('M182 214V204H224V214', '#5a3322', 7), p('M118 208h13v12h-13ZM276 208h13v12h-13Z', C.goldLt), p('M86 190H98V182H86ZM308 190H320V182H308Z', C.gold),
      // family
      K.person(44, 244, 104, { dress: 'suit', c: '#33425c', c2: C.white, legs: '#33425c', skin: C.skin2, hair: '#1c1413', arms: [[[8, -74], [16, -52], [18, -42]]] }), K.person(350, 244, 98, { dress: 'gown', c: '#e0a02b', c2: '#e0a02b', skin: C.skin2, hair: '#1c1413', long: true, arms: [[[8, -72], [14, -54], [2, -50]]], armC: '#7a2f6a' }), p('M343 160C356 164 366 176 368 190L376 232 362 238 358 196 342 172Z', '#c8323a'), K.person(384, 244, 60, { dress: 'tunic', c: '#3f8fb0', c2: C.white, legs: '#33425c', skin: C.skin2, hair: '#1c1413' }), 
      K.repeat(range(28, i => [16 + (i % 14) * 28.300, 270 + (i / 14 | 0) * 24]), [box(-10, -13, 20, 13, '#e0a860'), s('M-3-14V-17H4V-14M-5-13V0M6-13V0', '#4a1f14', 2.500)])] },

  { id: U + 'pop-2010', cue: '62 million, 2010', quiz: true,
    alt: 'A tall house at night, cut open so you can see every floor, crammed with people: six floors of ten and two more at the front door.',
    look: 'A very full house: six floors of ten and two on the doorstep. That is 62, one for each million.',
    draw: () => [K.sky('#1b2c56', '#4a6a9c', { to: 280 }), c(48, 50, 20, '#fbeebc'), c(57, 45, 18, '#223560'), K.dots([[96, 28], [30, 110], [350, 40], [380, 96], [320, 80], [70, 150], [372, 160], [20, 190]], '#dfe9f5', 4), p('M0 270H400V300H0Z', '#2f5f4a'), 
      box(262, 14, 22, 34, '#7a2c1e'), form('M64 50L200 4 336 50V60H64Z', '#5a2a22', 'M206 0H340V70H206Z'), form('M78 58H322V284H78Z', '#a8432f', 'M306 50H330V290H306Z'), 
      range(6, i => box(88, 62 + i * 33.500, 216, 29, i % 2 ? '#f8d97a' : '#fbe7a4')), crowd(range(60, i => [100 + (i % 10) * 21.300, 91 + (i / 10 | 0) * 33.500]), [['#2f7f86', C.skin], ['#c8323a', C.skin2], ['#4a5a9c', '#f3cfae'], ['#6fa84f', C.skin3], ['#e8762b', C.skin], ['#8a4f9c', C.skin2], ['#33424c', C.skin]]),
      p('M156 270H244V284H156Z', '#5a2a22'), box(172, 263, 56, 7, '#7a2c1e'), p('M140 284H260V292H140Z', '#cfc4ae'), p('M130 292H270V300H130Z', '#a89b82'), K.repeat([[188, 292]], bust('#e0567f', C.skin)), K.repeat([[212, 292]], bust('#2f9a8a', C.skin3))] },

  { id: U + 'pop-growth', cue: 'Victorian doubling', quiz: true,
    alt: 'Six columns of little people grow from left to right: four, five, eight, twenty, forty, fifty. The fourth and fifth columns wear top hats and are bright red; an arrow leaps from one up to the other, twice as tall.',
    look: 'One figure for each million: 4, 5, 8, then in top hats 20 doubles to 40 in fifty Victorian years, then 50.',
    draw: () => { const cols = [4, 5, 8, 20, 40, 50], X = [32, 94, 156, 223, 291, 363], icon = (col, hat) => [p('M-5.500 0C-5.500-9-4-11 0-11S5.500-9 5.500 0Z', col), c(0, -14.500, 3.800, col), hat && p('M-6-17H6V-15.500H-6ZM-3.500-17V-22H3.500V-17Z', '#1d2f38')];
      const col = (n, x, colr, hat) => K.repeat([...range(n / 5 | 0, r => [x, 284 - r * 26]), ...(n % 5 ? [] : [])], range(5, i => at(-22 + i * 11, 0, .92, icon(colr, hat)))) ;
      const part = (m, x, y, colr) => K.repeat(range(m, i => [x - 22 + i * 11, y, .92]), icon(colr));
      return [box(0, 0, 400, 300, '#d9efe0'), s('M0 258H400M0 206H400M0 154H400M0 102H400M0 50H400', '#bfe0cd', 3), p('M190 300V166H256V300ZM258 300V62H324V300Z', '#fbf3df'), box(0, 286, 400, 14, '#2f6b62'),
        part(4, X[0], 284, '#2f7f86'), col(5, X[1], '#2f7f86'), col(5, X[2], '#2f7f86'), part(3, X[2], 258, '#2f7f86'), col(20, X[3], '#c8323a', true), col(40, X[4], '#c8323a', true), col(50, X[5], '#2f7f86'),
        s('M222 158C214 104 226 66 250 50', C.gold, 9), p('M244 30L282 38 254 68Z', C.gold), 
        // little steam train running along the first columns
        at(100, 214, 1, p('M-52-30H-26V-4H-52ZM-26-22H30V-4H-26ZM16-40H26V-22H16ZM-4-28H4V-22H-4Z', '#5a2a22'), p('M-56-34H-22V-30H-56ZM13-43H29V-38H13Z', '#1d2f38'), p('M30-10L42 0H30Z', '#5a2a22'), box(-46, -26, 13, 10, '#fbe08a'), K.repeat([[-42, 0], [-22, 0], [2, 0], [22, 0]], [c(0, 0, 8, '#1d2f38'), c(0, 0, 3, C.gold)]), s('M-62 10H50', '#1d2f38', 4), K.cloud(-4, -56, .55, C.white), K.cloud(-44, -72, .8, C.white))]; } },

  { id: U + 'pop-causes', cue: 'Two taps fill it', quiz: true,
    alt: 'A white bathtub is filling up with people from two big taps. Out of the left tap, with an aeroplane for a handle, drop travellers with suitcases. Out of the right one, with a heart for a handle, drop white-haired people with sticks.',
    look: 'Two taps fill the bath: people arriving, and people living longer.',
    draw: () => [box(0, 0, 400, 300, '#7fd0cf'), s(range(9, i => `M${i * 50} 0V300`).join('') + range(6, i => `M0 ${i * 50}H400`).join(''), '#a5e0de', 3), 
      // taps
      [[92, 0], [308, 1]].map(([x, f], k) => at(x, 62, 1, form('M-92-14H-14C14-14 26 2 26 34H-6C-6 22-10 18-20 18H-92Z', '#dfe6ea', 'M-92 4H-10Q14 6 14 40H40V4L10 40-92 40Z', '#5f7480', .5), box(-10, 32, 40, 9, '#a9b7bf'), box(-46, -30, 14, 18, '#a9b7bf'), { flip: !!f })),
      at(52, 24, .62, p('M-6-34C-2-40 4-40 6-34L8-12 48 10V20L8 8 6 26 18 36V42L0 36-16 42V36L-6 26-8 8-48 20V10L-8-12Z', '#e8762b'), { rot: 62 }), p('M348 46C322 26 326 4 342 6C346 6 348 10 348 14C350 10 352 6 358 6C372 6 374 28 348 46Z', '#d9365a'),
      p('M88 104H122L130 200H80ZM278 104H312L320 200H270Z', '#c9f3f0'),
      // falling people
      K.repeat([[96, 142], [112, 192]], [K.person(0, 0, 40, { dress: 'coat', c: '#2f5f9c', c2: C.white, skin: C.skin2, hair: '#1c1413', arms: [[[-8, -74], [-20, -92]], [[8, -74], [22, -62]]] }), case_(12, -10, .42)]), 
      K.repeat([[290, 142], [304, 192]], [K.person(0, 0, 40, { dress: 'coat', c: '#8a4f9c', c2: C.white, hair: '#f3f3ee', arms: [[[-8, -74], [-20, -92]], [[8, -74], [18, -56]]] }), s('M8-22V2M8-22Q14-26 14-20', '#6b4027', 2.500)]),
      // bath
      e(200, 292, 150, 8, '#3f8c92', 'opacity=".6"'), crowd([...range(13, i => [50 + i * 25, 206]), ...range(12, i => [62 + i * 25, 218])], [['#e8762b', C.skin], ['#2f5f9c', C.skin2], ['#8a4f9c', '#f3cfae'], ['#d9365a', C.skin3], ['#4f9a5a', C.skin], ['#f0b93a', C.skin2]]),
      p('M66 262L50 292H70L84 268ZM334 262L350 292H330L316 268Z', C.gold), form('M22 206H378C376 246 356 276 316 278H84C44 276 24 246 22 206Z', C.white, 'M22 252H380V290H22ZM330 200H390V290H290Q330 260 330 200Z', '#5f8f9c', .22), p('M12 200H388C394 200 394 214 388 214H12C6 214 6 200 12 200Z', C.white), p('M14 211H386V215H14Z', '#b9d0d4')] },

  { id: U + 'pop-shares', cue: 'Cake: England 84%', quiz: true,
    alt: 'A round cake seen from above. A huge red-iced piece covered in roses is nearly all of it; three thin slices are pulled out: a blue one with a thistle, a smaller green one with a daffodil, and a sliver of white with a shamrock.',
    look: 'England’s roses take 84% of the cake, Scotland’s thistle 8, Wales’s daffodil 5, Northern Ireland’s shamrock not quite 3.',
    draw: () => { const cx = 162, cy = 150, R = 130, sl = (a0, a1, out, col, rim, r = R) => { const m = (a0 + a1) / 2 * Math.PI / 180, x = cx + out * Math.cos(m), y = cy + out * Math.sin(m), q = (a, k) => `${x + k * Math.cos(a * Math.PI / 180)} ${y + k * Math.sin(a * Math.PI / 180)}`, d = k => `M${x} ${y}L${q(a0, k)}A${k} ${k} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${q(a1, k)}Z`; return [p(d(r), C.ink, 'opacity=".18" transform="translate(4 6)"'), p(d(r), rim), p(d(r - 11), col)]; }, a = [31.200, 2.400, -15.600, -26.400];
      // small slices: 28.8, 18 and 10.8 degrees = 8, 5 and 3 in a hundred
      return [box(0, 0, 400, 300, '#f7a9bf'), K.dots(range(35, i => [20 + (i % 7) * 60 + (i / 7 | 0) % 2 * 30, 24 + (i / 7 | 0) * 63]), '#fbc6d4', 16), e(170, 158, 158, 146, '#d9789a', 'opacity=".5"'), c(166, 150, 144, C.white), c(166, 150, 134, '#e3edf0'),
        sl(31.200, 333.600, 0, '#d2323c', '#fbe3c4'), K.dots(range(40, i => { const t = (38 + i * 7.350) * Math.PI / 180; return [cx + 124 * Math.cos(t), cy + 124 * Math.sin(t)]; }), C.white, 9),
        K.repeat([[96, 88, 1.050], [172, 74, .9], [66, 156, .95], [126, 148, 1.150], [104, 222, 1.050], [178, 220, .95]], K.rose(0, 0, 20, '#fff1f0', '#2f7a45')),
        sl(2.400, 31.200, 38, '#2f62ae', '#fbe3c4'), sl(-15.600, 2.400, 46, '#3f9a50', '#fbe3c4'), sl(-26.400, -15.600, 54, '#f7f3e8', '#e8a33a'),
        at(306, 216, .62, K.thistle(0, 0, 1, { stem: 30, leaf: '#a9dca0', flower: '#f0b0f0' }), { rot: 0 }),
        at(306, 133, .8, K.repeat(range(6, i => [0, 0, 1, ` rotate(${i * 60})`]), p('M0 0L-6-12 0-20 6-12Z', '#ffe04a')), c(0, 0, 6.500, '#f08a1c')),
        at(322, 82, .72, s('M0 4Q2 12-2 18', '#1f7a3a', 4), K.dots([[-7, 1], [7, 1], [0, -10]], '#1f7a3a', 15))]; } },

  { id: U + 'ethnic-diversity', cue: 'One in ten, abroad', quiz: true,
    alt: 'Ten people in front of a lilac city skyline. Nine, in three rows of three, are plain violet; one, in bright orange, holds up a big framed photo of a grandmother beside a palm tree and a hot sun.',
    look: 'One in ten holds up a photo of a parent or grandparent born abroad, and it happens most in big cities.',
    draw: () => [K.sky('#cdb8e6', '#f1e4f3', { to: 200 }), p('M0 200V120H26V84H50V120H70V100H96V60H104V36H108V60H118V104H140V84L156 30 172 84V120H196V92H226V120H242V70H250Q262 40 274 70H280V120H304V96H336V76H352V110H376V90H400V200Z', '#a98cc9'), K.dots(range(30, i => [12 + (i % 15) * 27, 134 + (i / 15 | 0) * 20]), '#f7e6b0', 5),
      p('M0 236H400V300H0Z', '#8a6cb0'),
      range(3, q => K.repeat([[222, 0], [292, 0], [362, 0]].map(([x]) => [x, 186 + q * 60, 3]), bust(['#8f76b8', '#7259a3', '#54408a'][q], ['#c3b0da', '#cdbce2', '#dacbea'][q]))),
      // the tenth
      at(-102, 0, 1, form('M200 208C164 208 148 230 146 300H254C252 230 236 208 200 208Z', '#f07a2b', 'M206 200H260V300H212Z'), at(200, 180, .78, K.head({ skin: C.skin2, dk: C.skin2Dk, hair: 'parted', hairC: '#1c1413' })), 
      limb([160, 232], [130, 176], 14, 11, '#f07a2b'), limb([130, 176], [140, 120], 10, 7, C.skin2, C.skin2Dk, { shade: .45 }), limb([240, 232], [270, 176], 14, 11, '#d9641c'), limb([270, 176], [260, 120], 10, 7, C.skin2, C.skin2Dk, { shade: .45 }),
      box(132, 8, 136, 116, '#6b4027'), box(140, 16, 120, 100, '#f7d79a'), c(166, 42, 15, '#f07a2b'), box(140, 90, 120, 26, '#c98a4a'), p('M140 82H260V94H140Z', '#4fa8a8'),
      s('M240 100C236 76 238 58 232 44', '#7a4a1c', 6), p('M232 46C218 32 204 36 200 46C212 42 222 44 232 46ZM232 46C230 30 218 22 208 24C218 30 226 38 232 46ZM232 46C240 28 254 28 260 36C248 36 240 40 232 46ZM232 46C246 42 258 50 260 60C250 52 242 48 232 46ZM232 46C222 50 216 58 216 66C222 58 228 52 232 46Z', '#2f8a4a'),
      form('M190 74C172 74 164 90 162 116H218C216 90 208 74 190 74Z', '#a8245a', 'M194 70H220V120H196Z'), at(190, 62, .4, K.head({ skin: C.skin3, dk: C.skin3Dk, hair: 'parted', hairC: '#e8e4da', old: true, neck: false })), s('M178 88Q190 98 202 88', '#fbe08a', 4),
      at(140, 118, .5, K.hand('fist', { skin: C.skin2, dk: C.skin2Dk }), { rot: -84 }), at(260, 118, .5, K.hand('fist', { skin: C.skin2, dk: C.skin2Dk }), { flip: true, rot: 84 }))] },

  { id: U + 'christian-share', cue: 'Seven pews of ten', quiz: true,
    alt: 'The inside of a church seen from the back: a plain cross under a round window, and ten wooden pews, five on each side of the aisle. Seven pews are full of people and three are empty.',
    look: 'Seven pews out of ten are full: 70% said they were Christian.',
    draw: () => [box(0, 0, 400, 300, '#e9dcc0'), p('M0 0H60V210H0ZM340 0H400V210H340Z', '#d6c5a2'), [14, 354].map(x => [p(K.arch(x, 30, 32, 90), '#4f9ac0'), s(`M${x + 16} 32V120M${x} 76H${x + 32}`, '#f7f0dc', 3)]), p(K.arch(106, -10, 188, 160), '#cdb98f'), p(K.arch(118, 2, 164, 150), '#f7edd2'), c(200, 42, 32, '#2f6fa8'), K.repeat(range(8, i => [200, 42, 1, ` rotate(${i * 45})`]), e(0, -20, 6, 9, '#f0b93a')), c(200, 42, 8, '#c8323a'),
      K.cross(200, 144, 60, '#8a5a1c'), box(160, 134, 80, 16, C.white), s('M160 139H240', C.gold, 3), p('M0 150H400V300H0Z', '#b98d5a'), p('M184 150H216L252 300H148Z', '#a8323a'),
      ...range(5, r => { const y = 164 + r * 31, k = 1 + r * .13, w = 142 * k, full = [[1, 1], [1, 1], [0, 1], [1, 0], [1, 0]][r]; return [0, 1].map(d => { const x0 = d ? 216 + r * 7 : 184 - r * 7 - w; return [full[d] ? K.repeat(range(5, i => [x0 + w * (i + .5) / 5, y - 4 * k, k * 1.050]), bust(['#2f6b7c', '#7a3f6b', '#3f7a4f', '#c8622b', '#33425c'][(r + d * 2) % 5], mixSkins[(r + d) % 2 ? 0 : 3])) : '', form(`M${x0} ${y - 9 * k}H${x0 + w}V${y + 13 * k}H${x0}Z`, '#6b3f22', `M${x0} ${y + 4 * k}H${x0 + w}V${y + 20 * k}H${x0}Z`), box(x0 - 1, y - 11 * k, w + 2, 5 * k, full[d] ? '#93592f' : '#e3b06a')]; }); })] },

  { id: U + 'minority-faiths', cue: 'Four, two, one, half', quiz: true,
    alt: 'A row of small buildings, all the same width, at dusk: four green domes with crescents, two orange stepped towers with flags, one white building with a golden onion dome, then half a blue house with a six-pointed star and half a red tiered tower with a wheel.',
    look: 'Each whole building is one in a hundred: 4 mosques, 2 Hindu temples, 1 Sikh gurdwara, and less than half each for a synagogue and a Buddhist temple.',
    draw: () => { const w = 45, y = 236;
      return [K.sky('#5a3f7c', '#f2a07a', { steps: 5, to: 240 }), c(320, 74, 30, '#fbd9a0'), K.dots([[30, 30], [90, 54], [150, 26], [210, 60], [260, 30], [380, 34], [60, 90]], '#f3dff0', 4), p('M0 200C80 180 160 196 240 184C300 176 360 190 400 182V240H0Z', '#8a5a8c'), box(0, y, 400, 64, '#3a2850'),
        [[14, 4, '#2f9a6a'], [200, 2, '#f08a2b'], [294, 1, '#f7d374'], [343, .47, '#7fb8f0'], [369, .47, '#e0564a']].map(([x, n, col]) => box(x, y + 10, w * n - 4, 12, col)),
        K.repeat(range(4, i => [14 + i * w, y]), [form('M2 0V-52H39V0Z', '#e6f0e2', 'M24-60H42V4H24Z'), form('M2-52C-6-78 14-90 20.500-104C27-90 47-78 39-52Z', '#2f9a6a', 'M24-110H50V-48H24Z'), p('M12 0V-22A8.500 8.500 0 0 1 29-22V0Z', '#1c5f48'), s('M20.500-104V-112', C.goldLt, 2.500), p('M24-132A10 10 0 1 0 28-116A8 8 0 1 1 24-132Z', C.goldLt)]),
        K.repeat([[200, y], [245, y]], [form('M0 0V-40H41V0ZM5-40C6-76 14-104 17-118H24C27-104 35-76 36-40Z', '#f08a2b', 'M24-124H44V4H24Z'), s('M4-46H37M7-62H34M9-78H32M12-94H29', '#a84f12', 3), p('M12 0V-20H29V0Z', '#7a3410'), s('M20.500-118V-146', '#7a3410', 2.500), p('M20.500-146L38-139 20.500-131Z', '#e0302b'), c(20.500, -120, 5, C.goldLt)]),
        at(294, y, 1, form('M0 0V-56H41V0Z', C.white, 'M24-60H44V4H24Z', '#8a5a8c', .4), p('M-1-60H42V-54H-1Z', C.gold), p('M12 0V-24A8.500 8.500 0 0 1 29-24V0ZM4-46h6v12h-6ZM31-46h6v12h-6Z', '#c98d2b'), form('M6-60C-4-78 12-88 20.500-104C29-88 45-78 35-60Z', C.gold, 'M24-110H50V-50H24Z', C.goldDk, .7), p('M0-60V-68A4.500 5 0 0 1 9-68V-60ZM32-60V-68A4.500 5 0 0 1 41-68V-60Z', C.gold), s('M20.500-104V-140', '#7a3410', 2.500), p('M20.500-140L44-131 20.500-122Z', '#f08a2b')),
        // less than half a building each
        at(343, y, 1, form('M0 0V-62L21-84V0Z', '#7fb8f0', 'M14-90H24V4H14Z'), p('M8 0V-22A13 13 0 0 1 21-32V0Z', '#24507c'), s('M10-116L19-100H1ZM10-95L1-111H19Z', C.white, 3), s('M14-92V-78', C.white, 2)),
        at(369, y, 1, form('M0 0V-32H3V-58H7V-80L14-96H21V0Z', '#f3dcc0', 'M14-100H24V4H14Z'), p('M-4-32C2-34 4-40 6-44H21V-30H-4ZM0-58C5-60 7-66 9-70H21V-56H0ZM4-80C8-82 10-90 12-96H21V-78H4Z', '#e0564a'), p('M10 0V-20H21V0Z', '#7a2420'), c(14, -112, 10, 'none', `stroke="${C.goldLt}" stroke-width="3"`), s('M14-121V-103M5-112H23M8-118L20-106M20-118L8-106', C.goldLt, 1.800))]; } },

  { id: U + 'no-religion', cue: 'One in five shrugs', quiz: true,
    alt: 'Five people stand in a row against bright yellow. Four in dark blue have their hands pressed together. The fifth, in a red jumper, shrugs with both palms turned up and an eyebrow raised.',
    look: 'One person in five shrugs: 21% said no religion.',
    draw: () => [box(0, 0, 400, 300, '#f7c92e'), box(0, 256, 400, 44, '#e0a81f'), c(324, 130, 112, '#fbe07a'),
      K.repeat([[32, 40, .86], [88, 40, .86], [144, 40, .86], [200, 40, .86]], [p('M-20 210H-1V284H-18ZM1 210H20L18 284H1Z', '#17233f'), p('M-24 284H-1V292H-26ZM1 284H24L26 292H1Z', '#0f1830'), form('M0 124C-24 124-34 136-34 158L-28 216H28L34 158C34 136 24 124 0 124Z', '#2c4678', 'M4 120H40V220H6Z'), s('M-28 150L-26 184-2 172M28 150L26 184 2 172', '#3d5b94', 13), p('M-6 178C-8 164-4 152 0 144C4 152 8 164 6 178Z', '#e3b48f'), s('M0 146V176', '#b98260', 1.800), box(-7, 112, 14, 16, '#c58f6a'), e(0, 96, 19, 23, '#e3b48f'), p('M-21 94C-24 64 24 64 21 94C14 80-14 80-21 94Z', '#33261f'), s('M-11 98q4 4 8 0M3 98q4 4 8 0', '#33261f', 2.500), s('M-5 109H5', '#a9483f', 2.500)]),
      at(38, 0, 1, p('M250 214H271V286H252ZM273 214H294L292 286H273Z', '#33425c'), p('M246 284H271V294H242ZM273 284H298L302 294H273Z', C.white),
      limb([246, 144], [224, 192], 15, 12, '#d9302b'), limb([224, 192], [214, 152], 12, 9, '#d9302b'), at(215, 154, .62, K.hand('open', { skin: C.skin }), { flip: true, rot: 38 }), limb([298, 144], [320, 192], 15, 12, '#a82420'), limb([320, 192], [330, 152], 12, 9, '#b92a25'), at(329, 154, .62, K.hand('open', { skin: C.skin }), { rot: -38 }),
      form('M272 122C246 118 232 128 234 150L242 220H302L310 150C312 128 298 118 272 122Z', '#e0382f', 'M278 110H320V230H280Z'), s('M242 212H302', '#a82420', 6),
      at(272, 90, .72, K.head({ hair: 'swept', hairC: '#b5622b' }), s('M6-20Q13-27 21-20', '#7a3f18', 3), { rot: 9 }))] },
];
