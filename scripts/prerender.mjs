// Injects server-rendered markup into dist/index.html so crawlers and no-JS visitors get full content.
// Set SITE_URL (e.g. https://yourdomain.com) to add canonical and absolute social-image URLs.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { render } from '../dist-ssr/entry-server.js';

const file = new URL('../dist/index.html', import.meta.url);
let html = await readFile(file, 'utf8');
html = html.replace('<!--app-->', () => render());

const site = process.env.SITE_URL?.replace(/\/$/, '');
if (site) {
  html = html
    .replaceAll('content="/og.png"', `content="${site}/og.png"`)
    .replace('</head>', `  <link rel="canonical" href="${site}/" />\n    <meta property="og:url" content="${site}/" />\n  </head>`);
}

await writeFile(file, html);
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true });
console.log('Prerendered dist/index.html');
