import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Puerto 5273 elegido para no chocar con el 5173 por defecto de otros proyectos Vite.
export default defineConfig({
  // Rutas relativas: el build funciona en cualquier subcarpeta (p. ej. GitHub Pages).
  base: './',
  plugins: [react()],
  server: { port: 5273, strictPort: true },
  preview: { port: 5274, strictPort: true },
});
