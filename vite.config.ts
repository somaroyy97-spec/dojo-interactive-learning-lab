import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function collectFiles(dir: string, baseDir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(fullPath, baseDir));
    } else if (entry.isFile()) {
      const rel = '/' + path.relative(baseDir, fullPath).split(path.sep).join('/');
      if (rel !== '/sw.js') {
        results.push(rel);
      }
    }
  }
  return results;
}

function generateServiceWorkerSource(precacheUrls: string[], cacheVersion: string): string {
  const serializedUrls = JSON.stringify(precacheUrls, null, 2);
  return `/* DOJO Production Service Worker — auto-generated at build time */
const CACHE_NAME = 'dojo-lab-${cacheVersion}';
const PRECACHE_URLS = ${serializedUrls};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('dojo-lab-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
          }
          return response;
        })
        .catch(() => caches.match('/index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
`;
}

export default defineConfig(({command}) => {
  if (command === 'build') {
    process.env.NODE_ENV = 'production';
  }
  const rootDir = import.meta.dirname;
  const virtualVendorId = 'virtual:dojo-web-vendors';
  const resolvedVirtualVendorId = '\0' + virtualVendorId;

  return {
    define: {
      __DOJO_ENABLE_SW__: JSON.stringify(command === 'build'),
    },
    plugins: [
      react(),
      tailwindcss(),
      // Serves locally installed jQuery & Bootstrap dist files as raw strings for the sandboxed WebPlayground
      {
        name: 'dojo-web-vendor-bundles',
        resolveId(id: string) {
          if (id === virtualVendorId) return resolvedVirtualVendorId;
          return null;
        },
        load(id: string) {
          if (id !== resolvedVirtualVendorId) return null;
          const jqueryJs = fs.readFileSync(
            path.resolve(rootDir, 'node_modules/jquery/dist/jquery.min.js'),
            'utf8'
          );
          const bootstrapCss = fs.readFileSync(
            path.resolve(rootDir, 'node_modules/bootstrap/dist/css/bootstrap.min.css'),
            'utf8'
          );
          const bootstrapJs = fs.readFileSync(
            path.resolve(rootDir, 'node_modules/bootstrap/dist/js/bootstrap.bundle.min.js'),
            'utf8'
          );
          return [
            `export const jqueryRaw = ${JSON.stringify(jqueryJs)};`,
            `export const bootstrapCssRaw = ${JSON.stringify(bootstrapCss)};`,
            `export const bootstrapJsRaw = ${JSON.stringify(bootstrapJs)};`,
          ].join('\n');
        },
      },
      // Copies src/assets into dist/ if present
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build' as const,
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Emits production service worker precaching all hashed assets including sql.js wasm & vendor chunks
      {
        name: 'dojo-production-sw',
        apply: 'build' as const,
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(rootDir, 'dist');
          if (!fs.existsSync(distDir)) return;
          const files = collectFiles(distDir, distDir).sort();
          const precacheUrls = Array.from(new Set(['/', ...files]));
          const hash = crypto
            .createHash('sha256')
            .update(precacheUrls.join('|'))
            .digest('hex')
            .slice(0, 10);
          const swSource = generateServiceWorkerSource(precacheUrls, hash);
          fs.writeFileSync(path.join(distDir, 'sw.js'), swSource, 'utf8');
        },
      },
    ],
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor-react',
                test: /node_modules\/(react|react-dom|scheduler)\//,
                priority: 30,
              },
              {
                name: 'vendor-motion',
                test: /node_modules\/(motion|framer-motion)\//,
                priority: 25,
              },
              {
                name: 'labs-catalog',
                test: /src\/labs\/(cPrograms|pythonPrograms|dsaPrograms|dbmsPrograms|webDevPrograms|webDemoAssets|webdev\/)/,
                priority: 20,
              },
            ],
          },
        },
      },
    },
    worker: {
      format: 'es' as const,
    },
    assetsInclude: ['**/*.wasm'],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
