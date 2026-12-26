import { copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import tailwind from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [
    react(),
    tailwind(),
    {
      name: 'pages-spa-fallback',
      apply: 'build',
      async writeBundle({ dir }) {
        const outDir = dir ?? 'dist';
        await copyFile(resolve(outDir, 'index.html'), resolve(outDir, '404.html'));
      },
    },
  ],
});
