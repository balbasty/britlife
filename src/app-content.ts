import files from '#content';
import { buildContent } from './lib/content';
import { contrastSets } from './lib/mixups';
import { datedFacts } from './lib/timeline';
export const content = buildContent(files);
export const dated = datedFacts(content);
export const sets = contrastSets(content);
const byId = new Map(sets.map(s => [s.id, s]));
/** The look-alikes a fact belongs with, itself included. */
export const setOf = (factId: string) => byId.get(content.facts.get(factId)?.contrast ?? '');
