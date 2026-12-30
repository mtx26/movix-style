import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  base: './', // adresses relatives : la page marche à n'importe quelle adresse
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./movix', import.meta.url)) } },
});
