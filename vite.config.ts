import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  publicDir: path.resolve(__dirname, "public"),
  root: path.resolve(__dirname, "src/frontend"),
  resolve: {
    alias: {
      "@lib": path.resolve(__dirname, "src/lib"),
      "@types": path.resolve(__dirname, "src/types"),
      "@backend": path.resolve(__dirname, "src/backend"),
      "@frontend": path.resolve(__dirname, "src/frontend"),
      "@services": path.resolve(__dirname, "src/services"),
    },
  },
  build: isSsrBuild
    ? {
        ssr: true,
        outDir: path.resolve(__dirname, "dist"),
        rollupOptions: {
          input: path.resolve(__dirname, "src/frontend/entry-server.tsx"),
        },
      }
    : {
        outDir: path.resolve(__dirname, "dist/public"),
        rollupOptions: {
          input: path.resolve(__dirname, "src/frontend/index.html"),
        },
      },
}));
