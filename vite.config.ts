import { defineConfig } from "vite";
import path from "path";
import react from "@vitejs/plugin-react-swc";
import { seoStaticRoutesPlugin } from "./src/seo/viteSeoPlugin";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoStaticRoutesPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
