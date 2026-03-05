import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all envs regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    server: {
      host: "0.0.0.0", // Using 0.0.0.0 is more standard for cross-device access than ::
      port: 8080,
      strictPort: true, // Prevents Vite from trying the next available port if 8080 is busy
    },
    plugins: [
      react(),
    ],
    resolve: {
      alias: {
        // Standard path aliasing
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      // Optimization: Splits vendor chunks for better caching
      rollupOptions: {
        output: {
          manualChunks: {
            "react-vendor": ["react", "react-dom"],
          },
        },
      },
      // Clear the console before building
      emptyOutDir: true,
      sourcemap: mode === "development",
    },
  };
});