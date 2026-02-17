import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  publicDir: path.resolve(__dirname, "public"),
  root: path.resolve(__dirname, "src/frontend"),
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
