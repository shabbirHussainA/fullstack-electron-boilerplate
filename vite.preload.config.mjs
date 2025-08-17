import { defineConfig } from 'vite';

// https://vitejs.dev/config
export default defineConfig({
  resolve: {
    browserField: false,
    conditions: ['node'],
    mainFields: ['module', 'jsnext:main', 'jsnext']
  },
  build: {
    rollupOptions: {
      external: ['electron']
    },
    outDir: '.vite/build',
    emptyOutDir: false,
    target: 'node18',
    minify: false,
    sourcemap: 'inline'
  }
});
