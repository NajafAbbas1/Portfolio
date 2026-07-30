import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
// VITE_BASE lets GitHub Pages project sites serve from /<repo>/.
export default defineConfig({
  base: process.env.VITE_BASE ?? "/",
  plugins: [react()],
});
