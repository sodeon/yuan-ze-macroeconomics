import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import path from 'node:path';

const deckEntry = process.env.DECK_ENTRY || 'index.html';
const outDir = process.env.DECK_OUT_DIR || 'dist';

export default defineConfig({
  base: './',
  plugins: [viteSingleFile()],
  build: {
    outDir,
    emptyOutDir: false,
    target: 'es2020',
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
    rollupOptions: {
      input: path.resolve(process.cwd(), deckEntry),
    },
  },
});
