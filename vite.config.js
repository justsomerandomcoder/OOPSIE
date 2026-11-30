import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base: assets resolve next to index.html, so the build works at
// https://<user>.github.io/<ANY-repo-name>/ (case included) with no config.
// Safe because routing uses HashRouter.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 900,
  },
});
