import { defineConfig } from 'astro/config';
import { readFile, writeFile } from 'node:fs/promises';
import { redirects } from './src/data/redirects.mjs';

export default defineConfig({
  site: 'https://www.emjaymeditrip.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  redirects: Object.fromEntries(Object.entries(redirects).filter(([path]) => path !== '/index').map(([path, destination]) => [
    path, { status: 301, destination },
  ])),
  integrations: [{
    name: 'static-host-redirects',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        // vercel.json must carry the same 301s as src/data/redirects.mjs (Vercel ignores _redirects).
        const vercel = JSON.parse(await readFile(new URL('./vercel.json', import.meta.url), 'utf8'));
        const configured = Object.fromEntries(vercel.redirects.map((r) => [r.source, r.destination]));
        const drift = Object.entries(redirects).filter(([path, destination]) => configured[path] !== destination);
        if (drift.length || Object.keys(configured).length !== Object.keys(redirects).length) {
          throw new Error('vercel.json redirects are out of sync with src/data/redirects.mjs: ' + JSON.stringify(drift));
        }
        const rules = Object.entries(redirects).map(([path, destination]) => path + ' ' + destination + ' 301');
        await writeFile(new URL('_redirects', dir), rules.join('\n') + '\n');
      },
    },
  }],
  devToolbar: { enabled: false },
});
