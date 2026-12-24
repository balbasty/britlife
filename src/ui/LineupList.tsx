import { sets } from '../app-content';
import { groupSets, lineUp, setName } from '../lib/mixups';
import { keepPlace } from '../lib/router';
import type { Fact } from '../lib/types';
import { plural } from './bits';
import { Thumb } from './Picture';

export const groups = groupSets(sets);
const strip = (facts: Fact[]) => { const all = lineUp(facts); return [...all.filter(f => f.image), ...all.filter(f => !f.image)].slice(0, 4); };

/** Every line-up as a card, under plain headings. `base` is the page it sits on, which is also where each card leads. */
export function LineupList({ base }: { base: string }) {
  return <>{groups.map(g => <section key={g.name} class="linegroup"><h2>{g.name}</h2>
    <ul class="linecards">{g.sets.map(x => <li key={x.id}><a href={`#/${base}/${x.id}`} onClick={() => keepPlace(base)}>
      <span class="linepics">{strip(x.facts).map(f => <Thumb key={f.id} fact={f} />)}</span><b>{setName(x.id)}</b><small>{plural(x.facts.length, 'fact')}</small>
    </a></li>)}</ul></section>)}</>;
}
