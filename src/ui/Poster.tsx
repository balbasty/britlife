import type { ChapterId } from '../lib/types';

export type Scene = ChapterId | 'viaduct' | 'welcome';
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function Lighthouse() {
  return <>
    <path class="p-far" d="M0 150 60 128 130 142 200 126 280 146 400 130V240H0Z" />
    <path class="p-sea" d="M0 158h400v82H0Z" />
    <path class="p-glow" d="M282 66 0 20v64ZM300 66l100-22v44Z" />
    <path class="p-foam" d="M20 178h70M130 192h90M40 208h60M8 226h90" />
    <path class="p-near" d="M190 240c10-26 42-34 64-52 26-8 60-10 90 4 24 10 40 14 56 16v32Z" />
    <path class="p-paper" d="M278 82h26l8 108h-42Z" />
    <path class="p-red" d="M276.300 104h29.400l1.800 24h-33ZM272.700 152h36.600l1.800 24h-40.200Z" />
    <path class="p-ink" d="M274 78h34v5h-34ZM281 58h20v20h-20ZM278 58l13-13 13 13Z" />
    <path class="p-sun" d="M285 62h12v12h-12Z" />
    <path class="p-mid" d="M196 240c30-24 70-30 110-34 40 0 70 10 94 14v20Z" />
  </>;
}
function Islands() {
  return <>
    <path class="p-far" d="M0 138 48 112 86 126 132 96 176 128 230 116 268 134 330 104 400 136V160H0Z" />
    <path class="p-sea" d="M0 152h400v88H0Z" />
    <path class="p-mid" d="M250 152c20-24 60-36 90-34 26 4 46 14 60 18v30c-50 4-110 2-150-14Z" />
    <path class="p-paper" d="M262 153c40 12 90 14 138 11v10c-56 4-108 0-138-21Z" />
    <path class="p-foam" d="M24 170h60M110 182h110M50 196h70M250 194h90M180 212h120M20 226h90" />
    <path class="p-paper" d="M150 172V96l46 66ZM144 172v-62l-32 54Z" />
    <path class="p-red" d="M100 170h102c-6 14-14 20-24 20h-54c-12 0-20-8-24-20Z" />
    <path class="p-near" d="M0 240v-26c40-10 80 0 110 14 10 4 16 8 18 12Z" />
  </>;
}
function Stones() {
  const post = (x: number, h: number, w = 20) => <path class="p-ink" d={`M${x} ${188 - h}h${w}l3 ${h}h-${w + 6}Z`} />;
  return <>
    <path class="p-far" d="M0 142c60-26 110-24 170-8s140 0 230-26v132H0Z" />
    <path class="p-mid" d="M0 168c70-18 150-16 230-6 70 8 120-2 170-14v92H0Z" />
    <path class="p-near" d="M0 186c90-14 270-14 400 0v54H0Z" />
    {post(96, 56)}{post(138, 56)}<path class="p-ink" d="M90 120h76v13H90Z" />
    {post(190, 74, 24)}{post(238, 74, 24)}<path class="p-ink" d="M182 98h88v16h-88Z" />
    {post(292, 54)}{post(330, 40, 18)}{post(52, 34, 16)}
    <path class="p-shade" d="M60 200h300l30 14H100Z" />
  </>;
}
function City() {
  return <>
    <path class="p-far" d="M0 240V130h28v-22h34v30h26V96h24V82h12v14h22v46h30v-24h34v22h24V90h34v50h30v-26h30v18h72v108Z" />
    <g class="p-wheel"><circle cx="118" cy="118" r="62" />{range(8).map(i => <path key={i} d={`M118 118l${(62 * Math.cos((i * Math.PI) / 8)).toFixed(1)} ${(62 * Math.sin((i * Math.PI) / 8)).toFixed(1)}m0 0L${(118 - 62 * Math.cos((i * Math.PI) / 8)).toFixed(1)} ${(118 - 62 * Math.sin((i * Math.PI) / 8)).toFixed(1)}`} />)}<path d="M118 118 88 200M118 118l30 82" /></g>
    {range(12).map(i => <circle key={i} class="p-red" cx={118 + 62 * Math.cos((i * Math.PI) / 6)} cy={118 + 62 * Math.sin((i * Math.PI) / 6)} r="4.500" />)}
    {range(5).map(i => <g key={i}><path class={i % 2 ? 'p-paper' : 'p-red'} d={`M${222 + i * 38} 240v-66l19-20 19 20v66Z`} /><path class="p-ink" d={`M${218 + i * 38} 178l23-26 23 26h-6l-17-19-17 19ZM${246 + i * 38} 146h8v16l-8-8Z`} /><path class={i % 2 ? 'p-ink' : 'p-sun'} d={`M${230 + i * 38} 188h9v12h-9ZM${243 + i * 38} 188h9v12h-9Z`} /></g>)}
    <path class="p-near" d="M0 196c60-6 130-4 200 6 80 10 140 8 200 4v34H0Z" />
  </>;
}
function Westminster() {
  return <>
    <path class="p-far" d="M0 150h400v90H0Z" />
    <path class="p-mid" d="M0 190v-54h14v-12l5-10 5 10v12h26v-12l5-10 5 10v12h26v-12l5-10 5 10v12h26v-12l5-10 5 10v12h26v-12l5-10 5 10v12h84v54Z" />
    {range(11).map(i => <path key={i} class="p-sun" d={`M${10 + i * 21} 150h6v18h-6Z`} />)}
    <path class="p-ink" d="M262 190V82h38v108ZM258 78h46v6h-46ZM262 40h38v38h-38ZM266 40l15-34 15 34ZM256 36h50v5h-50Z" />
    <circle class="p-paper" cx="281" cy="59" r="13" /><path class="p-hand" d="M281 59V50M281 59l6 4" />
    <path class="p-sea" d="M0 188h400v52H0Z" />
    <path class="p-shade" d="M264 192h34l-4 40h-24Z" />
    <path class="p-foam" d="M20 202h90M150 212h70M310 204h70M40 224h110M320 226h60" />
  </>;
}
function Viaduct() {
  const arch = (i: number) => `M${i * 50 + 8} 240v-62a17 17 0 0 1 34 0v62Z`;
  return <>
    <path class="p-far" d="M0 126 70 84 124 112 190 70 262 118 330 88 400 122V240H0Z" />
    <path class="p-mid" d="M0 156c60-22 120-26 190-10s140 6 210-14v108H0Z" />
    <path class="p-paper" fill-rule="evenodd" d={`M0 146h400v94H0Z${range(8).map(arch).join('')}`} />
    <path class="p-ink" d="M0 142h400v5H0Z" />
    <path class="p-ink" d="M250 116h52v22h-52ZM290 100h20v38h-20ZM256 104h9v14h-9ZM286 97h28v5h-28Z" />
    {range(4).map(i => <g key={i}><path class="p-red" d={`M${36 + i * 53} 110h49v28h-49Z`} /><path class="p-sun" d={`M${42 + i * 53} 116h9v9h-9ZM${56 + i * 53} 116h9v9h-9ZM${70 + i * 53} 116h9v9h-9Z`} /></g>)}
    {range(13).map(i => <circle key={i} class="p-hub" cx={46 + i * 21} cy="139" r="4" />)}
    <path class="p-smoke" d="M260 98c-6-14-24-12-28-2-8-14-32-14-36 0-10-12-34-8-36 6 30 2 70 4 100-4Z" />
    <path class="p-near" d="M0 214c60-16 110-6 170 2s150 4 230-14v38H0Z" />
  </>;
}
/** Westminster Bridge from the South Bank. What matters stays between x = 70 and 330, as the sides are cut on narrow screens. */
function London() {
  const flag = (i: number) => { const u = (i % 4) / 4 + 0.125; return { x: i * 50 - 151, y: 2 + 72 * u * (1 - u), turn: 20 * (1 - 2 * u) }; };
  return <>
    <path class="p-far" d="M0 172v-34h30v-10h26v14h30v-20h22v16h40v34ZM300 172v-30h26v-12h30v16h20v-10h24v36Z" />
    <path class="p-mid" d="M126 172v-58h6v-14l6-13 6 13v14h17v-9l4-8 4 8v9h17v-9l4-8 4 8v9h17v-9l4-8 4 8v9h31v58Z" />
    <g transform="translate(0 7)"><path class="p-stone" d="M256 172V92h36v80ZM252 60h44v32h-44Z" />
    <path class="p-shade" d="M282 172V92h10v80ZM286 60h10v32h-10ZM252 91h44v3h-44Z" />
    <path class="p-ink" d="M251 57h46v4h-46ZM255 57l7-13h24l7 13ZM264 44v-6h20v6ZM264 38l10-24 10 24Z" />
    <path class="p-shade" d="M262 98h3v74h-3ZM270 98h3v74h-3ZM278 98h3v74h-3Z" />
    <circle class="p-ink" cx="274" cy="76" r="14.500" /><circle class="p-lit" cx="274" cy="76" r="12.500" /><path class="p-hand" d="M274 76v-9M274 76l6 3" /></g>
    <path class="p-sea" d="M0 172h400v68H0Z" />
    <path class="p-foam" d="M150 206h44M212 214h70M300 204h60M170 222h30M20 208h40M244 200h28" />
    <path class="p-bridge" fill-rule="evenodd" d={`M0 170h400v34H0Z${range(5).map(i => `M${i * 92 - 26} 204c4-32 72-32 76 0Z`).join('')}`} />
    <path class="p-ink" d="M0 168h400v4H0Z" />
    <path class="p-red" d="M150 126q0-6 6-6h76q6 0 6 6v38h-82v-1h-6Z" />
    <path class="p-paper" d="M150 142h88v3h-88Z" />
    {range(6).map(i => <path key={i} class="p-lit" d={`M${155 + i * 13.500} 127h11v11h-11Z`} />)}{range(5).map(i => <path key={i} class="p-lit" d={`M${155 + i * 13.500} 148h11v8h-11Z`} />)}
    <path class="p-ink" d="M226 148h9v16h-9Z" />
    {[168, 217].map(x => <g key={x}><circle class="p-ink" cx={x} cy="163" r="6.500" /><circle class="p-paper" cx={x} cy="163" r="2.500" /></g>)}
    <path class="p-near" d="M0 219h400v21H0Z" />
    <g transform="translate(4 0)"><path class="p-red" d="M82 110c8-14 42-14 50 0v3h4v10h-3v103h3v7H78v-7h3V123h-3v-10h4Z" />
    <path class="p-lit" d="M86 114h42v7H86Z" />
    {range(5).map(i => <path key={i} class="p-lit" d={`M88 ${129 + i * 15}h7v12h-7ZM98 ${129 + i * 15}h18v12H98ZM119 ${129 + i * 15}h7v12h-7Z`} />)}
    <path class="p-shade" d="M81 123h52v2H81ZM88 207h38v13H88ZM78 226h58v7H78Z" /></g>
    <clipPath id="counterchange"><path d="M30 15h30v15ZM30 15v15H0ZM30 15H0V0ZM30 15V0h30Z" /></clipPath>
    <path class="p-string" d="M-176 2q100 36 200 0q100 36 200 0q100 36 200 0" />
    {range(12).slice(3).map(flag).map(({ x, y, turn }) => <g key={x} transform={`translate(${x} ${y}) rotate(${turn})`}><svg x="-17" y="0" width="34" height="17" viewBox="0 0 60 30"><path class="p-flag" d="M0 0h60v30H0Z" /><path class="p-white" d="M0 0l60 30M60 0 0 30" /><path class="p-cross" clip-path="url(#counterchange)" d="M0 0l60 30M60 0 0 30" /><path class="p-white wide" d="M30 0v30M0 15h60" /><path class="p-cross wide" d="M30 0v30M0 15h60" /></svg></g>)}
  </>;
}
const SCENES = { 1: Lighthouse, 2: Islands, 3: Stones, 4: City, 5: Westminster, viaduct: Viaduct, welcome: London };

/** Flat-colour landscapes in the manner of 1930s railway posters: one place per chapter, as a memory cue. */
export function Poster({ scene, class: c = '' }: { scene: Scene; class?: string }) {
  const Art = SCENES[scene];
  return (
    <svg class={`poster scene-${scene} ${c}`} viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path class="p-sky" d="M0 0h400v240H0Z" />
      <path class="p-haze" d="M0 92h400v90H0Z" />
      {scene === 'welcome' ? <circle class="p-sun" cx="190" cy="88" r="30" /> : <circle class="p-sun" cx="72" cy="66" r="26" />}
      <Art />
    </svg>
  );
}
