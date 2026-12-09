// Fast syntax check for MDX pages: compiles each file with MDX + GFM and
// reports errors with file:line:col. Usage: node scripts/check-mdx.mjs [dir-or-file ...]
import { compile } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

async function* walk(p) {
  const s = await stat(p);
  if (s.isFile()) {
    if (p.endsWith('.mdx') || p.endsWith('.md')) yield p;
    return;
  }
  for (const e of await readdir(p)) yield* walk(join(p, e));
}

const roots = process.argv.slice(2);
if (roots.length === 0) roots.push('content/docs');
let failed = 0;
let count = 0;
for (const root of roots) {
  for await (const file of walk(root)) {
    count++;
    const src = (await readFile(file, 'utf8')).replace(/^---\n[\s\S]*?\n---\n/, (m) => '\n'.repeat(m.split('\n').length - 1));
    try {
      await compile(src, { remarkPlugins: [remarkGfm] });
    } catch (e) {
      failed++;
      const pos = e.place?.start ?? e.place ?? e.position?.start;
      const loc = pos ? `:${pos.line}:${pos.column}` : '';
      console.error(`${file}${loc}: ${e.reason ?? e.message}`);
    }
  }
}
console.log(`${count} file(s) checked, ${failed} with errors`);
process.exit(failed ? 1 : 0);
