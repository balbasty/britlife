// Usage: node scripts/validate-mixups.mjs [content/mixups/<set>.json ...]   (default: all of them). The rules are in docs/CONTENT.md, "Mix-up rounds".
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { givenAway } from '../src/lib/giveaway.ts';
const json = dir => (existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.json')).map(f => `${dir}/${f}`) : []);
const files = process.argv.length > 2 ? process.argv.slice(2) : json('content/mixups'), errors = [], CLUE = 100, LABEL = 45;
const facts = new Map(json('content').flatMap(f => JSON.parse(readFileSync(f, 'utf8')).facts).map(f => [f.id, f])), said = x => typeof x === 'string' && x.trim() === x && x !== '';
let groups = 0, items = 0, clues = 0;
for (const file of files) {
  const check = (ok, msg) => ok || errors.push(`${file}: ${msg}`);
  let data;
  try { data = JSON.parse(readFileSync(file, 'utf8')); } catch (e) { check(false, `cannot be read: ${e.message}`); continue; }
  const members = [...facts.values()].filter(f => f.contrast === data.set).length, list = x => (Array.isArray(x) ? x : []);
  check(members > 0, `unknown set ${data.set}`); check(file.split('/').at(-1) === `${data.set}.json`, 'the file is not named after its set'); check(list(data.groups).length > 0, 'no groups');
  for (const g of list(data.groups)) {
    const name = `"${g.ask}"`, labels = list(g.items).map(i => String(i.label)), seen = new Set();
    groups++; items += labels.length;
    check(said(g.ask) && g.ask.endsWith('?'), `ask ${name} must be a question`);
    check(labels.length >= 2, `${name} has ${labels.length} items, needs 2, better 3 or more`);
    check(new Set(labels.map(l => l.toLowerCase())).size === labels.length, `${name}: labels not unique`);
    for (const i of list(g.items)) {
      const fact = facts.get(i.fact);
      check(fact, `unknown fact ${i.fact}`); check(!fact || fact.contrast === data.set, `${i.fact} belongs to ${fact?.contrast ?? 'no set'}`);
      check(said(i.label) && i.label.length <= LABEL, `label of ${i.fact}: "${i.label}"`); check(list(i.clues).length >= 2, `${i.label} needs 2 clues`);
      for (const x of list(i.clues)) {
        const named = x !== null && typeof x === 'object', c = String(named ? x.text : x);
        clues++; check(!named || facts.has(x.fact), `${i.label}: unknown fact ${x?.fact} for the clue: ${c}`); check(!named || Object.keys(x).every(k => k === 'text' || k === 'fact'), `${i.label}: a clue has only text and fact: ${c}`);
        check(said(c) && /[.!?]$/.test(c) && !c.includes('__'), `${i.label}: not a whole sentence: ${c}`); check(c.length <= CLUE, `${i.label}: ${c.length} characters, at most ${CLUE}: ${c}`);
        check(!seen.has(c), `${i.label}: clue used twice: ${c}`); seen.add(c);
        const word = givenAway(c, labels); check(!word, `${i.label}: "${word}" is in a label of ${name}: ${c}`);
      }
    }
  }
}
console.log(`${files.length} mix-up sets, ${groups} groups, ${items} items, ${clues} clues`);
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
