import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
    plugins: [react()],
    build: {
        outDir: "build",
        chunkSizeWarningLimit: 1000,
    },
    assetsInclude: ["**/*.jpg", "**/*.png"],
    server: {
      proxy: {
        '/api': {
          target: 'http://130.131.56.10:8000',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
        '/voice-api': {
          target: 'http://130.131.56.10:5000',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/voice-api/, ''),
        }
      },
    }
});

