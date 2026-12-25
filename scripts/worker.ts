import { createHash } from 'node:crypto';

const print = (text: string) => createHash('sha256').update(text).digest('hex').slice(0, 8);

export const BUILT = /<meta name="built" content="[\dT:.Z-]*" \/>/;
/** The SHA-256 of a file as the service worker works it out: without the date in the page. */
export const sum = (name: string, body: string | Uint8Array) => createHash('sha256').update(/(\/|\.html)$/.test(name) ? Buffer.from(body).toString('utf8').replace(BUILT, '') : body).digest('hex');

/** Fills in the service worker's blanks: what to install, the sums of `checked` files (name to content), and the fingerprint of every picture (file name to SVG text). */
export function worker(source: string, version: string, files: string[], pictures: Record<string, string>, checked: Record<string, string | Uint8Array> = {}): string {
  const blanks: Record<string, unknown> = {
    __FILES__: files, __SUMS__: Object.fromEntries(Object.entries(checked).map(([f, body]) => [f, sum(f, body)])),
    __PICTURES__: Object.fromEntries(Object.entries(pictures).map(([f, svg]) => [f, print(svg)])),
    __SIZE__: Object.values(pictures).reduce((n, svg) => n + Buffer.byteLength(svg), 0),
  };
  return source.replace('__VERSION__', version).replace(/__(FILES|SUMS|PICTURES|SIZE)__/g, k => JSON.stringify(blanks[k]));
}
