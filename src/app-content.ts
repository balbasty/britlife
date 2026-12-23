import files from '#content';
import { buildContent } from './lib/content';
import { datedFacts } from './lib/timeline';
export const content = buildContent(files);
export const dated = datedFacts(content);
