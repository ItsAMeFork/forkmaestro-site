import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths, so dist/ works in the web root and in any subfolder.
  base: './',
  plugins: [react()],
});
