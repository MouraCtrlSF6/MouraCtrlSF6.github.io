import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        assetFileNames: ({ names }) => {
          const resume = names.find(
            (name) =>
              name === "Lucas Moura da Silva - Software Engineer.pdf" ||
              name === "Lucas Moura da Silva - Engenheiro de Software.pdf"
          );

          return resume ? `docs/${resume}` : "assets/[name]-[hash][extname]";
        },
        manualChunks: {
          "pdf-engine": ["react-pdf"]
        }
      }
    }
  }
});
