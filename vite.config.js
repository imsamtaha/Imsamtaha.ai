import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    target: 'esnext',
    minify: 'terser',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['node_modules'],
          'ui-core': ['./src/js/ui.js'],
          'generator': ['./src/js/generator.js'],
          'agent': ['./src/js/agent.js'],
          'prompt-eng': ['./src/js/prompt-eng.js'],
        }
      }
    },
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  },
  server: {
    middlewareMode: false
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "./src/css/variables.scss";`
      }
    }
  }
});