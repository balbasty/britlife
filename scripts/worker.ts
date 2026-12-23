import { createHash } from 'node:crypto';

const print = (text: string) => createHash('sha256').update(text).digest('hex').slice(0, 8);

/** Fills in the service worker's blanks: what to install, and the fingerprint of every picture (file name to SVG text). */
export function worker(source: string, version: string, files: string[], pictures: Record<string, string>): string {
  const blanks: Record<string, unknown> = {
    __FILES__: files, __PICTURES__: Object.fromEntries(Object.entries(pictures).map(([f, svg]) => [f, print(svg)])),
    __SIZE__: Object.values(pictures).reduce((n, svg) => n + Buffer.byteLength(svg), 0),
  };
  return source.replace('__VERSION__', version).replace(/__(FILES|PICTURES|SIZE)__/g, k => JSON.stringify(blanks[k]));
}
