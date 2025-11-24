import { defineConfig } from "vite";
import neutralino from "vite-plugin-neutralino";

export default defineConfig({
  plugins: [neutralino()],
  build: {
    outDir: "resources",
  },
});
