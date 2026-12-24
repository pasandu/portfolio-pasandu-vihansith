/**
 * Checks that every outside link on the built site opens.
 * Run after a build: npm run check:links
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const pages = readdirSync('build', { recursive: true })
  .map(String)
  .filter(file => file.endsWith('.html'));
const links = new Set();
for (const page of pages) {
  const html = readFileSync(join('build', page), 'utf8');
  for (const [, href] of html.matchAll(/<a [^>]*href="(https?:[^"]+)"/g)) {
    links.add(href.replaceAll('&amp;', '&'));
  }
}

let broken = 0;
for (const link of links) {
  let status;
  try {
    const response = await fetch(link, {
      headers: { 'user-agent': 'Mozilla/5.0' },
    });
    ({ status } = response);
  } catch (error) {
    status = error.message;
  }
  // LinkedIn answers 999 to anything that is not a signed-in browser.
  const ok = status === 200 || (status === 999 && link.includes('linkedin'));
  if (!ok) broken += 1;
  console.warn(`${ok ? 'ok    ' : 'BROKEN'} ${status} ${link}`);
}
process.exitCode = broken ? 1 : 0;
