import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  // Three.js (~550 kB) va en su propio archivo y se carga después de la página.
  build: { chunkSizeWarningLimit: 600 },
});
