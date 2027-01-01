import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

const OUT = resolve(import.meta.dirname, 'dist');

/**
 * Generates a content-hashed sw.js on production builds (adapted from critter-crate)
 * so iPhone 17+ Home Screen PWA installs launch instantly offline with all CC0 GLBs & Lyria MP3s cached!
 */
function offlineCopy(): Plugin {
  return {
    name: 'turbo-swipe-offline-sw',
    apply: 'build',
    closeBundle() {
      const files = readdirSync(OUT, { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile())
        .map((f) => relative(OUT, join(f.parentPath, f.name)).replace(/\\/g, '/'))
        .filter((f) => f !== 'sw.js' && f !== 'preview.jpg')
        .sort();
      const hash = createHash('sha256');
      for (const f of files) hash.update(f).update(readFileSync(join(OUT, f)));
      const cacheName = 'turbo-swipe-' + hash.digest('hex').slice(0, 10);
      const list = JSON.stringify(['./', ...files.filter((f) => f !== 'index.html')]);
      writeFileSync(
        join(OUT, 'sw.js'),
        `const NAME = '${cacheName}', FILES = ${list};
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('turbo-swipe-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/api/') || url.pathname.includes('/ws/') || url.pathname.endsWith('/health')) return;
  e.respondWith(caches.open(NAME).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
`
      );
      this.info(`generated offline sw.js (${cacheName}, ${files.length} files)`);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [offlineCopy()],
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: true,
      },
      '/health': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: true,
      },
      '/ws': {
        target: 'ws://127.0.0.1:8787',
        ws: true,
      },
    },
  },
  build: {
    target: 'esnext',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
  },
});
