import { copyFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import tailwind from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { CONCEPTS } from './src/data/concepts.ts';

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [
    react(),
    tailwind(),
    {
      name: 'static-spa-entries',
      apply: 'build',
      async writeBundle({ dir }) {
        const outDir = resolve(dir ?? 'dist');
        const entry = resolve(outDir, 'index.html');
        await Promise.all([
          copyFile(entry, resolve(outDir, '404.html')),
          ...CONCEPTS.map(async ({ id }) => {
            const routeDir = resolve(outDir, 'v', String(id));
            await mkdir(routeDir, { recursive: true });
            await copyFile(entry, resolve(routeDir, 'index.html'));
          }),
        ]);
      },
    },
  ],
});
