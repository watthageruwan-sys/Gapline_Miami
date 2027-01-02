import fs from "node:fs";
import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// The app is shipped as one HTML file, with optional garage assets beside it.
// Keeping the copy step here also makes `vite preview` behave like Pages.
function copyGarageModels() {
  return {
    name: "copy-garage-models",
    closeBundle() {
      const source = path.resolve(__dirname, "models");
      if (fs.existsSync(source)) {
        fs.cpSync(source, path.resolve(__dirname, "dist/models"), { recursive: true });
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile(), copyGarageModels()],
  server: {
    allowedHosts: [".e2b.app"],
  },
  preview: {
    allowedHosts: [".e2b.app"],
  },
  build: {
    rollupOptions: {
      treeshake: {
        // Optional garage/environment loaders are lazy; avoid retaining unused
        // module side effects while keeping the single-file runtime intact.
        moduleSideEffects: false,
        propertyReadSideEffects: false,
        tryCatchDeoptimization: false,
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
