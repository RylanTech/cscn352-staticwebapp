import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps every asset path relative, so the built dist/ folder
// works from any IIS site root or subfolder without extra configuration.
export default defineConfig({
  base: './',
  plugins: [react()],
});
