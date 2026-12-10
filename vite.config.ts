import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages sirve el sitio en https://<usuario>.github.io/atlas-estudio/
export default defineConfig({
  base: '/atlas-estudio/',
  plugins: [react()],
});
