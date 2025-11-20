import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

export default defineConfig(({ mode }) => ({
  base: "/", // Required for Render

  server: {
    host: "0.0.0.0",
    port: 8080,
  },

  preview: {
    host: "0.0.0.0",
    port: process.env.PORT ? Number(process.env.PORT) : 10000, // Render port fix
    allowedHosts: ["agribot-01.onrender.com"], // Required for Render
  },

  plugins: [
    react(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
