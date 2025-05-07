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
                target: 'http://20.205.137.46:8000',
                changeOrigin: true,
                rewrite: function (path) { return path.replace(/^\/api/, ''); },
            },
        },
    }
});
