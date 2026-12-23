// Usage: node scripts/validate-content.mjs [file.json ...]   (default: all of content/)
import { existsSync, readFileSync, readdirSync } from 'node:fs';
const files = process.argv.length > 2 ? process.argv.slice(2) : readdirSync('content').filter(f => f.endsWith('.json')).map(f => `content/${f}`);
const errors = [], seen = new Set(), cues = new Set(), pictures = 'public/pictures/'; let nf = 0, nq = 0; const types = {};
for (const file of files) {
  const { topic, facts, questions } = JSON.parse(readFileSync(file, 'utf8'));
  const check = (ok, msg) => ok || errors.push(`${file}: ${msg}`);
  const ids = new Set(facts.map(f => f.id)), taught = topic.lessons.flatMap(l => l.facts), tested = {};
  for (const x of [...facts, ...questions]) { check(!seen.has(x.id), `duplicate id ${x.id}`); check(x.id.startsWith(topic.id + '.'), `bad prefix ${x.id}`); seen.add(x.id); }
  for (const l of topic.lessons) check(l.facts.length >= 3 && l.facts.length <= 5, `lesson "${l.title}" has ${l.facts.length} facts`);
  for (const q of questions) {
    const n = q.options.length, a = q.answer; types[q.type] = (types[q.type] ?? 0) + 1;
    const [opts, right] = { single: [4, 1], multi: [4, 2], tf: [2, 1], statement: [2, 1] }[q.type] ?? [];
    check(n === opts && a.length === right && new Set(q.options).size === n && new Set(a).size === right && a.every(i => i >= 0 && i < n), `malformed ${q.id}`);
    check(q.type !== 'tf' || q.options.join() === 'True,False', `tf options ${q.id}`);
    check(q.type !== 'multi' || /\bTWO\b/.test(q.stem), `multi stem ${q.id}`);
    check(q.explain && q.facts.length && q.facts.every(f => ids.has(f)), `explain/facts ${q.id}`);
    for (const f of q.facts) tested[f] = (tested[f] ?? 0) + 1;
  }
  for (const f of facts) {
    check(f.title && f.text && f.hook && f.emoji && [1, 2, 3].includes(f.importance), `incomplete ${f.id}`);
    check(taught.filter(i => i === f.id).length === 1, `${f.id} not in exactly one lesson`);
    check((tested[f.id] ?? 0) >= (f.importance === 3 ? 2 : 1), `${f.id} needs more questions`);
    for (const p of f.places ?? []) check(p.name && Math.abs(p.lat) <= 90 && Math.abs(p.lon) <= 180 && f.text.replaceAll('**', '').includes(p.match ?? p.name), `places ${f.id}: ${p.name}`);
    check(!f.places || (f.places.length > 1 && f.place && f.places[0].lat === f.place.lat && f.places[0].lon === f.place.lon), `places ${f.id} must start with place`);
    if (f.image) {
      const { file, alt, look } = f.image, path = pictures + file, svg = existsSync(path) ? readFileSync(path, 'utf8') : '';
      check(file === `${f.id}.svg` && svg.length > 0 && svg.length <= 12_000, `picture file ${f.id}`);
      check(alt && look, `picture details ${f.id}`);
      check(svg.includes('viewBox="0 0 400 300"') && !/<(script|style|text|image|foreignObject|animate|set|a)\b|\son\w+=|(href|src)="(?!#)|url\((?!#)|<!/i.test(svg), `picture not plain ${f.id}`);
    }
    if (f.cue) { const k = `${f.contrast}|${f.cue.toLowerCase()}`; check(f.contrast && !cues.has(k), `cue ${f.id}`); cues.add(k); }
    check(!f.place || (f.place.lat > -90 && f.place.lat < 90 && typeof f.place.lon === 'number'), `place ${f.id}`);
  }
  for (const i of taught) check(ids.has(i), `lesson refers to unknown ${i}`);
  nf += facts.length; nq += questions.length;
}
console.log(`${files.length} topics, ${nf} facts, ${nq} questions`, types);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
