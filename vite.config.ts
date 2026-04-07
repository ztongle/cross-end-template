import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor',
              test: (id) => {
                return (
                  id.includes('react') ||
                  id.includes('react-dom)') ||
                  id.includes('react-router-dom')
                );
              },
            },
            {
              name: 'utils',
              test: (id) => {
                return id.includes('zustand') || id.includes('lucide-react');
              },
            },
          ],
        },
      },
    },
  },
});
