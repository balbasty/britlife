// The law facts outside every contrast set. One staging and one colour each; props in ../props/law.mjs.
import * as K from '../kit.mjs';
import * as G from '../props/government.mjs';
import * as F from '../props/festivals.mjs';
import * as M from '../props/makers.mjs';
import * as S from '../props/sports.mjs';
import * as L from '../props/law.mjs';
const { C, p, s, c, e, box, at, form, range, fade, mix, dots, clip } = K;
const dark = { skin: C.skin3, dk: C.skin3Dk, lips: '#6e2a2a' }, mid = { skin: C.skin2, dk: C.skin2Dk };

export default [
  { id: 'law.law-for-all',
    alt: 'A big yellow speed camera flashes three times. The same white flash lands on a dusty lorry, a long black limousine and a small hire car with suitcases on its roof.',
    look: 'Three very different drivers, one camera, exactly the same flash for each: the law treats everyone alike.',
    draw: () => [box(0, 0, 400, 300, '#22356b'), [100, 200, 300].map(y => box(0, y - 14, 400, 14, '#3b4a63')), s('M130 93H400M130 193H400M130 293H400', '#f7e08a', 2, 'stroke-dasharray="14 14"'),
      p('M86 84L400 4V84ZM86 96L400 104V184ZM86 108L400 204V284Z', '#fff3b8', 'opacity=".32"'), K.repeat([[268, 50], [268, 150], [268, 250]], F.star(0, 0, 50, '#fffbe2', 14, .74)),
      // lorry
      form('M178 22H296V84H178Z', '#c4622d', 'M178 66H300V90H178Z'), form('M300 38H336L352 60V84H300Z', '#e9b23c', 'M300 72H360V90H300Z'), p('M308 44H333L343 60H308Z', '#cfe9f0'), box(176, 82, 178, 5, C.ink), K.repeat([[200, 86], [224, 86], [326, 86]], [c(0, 0, 11, '#12161c'), c(0, 0, 5, '#c9d3d8')]),
      // limousine
      form('M148 186C146 172 154 164 176 162L192 146H322L344 162C368 164 376 170 374 186Z', '#14171f', 'M148 176H380V190H148Z', '#000', .4), p('M184 162L197 150H226V162ZM232 162V150H262V162ZM268 162V150H298V162ZM304 162V150H319L333 162Z', '#8fb0c4'), s('M150 174H372', '#d8dee2', 2.5), K.repeat([[182, 187], [342, 187]], [c(0, 0, 11, '#000'), c(0, 0, 5, '#e8edf0')]), 
      // hire car
      L.car(268, 297, .84, '#23a39b'), form('M236 222H262V240H236Z', '#8a4d2c', 'M254 220H270V242H254Z'), form('M264 214H296V240H264Z', '#d9475a', 'M286 210H300V242H286Z'), s('M243 222v-5h12v5M273 214v-5h14v5', C.ink, 2.5), s('M234 241H298', C.ink, 3),
      // camera
      box(46, 140, 26, 160, '#59626b'), box(62, 140, 10, 160, '#3f474f'), form('M8 34H100Q108 34 108 42V138Q108 146 100 146H16Q8 146 8 138Z', '#f7c52b', 'M78 30H112V150H78Z', '#7a4a00', .35), form('M2 24H114L108 40H8Z', '#d99a14', 'M70 20H120V44H70Z'), c(58, 74, 27, '#1b2026'), F.star(58, 74, 40, C.white, 10, .4), c(58, 74, 13, '#fff3b8'), form('M24 110H92V136H24Z', '#fffbe2', 'M24 126H92V140H24Z', '#d99a14', .4), s('M24 122H92', '#e0b64e', 2)] },

  { id: 'law.criminal-law',
    alt: 'An enormous blue police light glows over a wooden courtroom dock. In the dock stands a man in a striped jumper and eye mask with a sack beside him, and a police officer in a tall helmet stands on each side.',
    look: 'Siren, uniform, dock: in criminal law the state itself is against you, and the court can punish you.',
    draw: () => [box(0, 0, 400, 300, '#0f2a6b'), K.rays(200, 76, 18, '#4aa3ff', { opacity: .6 }), c(200, 70, 118, '#4aa3ff', 'opacity=".25"'),
      at(0, -18, 1, form('M126 104V74C126 12 274 12 274 74V104Z', '#2f8cff', 'M214 0H290V110H226Z', '#0a1c50', .4), p('M146 96V76C146 34 176 26 200 26C182 40 172 56 172 96Z', '#bfe2ff', 'opacity=".8"'), c(208, 74, 22, '#eaf6ff'), box(112, 100, 176, 14, '#10161f')),
      L.officer(66, 202, .86, { h: { hair: 'short', hairC: '#6b4027' } }), L.officer(334, 202, .86, { h: { hair: 'short', hairC: '#1d1715', ...dark } }),
      F.bust(200, 206, .8, { c: C.white, front: p('M-66 26H66V36H-66ZM-70 48H70V58H-70ZM-50 6H50V15H-50Z', '#10161f'), h: { hair: 'short', hairC: '#3a2a20' } }), at(200, 159.600, .8, p('M-33-14C-20-20-8-16 0-12C8-16 20-20 33-14L30 4C18 10 8 6 0 0C-8 6-18 10-30 4Z', '#10161f'), dots([[-13, -5], [13, -5]], C.white, 9), dots([[-12, -5], [14, -5]], C.ink, 4.5)),
      // dock
      box(96, 246, 208, 54, '#7a4327'), box(204, 246, 100, 54, '#6b3a22'), box(88, 236, 224, 13, '#b9743f'), s('M112 260H190V292H112ZM210 260H288V292H210Z', '#4e2917', 4), box(0, 270, 90, 30, '#4e2917'), box(310, 270, 90, 30, '#4e2917'),
      at(282, 240, .8, form('M-26 0C-40-24-22-40-8-48L-14-62H14L8-48C22-40 40-24 26 0Z', '#d9b77a', 'M4-70H50V10H10Z'), s('M-10-48H10', '#7a4a2b', 5))] },

  { id: 'law.civil-law',
    alt: 'Rain drips through a hole in a ceiling. A tenant sits indoors under a yellow umbrella on one side of a table; the landlord with a big bunch of keys sits on the other. Between them stand a bucket and a tall stack of letters.',
    look: 'Tenant against landlord, a leaking roof and a heap of letters: a dispute between people, and no police.',
    draw: () => [box(0, 0, 400, 300, '#d9a13b'), range(8, i => box(i * 52, 40, 26, 200, '#e2b052')), p('M0 0H400V40H232L222 52 206 40 196 58 182 40H0Z', '#7a4a2b'), p('M184 0H226L218 36 204 28 196 40 188 28Z', '#3a5670'), s('M0 43H176M236 43H400', '#5c341d', 5),
      s('M200 70v12M208 104v12M196 138v12M206 172v12M192 104v8', '#3f8cc0', 7), 
      // tenant, with umbrella
      G.umbrella(44, 244, 1.5, '#f4d03c', { ribs: '#c08a1c' }), 
      form('M14 300L20 236C22 208 44 194 70 194C98 196 112 214 116 240L122 300Z', '#2f7f86', 'M14 220H60V300H14Z'), at(74, 146, .84, K.profile(mid), S.sideHair.bun('#2a1a14')),
      s('M44 150V244', C.brownDk, 7), s('M92 222L78 262 56 226', '#276b72', 24), at(49, 214, .7, K.hand('grip'), { rot: -100, flip: false }), 
      // landlord
      form('M286 300L284 240C288 214 306 196 332 194C362 194 380 210 384 238L390 300Z', '#7b2d3b', 'M344 190H400V300H350Z'), at(328, 146, .84, K.profile(), p('M-38 14C-46-10-40-30-30-34L-26-8-10 8-16 20Z', '#8d8a84'), p('M8 14C-4 16-14 28-10 40C0 50 20 52 26 38L24 31 12 29 14 21 24 21 22 14Z', '#8d8a84'), { flip: true }),
      // table
      box(0, 268, 400, 32, '#6b3a22'), box(0, 260, 400, 12, '#a8703c'), 
      F.arm([[352, 226], [340, 262], [296, 232]], '#6a2532', { w: 24, k: .62, pose: 'fist' }), c(284, 222, 11, 'none', 'stroke="#8a979e" stroke-width="4"'), K.repeat([[278, 232, 1, ' rotate(18)'], [286, 233, 1, ' rotate(-6)'], [292, 230, 1, ' rotate(-30)']], p('M-2 0H2V26H9V31H2V36H-2Z', '#e8edf0')),
      form('M172 216H228L220 262H180Z', '#8fa7b3', 'M208 210H230V264H204Z'), e(200, 216, 28, 6, '#3f8cc0'), s('M172 216A28 30 0 0 1 228 216', '#59626b', 3),
      range(6, i => box(116 + (i % 2) * 4 - (i % 3) * 2, 252 - i * 8, 52, 7, i % 2 ? '#e4dcc8' : C.white)), at(144, 202, 1, p('M-26-8H26V8H-26Z', C.white), s('M-26-8L0 4 26-8', C.stone, 2.5), { rot: -6 })] },

  { id: 'law.weapons-drugs',
    alt: 'Three clear evidence bags with red seals hang in a row on an orange wall. The first holds a pocket knife, the second some pills, the third a jagged black speech bubble. A hand in a blue glove is hanging up the knife.',
    look: 'Three bags, three crimes: carrying a knife even “for protection”, dealing in drugs, and abuse about race or religion.',
    draw: () => { const bag = art => [form('M-56-70H56V84Q56 92 48 92H-48Q-56 92-56 84Z', '#fff4e2', 'M18-80H70V100H30Z', '#8a3a0a', .14), box(-56, -70, 112, 20, '#c4302b'), s('M-46-60H46', C.white, 3, 'stroke-dasharray="3 8"'), art, s('M-46-40V70', C.white, 6, 'opacity=".9"'), box(-38, 70, 76, 12, '#e8d6b8')];
      return [box(0, 0, 400, 300, '#e8772e'), K.rays(200, 150, 20, '#f6a04c', { opacity: .5 }), box(0, 44, 400, 10, '#7a3512'), s('M72 50V80M200 50V84M328 50V84', '#3a1a0c', 5), 
        at(72, 168, 1.05, bag(at(4, 14, 1, form('M-7-4H9V44Q9 50 1 50Q-7 50-7 44Z', '#7a2a22', 'M2-10H20V60H2Z'), p('M-7-4V-42Q-6-54 9-54V-4Z', '#aebcc4'), p('M2-4V-52L9-54V-4Z', '#7f929c'), dots([[1, 8], [1, 36]], C.goldLt, 6), { rot: 22 })), { rot: -3 }),
        at(200, 172, 1.05, bag([K.repeat([[-14, -14, 1, ' rotate(30)'], [20, -2, 1, ' rotate(-40)'], [-10, 30, 1, ' rotate(-20)'], [24, 42, 1, ' rotate(60)']], [box(-14, -7, 14, 14, '#d8315b'), box(0, -7, 14, 14, '#ffd23f'), c(-14, 0, 7, '#d8315b'), c(14, 0, 7, '#ffd23f')]), dots([[12, -24], [-30, 8], [4, 14], [-24, 50], [2, 54]], '#7fb3c4', 13)])),
        at(328, 172, 1.05, bag(at(0, 8, 1, p('M-6-46L4-28 24-42 20-22 44-18 26-4 40 14 18 12 12 30 0 18-26 48-16 14-40 12-24-2-42-20-20-20Z', '#231a22'), s('M-18-6L-10-14-2-6 6-14 14-6', '#ff6a4a', 5))), { rot: 3 }),
        F.arm([[4, 0], [40, 44], [62, 78]], '#24304a', { w: 34, k: .9, pose: 'fist', cuff: '#1b2436', skin: '#3fa0dc', dk: '#1f6f9f' })]; } },

  { id: 'law.police-role',
    alt: 'A smiling police officer in a tall helmet has three arms. One holds a round shield over a little house and a child, one is raised palm down to calm things, and one holds a big magnifying glass over a trail of footprints.',
    look: 'Three arms for three jobs: shield life and property, calm trouble, and look for clues to crime.',
    draw: () => [box(0, 0, 400, 300, '#7cc4e6'), K.rays(200, 140, 16, '#a9dcf2', { opacity: .7 }), p('M0 262C100 250 300 250 400 262V300H0Z', '#4f9a5c'),
      s('M168 176L112 150 92 176', '#1b2436', 32), s('M232 176L290 128 304 96', '#1b2436', 32), s('M236 206L286 222 304 218', '#24304a', 32), at(306, 88, 1.15, K.hand('palm'), { rot: -84 }), s('M302 100L304 95', '#dfe7ea', 28),
      L.officer(200, 186, 1.18, { h: { hair: 'short', hairC: '#7a4a2b' } }), s('M190 143Q200 151 210 143', '#a9483f', 4),
      // left: house and child in front of the shield
      form('M10 134C36 126 66 116 78 104C90 116 118 126 146 134C150 176 126 238 78 264C30 238 6 176 10 134Z', '#3f6fd0', 'M78 90H160V270H78Z', '#101c50', .35), s('M20 141C44 134 66 124 78 116C90 124 114 134 136 141C138 178 118 228 78 252C38 228 18 178 20 141Z', '#e8edf0', 6), at(104, 124, .95, K.hand('fist'), { flip: true, rot: 24 }), s('M116 153L108 148', '#dfe7ea', 0.1),
      p('M0 284Q80 262 160 284V300H0Z', '#3f8a4c'), K.house(24, 280, 66, 54, '#f3d9ab', '#b93a2c'), K.person(116, 284, 66, { dress: 'tunic', c: '#e8408a', c2: '#e8408a', hair: '#3a2a20' }), 
      // right: magnifying glass
      K.repeat([[258, 288, 1], [286, 276, 1], [314, 290, 1]], p('M-4-6C2-9 16-7 16 0C16 7 2 9-4 6ZM-8-5V5C-16 6-16-6-8-5Z', '#2d5b3a')), 
      M.lens(352, 236, 38, 116, { rim: C.gold, glass: '#eaf6f8', opacity: .9 }), at(350, 236, 1.9, p('M-4-6C2-9 16-7 16 0C16 7 2 9-4 6ZM-8-5V5C-16 6-16-6-8-5Z', '#2d5b3a'), { rot: -16 }), at(308, 218, .9, K.hand('fist'), { rot: 10 })] },

  { id: 'law.police-forces',
    alt: 'A map of Britain hangs on a red wall, cut into four big coloured pieces, each with its own small police cap. A senior officer with silver braid on his cap speaks into a radio. On his desk a telephone rings, but its cord has been cut.',
    look: 'Each piece of the map has its own force and its own chief. The minister’s phone line is cut: government cannot give the orders.',
    draw: () => { const land = K.curve(G.britain(0, 142, 28).map(([a, b]) => [131 + a * 1.18, b]), true, .6);
      return [box(0, 0, 400, 300, '#a8323a'), range(6, i => box(i * 72, 0, 36, 300, '#b33c43')), 
        form('M10 6H176V262H10Z', '#1f5f78', 'M10 6H22V262H10Z'), s('M10 6H176', C.brownDk, 7), clip(land, box(0, 0, 220, 300, '#f2c14a'), p('M0 96L200 84V166L0 176Z', '#f08a4a'), p('M0 176L200 166V300H0Z', '#7fcf9a'), p('M108 172L200 166V300H108Z', '#f59ac0'), s('M0 96L200 84M0 176L200 166M108 170V300', '#1f5f78', 6)),
        K.repeat([[58, 56, .85], [92, 132, .85], [76, 206, .85], [134, 204, .85]], [p('M-19-5C-19-19 19-19 19-5Q0 2-19-5Z', '#1b2436'), p('M-14-5Q0 0 14-5L16 3Q0 9-16 3Z', '#0c1018'), c(0, -10, 3.500, C.white)]),
        L.officer(286, 180, 1.12, { hat: L.cap({ braid: true }), h: { hair: 'short', hairC: '#8d8a84', old: true, beard: 'moustache' }, c: '#1b2436' }),
        box(0, 262, 400, 38, '#5c2a1a'), box(0, 256, 400, 9, '#8a4a2c'),
        // radio
        F.arm([[356, 220], [376, 268], [354, 222]], '#24304a', { w: 34, k: .01 }), at(18, 26, 1, form('M302 128H330V188H302Z', '#14181d', 'M320 120H340V190H320Z', '#000', .5), box(307, 134, 18, 14, '#7fd06a'), s('M309 158H323M309 165H323M309 172H323', '#59626b', 3), s('M325 128V96', '#14181d', 5), at(338, 186, .95, K.hand('grip'), { rot: -96, flip: false })),
        // the minister's phone, unplugged
        at(16, 0, 1, form('M150 256L160 226H206L216 256Z', '#e8dcc0', 'M190 220H220V260H196Z'), c(183, 240, 10, '#a8323a'), c(183, 240, 4, '#e8dcc0'), L.receiver(183, 222, .56, '#e8dcc0', { rot: 0 }), s('M150 200L142 190M160 190L156 178M216 200L224 190M206 190L210 178', '#ffd23f', 4), s('M150 252C120 246 124 280 96 276', '#e8dcc0', 5), s('M70 282C46 288 30 270 0 278', '#e8dcc0', 5), s('M96 276l-7-5M96 276l-8 3M70 282l8-4M70 282l7 5', '#ffd23f', 3))]; } },

  { id: 'law.pcc',
    alt: 'Ballot papers rain down on a green background. A woman wearing a red rose and a yellow daffodil holds an open wallet full of banknotes in one hand; with the other she lowers a cap with silver braid onto a waiting police officer’s head.',
    look: 'Voted in by the public of England and Wales, she holds the wallet and crowns the Chief Constable.',
    draw: () => [box(0, 0, 400, 300, '#1f8a5b'), K.rays(150, 120, 18, '#38a873', { opacity: .55 }), K.repeat([[34, 40, 1, ' rotate(-18)'], [92, 22, .8, ' rotate(12)'], [226, 30, .9, ' rotate(-10)'], [374, 44, 1, ' rotate(20)'], [22, 128, .8, ' rotate(24)'], [252, 98, .7, ' rotate(24)'], [382, 140, .8, ' rotate(-14)'], [312, 18, .7, ' rotate(-20)']], [box(-15, -19, 30, 38, C.white), s('M-7-7L7 7M7-7L-7 7', '#1f3158', 4.5)]),
      L.officer(318, 244, .92, { hat: '', h: { hair: 'short', hairC: '#2a1a14', ...mid }, c: '#1b2436' }),
      F.bust(164, 176, 1.14, { c: '#6d3f8e', front: L.shirt('', '#f7e6c8'), h: { hair: 'bob', hairC: '#c9762e' } }), K.rose(134, 224, 12, '#d8262c', '#1c4a34'), F.daffodil(198, 226, .3), 
      s('M216 206L256 190 292 128', '#5a3376', 34), at(296, 118, .98, K.hand('grip'), { rot: -40 }), s('M288 134L292 128', C.white, 28), at(318, 190.600, .98, L.cap({ braid: true })), 
      // wallet
      s('M114 212L98 272 70 270', '#5a3376', 32), at(14, 20, 1, form('M-4 196H86V256H-4Z', '#6b3a22', 'M60 190H90V260H60Z'), K.repeat([[18, 184, 1, ' rotate(-10)'], [40, 178, 1, ' rotate(-2)'], [62, 184, 1, ' rotate(8)']], [box(-20, -30, 40, 50, '#e9a04a'), box(-20, -30, 40, 8, '#c4622d'), c(0, -8, 8, '#f7d9a0')]), form('M-8 206H90V262H-8Z', '#a8623a', 'M56 200H94V270H50Z'), s('M-2 212H84V256H-2Z', '#d99a5c', 2, 'stroke-dasharray="5 5"'), c(74, 232, 6, C.gold)), s('M72 270H68', C.white, 27), at(64, 272, .98, K.hand('fist'), { flip: true })] },

  { id: 'law.pcso',
    alt: 'Outside a red brick school a cheerful support officer in a yellow waistcoat and a flat cap with a bright blue band waves. Two children with satchels wave back from the school gate, and a dog trots by on the pavement.',
    look: 'A blue band on the cap, a yellow waistcoat and a wave: the support officer walks the streets and knows everybody.',
    draw: () => [box(0, 0, 400, 300, '#bfe6f0'), K.cloud(330, 34, .6, C.white), form('M0 88H214V240H0Z', '#c8553d', 'M0 88H214V104H0Z'), K.brick(0, 104, 214, 136, 8, 5, '#a9402c', 2), p('M-6 92L107 30 220 92Z', '#7a2f28'), c(107, 70, 14, C.white), s('M107 70V61M107 70H114', C.ink, 3), K.repeat([[20, 124], [150, 124]], [box(0, 0, 44, 52, C.white), box(4, 4, 36, 44, '#7fc0d8'), s('M22 4V48M4 26H40', C.white, 3)]),
      box(0, 240, 400, 60, '#b9b4a6'), box(0, 240, 400, 7, '#8f8a7c'), 
      K.repeat(range(9, i => [6 + i * 24, 252]).filter(q => q[0] < 74 || q[0] > 170), p('M-4 0V-72L0-82 4-72V0Z', '#1f4f5c')), s('M0 192H76M170 192H214M0 236H76M170 236H214', '#1f4f5c', 5),
      K.person(102, 270, 88, { dress: 'coat', c: '#1f6b9a', c2: C.white, hair: '#2a1a14', skin: C.skin3, arms: [[[9, -74], [20, -84], [22, -104]], [[-9, -74], [-14, -56], [-10, -42]]] }), K.person(148, 278, 80, { dress: 'tunic', c: '#e0453a', c2: '#ffd23f', legs: '#3a5670', hair: '#e0b04a', long: true, arms: [[[9, -74], [20, -82], [24, -102]], [[-9, -74], [-14, -56], [-10, -42]]] }), 
      F.bust(292, 176, 1.2, { c: '#24304a', front: L.shirt('#1f6fd0') + L.vest(), h: { hair: 'short', hairC: '#8a4d24' } }), at(292, 106.400, 1.2, L.cap({ band: '#2f8cff' })), s('M281 133Q292 144 303 133', '#a9483f', 5),
      s('M232 216L206 184 200 142', '#24304a', 32), at(199, 132, 1.12, K.hand('palm'), { rot: -98 }), s('M201 148L200 142', '#dfe7ea', 27), K.corgi(52, 294, .9)] },

  { id: 'law.police-complaints',
    alt: 'A giant pink clipboard fills the picture. The form on it shows a police helmet and three boxes beside a blue station lamp, an envelope and a watching eye. A hand ticks a box with a big pen while a worried officer peeps over the top.',
    look: 'The form is about the officer. Three ways to complain: at the station, by letter to the chief, or to an independent body.',
    draw: () => [box(0, 0, 400, 300, '#e9a0b4'), range(9, i => box(i * 50, 0, 25, 300, '#efb0c1')), 
      L.officer(200, 128, .84, { h: { hair: 'short', hairC: '#8a4d24' } }), s('M182 64L193 67M218 64L207 67', '#4a2a1c', 3.5),
      form('M92 104H308V310H92Z', '#8a4d2c', 'M262 100H320V310H262Z'), form('M106 120H294V310H106Z', C.white, 'M252 110H300V320H236Z', '#5a2f4a', .1), form('M164 94H236L244 122H156Z', '#aab4ba', 'M206 90H250V126H206Z'), c(200, 100, 7, '#59626b'),
      at(142, 182, .62, L.helmet()), s('M176 140H276M176 154H276M176 168H236', '#a7aeb0', 6), s('M110 196H290', '#e0c8d0', 3),
      [212, 242, 272].map(y => s(`M122 ${y - 9}h20v20h-20Z`, C.ink, 4)), s('M124 210L131 220 148 196M124 240L131 250 148 226', '#d8262c', 7),
      form('M160 224L164 206H180L184 224Z', '#2f7ff0', 'M174 200H190V230H174Z'), p('M160 206L172 196 184 206ZM166 224H178V230H166Z', C.ink), s('M200 214H276', '#a7aeb0', 6),
      form('M158 234H188V254H158Z', '#f6d98a', 'M158 247H190V256H158Z'), s('M158 235L173 246 188 235', C.goldDk, 2.5), s('M200 244H276', '#a7aeb0', 6), 
      p('M154 274Q172 256 190 274Q172 290 154 274Z', '#dff1f2'), c(172, 273, 8, '#2f7f86'), c(172, 273, 3.5, C.ink), s('M154 274Q172 256 190 274Q172 290 154 274Z', C.ink, 3), s('M200 274H232', '#a7aeb0', 6),
      // hand with pen
      at(146, 272, 1, p('M0 0L6-14 14-6Z', C.ink), form('M6-14L110-70 118-58 14-6Z', '#2f6fd0', 'M0 10L124-60V-40L10 10Z')), F.arm([[420, 300], [330, 262], [272, 236]], '#f0c040', { w: 46, k: 1.25, pose: 'grip', cuff: C.white })] },

  { id: 'law.arrest',
    alt: 'At a police station desk an arrested woman faces an officer. The officer’s speech bubble holds a picture of a bicycle. The woman already has a telephone at her ear, and its long curly cord leads up to a lawyer with a briefcase in a circle of light.',
    look: 'Two rights at the desk: the officer tells her why (the bicycle), and the phone gets her a lawyer.',
    draw: () => [box(0, 0, 400, 300, '#5b5f94'), range(6, i => box(i * 70, 0, 35, 300, '#656aa0')),
      c(66, 74, 58, '#ffe9a0'), c(66, 74, 50, '#fff5cf'), K.person(66, 122, 92, { dress: 'suit', c: '#2b3a52', legs: '#2b3a52', skin: C.skin2, hair: '#1d1715', arms: [[[-9, -76], [-16, -62], [-15, -46]], [[9, -76], [17, -80], [9, -90]]] }), form('M40 92H62V110H40Z', '#8a4d2c', 'M54 90H66V112H54Z'), s('M46 92v-4h10v4', '#5a2f1a', 3),
      s(`M34 124${range(8, i => `q${i % 2 ? -16 : 16} 7 0 14`).join('')}Q36 262 72 232`, '#c4302b', 4), 
      // arrested woman, profile
      form('M44 300L52 252C58 226 78 214 104 214C134 216 148 232 152 258L158 300Z', '#e8803a', 'M40 200H86V300H40Z'), at(108, 168, .9, K.profile(), S.sideHair.tail('#5a3420')), F.arm([[74, 246], [50, 268], [84, 208]], '#d06a28', { w: 26, k: .01 }), at(90, 172, .52, L.receiver(0, 0, 1, '#c4302b', { rot: 78 })), at(88, 196, .66, K.hand('grip'), { rot: -80 }),
      // officer
      K.bubble(222, 68, 118, 92, [278, 152], C.white), at(222, 76, 1, M.wheel(-24, 6, 17, 8, C.ink, C.gold, .14), M.wheel(24, 6, 17, 8, C.ink, C.gold, .14), s('M-24 6L-10-16H14L24 6M-10-16L0 6H-24M0 6L14-16M-14-22H-4M14-16L11-26H20', '#d8262c', 4)),
      form('M258 300L260 246C264 222 288 206 316 206C348 208 366 226 368 252L374 300Z', '#24304a', 'M322 200H380V300H326Z', '#000', .3), at(312, 158, .92, K.profile(dark), S.sideHair.crop('#17120f'), { flip: true }), at(316, 158, .92, L.cap()), 
      box(0, 268, 400, 32, '#3a3d63'), box(150, 246, 250, 54, '#7a4a2b'), box(142, 238, 258, 11, '#b9743f'), F.arm([[340, 232], [300, 240], [262, 232]], '#1b2436', { w: 24, k: .72, pose: 'open' }), L.paper(196, 236, 50, 8, { lines: 0 })] },

  { id: 'law.small-claims',
    alt: 'An ordinary room with a peach wall. A judge in a cardigan sits at a table between two people waving long receipts, with a broken toaster in the middle. Three white wigs hang unused on pegs. Along the table stand nine stacks of coins and one dotted outline.',
    look: 'The wigs stay on their pegs and nobody brings a lawyer. Nine full stacks: the claim must stay under ten thousand.',
    draw: () => [box(0, 0, 400, 300, '#f4b98e'), K.dots(range(40, i => [20 + i % 8 * 52 + (i % 16 > 7 ? 26 : 0), 16 + Math.floor(i / 8) * 44]), '#f8cda9', 9), 
      box(118, 10, 164, 9, '#8a4d2c'), K.repeat([[146, 20, .9], [200, 20, .9], [254, 20, .9]], [c(0, -4, 5, C.goldLt), p('M-15 0C-15-12 15-12 15 0V28H-15Z', '#f4f1e6'), s('M-17 10h7M-17 20h7M-17 30h7M10 10h7M10 20h7M10 30h7', '#d6d2c4', 9)]),
      F.bust(200, 170, .74, { c: '#4f7f53', front: L.shirt('#c4622d', C.white) + s('M0 60V160', '#2d5b3a', 4), h: { hair: 'swept', hairC: '#a7a39a', old: true, ...mid } }),
      F.bust(72, 178, .92, { c: '#3f78ab', front: '', h: { hair: 'short', hairC: '#c9762e', turn: 1 } }), F.bust(330, 178, .92, { c: '#b8406a', h: { hair: 'bob', hairC: '#1d1715', turn: -1, ...dark } }),
      box(0, 232, 400, 68, '#9a5a34'), box(0, 224, 400, 12, '#c98a52'), 
      // toaster
      at(200, 228, 1, form('M-34 0V-28Q-34-40-22-40H22Q34-40 34-28V0Z', '#c9d3d8', 'M10-50H50V10H10Z'), box(-22, -44, 16, 8, C.ink), box(6, -44, 16, 8, C.ink), s('M-8-34L2-22-6-14 4-2', C.ink, 3), s('M34-10C60-6 48 6 70 4', C.ink, 3.5)),
      form('M112 128H140V214Q133 208 126 214Q119 220 112 214Z', C.white, 'M130 120H150V230H130Z', C.ink, .1), s('M118 140H134M118 152H134M118 164H128M118 176H134M118 188H134', '#8a979e', 3), F.arm([[34, 218], [70, 226], [106, 178]], '#35689a', { w: 25, k: .66, pose: 'grip' }),
      form('M262 128H290V214Q283 220 276 214Q269 208 262 214Z', C.white, 'M280 120H300V230H280Z', C.ink, .1), s('M268 140H284M268 152H284M268 164H278M268 176H284M268 188H284', '#8a979e', 3), F.arm([[368, 218], [332, 226], [296, 178]], '#a03659', { w: 25, k: .66, pose: 'grip', ...dark }),
      K.hoard(range(9, i => [26 + i * 38.600, 294, 2]), 28, 7), s('M359 294V256H387V294Z', '#fbf3df', 3, 'stroke-dasharray="3 6"')] },

  { id: 'law.solicitors',
    alt: 'A solicitor with glasses leans over a desk between two swaying towers of paper files, offering an open hand. Behind her an enormous clock pours a stream of gold coins out of its face.',
    look: 'You ask, she advises and speaks for you in court. But the clock pours out money, so ask what it costs first.',
    draw: () => [box(0, 0, 400, 300, '#1c5145'), range(6, i => box(i * 70 + 8, 0, 54, 230, '#235f51')), 
      F.dial(268, 96, 88, 300, 60, { face: '#fff6dc', rim: C.goldDk }), p('M246 130H290V148H246Z', C.ink), K.repeat([[256, 158], [276, 168], [262, 182], [282, 190], [268, 204], [252, 214], [286, 216], [272, 228]], [e(0, 0, 13, 9, C.goldDk), e(0, -2, 13, 8, C.goldLt), e(0, -2, 8, 4.500, C.gold)]),
      F.bust(148, 176, 1.06, { c: '#2b3350', front: L.shirt('', C.white), h: { hair: 'bob', hairC: '#5a2f1c', ...mid } }), c(134, 110, 11, 'none', 'stroke="#1d2f38" stroke-width="3.500"'), c(162, 110, 11, 'none', 'stroke="#1d2f38" stroke-width="3.500"'), s('M145 110H151', C.ink, 3),
      box(0, 256, 400, 44, '#6b3a22'), box(0, 246, 400, 13, '#a8623a'), K.hoard([[236, 250, 1], [266, 252, 2], [296, 250, 1]], 30, 7),
      range(9, i => box(8 + [0, 6, 2, 9, 4, 0, 7, 3, 8][i], 230 - i * 17, 66, 15, ['#d9a13b', '#c4553d', '#e8dcc0', '#3f8c98'][i % 4])), s(range(9, i => `M${30 + [0, 6, 2, 9, 4, 0, 7, 3, 8][i]} ${238 - i * 17}h20`).join(''), C.white, 4),
      range(12, i => box(326 + [4, 0, 6, 2, 8, 3, 7, 1, 5, 9, 2, 6][i], 230 - i * 17, 64, 15, ['#c4553d', '#e8dcc0', '#3f8c98', '#d9a13b'][i % 4])), s(range(12, i => `M${348 + [4, 0, 6, 2, 8, 3, 7, 1, 5, 9, 2, 6][i]} ${238 - i * 17}h20`).join(''), C.white, 4),
      F.arm([[200, 222], [214, 268], [150, 268]], '#222a44', { w: 30, k: .95, pose: 'open', cuff: C.white, ...mid })] },

  { id: 'law.rights-roots',
    alt: 'A tree seen with the earth cut away. Three thick old roots each hold something: a scroll with a red seal, a pair of opened handcuffs, and a crown. High up, two bright new branches carry a white dove with an olive branch and a blue book.',
    look: 'Three old roots: Magna Carta, Habeas Corpus (no locking up without a judge) and the Bill of Rights over the crown. The newest branches: the dove of the European Convention and the book of the Human Rights Act.',
    draw: () => [K.sky('#a9dcea', '#f4f1d0', { steps: 3, to: 134 }), box(0, 130, 400, 170, '#6b4028'), p('M0 130C100 118 300 118 400 130V146C300 138 100 138 0 146Z', '#6fae4a'), p('M0 210C120 200 260 224 400 206V300H0Z', '#54301e'), dots([[30, 180], [140, 166], [262, 170], [380, 176], [26, 280], [136, 286], [268, 288], [372, 290]], '#8a5a3c', 9),
      s('M200 150C176 176 120 164 84 212', '#a8743f', 19), s('M200 150C204 180 192 200 200 222', '#a8743f', 21), s('M200 150C226 176 280 164 318 212', '#a8743f', 19), s('M110 190C96 180 70 184 48 172M292 190C310 180 330 186 354 174M194 190C180 200 160 196 150 212M204 196C220 206 236 200 250 214', '#a8743f', 6),
      form('M180 150C190 120 186 90 176 60H224C214 90 212 120 222 150Q200 140 180 150Z', '#8a5630', 'M202 40H240V160H206Z'), s('M184 84C160 70 140 76 118 62M216 84C240 70 262 76 284 60', '#8a5630', 11),
      form('M126 66C100 72 86 46 104 34C104 12 134 4 148 14C162-6 236-6 250 14C268 4 296 14 294 34C312 48 298 74 272 66C250 84 220 70 204 74C180 84 150 82 126 66Z', '#3f8a4a', 'M210-10H320V90H200C240 60 240 30 210-10Z'),
      c(90, 58, 40, '#1f4fa8'), G.dove(88, 66, .5), at(308, 60, 1, form('M-28-34H28V34H-28Z', '#2f8cd8', 'M14-40H34V40H14Z'), box(-28, -34, 9, 68, '#1c5f9c'), G.scales(5, 24, .28, { col: C.goldLt, dk: C.goldLt }), box(-28, 28, 56, 6, C.paper), { rot: 6 }),
      // three roots
      at(74, 244, 1.15, form('M-36-32H30Q40-32 38-22H-28V28Q-28 36-34 34Q-42 32-36 24Z', '#e8d3a0', 'M-50-34H-28V40H-50Z', '#8a5a1c', .3), form('M-28-24H30V26Q30 36 22 36H-34Q-26 34-28 26Z', '#f7ebc8', 'M14-30H40V40H14Z', '#8a5a1c', .2), s('M-18-12H20M-18-2H20M-18 8H10', '#a8834a', 3), L.seal(16, 24, 9)),
      at(200, 254, 1.1, c(-20, 8, 18, 'none', 'stroke="#d3dce0" stroke-width="8"'), s('M12-4A18 18 0 1 0 38 8', '#d3dce0', 8), s('M-2 4H4', '#8a979e', 6), s('M38 4L48-14', '#d3dce0', 8), p('M-26-14h12v9h-12Z', '#8a979e'), G.key(20, -30, .34, C.goldLt, { rot: -90 })),
      K.crown('arched', 326, 272, 88)] },

  { id: 'law.echr-1950',
    alt: 'Dawn breaks behind a bombed city. A colossal fountain pen in red, white and blue writes on a long parchment, and its ink line rises into a white dove carrying a green sprig. Other pens wait in a queue behind it.',
    look: 'Out of the ruins of war a British pen is among the first to sign the promise, and helps to write it.',
    draw: () => [K.sky('#f0785a', '#fbd8a0', { steps: 4, to: 210 }), c(120, 176, 70, '#fff0c4'), K.rays(120, 176, 20, '#fff0c4', { opacity: .4 }), 
      p('M0 214V132H22V110H34V146H54V96L70 108V160H88V214ZM150 214V150H168V120L186 134V160H204V214ZM250 214V100H262L268 122H284V146H304V88H322V130L340 122V214ZM352 214V140H376V118H400V214Z', '#5a3a56'), p('M8 146h8v12H8ZM60 124h6v12h-6ZM158 164h8v12h-8ZM174 146h6v12h-6ZM258 134h8v14h-8ZM290 160h8v12h-8ZM310 108h7v14h-7ZM324 146h8v12h-8ZM366 154h7v12h-7Z', '#f7a878'), p('M0 214C80 204 320 204 400 214V300H0Z', '#472c48'),
      form('M-10 238L380 214 420 300H-10Z', '#fbf0d2', 'M240 214H420V300H300Z', '#8a5a1c', .2), s('M20 264H60M20 282H86', '#c9b27c', 5),
      s('M196 262C160 290 110 250 86 268C40 296 20 220 70 190C100 170 90 140 116 118', '#1f3f9a', 6), G.dove(156, 82, .95, { flip: false, rot: -14 }),
      // waiting pens
      K.repeat([[322, 236, .85], [350, 242, .85], [378, 248, .85]], [p('M0 0L-7-18H7Z', C.goldLt), box(-9, -84, 18, 66, '#2f7f5a'), box(-9, -120, 18, 38, '#1c4b3a'), box(-9, -86, 18, 5, C.goldLt)]),
      // the British pen
      at(196, 262, 1.2, p('M0 0L-13-34H13Z', C.goldLt), p('M0 0L0-34H13Z', C.gold), s('M0-4V-22', C.ink, 2), c(0, -24, 3, C.ink), form('M-14-34H14L18-60H-18Z', '#17233f', 'M4-70H30V0H4Z'), clip('M-19-60H19V-250H-19Z', box(-20, -250, 40, 200, '#1f3f9a'), s('M-60-250L60-90M60-250L-60-90M-60-90L60 70M60-90L-60 70', C.white, 16), s('M-60-250L60-90M60-250L-60-90', '#d8262c', 5), box(-20, -184, 40, 28, C.white), box(-20, -178, 40, 16, '#d8262c'), box(-7, -250, 14, 200, C.white), box(-4, -250, 8, 200, '#d8262c'), box(6, -250, 14, 200, C.ink, 'opacity=".2"')), box(-20, -64, 40, 7, C.goldLt), { rot: 34 })] },

  { id: 'law.echr-rights',
    alt: 'A woman lifts both arms with broken chains falling from her wrists. Her heart glows red, her mouth is open and a bubble of music notes and shapes flies out, and birds stream out of the top of her head into a violet sky.',
    look: 'Read the body: heart beating (life), chains broken (no slavery), mouth open (free speech), birds from the mind (free thought and religion).',
    draw: () => [box(0, 0, 400, 300, '#5a3a9a'), K.rays(200, 190, 22, '#8a62c8', { opacity: .55 }), c(200, 190, 118, '#ffd97a', 'opacity=".25"'),
      s('M164 238L104 208 88 142', '#f2a83a', 34), s('M236 238L296 208 312 142', '#c9812a', 34), 
      F.bust(200, 214, 1.15, { c: '#f2a83a', down: 100, h: { hair: 'long', hairC: '#231a1a', long: .6, ...dark } }), at(200, 147, 1.15, e(0, 24, 10, 7.500, '#4a1218'), s('M-7 21Q0 18 7 21', C.white, 3)),
      at(86, 126, 1.25, K.hand('open', dark), { rot: -96 }), at(314, 126, 1.25, K.hand('open', dark), { rot: -84, flip: false }),
      s('M70 138H104M296 138H330', '#c3ccd2', 13), K.repeat([[70, 152], [330, 152]], [s('M0 0a6 9 0 1 0 .1 0M-2 21a6 9 0 1 0 .1 0', '#c3ccd2', 5), s('M4 44a6 9 0 0 1 4 12', '#c3ccd2', 5)]),
      // heart
      c(212, 256, 34, '#ff6a5a', 'opacity=".45"'), p('M212 284C178 258 186 232 202 236C208 238 212 246 212 246C212 246 216 238 222 236C238 232 246 258 212 284Z', '#e0202c'), s('M194 260H204L209 248 215 270 219 260H230', C.white, 3.5),
      // birds from the mind
      K.repeat([[200, 78, 1], [174, 52, .9], [226, 46, 1], [196, 22, .8], [250, 16, .7], [148, 22, .7]], p('M0 6C-10-10-22-10-28-4C-18-4-10 2-4 12C0 16 4 14 6 10C14 0 22-6 30-6C22-12 10-10 0 6Z', C.white)),
      at(12, 166, 1, K.bubble(334, 60, 88, 64, [204, 6], '#7fe0c8'), s('M312 72V48L330 44V66', C.ink, 4), c(307, 73, 6, C.ink), c(325, 67, 6, C.ink), F.star(354, 56, 12, '#e0202c'))] },

  { id: 'law.human-rights-act',
    alt: 'An ornate gold picture frame on a turquoise wall hangs empty, with a pale patch inside. Two hands press the parchment from it, marked with a white dove and olive branch, into a giant dark blue law book. A police helmet, a judge’s wig and a black front door stand in line below.',
    look: 'The dove’s promise, the European Convention, came off the wall and into the law book. Police, courts and government all have to stand by it.',
    draw: () => [box(0, 0, 400, 300, '#2fa7a4'), range(7, i => box(i * 60, 0, 30, 236, '#3db3ae')), box(0, 236, 400, 64, '#7a4327'), box(0, 230, 400, 10, '#b9743f'),
      // empty frame
      at(92, 76, 1, box(-70, -56, 140, 112, C.goldDk), box(-64, -50, 128, 100, C.gold), box(-52, -38, 104, 76, '#8fd6d0'), s('M-52-38H52V38', '#1c6f6e', 4), dots([[-66, -52], [66, -52], [-66, 52], [66, 52]], C.goldLt, 18), s('M-20-56L0-72 20-56', C.goldDk, 3), { rot: -5 }),
      // book
      at(276, 214, 1, p('M-116-124L0-112 116-124V8L0 22-116 8Z', '#14254f'), form('M0-104C-30-122-76-122-106-116V-2C-76-8-30-6 0 12C30-6 76-8 106-2V-116C76-122 30-122 0-104Z', C.white, 'M0-120C10-126 24-128 34-128V0L0 14Z', '#8a7a5a', .3), s('M0-104V12', '#c9b890', 3), s('M18-88Q56-104 94-98M18-72Q56-88 94-82M18-56Q56-72 94-66M18-40Q56-56 94-50M18-24Q56-40 80-36', '#a7aeb0', 4)),
      at(222, 146, 1, box(-40, -40, 80, 82, '#f7e3ae'), c(0, -2, 37, '#1f4fa8'), G.dove(-2, 6, .5), { rot: -5 }),
      F.arm([[-20, 186], [96, 206], [154, 184]], '#d8433a', { w: 28, k: .8, pose: 'open', cuff: C.white }), F.arm([[340, -20], [318, 40], [284, 88]], '#d8433a', { w: 28, k: .8, pose: 'open', cuff: C.white }),
      // public bodies
      at(66, 296, .8, L.helmet()), at(146, 262, .8, p('M-26-10C-32-54 32-54 26-10L24 22H-24Z', '#f4f1e6'), range(3, i => e(-30, -14 + i * 16, 13, 8, '#e4dfd0') + e(30, -14 + i * 16, 13, 8, '#cbc6b6')).join('')), G.blackDoor(352, 300, .52)] },

  { id: 'law.equality-law',
    alt: 'Eight luggage labels tumble into a big red bin. They show a candle, a wheelchair, the male and female signs, a baby’s bottle, three faces in different skin tones, a church window, a rainbow heart and a wedding ring. On the table beside it a smiling job seeker sees only a spanner, a paintbrush and a laptop.',
    look: 'All the labels go in the bin before the interview starts. Only what the person can do stays on the table.',
    draw: () => [box(0, 0, 400, 300, '#f5c53a'), K.rays(90, 200, 18, '#fbd968', { opacity: .7 }), 
      F.bust(300, 176, 1.04, { c: '#2f7f86', h: { hair: 'long', long: .55, hairC: '#5a2f1c', ...mid } }), s('M289 137Q300 147 311 137', '#8a3a30', 4.5),
      L.tag(40, 128, .98, '#7fc4e8', s('M0 26V4', C.white, 9) + F.flame(0, 0, 20), -24), L.tag(92, 130, .98, '#8fd0a0', s('M-6-12V6H8L14 20M-6-4H6', C.ink, 4) + c(-4, 12, 12, 'none', `stroke="${C.ink}" stroke-width="3.500"`) + c(-6, -16, 4, C.ink), 6), L.tag(146, 124, .98, '#f3a0b8', c(-6, 0, 8, 'none', `stroke="${C.ink}" stroke-width="3.500"`) + s('M-6 8V22M-12 15H0M4-6L16-18M8-18H16V-10', C.ink, 3.5), 26),
      L.tag(30, 48, .98, '#fff4e2', box(-9, -2, 18, 26, '#7fc4e8') + p('M-10-4H10V-9H4Q4-18 0-18Q-4-18-4-9H-10Z', '#e8703a') + s('M-9 8H-1M-9 16H-1', C.white, 2.5), 14), L.tag(86, 56, .98, '#b79ac0', e(-12, 8, 8, 10, C.skin) + e(12, 8, 8, 10, C.skin3) + e(0, 2, 8, 10, C.skin2), -14), L.tag(140, 40, .98, '#e8dcc0', p(K.arch(-13, -14, 26, 38), C.ink) + p('M-10 6V-2A10 10 0 0 1-1-11V6ZM1-11A10 10 0 0 1 10-2V6H1Z', '#3f78ab') + box(-10, 9, 9, 13, '#d8433a') + box(1, 9, 9, 13, '#ffd23f'), 10), L.tag(196, 96, .98, '#ffffff', clip('M0 24C-30 4-18-18 0-6C18-18 30 4 0 24Z', ['#d8262c', '#f08a24', '#ffd23f', '#3f9a4e', '#2f6fd0', '#7a3f94'].map((q, i) => box(-24, -16 + i * 7, 48, 7.2, q))), 30), L.tag(202, 26, .98, '#f08a5a', c(0, 8, 11, 'none', `stroke="${C.goldLt}" stroke-width="5"`) + p('M-6-6L0-14 6-6 0 0Z', C.white), -16),
      e(94, 290, 92, 9, '#c9961c'), form('M22 162H166L150 290H38Z', '#d8332c', 'M112 150H180V300H102Z', '#4a0a10', .35), s('M54 180L60 276M82 180L84 276M108 180L106 276M136 180L130 276', '#9a1f20', 5), form('M14 150H174V168H14Z', '#e8584a', 'M116 140H180V170H116Z', '#4a0a10', .3),
      box(204, 246, 196, 54, '#a8623a'), box(196, 236, 204, 13, '#d08a52'), 
      form('M262 196H338V236H262Z', '#c9d3d8', 'M314 190H340V240H308Z'), box(252, 234, 96, 7, '#8a979e'), c(300, 216, 6, C.white), at(228, 230, .9, s('M-16 0H20', '#7f929c', 8), p('M16-12L30-10 24-3V3L30 10 16 12Q8 0 16-12Z', '#7f929c'), { rot: -14 }), at(372, 228, .9, s('M-18 6L8-4', '#c4622d', 7), p('M6-9L16-13 28-10 20-2 10 2Z', '#3f78ab'), { rot: 10 })] },

  { id: 'law.domestic-violence',
    alt: 'Seen from a dark plum-coloured hallway, a front door stands wide open and warm light pours in. A police officer steps over the doorstep holding out a hand to a woman wrapped in a blanket. A wedding photo with cracked glass hangs on the wall.',
    look: 'The law walks straight through the front door. A wedding photo on the wall is no protection for a violent partner.',
    draw: () => [box(0, 0, 400, 300, '#54213f'), range(7, i => box(i * 60 + 6, 0, 24, 244, '#5f2848')), box(0, 244, 400, 56, '#34132a'), 
      box(188, 10, 172, 236, '#f1e3c4'), box(200, 22, 148, 224, '#ffcf6a'), clip('M200 22H348V246H200Z', K.rays(274, 110, 16, '#fff0c0', { r: 200, opacity: .7 })), box(200, 196, 148, 50, '#d99a3a'), p('M188 246H360L400 300H90Z', '#ffcf6a', 'opacity=".55"'),
      form('M348 22L394 6V272L348 246Z', '#2f7f86', 'M370 0H400V280H370Z'), s('M356 44L386 34V116L356 118ZM356 138L386 138V236L356 224Z', '#1c5a62', 3), c(354, 140, 5, C.gold),
      L.officer(280, 146, 1.02, { h: { hair: 'bob', hairC: '#7a4a2b' }, down: 98 }), p('M214 244L220 300H270L276 252 284 252 292 300H342L346 244Z', '#10161f'), box(212, 236, 136, 12, '#10161f'), box(272, 235, 16, 14, '#c9d3d8'),
      F.arm([[228, 184], [212, 224], [176, 216]], '#1b2436', { w: 27, k: .9, pose: 'open', cuff: '#dfe7ea' }),
      // the cracked photograph
      at(66, 64, 1, box(-40, -34, 80, 68, C.goldDk), box(-33, -27, 66, 54, '#cfe0e0'), K.person(-12, 27, 48, { dress: 'gown', c: C.white, c2: C.white, hair: '#5a2f1c' }), K.person(12, 27, 50, { dress: 'suit', c: '#1b2436', hair: '#1d1715' }), s('M4-27L-4-10 6 0-6 12 2 27M-4-10L-30-4M6 0L30-12M-6 12L-28 22', C.white, 2.5), { rot: -9 }),
      // the woman, going towards the door
      form('M36 300C30 246 42 210 86 204C126 206 146 232 150 262L154 300Z', '#e8dcc4', 'M30 190H84C70 230 70 270 78 300H30Z', '#5a3a4a', .25), s('M126 226C108 244 104 270 108 298M54 236L50 292', '#b9a58a', 4), at(96, 158, .92, K.profile(mid), S.sideHair.bun('#2a1a14')), F.arm([[128, 240], [142, 238]], '#e8dcc4', { w: 20, k: .72, pose: 'open', ...mid })] },

  { id: 'law.refuge',
    alt: 'At night a small house glows among dark trees. Its roof is a gigantic red telephone receiver. One window is lit, a woman and child stand safe in the open doorway, and an arch of twenty-four stars curves over it.',
    look: 'A hidden house with a phone for a roof, and twenty-four stars: a safe place, and a helpline that answers at every hour.',
    draw: () => [K.sky('#0f3b46', '#1f6a70', { steps: 4, to: 260 }), dots(range(24, i => { const a = Math.PI * (.96 + 1.08 * i / 23); return [200 + 182 * Math.cos(a), 178 + 162 * Math.sin(a)]; }), '#ffe28a', 10), c(200, 190, 116, '#ffd97a', 'opacity=".16"'),
      p('M0 262C100 246 300 246 400 262V300H0Z', '#0c2a30'), p('M176 252H224L262 300H138Z', '#d9a14a'),
      form('M112 142H288V254H112Z', '#f4dcae', 'M226 130H300V260H212Z', '#7a4a1a', .28), K.brick(112, 142, 176, 112, 7, 6, '#e4c68f', 2), 
      box(122, 168, 46, 46, '#fff8e0'), box(126, 172, 38, 38, '#ffc845'), s('M145 172V210M126 191H164', '#fff8e0', 3.5), box(234, 168, 42, 46, '#fff8e0'), box(238, 172, 34, 38, '#ffc845'), s('M255 172V210M238 191H272', '#fff8e0', 3.5),
      p(K.arch(174, 160, 52, 94), '#fff8e0'), p(K.arch(179, 166, 42, 88), '#ffb02f'), K.person(193, 254, 76, { dress: 'tunic', c: '#7a3f94', c2: '#e8b0d8', legs: '#2b3a52', long: true, hair: '#2a1a14', skin: C.skin2 }), K.person(212, 254, 46, { dress: 'tunic', c: '#2f7f86', c2: '#2f7f86', hair: '#2a1a14', skin: C.skin2 }),
      s(`M312 150${range(6, i => `q${i % 2 ? -16 : 16} 7 0 14`).join('')}Q316 254 400 262`, '#e0352f', 5), L.receiver(200, 124, 2.05, '#e0352f'), '',
      K.repeat([[36, 282, 1.5], [82, 290, 1.1], [346, 288, 1.2], [386, 292, 1.6]], p('M-4 0V-14H-26L-10-34H-20L-6-54H-13L0-80 13-54H6L20-34H10L26-14H4V0Z', '#0a2228'))] },

  { id: 'law.fgm',
    alt: 'At an airport a red and white barrier has come down in front of a waiting aeroplane, and a boarding pass lies torn in two on a suitcase. A woman officer stands with one arm round a schoolgirl and her other palm raised to say stop.',
    look: 'The barrier is down and the ticket is torn: the law protects her here, and it protects her from being taken abroad.',
    draw: () => [box(0, 0, 400, 300, '#f2967a'), box(0, 24, 400, 176, '#fdf0dc'), box(0, 32, 400, 160, '#8ed0e4'), p('M0 150H400V192H0Z', '#9aa6ad'), K.cloud(210, 66, .7, C.white), L.plane(98, 124, 1.12, { fin: '#e8584a' }), dots([[76, 146], [148, 146]], C.ink, 14), s('M130 32V192M270 32V192', '#fdf0dc', 6),
      box(0, 200, 400, 100, '#e0785e'), p('M0 240H400V246H0Z', '#cf6650'),
      // barrier
      box(6, 150, 20, 104, '#3a4650'), s('M16 168H232', C.white, 17), s('M34 168H52M76 168H94M118 168H136M160 168H178M202 168H220', '#d8262c', 17).replaceAll('round', 'butt'), c(16, 168, 13, '#3a4650'), c(16, 168, 5, '#ffd23f'),
      // suitcase and torn pass
      form('M44 222H164V292H44Z', '#2f7f86', 'M126 210H170V300H116Z'), s('M84 222V208H124V222', '#1c4b56', 6), box(60, 222, 9, 70, '#1c5a62'), box(138, 222, 9, 70, '#1c5a62'),
      at(82, 238, 1.15, p('M-34-17H16L10-9 18-2 8 6 15 17H-34Z', C.white), p('M-34-17H16L13-11H-34Z', '#f7b733'), s('M-26-2H-6M-26 7H-14', '#8a979e', 3.5), { rot: -12 }), at(140, 244, 1.15, p('M-12-17H18V17H-14L-6 6-16-2-8-9Z', C.white), p('M-12-17H18V-11H-9Z', '#f7b733'), s('M2-4V11M7-4V11M12-4V11', C.ink, 2.5), { rot: 16 }),
      // officer and girl
      s('M256 206L214 196 208 142', '#1b2436', 32), at(207, 130, 1.1, K.hand('palm', mid), { rot: -92 }), s('M208 148V142', '#dfe7ea', 27),
      L.officer(300, 158, 1.12, { hat: L.cap(), h: { hair: 'bob', hairC: '#2a1a14', ...mid } }),
      s('M364 194L394 232 388 268', '#1b2436', 30), at(-10, 0, 1, form('M296 300L300 262C304 246 318 238 336 238C354 238 366 246 370 262L376 300Z', '#7a2f8e', 'M342 230H380V300H346Z'), at(336, 208, .66, K.head({ hair: 'bob', hairC: '#7a3f1c' })), s('M312 244L308 300M360 244L364 300', '#ffd23f', 7)),
      at(366, 270, .82, K.hand('open', mid), { flip: true, rot: 4 }), s('M382 264L368 269', '#dfe7ea', 23)] },

  { id: 'law.forced-marriage',
    alt: 'Two weddings side by side. On the sunny left a bride and groom raise joined hands, each with a heart in a speech bubble, while two parents smile behind them. On the grey right a bride has turned her back on an empty flower arch; a police officer stands beside her and a huge sealed document blocks the way.',
    look: 'Left: parents introduced them, and both said yes. Right: she did not agree, and a protection order stands in the way like a shield.',
    draw: () => [box(0, 0, 200, 300, '#ffd35a'), K.rays(100, 150, 18, '#ffe9a0', { opacity: .7, r: 230 }), box(200, 0, 200, 300, '#5f6f8a'), 
      p('M0 250C60 240 140 240 200 250V300H0Z', '#7fb84f'), box(200, 250, 200, 50, '#465470'),
      K.person(30, 262, 132, { dress: 'gown', c: '#c0503a', c2: '#e08a5a', hair: '#8d8a84', skin: C.skin2 }), K.person(170, 262, 138, { dress: 'coat', c: '#3f78ab', hair: '#8d8a84' }),
      K.person(76, 288, 168, { dress: 'gown', c: C.white, c2: '#f7e6ee', hair: '#2a1a14', skin: C.skin2, long: true, arms: [[[9, -76], [17, -88], [14, -110]]] }), K.person(128, 288, 172, { dress: 'suit', c: '#7a2f5a', legs: '#7a2f5a', c2: C.white, hair: '#7a4a2b', arms: [[[-9, -76], [-17, -88], [-15, -108]]] }), dots(range(5, i => [66 + i * 5, 122]), '#e8408a', 6),
      K.bubble(44, 62, 62, 50, [66, 118], C.white), K.bubble(158, 62, 62, 50, [136, 112], C.white), K.repeat([[44, 62], [158, 62]], p('M0 15C-24-2-14-18 0-8C14-18 24-2 0 15Z', '#e0304a')),
      // right: empty arch
      s('M262 262V128A62 62 0 0 1 386 128V262', '#8e9bb0', 7), dots(range(13, i => { const a = Math.PI * (1 + i / 12); return [324 + 62 * Math.cos(a), 128 + 62 * Math.sin(a)]; }), '#c9a0b4', 22), dots(range(12, i => { const a = Math.PI * (1.04 + i / 12); return [324 + 62 * Math.cos(a), 128 + 62 * Math.sin(a)]; }), '#7f9a8a', 11), dots([[262, 150], [386, 150], [262, 178], [386, 178]], '#c9a0b4', 17), 
      K.person(228, 290, 158, { dress: 'coat', c: '#1b2436', c2: '#dfe7ea', legs: '#10161f', skin: C.skin3 }), at(228, 290, 1.58, at(0, -92, .165, L.helmet())),
      K.person(268, 294, 146, { dress: 'gown', c: '#f4f1ea', c2: '#e2dfd8', hair: '#5a2f1c', long: true, flip: true, arms: [[[9, -76], [18, -62], [26, -58]]] }),
      at(338, 212, 1, form('M-42-60H42V62H-42Z', C.white, 'M18-70H50V70H6Z', C.ink, .12), box(-42, -60, 84, 10, '#2f6fd0'), s('M-30-34H30M-30-20H30M-30-6H30M-30 8H6', '#8a979e', 5), L.seal(20, 26, 14), { rot: 4 }), box(197, 0, 6, 300, C.paper)] },

  { id: 'law.extremism',
    alt: 'A faceless grey stranger puts a finger to where his lips would be and holds out a leaflet; above him a big red alarm bell is ringing. A young woman turns away from him and speaks into her phone, and a police car stands ready behind her.',
    look: 'He says “keep it secret”, and that is the alarm bell. Do not take the leaflet: call the local police.',
    draw: () => [box(0, 0, 400, 300, '#c9362c'), p('M190 0H400V300H230Z', '#f4b73c'), K.rays(92, 60, 18, '#e2574a', { opacity: .6, r: 190 }),
      at(94, 50, 1, form('M-34 22C-26 10-28-34 0-34C28-34 26 10 34 22Z', '#ffd23f', 'M8-40H40V30H14Z', '#8a4a00', .4), box(-38, 20, 76, 8, '#d99a1c'), c(0, 33, 8, '#8a4a14'), c(0, -37, 6, '#d99a1c'), s('M-46-20Q-56-4-48 14M-60-28Q-74-4-62 22M46-20Q56-4 48 14M60-28Q74-4 62 22', C.white, 5), { rot: 8 }),
      // stranger: a shape without a face
      form('M10 300C10 244 34 222 92 218C150 222 172 244 174 300Z', '#3f4650', 'M100 210H180V300H112Z', '#000', .35), p('M78 192H106V232H78Z', '#555e69'), form('M61 158C59 118 125 118 123 158L121 180C119 202 104 219 92 219C80 219 65 202 63 180Z', '#6b7683', 'M94 110H130V224H92Z', '#000', .28), p('M56 146C50 104 134 104 128 146Q92 132 56 146Z', '#2b3038'), p('M46 148Q92 126 138 148Q92 142 46 148Z', '#1f2329'),
      s('M34 262L26 290 84 246', '#353b44', 26), at(88, 240, .8, K.hand('fist', { skin: '#7f8a96', dk: '#59626d' }), { rot: -60 }), s('M94 226V196', '#7f8a96', 9), 
      F.arm([[146, 262], [168, 282], [196, 262]], '#2f343c', { w: 26, k: .8, pose: 'grip', skin: '#7f8a96', dk: '#59626d' }), L.paper(222, 238, 34, 44, { rot: 14, lines: 0, col: '#2b3038', art: F.star(0, 0, 11, '#d8262c', 8, .5) }),
      // young woman, turned away, on the phone
      form('M258 300L262 252C268 228 290 214 318 214C348 216 366 234 370 258L376 300Z', '#1f7f8c', 'M258 220H300V300H258Z'), at(314, 166, .94, K.profile(dark), S.sideHair.short('#1d1715'), c(-40, -8, 18, '#1d1715'), c(-30, -36, 18, '#1d1715')), 
      F.arm([[288, 246], [276, 280], [304, 222]], '#1a6c78', { w: 27, k: .01 }), box(296, 146, 13, 44, '#10161f'), at(302, 204, .8, K.hand('grip', dark), { rot: -88 }), 
      s('M352 190Q362 182 372 190M352 178Q364 168 378 178', C.white, 4), L.policeCar(334, 92, .68), box(268, 92, 132, 7, '#8a5a14')] },

  { id: 'law.income-tax',
    alt: 'Seven copper pipes run down a teal wall into one tank of gold coins. Each starts at a different source: a briefcase, a set of tools, a company car, a walking stick with grey glasses, a house to let, a piggy bank and a pie of shares. A small red tap on every pipe drips one coin.',
    look: 'Seven ways money flows in: wages, self-employed profits, benefits, pensions, property, savings, dividends. Each pipe has a little tax tap.',
    draw: () => { const x = range(7, i => 32 + i * 56); return [box(0, 0, 400, 300, '#1f6f74'), s('M0 78H400M0 150H400M60 0V78M180 0V78M300 0V78M0 78M120 78V150M240 78V150M360 78V150', '#267d82', 3), 
      s(x.map(a => `M${a} 76V226`).join(''), '#8a4a22', 19).replaceAll('round', 'butt'), s(x.map(a => `M${a - 2} 76V226`).join(''), '#d98a4a', 12).replaceAll('round', 'butt'), s(x.map(a => `M${a - 5} 76V226`).join(''), '#f7c08a', 3).replaceAll('round', 'butt'),
      K.repeat(x.map(a => [a, 0]), [p('M-22 60H22L13 82H-13Z', '#b5642f'), box(-14, 114, 28, 9, '#b5642f'), box(-14, 172, 28, 9, '#b5642f'), s('M4 146H20V160', '#d8262c', 8), s('M14 134V146M6 133H22', '#d8262c', 5), e(20, 174, 7, 7, C.goldDk), e(19, 173, 6, 6, C.goldLt)]),
      K.repeat(x.map(a => [a, 0]), dots([[-1, 96], [-1, 106]], C.goldLt, 9)),
      // sources
      at(x[0], 56, 1, form('M-20-26H20V0H-20Z', '#7a4327', 'M8-30H24V4H4Z'), s('M-7-27V-34H7V-27', '#4e2917', 3.5), box(-4, -16, 8, 7, C.goldLt)), at(x[1], 56, 1, s('M-14 0L12-30', '#c9d3d8', 6), p('M8-40L22-34 16-22 8-28Z', '#c9d3d8'), s('M14 0L-8-24', '#e0b04a', 6), p('M-20-30L-8-36-2-22-12-18Z', '#59626b')), 
      L.car(x[2], 58, .27, '#e8584a'), at(x[3], 56, 1, F.cane(12, 2, 34, 0, '#e8dcc0'), s('M12-32q0-10-9-8', '#e8dcc0', 5), c(-14, -10, 7, 'none', 'stroke="#fff" stroke-width="3"'), c(2, -10, 7, 'none', 'stroke="#fff" stroke-width="3"')),
      K.house(x[4] - 17, 58, 34, 28, '#f7e3ae', '#d8433a'), L.piggy(x[5], 58, .27, '#f3a0b8'), at(x[6], 38, 1, c(0, 0, 18, '#f7e3ae'), p('M0 0V-18A18 18 0 0 1 16 9Z', '#e8703a'), p('M0 0L16 9A18 18 0 0 1-14 12Z', '#7fc46a')),
      // tank
      form('M10 222H390V290Q390 296 384 296H16Q10 296 10 290Z', '#8fc4c4', 'M280 210H400V300H250Z', '#0a2f33', .25), box(18, 222, 364, 24, '#5fa3a4'), K.hoard([...range(12, i => [34 + i * 30, 292, 2 + (i * 5 % 3 > 0)])], 32, 7), s('M10 222V290Q10 296 16 296H384Q390 296 390 290V222', C.white, 4, 'opacity=".7"')]; } },

  { id: 'law.tax-spending',
    alt: 'A child with a satchel walks along a road paved with gold coins towards a school. A police officer stands on one side of the road and a soldier on the other.',
    look: 'Your walk to school on tax money: the road, the school, the police and the soldier are all paid from it.',
    draw: () => [K.sky('#4fb4e0', '#c9ecf2', { steps: 3, to: 150 }), K.cloud(70, 44, .7, C.white), K.cloud(338, 56, .6, C.white), p('M0 142C100 130 300 130 400 142V300H0Z', '#6fb84f'), p('M0 220C100 206 300 206 400 220V300H0Z', '#5aa344'),
      p('M182 140H218L330 300H70Z', '#b5731f'), clip('M182 140H218L330 300H70Z', range(9, r => { const y = 146 + r * r * 1.9 + r * 4, w = 7 + r * 3.4, n = 5; return K.repeat(range(n, i => [200 + (i - 2) * w * 1.62, y, w / 20]), [e(0, 2, 17, 9, '#8a5210'), e(0, 0, 17, 8, C.goldLt), e(0, 0, 10, 4.500, C.gold)]); })),
      form('M124 60H276V142H124Z', '#c8553d', 'M216 50H290V150H216Z'), p('M116 62L200 18 284 62Z', '#7a2f28'), box(190, -4, 20, 34, '#e8dcc0'), p('M186-2L200-16 214-2Z', '#7a2f28'), c(200, 42, 11, C.white), s('M200 42V35M200 42H205', C.ink, 2.5), K.repeat([[136, 78], [164, 78], [220, 78], [248, 78]], [box(0, 0, 18, 26, C.white), box(3, 3, 12, 20, '#8fd0e4')]), p(K.arch(188, 102, 24, 40), '#3a2018'),
      // police, soldier
      K.person(60, 276, 178, { dress: 'coat', c: '#1b2436', c2: '#dfe7ea', legs: '#10161f', arms: [[[-9, -76], [-15, -58], [-13, -40]], [[9, -76], [15, -58], [13, -40]]] }), at(60, 276, 1.78, at(0, -92, .165, L.helmet())),
      K.person(342, 276, 178, { dress: 'coat', c: '#6b7a45', c2: '#4f5c33', legs: '#5c6a3c', skin: C.skin3, arms: [[[-9, -76], [-15, -58], [-13, -40]], [[9, -76], [15, -58], [13, -40]]] }), dots([[332, 160], [352, 176], [336, 200], [356, 216], [334, 242], [350, 140], [328, 186]], '#46532c', 9), at(342, 276, 1.78, p('M-9-95C-10-108 8-108 9-97L13-94Q0-98-9-95Z', '#7a1f2a')), box(326, 187, 32, 6, '#3a3020'),
      // child from behind
      K.person(200, 292, 132, { dress: 'tunic', c: '#e0453a', c2: '#e0453a', legs: '#2b3a52', back: true, hair: '#4a2a1c', arms: [[[-9, -76], [-17, -60], [-15, -44]], [[9, -76], [17, -60], [15, -44]]] }), form('M182 194H218V242Q218 248 212 248H188Q182 248 182 242Z', '#2f6fd0', 'M206 180H224V252H204Z'), box(188, 218, 24, 18, '#1f4f9a'), c(200, 214, 3, C.goldLt)] },

  { id: 'law.paye',
    alt: 'Two round cakes seen from above. On the left, on mint green, a hand in a business suit has already pulled a slice out of the cake as it reaches the worker’s waiting hands. On the right, on pink, a hand in a checked sleeve cuts a slice from a whole cake. A blue box with a gold crown and a slot waits for both slices.',
    look: 'PAYE: the boss takes the tax slice before the cake reaches you. Self-employed: you cut the slice yourself. HMRC gets both.',
    draw: () => { const cake = (x, y, cut) => at(x, y, 1, e(4, 6, 76, 76, C.ink, 'opacity=".15"'), c(0, 0, 76, C.white), clip(cut ? 'M0 0L-28 90H-100V-100H100V90H28Z' : 'M-90-90H90V90H-90Z', c(0, 0, 66, '#a85a2c'), c(0, 0, 62, '#fff4e2'), dots(range(16, i => [54 * Math.sin(i * Math.PI / 8 + .2), -54 * Math.cos(i * Math.PI / 8 + .2)]), '#f7a0b8', 13), dots(range(8, i => [30 * Math.sin(i * Math.PI / 4 + .39), -30 * Math.cos(i * Math.PI / 4 + .39)]), '#d8262c', 11)));
      const slice = (x, y, rot = 0) => at(x, y, 1, form('M0-34L-23 28Q0 38 23 28Z', '#fff4e2', 'M0-34L23 28 30 40H4Z', '#8a3a0a', .16), s('M-23 28Q0 38 23 28', '#a85a2c', 5), dots([[-12, 20], [0, 23], [12, 20]], '#f7a0b8', 11), c(0, 0, 5.5, '#d8262c'), { rot });
      return [box(0, 0, 200, 300, '#7fd0b0'), range(4, i => box(i * 50, 0, 25, 300, '#8fdabb')), box(200, 0, 200, 300, '#f08aa8'), range(4, i => box(200 + i * 50, 0, 25, 300, '#f59cb6')),
      cake(98, 104, true), 
      F.arm([[-20, 60], [14, 90]], '#e0a83a', { w: 32, k: .95, pose: 'open', cuff: C.white, turn: -14 }), 
      F.arm([[-20, 232], [40, 226], [66, 214]], '#2b3350', { w: 36, k: 1, pose: 'grip', cuff: C.white }), slice(104, 214, -20),
      cake(302, 104, false), s('M302 104L278 166M302 104L326 166', '#8a4a22', 3.5), 
      at(330, 172, 1, form('M-6-78H6V4H-6Z', '#dfe9ee', 'M1-90H10V10H1Z', '#7f97a5', .6), box(-7, 2, 14, 32, C.ink), { rot: 22 }), F.arm([[420, 244], [372, 230], [342, 210]], '#d8433a', { w: 36, k: 1, pose: 'fist', ...mid }), s('M382 214L372 244M398 220L388 250M360 224L416 240', '#ffd97a', 3),
      // the box
      form('M146 252H254V300H146Z', '#1f3f7a', 'M218 240H260V300H212Z'), form('M136 238H264V256H136Z', '#2f5fae', 'M222 230H270V260H222Z'), box(172, 243, 56, 7, C.ink), K.crown('small', 200, 290, 36), box(197, 0, 6, 236, C.paper)]; } },

  { id: 'law.national-insurance',
    alt: 'Two china pigs with coin slots stand nose to nose, and a gold coin drops towards each. The purple one has a white bun of hair, glasses, a shawl and a walking stick; the turquoise one has a bandaged head, a thermometer in its mouth and a hot-water bottle.',
    look: 'One pig for when you are old (the state pension), one for when you are ill (the NHS). National Insurance feeds both.',
    draw: () => [box(0, 0, 200, 300, '#f7c04a'), box(200, 0, 200, 300, '#f2795e'), K.rays(100, 150, 14, '#fbd37a', { opacity: .7, r: 200 }), box(200, 0, 200, 300, '#f2795e'), clip('M200 0H400V300H200Z', K.rays(300, 150, 14, '#f7957c', { opacity: .7, r: 240 })), box(0, 262, 400, 38, '#6b2f3a'), box(0, 256, 400, 9, '#94475a'),
      K.repeat([[94, 44], [306, 44]], [e(4, 2, 19, 26, C.goldDk), e(0, 0, 19, 26, C.goldLt), e(0, 0, 12, 18, C.gold), s('M-24-34V-52M0-38V-58M24-34V-52', C.white, 5)]),
      L.piggy(94, 258, 1.08, '#a77fd0', { over: [c(24, -128, 15, C.white), p('M2-108C10-128 50-126 64-94C50-106 30-108 2-108Z', C.white), c(54, -76, 11, 'none', 'stroke="#1d2f38" stroke-width="3.500"'), s('M43-78L26-88M65-76L74-78', C.ink, 3.5), p('M-60-96C-40-120 0-118 26-100L4-40C-20-50-48-60-76-60Z', '#e8408a'), s('M-60-60l-2 10M-44-56l-2 10M-28-52l-2 10M-12-47l-2 10M4-41l-2 10', '#e8408a', 4), dots([[-44, -84], [-22, -92], [2, -92], [-30, -70], [-8, -72], [8, -78]], '#ffd23f', 7)] }), s('M186 258V176q0-16-13-14', '#5a2f1a', 8),
      L.piggy(306, 258, 1.08, '#4fc0c0', { flip: true, eye: 'down', over: [p('M8-114L26-126 74-88 68-78Z', C.white), s('M16-112L66-80M30-120L70-86', '#d3dde0', 2.5), p('M34-104L62-126 64-92Z', C.white), s('M70-48L104-62', C.white, 8), s('M70-48L84-54', '#d8262c', 4), c(106, -63, 5, C.white), form('M-54-78H-14Q-8-78-8-70V-24Q-8-18-14-18H-54Q-60-18-60-24V-70Q-60-78-54-78Z', '#d8262c', 'M-26-90H0V-10H-30Z'), box(-42, -88, 16, 12, '#8a1a20'), s('M-48-66V-30M-38-66V-30M-28-66V-30M-18-66V-30', '#f08078', 3)] })] },

  { id: 'law.driving-test',
    alt: 'A little red car sets off along a road through three tall gates in a row. The first gate carries a card with a photo, the second a computer screen, the third a clipboard with a pen. Beyond the last gate the sun rises over open road.',
    look: 'Three gates in order: the provisional card, the theory test on a screen, the practical test with an examiner. Then the open road.',
    draw: () => [K.sky('#7a4fb0', '#ff9f6a', { steps: 5, to: 230 }), c(386, 214, 64, '#ffe28a'), K.rays(386, 214, 26, '#ffe28a', { opacity: .4 }), p('M0 214C120 196 300 208 400 214V300H0Z', '#4a2f6e'), box(0, 238, 400, 62, '#33313f'), s('M8 272H400', '#ffe9a0', 5, 'stroke-dasharray="22 18"'),
      [[72, '#2fa36b'], [198, '#2f7fd0'], [324, '#e0453a']].map(([x, col]) => form(`M${x - 52} 252V128H${x + 52}V252H${x + 34}V146H${x - 34}V252Z`, col, `M${x + 30} 120H${x + 60}V260H${x + 30}Z`) + s(`M${x - 30} 128V104M${x + 30} 128V104`, C.ink, 6)),
      L.licence(72, 74, 1.12, '#a9e0b4'),
      form('M146 34H250V104H146Z', '#1b2026', 'M220 20H260V110H220Z', '#000', .4), box(153, 41, 90, 56, '#bfe8ff'), p('M198 48L222 88H174Z', '#d8262c'), p('M198 58L213 83H183Z', C.white), s('M198 66V74', C.ink, 4), c(198, 79.500, 2.200, C.ink), 
      form('M286 32H362V110H286Z', '#a8623a', 'M338 20H370V116H338Z'), box(293, 40, 62, 64, C.white), box(308, 26, 32, 14, '#aab4ba'), s('M300 54l4 5 8-10M300 72l4 5 8-10M300 90l4 5 8-10', '#2fa36b', 4), s('M320 55H348M320 73H348M320 91H340', '#8a979e', 4), at(358, 90, 1, s('M0 0L22-40', '#2f6fd0', 7), p('M0 0L-4 9 5 4Z', C.ink)),
      L.car(74, 282, .74, '#e0302c', { people: c(-16, -53, 7, C.skin) + c(14, -53, 7, C.skin3) }), s('M-6 236H4M-8 250H0', C.white, 4)] },

  { id: 'law.r-plate',
    alt: 'The back of a small white car fills a ring of twelve calendar pages coloured like the seasons. On its boot is a big square white plate with an orange-red letter R, and a green shamrock sits on its roof.',
    look: 'The shamrock says Northern Ireland, the R plate says restricted driver. Once round the ring of twelve months, and off it comes.',
    draw: () => [box(0, 0, 400, 300, '#1f7a4a'), e(200, 150, 194, 146, '#3b4650'), e(200, 150, 130, 86, '#2f9a5c'), 
      K.repeat(range(12, i => { const a = (i * 30 - 75) * Math.PI / 180; return [200 + 163 * Math.cos(a), 150 + 117 * Math.sin(a)]; }), [box(-22, -17, 44, 38, C.white), box(-22, -21, 44, 11, C.ink)]),
      range(12, i => { const a = (i * 30 - 75) * Math.PI / 180, x = 200 + 163 * Math.cos(a), y = 150 + 117 * Math.sin(a), q = ['#7fb7e0', '#6fc46a', '#ffc83a', '#e8703a'][Math.floor(((i + 1) % 12) / 3)]; return c(x, y + 5, 11.500, q); }),
      e(200, 236, 84, 12, '#17603a'), L.carBack(200, 236, 1.36, '#f4f1e6', { window: '#7fb7cc', plate: at(0, 4, 1, form('M-36-34H36V34H-36Z', C.white, 'M22-40H40V40H16Z', C.ink, .08), s('M-36-34H36V34H-36Z', '#c9c2b2', 1.5), p('M-20 27V-27H4C28-27 28 6 8 8L24 27H9L-5 9H-7V27ZM-7-16V-2H2C12-2 12-16 2-16Z', '#f04a14', 'fill-rule="evenodd"')) }), F.shamrock(200, 72, 20, { leaf: '#5fd070', stem: [.05, .9] })] },

  { id: 'law.foreign-licence',
    alt: 'Two licence cards on wheels. On the blue left, a card with a ring of gold stars rolls along an endless road under the flags of Iceland, Liechtenstein and Norway. On the orange right, a card with a globe has stopped at a barrier beneath a calendar with twelve squares, eleven of them crossed out, and a hand holds out a pink card with a crown.',
    look: 'A European card just keeps rolling. Any other card gets twelve months, then you need the UK one.',
    draw: () => { const wheels = k => [c(-28, 38, 13, '#181d24'), c(28, 38, 13, '#181d24'), c(-28, 38, 5, '#c9d3d8'), c(28, 38, 5, '#c9d3d8')];
      return [box(0, 0, 200, 300, '#3f9ad8'), K.cloud(150, 92, .5, C.white), p('M0 170Q100 150 200 170V300H0Z', '#5fb35a'), p('M96 162H104L176 300H-20Z', '#3a434c'), s('M100 172V178M99 188V198M97 210V224', C.white, 4), 
        s('M0 12Q100 40 200 12', C.white, 3), at(20, 24, .46, box(0, 0, 100, 66, '#1f4fa8'), box(28, 0, 18, 66, C.white), box(0, 24, 100, 18, C.white), box(33, 0, 8, 66, '#d8262c'), box(0, 29, 100, 8, '#d8262c')), at(77, 30, .46, box(0, 0, 100, 33, '#1f3f8f'), box(0, 33, 100, 33, '#c8202c'), K.crown('coronet', 26, 25, 30)), at(134, 24, .46, box(0, 0, 100, 66, '#c8202c'), box(28, 0, 18, 66, C.white), box(0, 24, 100, 18, C.white), box(33, 0, 8, 66, '#1f3f8f'), box(0, 29, 100, 8, '#1f3f8f')),
        at(98, 208, 1.42, wheels(), L.licence(0, 0, 1, '#cfe4fb'), c(24, 0, 23, '#1f4fa8'), L.twelveStars(24, 0, 16, 4.500), { rot: -4 }), s('M8 190H-10M12 206H-6M8 222H-4', C.white, 5), s('M18 190H28M18 206H26', C.white, 0.1),
        box(200, 0, 200, 300, '#f08a3c'), box(200, 262, 200, 38, '#3a434c'), 
        form('M222 26H338V136H222Z', C.white, 'M300 10H350V140H296Z', C.ink, .1), box(222, 22, 116, 18, '#c8302c'), s('M242 14V30M280 14V30M318 14V30', C.ink, 5), range(12, i => box(231 + i % 4 * 25.500, 47 + Math.floor(i / 4) * 28, 22, 24, i === 11 ? '#ffd23f' : '#d3dde0')), s(range(11, i => { const x = 236 + i % 4 * 25.500, y = 53 + Math.floor(i / 4) * 28; return `M${x} ${y}l12 12M${x + 12} ${y}l-12 12`; }).join(''), '#c8302c', 3),
        at(262, 216, 1.12, wheels(), L.licence(0, 0, 1, '#f7e3ae', { skin: C.skin3, hair: '#1d1715' }), c(24, 0, 22, '#7fcbe0'), p('M10-12C18-22 32-20 36-12C30-4 26-8 22 0C14 0 10-4 10-12ZM22 6C30 2 38 6 38 12C32 20 26 22 22 14Z', '#5fae5a'), { rot: 2 }),
        s('M330 262V206', '#59626b', 9), s('M334 210V148', C.white, 11), s('M334 210V200M334 182V172M334 158V150', '#c8302c', 11).replaceAll('round', 'butt'), F.arm([[420, 250], [388, 214], [372, 184]], '#2f3f6b', { w: 28, k: .8, pose: 'grip' }), L.licence(368, 150, .66, '#f7b0c8', { rot: -10, art: K.crown('small', 24, -4, 24) }), box(197, 0, 6, 300, C.paper)]; } },

  { id: 'law.tax-insurance',
    alt: 'An enormous wooden filing cabinet towers up on the left. Its open drawer is packed with cards, and each card shows a car of a different colour; a hand drops a coin in. On the right a tow truck’s hook lifts a sulky purple car into the air.',
    look: 'Every car has its card in the DVLA drawer, with tax paid each year. No insurance? The hook takes the car away.',
    draw: () => [K.sky('#f7dc9a', '#f2b98a', { steps: 3, to: 250 }), box(0, 252, 400, 48, '#59606b'), s('M200 276H400', '#ffe9a0', 4, 'stroke-dasharray="18 14"'),
      form('M0 0H176V278H0Z', '#8a4d2c', 'M146 0H180V280H146Z'), K.repeat([[88, 8], [88, 216]], [box(-80, 0, 150, 54, '#a8623a'), box(-20, 14, 32, 14, '#f7ebc8'), s('M-12 40H4', C.goldLt, 7)]), box(6, 74, 154, 130, '#4e2917'),
      // cards
      K.repeat([[18, 74], [30, 88], [42, 102]], [form('M0 0H112V80H0Z', '#f7ebc8', 'M80-4H116V84H76Z', C.ink, .08), s('M0 0H112', '#d9c48a', 3), s('M8 12H40', '#b9a878', 4)]), L.car(82, 120, .42, '#2f7fd0'), L.car(98, 134, .0001, '#2f9a5c'), at(0, 0, 1, L.car(98, 162, .55, '#2f9a5c')),
      form('M-6 170H182V246H-6Z', '#c07a44', 'M146 160H190V250H146Z'), s('M4 178H172V238H4Z', '#8a4d2c', 3), box(58, 188, 60, 22, '#f7ebc8'), L.car(88, 207, .22, '#1d2f38'), s('M74 226H102', C.goldLt, 9),
      F.arm([[196, -20], [176, 20], [160, 44]], '#2f7f86', { w: 28, k: .8, pose: 'grip', cuff: C.white }), e(148, 72, 12, 13, C.goldDk), e(146, 71, 11, 12, C.goldLt),
      // tow truck and hook
      s('M392 240L392 60 290 34', '#e0302c', 14), s('M392 120L330 45', '#e0302c', 8), s('M290 36V82', C.ink, 4), s('M290 82q12 6 6 16q-8 8-14-2', '#c9d3d8', 6), form('M364 214H420V262H364Z', '#e0302c', 'M364 246H420V264H364Z'), c(384, 266, 17, '#181d24'), c(384, 266, 7, '#c9d3d8'),
      s('M290 98L252 126M290 98L322 156', C.ink, 3.5), L.car(280, 192, .92, '#7a4a9a', { rot: 26 }), s('M236 214l-6 14M262 232l-4 16M300 246l2 16', C.white, 4)] },

  { id: 'law.mot',
    alt: 'An orange car stands on a workshop lift with three birthday candles burning on its roof. A mechanic in blue overalls shines a torch underneath and holds a spanner. In the corner waits a small green car with a shamrock and four candles.',
    look: 'Three candles on the roof: from its third birthday the car needs a check-up every year. In Northern Ireland, four candles.',
    draw: () => [box(0, 0, 400, 300, '#4f7f9a'), range(4, i => box(0, 30 + i * 56, 400, 4, '#5f8fa8')), box(0, 256, 400, 44, '#37454f'), box(0, 250, 400, 8, '#ffc83a'), s(range(14, i => `M${i * 30} 250l-8 8`).join(''), C.ink, 7), c(150, 92, 118, '#ffe28a', 'opacity=".22"'),
      box(54, 156, 200, 12, '#d8262c'), box(142, 166, 24, 96, '#9aa6ad'), box(154, 166, 12, 96, '#6b7884'), box(114, 254, 80, 12, '#2b343c'),
      L.car(152, 157, 1.36, '#f08a24'), F.candles([[118, 64], [146, 63], [174, 64]], 30, 9, C.white),
      // mechanic
      p('M236 186L170 160 190 150Z', '#fff3b8', 'opacity=".7"'), F.bust(304, 178, 1, { c: '#2458b8', front: [p('M-20-2L0 24 20-2 26 8 6 34-6 34-26 8Z', '#1c4590'), s('M0 34V170', '#1c4590', 3), box(20, 52, 26, 24, '#1c4590')], h: { hair: 'short', hairC: '#1d1715', ...mid } }), p('M270 106C268 66 340 66 338 106Q304 92 270 106Z', '#d8262c'), p('M268 108Q300 90 306 104L262 114Q256 110 268 108Z', '#a81c20'),
      F.arm([[256, 216], [238, 250], [232, 206]], '#1f4c9e', { w: 27, k: .01 }), at(230, 192, 1, form('M-7 14V-10H-12V-24H12V-10H7V14Z', C.ink, 'M2-30H20V20H2Z'), box(-12, -26, 24, 5, '#ffe28a'), { rot: -50 }), at(234, 204, .82, K.hand('grip', mid), { rot: -110 }),
      F.arm([[350, 218], [372, 252], [354, 210]], '#1a4088', { w: 27, k: .01 }), at(352, 156, 1, s('M0 44V0', '#c9d3d8', 10), p('M-14-20L-5-24V-10H5V-24L14-20Q18 0 5 6H-5Q-18 0-14-20Z', '#c9d3d8')), at(354, 206, .82, K.hand('grip', mid), { rot: -86 }),
      // the Northern Ireland car
      L.car(66, 292, .62, '#2f9a5c', { over: G.shamrock(24, -22, 14, '#d8f5b0') }), F.candles([[46, 250], [56, 249], [66, 249], [76, 250]], 13, 5, C.white)] },

  { id: 'law.seat-belts',
    alt: 'A driver looks through a windscreen with a huge red seat belt across his chest, and a phone lies shut in the open glovebox. Beside the car ride two motorcyclists: one in a shiny yellow crash helmet, the other a bearded Sikh man in an orange turban.',
    look: 'Click the belt, buckle the helmet, bury the phone in the glovebox. The turban is the one exception to the helmet rule.',
    draw: () => [box(0, 0, 400, 300, '#3a4a78'), box(0, 0, 214, 300, '#8fd4e8'), box(214, 0, 186, 300, '#f2764a'), clip('M214 0H400V300H214Z', K.rays(306, 200, 16, '#f78f62', { opacity: .7, r: 230 })), box(200, 0, 14, 300, '#24304a'), 
      // driver
      p('M34 96C34 60 176 60 176 96V240H34Z', '#59606b'), F.bust(104, 160, 1.12, { c: '#f4efe0', h: { hair: 'short', hairC: '#6b4027' } }), 
      form('M172 118L206 136V148L100 270H62Z', '#d8262c', 'M190 126L210 136V150L100 280H84Z'), s('M178 128L74 262M196 138L92 264', '#f0685a', 2.5), 
      box(0, 256, 206, 44, '#2b2f3a'), box(0, 250, 206, 8, '#454b5a'), form('M66 246H102V278H66Z', '#c9d3d8', 'M88 240H106V280H88Z'), box(72, 252, 24, 13, '#d8262c'),
      // glovebox
      p('M118 262H196V296H118Z', '#0c0f14'), at(154, 284, 1, box(-19, -11, 38, 21, '#e8edf0'), box(-16, -8, 32, 15, '#3fa0dc'), { rot: -6 }), p('M112 290H202V300H112Z', '#454b5a'), c(157, 295, 3, C.goldLt),
      // riders
      [[262, 0], [350, 1]].map(([x, sikh]) => [F.bust(x, 172, .8, { c: sikh ? '#2b3a52' : '#1b2026', dark: '#000', front: s('M0 0V160', sikh ? '#c9d3d8' : '#ffd23f', 4), h: sikh ? { hair: 'none', beard: 'full', beardC: '#2a1a14', ...mid } : { hair: 'none' } }),
        sikh ? at(x, 125.600, .8, form('M-38-4C-54-44-30-80 2-80C36-80 54-42 38-4C30-22 12-30 0-38C-12-30-30-22-38-4Z', '#ff9f1c', 'M8-90H60V10H20Z', '#8a3a00', .35), s('M-38-22Q-14-34 0-46M-36-40Q-10-46 0-56M-24-62Q-6-60 4-68M38-22Q14-34 0-46M36-40Q14-50 0-56', '#c86a0a', 3.5)) : at(x, 125.600, .8, form('M-44 20C-58-30-40-68 0-68C40-68 58-30 44 20C40 46 24 56 0 56C-24 56-40 46-44 20Z', '#ffd23f', 'M8-80H70V70H16Z', '#8a5a00', .4), p('M-34-24Q0-38 34-24L32 8Q0 18-32 8Z', '#1b2436'), p('M-34-24Q-20-30-10-31L-20 11-32 8Z', '#7fb7e0'), s('M-16 32H16M-12 42H12', '#a87a10', 4)),
        p(`M${x - 40} 300L${x - 26} 244H${x + 26}L${x + 40} 300Z`, sikh ? '#1f7f8c' : '#7a2f8e'), s(`M${x - 40} 236L${x - 22} 246H${x + 22}L${x + 40} 236`, '#c9d3d8', 7), c(x, 262, 16, '#c9d3d8'), c(x, 262, 12, '#fff6c8'), c(x - 38, 236, 9, '#10161f'), c(x + 38, 236, 9, '#10161f')])] },

  { id: 'law.speed-limits',
    alt: 'Three strips of road, one above the other. On the lowest strip a car passes three houses. On the middle one it runs past six trees. On the top one, with a barrier down the middle, it streaks past seven tall lamp posts.',
    look: 'Count in tens: three houses, 30 in town. Six trees, 60 out in the country. Seven lamps along the barrier, 70 on the motorway.',
    draw: () => [box(0, 0, 400, 100, '#2f4f8f'), box(0, 100, 400, 100, '#ffd45a'), box(0, 200, 400, 100, '#f59a8a'), 
      // 70: seven lamps, central barrier
      box(0, 64, 400, 36, '#1b2640'), K.repeat(range(7, i => [32 + i * 56, 72]), [s('M0 0V-54H-16M0-54H16', '#c9d3d8', 4), e(-18, -51, 9, 4.500, '#fff3b8'), e(18, -51, 9, 4.500, '#fff3b8')]), box(0, 62, 400, 6, '#dfe7ea'), box(0, 71, 400, 3, '#8a979e'), 
      L.car(290, 98, .5, '#ffd23f'), s('M230 74H120M234 84H60M232 94H140', C.white, 4.5),
      // 60: six trees
      p('M0 160Q100 138 200 156T400 146V200H0Z', '#8fc45a'), K.repeat(range(6, i => [36 + i * 65.500, 172]), [box(-4, -20, 8, 20, '#7a4a2b'), form('M0-62C-26-62-26-18 0-16C26-18 26-62 0-62Z', '#2f7f4a', 'M4-70H30V0H4Z')]), box(0, 170, 400, 30, '#59606b'), s('M4 186H400', C.white, 2.5, 'stroke-dasharray="12 10"'), L.car(200, 197, .5, '#e0302c'), s('M142 176H92M144 186H70', C.white, 4.5),
      // 30: three houses
      K.repeat([[60, 0], [184, 0], [308, 0]], [form('M0 272V232H72V272Z', '#fff4e2', 'M48 220H80V280H44Z'), p('M-6 233L36 206 78 233Z', '#a8323a'), box(54, 208, 9, 18, '#7a4a2b'), box(8, 240, 16, 14, '#4fa8c8'), box(48, 240, 16, 14, '#4fa8c8'), box(30, 246, 13, 26, '#2f7f86')]), box(0, 270, 400, 30, '#59606b'), s('M4 286H400', C.white, 2.5, 'stroke-dasharray="12 10"'), L.car(104, 297, .5, '#2f7fd0'), s('M50 288H36', C.white, 4.5),
      box(0, 98, 400, 5, C.paper), box(0, 198, 400, 5, C.paper)] },

  { id: 'law.drink-drive',
    alt: 'A giant glass of beer stands in front, with a set of car keys sunk to the bottom of it. Behind it two cars have bumped nose to nose on a night road, and the two drivers have stopped to swap papers.',
    look: 'Keys in the beer: no driving over the limit. After a bump, stop and swap your details.',
    draw: () => [K.sky('#1a1f4a', '#46408a', { steps: 4, to: 190 }), dots([[180, 30], [250, 20], [310, 48], [370, 24], [220, 70], [340, 90], [30, 24]], C.white, 4), c(350, 46, 17, '#fff3c4'), box(0, 184, 400, 116, '#2b2f40'), s('M150 270H400', '#ffe9a0', 5, 'stroke-dasharray="24 18"'),
      p('M262 184L228 160V200ZM290 184L324 160V200Z', '#ffe9a0', 'opacity=".5"'), L.car(196, 226, .88, '#e0453a'), L.car(354, 226, .88, '#3fb0a8', { flip: true }), F.star(275, 192, 17, '#ffd23f', 9, .45), 
      K.person(246, 280, 116, { dress: 'coat', c: '#f2a83a', c2: C.white, hair: '#2a1a14', skin: C.skin3, arms: [[[9, -76], [18, -62], [30, -66]]] }), K.person(322, 280, 118, { dress: 'coat', c: '#c86ab0', c2: C.white, hair: '#c9762e', flip: true, long: true, arms: [[[9, -76], [18, -62], [30, -60]]] }), L.paper(280, 198, 22, 27, { lines: 3, rot: -10 }), L.paper(290, 214, 22, 27, { lines: 3, rot: 12, col: '#ffe9a0' }),
      // the pint
      e(86, 288, 74, 9, '#14172a'), form('M28 62H146L132 284H42Z', '#f2a01c', 'M108 50H150V290H96Z', '#7a2f00', .35), dots([[52, 130], [70, 170], [58, 210], [112, 140], [96, 110], [118, 190], [78, 120], [64, 250], [112, 236]], '#ffdf8a', 7),
      at(88, 196, 1.15, c(0, 0, 15, 'none', 'stroke="#dfe7ea" stroke-width="5"'), form('M-4 12H16V34Q16 40 6 40Q-4 40-4 34Z', C.ink, 'M8 8H20V44H8Z', '#000', .4), s('M6 38V62M6 54H14M6 60H13', '#e8edf0', 6), at(-8, 12, 1, s('M0 0V34M0 26H-8M0 32H-8', '#e8edf0', 6), { rot: 30 })), 
      p('M22 66C6 40 30 20 48 30C58 8 92 10 98 28C116 14 146 24 142 44C162 58 150 84 134 76C130 100 112 96 110 80C96 88 84 82 80 76C66 92 48 88 46 78C34 84 24 76 22 66Z', '#fff6e0'), s('M40 100L48 262', C.white, 7, 'opacity=".55"'), s('M26 60L42 284H132L148 60', C.white, 4, 'opacity=".6"')] },
];
