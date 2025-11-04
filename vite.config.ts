import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "."),  
      "@shared": path.resolve(import.meta.dirname, "."),  
      "@assets": path.resolve(import.meta.dirname, "."),  
    },
  },
  root: ".",  
  build: {
    outDir: "dist",  
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
