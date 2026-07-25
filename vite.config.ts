import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@templates': path.resolve(__dirname, './src/templates'),
      '@shared': path.resolve(__dirname, './src/templates/_shared'),
    },
  },
  server: {
    port: 5173,
    // Allow public tunnel hosts for device/demo testing.
    allowedHosts: ['.ngrok-free.app', 'localhost', '127.0.0.1'],
  },
});
