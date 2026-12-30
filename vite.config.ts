import { defineConfig, searchForWorkspaceRoot } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "products/index.html",
        "research/index.html",
        "side-projects/index.html",
        "cv/index.html",
      ],
    },
  },
  server: {
    fs: {
      allow: [searchForWorkspaceRoot(".")],
      deny: [
        ".env",
        ".env.*",
        "*.{crt,pem}",
        "**/.git/**",
        "**/planning/**",
        "**/AGENTS.md",
      ],
    },
  },
});
