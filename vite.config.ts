import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Library build: dist/index.js (ESM) + dist/styles.css. React and Radix stay external.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'index' },
    cssCodeSplit: false,
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^@radix-ui\//],
      output: { assetFileNames: (a) => (a.names?.[0]?.endsWith('.css') ? 'styles.css' : '[name][extname]') },
    },
  },
});
