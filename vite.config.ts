import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssr: {
    // Bundle GSAP into the SSR output so its CommonJS named exports
    // (e.g. ScrollTrigger) resolve correctly during prerendering.
    noExternal: ['gsap', '@gsap/react'],
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        // Manual chunking only applies to the client bundle. The SSR bundle
        // externalises react/react-dom, so vendor chunking would conflict.
        manualChunks: isSsrBuild
          ? undefined
          : {
              'vendor-react': ['react', 'react-dom'],
              'vendor-gsap': ['gsap', '@gsap/react'],
              'vendor-radix': [
                '@radix-ui/react-accordion',
                '@radix-ui/react-dialog',
                '@radix-ui/react-dropdown-menu',
                '@radix-ui/react-navigation-menu',
                '@radix-ui/react-popover',
                '@radix-ui/react-scroll-area',
                '@radix-ui/react-select',
                '@radix-ui/react-tabs',
                '@radix-ui/react-tooltip',
              ],
            },
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        // Stable, unhashed SSR entry so the prerender script can import it.
        entryFileNames: isSsrBuild ? '[name].js' : 'assets/[name]-[hash].js',
      },
    },
    chunkSizeWarningLimit: 600,
  },
}));
