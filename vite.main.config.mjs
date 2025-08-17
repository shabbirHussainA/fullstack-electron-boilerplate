import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    browserField: false,
    conditions: ['node'],
    mainFields: ['module', 'jsnext:main', 'jsnext']
  },
  build: {
    rollupOptions: {
      external: [
        'electron',
        'express',
        'cors',
        'http',
        'path',
        'fs',
        'os',
        'url',
        'electron-squirrel-startup'
      ],
      output: {
        format: 'es'
      }
    },
    outDir: '.vite/build',
    emptyOutDir: true,
    target: 'node18',
    minify: false,
    sourcemap: 'inline'
  }
});
