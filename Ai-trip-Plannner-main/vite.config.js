import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // eslint-disable-next-line no-undef
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-google': ['@react-oauth/google', '@google/generative-ai'],
          'vendor-ui': ['lucide-react', 'react-icons', 'sonner'],
        }
      }
    }
  }
})
