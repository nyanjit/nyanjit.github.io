// Checks internal links and #anchors in the static export (out/).
// Usage: node scripts/check-links.mjs [outDir] (run after `npm run build`; honours PAGES_BASE_PATH)
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';

const out = process.argv[2] ?? 'out';
const base = process.env.PAGES_BASE_PATH ?? '';
const pages = new Map(); // url path -> Set(ids)

async function* walk(d) {
  for (const e of await readdir(d)) {
    const p = join(d, e);
    if ((await stat(p)).isDirectory()) yield* walk(p);
    else if (p.endsWith('.html')) yield p;
  }
}

function urlOf(file) {
  let r = '/' + relative(out, file).replace(/\\/g, '/');
  r = r.replace(/index\.html$/, '').replace(/\.html$/, '');
  return r;
}

const html = new Map();
for await (const f of walk(out)) {
  const s = await readFile(f, 'utf8');
  html.set(f, s);
  const ids = new Set([...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  pages.set(urlOf(f), ids);
}

const norm = (p) => (p.endsWith('/') ? p : p + '/');
let bad = 0;
for (const [f, s] of html) {
  if (!s.includes('<article')) continue;
  const from = urlOf(f);
  // only look inside the article body to skip nav/sidebar duplicates
  const body = s.slice(s.indexOf('<article') >= 0 ? s.indexOf('<article') : 0);
  for (const m of body.matchAll(/href="([^"]+)"/g)) {
    let href = m[1].replace(/&amp;/g, '&');
    if (base && href.startsWith(base + '/')) href = href.slice(base.length);
    else if (base && href.startsWith('/')) {
      bad++;
      console.log(`${from}: link without base path ${href}`);
      continue;
    }
    if (/^(https?:|mailto:|\/_next|\/og\/|\/llms)/.test(href)) continue;
    let [path, hash] = href.split('#');
    if (path === '') path = from;
    if (/\.mdx?$/.test(path)) {
      bad++;
      console.log(`${from}: unresolved file link ${href}`);
      continue;
    }
    if (!path.startsWith('/')) continue;
    const ids = pages.get(norm(path)) ?? pages.get(path);
    if (!ids) {
      bad++;
      console.log(`${from}: missing page ${href}`);
    } else if (hash && !ids.has(decodeURIComponent(hash))) {
      bad++;
      console.log(`${from}: missing anchor ${href}`);
    }
  }
}
console.log(`${pages.size} page(s), ${bad} broken link(s)`);
process.exit(bad ? 1 : 0);
