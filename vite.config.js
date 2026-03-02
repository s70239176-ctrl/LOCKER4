import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: '.',
  publicDir: 'public',
  plugins: [react()],

  server: {
    host: '0.0.0.0',
    port: parseInt(process.env.PORT || '3000', 10),
  },

  preview: {
    host: '0.0.0.0',
    port: parseInt(process.env.PORT || '3000', 10),
  },

  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: './index.html',
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
});
