import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Proxy backend API requests to FastAPI backend
    proxy: {
      '/api': {
        target: 'http://localhost:8000', // adjust to backend URL
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@': '/src', // lets you import like "@/components/GraphCard"
    },
  },
});
