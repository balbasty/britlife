/** Plain stand-in pictures for the made-up facts: one dot for the first, two for the second, and so on. */
export function testPictures(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [t, id] of ['one', 'two', 'three-a', 'three-b', 'four', 'five'].entries()) for (let i = 0; i < 6; i++) { // the seventh picture is missing on purpose
    out[`${id}.fact-${i}.svg`] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="hsl(${t * 55} 45% 78%)"/><path d="M0 220h400v80H0z" fill="hsl(${t * 55} 40% 45%)"/>${Array.from({ length: i + 1 }, (_, n) => `<circle cx="${60 + n * 56}" cy="150" r="24" fill="#17302c"/>`).join('')}</svg>`;
  }
  return out;
}
