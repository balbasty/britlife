import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { content, dated, mixGroups, sets } from '../app-content';
import { CHAPTERS } from '../lib/content';
import { cluster, placesOf, spots, type Spot } from '../lib/places';
import { project } from '../lib/grid';
import { setName } from '../lib/mixups';
import { ERAS, eraOf, evenPosition, truePosition, yearText } from '../lib/timeline';
import type { ChapterId, Fact } from '../lib/types';
import { Emoji, Icon, Rich, Title, hue, plural } from '../ui/bits';
import { FactCard, factHue } from '../ui/FactView';
import { Lineup } from '../ui/Lineup';
import { LineupList, groups } from '../ui/LineupList';
import { Thumb } from '../ui/Picture';
import { MapView } from '../ui/UkMap';

const TABS = [['map', 'Map'], ['timeline', 'Timeline'], ['line-ups', 'Line-ups'], ['facts', 'All facts']] as const;
export function Explore({ tab, id }: { tab: string; id: string }) {
  const at = TABS.some(t => t[0] === tab) ? tab : 'map';
  return (
    <div class={`explore explore-${at}`}>
      <div class="explore-head"><Title>Explore</Title><nav class="tabs" aria-label="Explore by">{TABS.map(([id, name]) => <a key={id} href={`#/explore/${id}`} aria-current={at === id ? 'page' : undefined}>{name}</a>)}</nav></div>
      {at === 'map' ? <MapTab /> : at === 'timeline' ? <TimelineTab /> : at === 'line-ups' ? <LineupsTab id={id} /> : <FactsTab />}
    </div>
  );
}
function ChapterFilter({ value, onChange }: { value: ChapterId | 0; onChange: (c: ChapterId | 0) => void }) {
  return <label class="field inline"><span>Chapter</span><select value={value} onChange={e => onChange(Number(e.currentTarget.value) as ChapterId | 0)}><option value={0}>All chapters</option>{content.chapters.map(c => <option key={c} value={c}>{CHAPTERS[c].title}</option>)}</select></label>;
}
function Panel({ title, facts, spot, onClose }: { title: string; facts: Fact[]; spot?: Spot; onClose: () => void }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); ref.current?.closest('.panel')?.scrollTo(0, 0); }, [title]);
  return <section class="panel"><div class="panel-head"><h2 ref={ref} tabIndex={-1}>{title}</h2><button type="button" class="iconbtn" aria-label="Close" onClick={onClose}><Icon name="close" /></button></div>{facts.map(f => <FactCard key={`${f.id} ${spot?.id}`} fact={f} level={3} spot={spot && nearest(f, spot)} />)}</section>;
}

/** Which of the fact's places this pin stands for. */
const nearest = (f: Fact, s: Spot) => { const far = placesOf(f).map(p => { const [x, y] = project(p.lat, p.lon); return Math.hypot(x - s.x, y - s.y); }); return far.indexOf(Math.min(...far)); };

function MapTab() {
  const [ch, setCh] = useState<ChapterId | 0>(0), [open, setOpen] = useState<Spot | null>(null);
  const [focus, setFocus] = useState<{ x: number; y: number; w: number; h: number; key: string } | null>(null);
  const { mapped, beyond } = useMemo(() => spots(content, f => !ch || content.topicOf.get(f.id)!.chapter === ch), [ch]);
  const show = (s: Spot, onMap = true) => {
    setOpen(s);
    if (onMap && innerWidth < 1000) setFocus({ x: s.x - 90, y: s.y - 90, w: 180, h: 180, key: s.id }); // the sheet shortens the map, so bring the place back into view
  };
  const zoomTo = (g: Spot[]) => {
    const xs = g.map(s => s.x), ys = g.map(s => s.y), x = Math.min(...xs), y = Math.min(...ys);
    setFocus({ x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y, key: `${g.map(s => s.id).join()}${Date.now()}` });
  };
  return (
    <div class={`explore-body ${open ? 'has-panel' : ''}`}>
      <div class="mapwrap">
        <div class="mapbar"><ChapterFilter value={ch} onChange={c => { setCh(c); setOpen(null); }} /></div>
        <MapView label="Map of the UK with places from the course. Arrow keys move, plus and minus zoom." focus={focus}>{(v, size) => {
          const at = mapped.map(s => ({ s, x: s.x * v.k + v.x, y: s.y * v.k + v.y })), groups = cluster(at, 40), taken: { x: number; y: number; w: number }[] = [];
          return groups.map(g => {
            const x = g.reduce((t, p) => t + p.x, 0) / g.length, y = g.reduce((t, p) => t + p.y, 0) / g.length, one = g.length === 1 ? g[0]!.s : null;
            if (x < -30 || y < -30 || x > size.w + 30 || y > size.h + 30) return null;
            const w = one ? one.name.length * 7 + 16 : 0;
            const label = one && v.k > 0.75 && x + w + 22 < size.w && !taken.some(t => Math.abs(t.y - y) < 18 && x < t.x + t.w && t.x < x + w) && !groups.some(o => o !== g && o[0] && Math.abs(o[0].y - y) < 24 && o[0].x > x && o[0].x < x + w + 30);
            if (label) taken.push({ x, y, w });
            return <button key={g[0]!.s.id} type="button" class={`pin ${one ? hue(one.chapter) : 'many'} ${open && g.some(p => p.s === open) ? 'open' : ''}`} style={{ left: `${x}px`, top: `${y}px` }}
              aria-label={one ? `${one.name}, ${plural(one.facts.length, 'fact')}` : `${g.length} places near ${g[0]!.s.name}. Zoom in`} onClick={() => (one ? show(one) : zoomTo(g.map(p => p.s)))}>
              <i>{one ? (one.facts.length > 1 ? one.facts.length : '') : g.length}</i>{label && <span class="pinname" aria-hidden="true">{one.name}</span>}</button>;
          });
        }}</MapView>
      </div>
      {open ? <Panel title={open.name} facts={open.facts} spot={open} onClose={() => setOpen(null)} />
        : <section class="panel idle"><h2>{plural(mapped.length, 'place')} to find</h2><p class="soft">Tap a pin to see what happened there. A number on a dark pin means several places: tap to zoom in.</p>
          {beyond.length > 0 && <><h3>Beyond this map</h3><ul class="chips">{beyond.map(s => <li key={s.id}><button type="button" class="btn small" onClick={() => setOpen(s)}>{s.name}</button></li>)}</ul></>}</section>}
    </div>
  );
}

function TimelineTab() {
  const [even, setEven] = useState(true), [open, setOpen] = useState<Fact | null>(null), [ch, setCh] = useState<ChapterId | 0>(0), [era, setEra] = useState<string>('all');
  const pos = even ? evenPosition : truePosition, shown = dated.filter(f => !ch || content.topicOf.get(f.id)!.chapter === ch);
  const eras = ERAS.filter(e => (era === 'all' || e.id === era) && shown.some(f => eraOf(f.year) === e));
  const jump = (id: string) => { setEra(era === id ? 'all' : id); setOpen(null); };
  return (
    <div class={`explore-body ${open ? 'has-panel' : ''}`}>
      <div class="timewrap">
        <div class="overview">
          <div class="overview-bar"><ChapterFilter value={ch} onChange={c => { setCh(c); setOpen(null); }} />
            <label class="field inline"><span>Era</span><select value={era} onChange={e => { setEra(e.currentTarget.value); setOpen(null); }}><option value="all">All eras</option>{ERAS.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}</select></label>
            <div class="seg" role="group" aria-label="Scale"><button type="button" aria-pressed={even} onClick={() => setEven(true)}>Even</button><button type="button" aria-pressed={!even} onClick={() => setEven(false)}>True scale</button></div></div>
          <div class={`bands ${even ? '' : 'true'}`}>
            {ERAS.map((e, i) => <button key={e.id} type="button" class={`band b${i % 5}`} aria-pressed={era === e.id} disabled={!even} aria-label={`${e.name}${era === e.id ? ', shown alone' : ''}`} style={{ left: `${pos(e.from) * 100}%`, width: `${(pos(e.to - (e.id === 'modern' ? 0 : 0.001)) - pos(e.from)) * 100}%` }} onClick={() => jump(e.id)}>{even && <span>{e.short}</span>}</button>)}
            {shown.map(f => <i key={f.id} class="tick" style={{ left: `${pos(f.year) * 100}%` }} />)}
          </div>
          <p class="soft">{even ? 'Every era gets the same room. Tap one to zoom in on it.' : 'At true scale, everything since the Romans squeezes into the last sixth of the line.'}</p>
        </div>
        {eras.map(e => {
          const list = shown.filter(f => eraOf(f.year) === e);
          return <section key={e.id} class="era"><h2>{e.name} <small>{e.id === 'prehistory' ? 'to AD 43' : e.id === 'modern' ? '1945 to today' : `${e.from} to ${e.to}`}</small></h2>
            <ol>{list.map((f, i) => {
              const gap = i ? f.year - list[i - 1]!.year : 0, room = era === 'all' ? 0 : Math.min(64, (gap / (e.to - Math.max(e.from, list[0]!.year))) * 420);
              return <li key={f.id} class={factHue(f)} style={room ? { marginTop: `${room}px` } : undefined}><button type="button" aria-pressed={open === f} onClick={() => setOpen(f)}><b>{yearText(f)}</b><span><Emoji e={f.emoji} /> {f.title}</span></button></li>;
            })}</ol></section>;
        })}
      </div>
      {open ? <Panel title={yearText(open)} facts={[open]} onClose={() => setOpen(null)} />
        : <section class="panel idle"><h2>{plural(shown.length, 'date')}, one line</h2><p class="soft">Choose an event to see its story, its place on the map, and what came just before and after.</p></section>}
    </div>
  );
}

const LINEUPS = 'explore/line-ups';
function LineupsTab({ id }: { id: string }) {
  const set = sets.find(s => s.id === id);
  if (!set) return <><p class="soft">Open a line-up to see people, places and dates that are easily mixed up, side by side.</p><LineupList base={LINEUPS} /></>;
  const order = groups.flatMap(g => g.sets), at = order.findIndex(s => s.id === id), before = order[at - 1], after = order[at + 1];
  return (
    <div class="lineup-page">
      <a class="backlink" href={`#/${LINEUPS}`}><Icon name="back" size={20} /> All line-ups</a>
      <div class="lineup-head"><h2>{setName(id)} <small>{plural(set.facts.length, 'fact')}</small></h2>{mixGroups.has(id) && <a class="btn main" href={`#/mix-ups/${id}/drill`}>Tell them apart</a>}</div>
      <Lineup key={id} set={set} />
      <nav class="turn" aria-label="More line-ups">
        {before && <a href={`#/${LINEUPS}/${before.id}`}><Icon name="back" /><span><small>Previous</small><b>{setName(before.id)}</b></span></a>}
        {after && <a class="after" href={`#/${LINEUPS}/${after.id}`}><span><small>Next</small><b>{setName(after.id)}</b></span><Icon name="next" /></a>}
      </nav>
    </div>
  );
}

const PAGE = 60;
function FactsTab() {
  const [text, setText] = useState(''), [ch, setCh] = useState<ChapterId | 0>(0), [max, setMax] = useState(PAGE);
  const find = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f*]/g, '').toLowerCase();
  const index = useMemo(() => [...content.facts.values()].map(f => ({ f, t: find([f.title, f.text, f.hook, f.cue, ...placesOf(f).map(p => p.name), yearText(f), content.topicOf.get(f.id)!.title].join(' ')) })), []);
  const words = find(text).split(/\s+/).filter(Boolean);
  const hits = index.filter(({ f, t }) => (!ch || content.topicOf.get(f.id)!.chapter === ch) && words.every(w => t.includes(w)));
  return (
    <div class="factlist">
      <div class="searchbar"><label class="field inline grow"><span>Search</span><input type="search" value={text} placeholder="Hastings, 1928, bagpipes…" onInput={e => { setText(e.currentTarget.value); setMax(PAGE); }} /></label><ChapterFilter value={ch} onChange={c => { setCh(c); setMax(PAGE); }} /></div>
      <p class="soft" role="status">{plural(hits.length, 'fact')}{hits.length ? '' : '. Try a shorter word.'}</p>
      <ul class="facts">{hits.slice(0, max).map(({ f }) => <li key={f.id} class={factHue(f)}><details><summary><Thumb fact={f} /><span><b>{f.title}</b><small><Rich text={f.text} /></small></span></summary><FactCard fact={f} level={3} /></details></li>)}</ul>
      {hits.length > max && <button type="button" class="btn" onClick={() => setMax(max + PAGE)}>Show more</button>}
    </div>
  );
}
