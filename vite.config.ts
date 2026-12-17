import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

/** Prevent bundling a Supabase service_role JWT into any client-side VITE_* variable. */
function rejectServiceRoleKey(mode: string): Plugin {
  return {
    name: "reject-service-role-key",
    buildStart() {
      const env = loadEnv(mode, process.cwd(), "VITE_");
      for (const [key, value] of Object.entries(env)) {
        if (value?.startsWith("sb_secret_")) {
          throw new Error(
            `Security error: ${key} contains a Supabase secret key. ` +
            `Use the publishable key here and move the secret key to server-only SUPABASE_SERVICE_ROLE_KEY.`
          );
        }
        if (!value || !value.startsWith("eyJ")) continue;
        const parts = value.split(".");
        if (parts.length !== 3) continue;
        try {
          const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
          if (payload?.role === "service_role") {
            throw new Error(
              `Security error: ${key} contains a Supabase service_role JWT. ` +
              `Replace it with the public anon key and move the service_role key to server-only SUPABASE_SERVICE_ROLE_KEY.`
            );
          }
        } catch (err) {
          if (err instanceof Error && err.message.startsWith("Security error:")) {
            throw err;
          }
        }
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
    proxy: {
      "/api": { target: "http://localhost:3001", changeOrigin: true },
    },
  },
  plugins: [react(), rejectServiceRoleKey(mode), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-icons': ['lucide-react'],
          'vendor-radix': [
            '@radix-ui/react-dialog',
            '@radix-ui/react-accordion',
            '@radix-ui/react-tooltip',
            '@radix-ui/react-dropdown-menu',
            '@radix-ui/react-select',
            '@radix-ui/react-tabs',
          ],
          'vendor-motion': ['framer-motion', 'motion'],
          'vendor-supabase': ['@supabase/supabase-js'],
          'vendor-query': ['@tanstack/react-query'],
        },
      },
      chunkSizeWarningLimit: 1000,
    },
  },
}));
