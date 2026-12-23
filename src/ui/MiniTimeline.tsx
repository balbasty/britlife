import { dated } from '../app-content';
import { ERAS, eraOf, evenPosition, neighbours, yearText, type Dated } from '../lib/timeline';

/** Where a date sits among the eras, and what came just before and after it. */
export function MiniTimeline({ fact }: { fact: Dated }) {
  const era = eraOf(fact.year), { before, after } = neighbours(dated, fact);
  const at = evenPosition(fact.year) * 100, end = fact.yearEnd !== undefined ? evenPosition(fact.yearEnd) * 100 : at;
  return (
    <figure class="minitime">
      <figcaption><b>{yearText(fact)}</b> <span>{era.name}</span></figcaption>
      <div class="strip" aria-hidden="true">
        {ERAS.map(e => <span key={e.id} class={e === era ? 'on' : ''} />)}
        {end - at > 1 && <i class="span" style={{ left: `${at}%`, width: `${end - at}%` }} />}
        <i class="mark" style={{ left: `${at}%` }} />
      </div>
      <div class="ends" aria-hidden="true"><span>Stone Age</span><span>Today</span></div>
      {(before || after) && <ul class="beside">
        {before && <li><span>after</span> {before.title} <small>{yearText(before)}</small></li>}
        {after && <li><span>before</span> {after.title} <small>{yearText(after)}</small></li>}
      </ul>}
    </figure>
  );
}
