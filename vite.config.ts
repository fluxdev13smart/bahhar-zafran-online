import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// The Lovable editor script is only needed while editing; keep it off the live site.
const stripEditorScript = (): Plugin => ({
  name: "strip-editor-script",
  apply: "build",
  transformIndexHtml: (html) =>
    html.replace(/\s*<!-- IMPORTANT: DO NOT REMOVE[\s\S]*?gptengineer\.js[^>]*><\/script>/, ""),
});

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger(), stripEditorScript()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
