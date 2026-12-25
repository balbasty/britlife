import files, { mixups } from '#content';
import { buildContent } from './lib/content';
import { buildMixUps } from './lib/drill';
import { contrastSets } from './lib/mixups';
import { datedFacts } from './lib/timeline';
export const content = buildContent(files);
export const dated = datedFacts(content);
export const sets = contrastSets(content);
const byId = new Map(sets.map(s => [s.id, s]));
/** The look-alikes a fact belongs with, itself included. */
export const setOf = (factId: string) => byId.get(content.facts.get(factId)?.contrast ?? '');
/** What "Tell them apart" works with, by set. A set without any has no such practice. */
export const mixGroups = buildMixUps(mixups, content);
export const groupOf = (factId: string) => mixGroups.get(content.facts.get(factId)?.contrast ?? '')?.find(g => g.items.some(i => i.fact.id === factId));
