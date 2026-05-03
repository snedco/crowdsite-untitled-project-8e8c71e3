import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Sandpack-friendly + GitHub-Pages-friendly. `base` is "./" so static deploys work
// from any subpath; flip back to "/" if you wire up a custom domain.
export default defineConfig({
  plugins: [react()],
  base: "./",
  publicDir: "public",
});
