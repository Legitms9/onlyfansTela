import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    // Aceita o host da pré-visualização da Netlify/Arena (e qualquer outro).
    allowedHosts: true,
  },
  // Em modo preview/local o histórico de rotas funciona normalmente.
});
