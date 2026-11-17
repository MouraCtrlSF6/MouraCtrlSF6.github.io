import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        assetFileNames: ({ names }) => {
          const resume = names.find((name) => name === 'Resume.pdf' || name === 'Currículo.pdf');

          return resume ? `docs/${resume}` : 'assets/[name]-[hash][extname]';
        },
        manualChunks: {
          'pdf-engine': ['react-pdf'],
        },
      },
    },
  },
});
