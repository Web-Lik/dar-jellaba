import { defineConfig } from 'vite';
import { renderStaticApp } from './src/staticMarkup.js';

/* Pré-rendu du texte arabe par défaut dans index.html :
   les produits et les textes restent visibles sans JavaScript. */
function prerenderApp() {
  return {
    name: 'prerender-app',
    transformIndexHtml(html) {
      return html.replace('<!--app-prerender-->', renderStaticApp());
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [prerenderApp()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          gsap: ['gsap'],
        },
      },
    },
  },
  server: {
    port: 5174,
    host: true,
  },
});
