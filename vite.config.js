
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // Alamat dasar untuk GitHub Pages
  base: process.env.VITE_BASE_PATH || '/',

  build: {
    outDir: 'dist',
    emptyOutDir: true,

    // Mengizinkan penggunaan top-level await
    target: 'esnext'
  }
});
