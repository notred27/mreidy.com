import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
  plugins: [react(), svgr()],
  server: { port: Number(process.env.PORT) || 3000 },
  preview: { port: Number(process.env.PORT) || 3000 },
  // amplify.yml publishes this folder
  build: { outDir: 'build' },
});
