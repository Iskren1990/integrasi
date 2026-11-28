import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [vue()],
  root,
  resolve: {
    alias: {
      "@": path.join(root, "src"),
      "@content": path.join(root, "..", "content"),
    },
  },
  ssr: {
    noExternal: ["vue-router"],
  },
  build: {
    emptyOutDir: true,
  },
});
