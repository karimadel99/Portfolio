import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';
import path from 'path';
import viteImagemin from 'vite-plugin-imagemin';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// vite-react-ssg adds a preload link for every asset a route's modules
// reference: every font subset and every project screenshot, on every page.
// Keep only the Latin fonts each page paints first. Image preloads all go:
// they carry crossorigin, so the browser cannot reuse them for a plain <img>.
const PRELOAD_FONTS = [
  'fraunces-latin-opsz-normal',
  'fraunces-latin-opsz-italic',
  'inter-tight-latin-wght-normal',
];

function trimPreloads(html) {
  return html.replace(/<link\b[^>]*\brel="preload"[^>]*>/g, (tag) => {
    const kind = tag.match(/\bas="([^"]+)"/)?.[1];
    if (kind !== 'font' && kind !== 'image') return tag;
    const file = (tag.match(/\bhref="([^"]+)"/)?.[1] ?? '').split('/').pop();
    return kind === 'font' && PRELOAD_FONTS.some((name) => file.startsWith(name)) ? tag : '';
  });
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    viteImagemin({
      webp: { quality: 80 },
      optipng: { optimizationLevel: 5 },
      mozjpeg: { quality: 80 },
      svgo: { plugins: [{ name: 'removeViewBox', active: false }] },
    }),
  ],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  ssgOptions: {
    entry: 'src/main.jsx',
    dirStyle: 'flat', // /about -> about.html; served at /about via cleanUrls in vercel.json
    // Skip the client-only catch-all route; /404 is prerendered as 404.html.
    includedRoutes: (paths) => paths.filter((p) => !p.includes('*') && !p.includes(':')),
    onPageRendered: (_route, html) => trimPreloads(html),
  },
  build: {
    rollupOptions: {
      // Vendor chunking applies to the browser build only; the SSR (prerender)
      // build externalizes these packages and rejects manualChunks for them.
      output: isSsrBuild ? {} : {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          icons: ['react-icons'],
        },
      },
    },
  },
}));
