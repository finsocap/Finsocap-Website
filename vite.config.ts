import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: isSsrBuild ? "build/server" : "build/client",
    copyPublicDir: !isSsrBuild,
    target: "es2022",
  },
  ssr: {
    noExternal: true,
  },
}));
