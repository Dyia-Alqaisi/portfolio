import { defineConfig } from 'vite';

// Relative base so the build works on GitHub Pages (/portfolio/) and any custom domain.
export default defineConfig({
  base: './',
  build: { target: 'es2020' },
});
