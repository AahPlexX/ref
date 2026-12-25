import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { prerender } from "./scripts/prerender-plugin";

const alias = { "@": fileURLToPath(new URL("./src", import.meta.url)) };
const reactVendor = /[\\/]node_modules[\\/](?:react|react-dom|react-router|scheduler)[\\/]/;

export default defineConfig({
  plugins: [react(), prerender({ serverEntry: "src/entry-server.tsx", alias })],
  resolve: { alias },
  build: {
    target: "es2022",
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: (id: string) => (reactVendor.test(id) ? "react-vendor" : undefined),
      },
    },
  },
});
