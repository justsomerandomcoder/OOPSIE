import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from https://<user>.github.io/oopsie/ so every asset
// must be resolved relative to the /oopsie/ sub-path.
export default defineConfig({
  plugins: [react()],
  base: '/oopsie/',
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 900,
  },
});
