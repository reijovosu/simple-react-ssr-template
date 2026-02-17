import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["server.ts"],
  format: ["esm"],
  outDir: "dist",
  target: "node25",
  external: ["vite", "lightningcss", "@tailwindcss/vite", "esbuild"],
});
