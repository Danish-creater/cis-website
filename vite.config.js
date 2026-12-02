import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: {
    port: 5173,
    // Forward AI calls to the local Express server so the API key never reaches the browser
    proxy: { '/api': 'http://localhost:8787' },
  },
  build: isSsrBuild
    ? {} // build-time pre-rendering bundle (see scripts/prerender.mjs)
    : {
        rollupOptions: {
          output: {
            manualChunks: { vendor: ['react', 'react-dom', 'react-router-dom'] },
          },
        },
      },
}));
