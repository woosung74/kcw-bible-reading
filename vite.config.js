import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const pdfCMapDir = join(dirname(require.resolve('pdfjs-dist/package.json')), 'cmaps');

const pdfCMaps = {
  name: 'pdfjs-cmaps',
  apply: 'build',
  buildStart() {
    for (const name of readdirSync(pdfCMapDir)) {
      this.emitFile({
        type: 'asset',
        fileName: `pdf-cmaps/${name}`,
        source: readFileSync(join(pdfCMapDir, name)),
      });
    }
  },
};

export default defineConfig({
  plugins: [react(), pdfCMaps],
  base: './',
});
