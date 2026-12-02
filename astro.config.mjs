import { defineConfig } from 'astro/config';
import { writeFile } from 'node:fs/promises';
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
        const rules = Object.entries(redirects).map(([path, destination]) => path + ' ' + destination + ' 301');
        await writeFile(new URL('_redirects', dir), rules.join('\n') + '\n');
      },
    },
  }],
  devToolbar: { enabled: false },
});
