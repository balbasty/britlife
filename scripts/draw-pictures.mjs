// Usage: node scripts/draw-pictures.mjs [set ...] [--apply]   sets are scripts/pictures/sets/*.mjs (default: all); see scripts/pictures/kit.mjs
// Writes public/pictures/<fact id>.svg. --apply also writes image and cue into the fact in content/*.json, leaving all other text as it is.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { begin, picture } from './pictures/kit.mjs';

const apply = process.argv.includes('--apply'), names = process.argv.slice(2).filter(a => !a.startsWith('--'));
const sets = names.length ? names : readdirSync(new URL('./pictures/sets/', import.meta.url)).map(f => f.replace('.mjs', '')).sort();
const root = new URL('../', import.meta.url), dir = new URL('public/pictures/', root);
mkdirSync(dir, { recursive: true });

/** End (exclusive) of the JSON value starting at i. */
function valueEnd(t, i) {
  let depth = 0;
  for (let quoted = false; i < t.length; i++) {
    const ch = t[i];
    if (quoted) { if (ch === '\\') i++; else if (ch === '"') { quoted = false; if (!depth) return i + 1; } continue; }
    if (ch === '"') quoted = true;
    else if (ch === '{' || ch === '[') depth++;
    else if (ch === '}' || ch === ']') { if (!depth) return i; if (!--depth) return i + 1; }
    else if (ch === ',' && !depth) return i;
  }
}
/** Replace or append top-level members of the fact object, as text. */
function patch(text, id, fields) {
  const m = new RegExp(`\\{\\s*"id":\\s*"${id.replaceAll('.', '\\.')}"`).exec(text);
  if (!m) return null;
  const start = m.index, end = valueEnd(text, start); let body = text.slice(start, end);
  const pretty = /^\{\s*\n/.test(body), indent = pretty ? /^\{\s*\n(\s*)/.exec(body)[1] : '';
  for (const [key, value] of Object.entries(fields)) {
    let i = 1, found;
    while (!found && i < body.length - 1) {
      while (/[\s,]/.test(body[i])) i++;
      if (body[i] === '}') break;
      const keyEnd = valueEnd(body, i), from = body.indexOf(':', keyEnd) + 1, v = from + /^\s*/.exec(body.slice(from))[0].length, to = valueEnd(body, v);
      if (JSON.parse(body.slice(i, keyEnd)) === key) found = [v, body.slice(v, to).trimEnd().length + v]; else i = to;
    }
    const json = JSON.stringify(value);
    if (found) body = body.slice(0, found[0]) + json + body.slice(found[1]);
    else { const tail = /\s*\}$/.exec(body)[0]; body = body.slice(0, -tail.length) + (pretty ? `,\n${indent}` : ', ') + `"${key}": ${json}` + tail; }
  }
  return text.slice(0, start) + body + text.slice(end);
}

let n = 0;
for (const set of sets) for (const { id, cue, alt, look, quiz, draw } of (await import(`./pictures/sets/${set}.mjs`)).default) {
  begin(id);
  const svg = picture(draw()); n++;
  if (svg.length > 12_000) console.warn(`${id}: ${svg.length} bytes, limit is 12000`);
  if (/NaN|undefined|\[object/.test(svg)) console.warn(`${id}: bad value in SVG`);
  writeFileSync(new URL(`${id}.svg`, dir), svg);
  if (!apply) continue;
  const file = new URL(`content/${id.split('.')[0]}.json`, root), before = readFileSync(file, 'utf8');
  const after = patch(before, id, { image: { file: `${id}.svg`, alt, look, ...(quiz ? { quiz: true } : {}) }, ...(cue ? { cue } : {}) });
  if (!after) { console.warn(`${id}: no such fact`); continue; }
  JSON.parse(after);
  if (after !== before) writeFileSync(file, after);
}
console.log(`${n} pictures drawn`);
