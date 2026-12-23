import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

// Pages marked `draft: true` stay out of the sitemap (they also carry noindex).
const draftPaths = [];
for (const [dir, base] of [['guides', '/guides/'], ['notes', '/notes/'], ['areas', '/areas/']]) {
  const folder = `./src/content/${dir}`;
  if (!existsSync(folder)) continue;
  for (const f of readdirSync(folder).filter((n) => n.endsWith('.md'))) {
    if (/^draft:\s*true\s*$/m.test(readFileSync(`${folder}/${f}`, 'utf8'))) {
      draftPaths.push(`${base}${f.replace(/\.md$/, '')}/`);
    }
  }
}

export default defineConfig({
  site: 'https://bridgewellbrokers.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/thanks/') && !draftPaths.some((p) => page.endsWith(p)),
    }),
  ],
});
