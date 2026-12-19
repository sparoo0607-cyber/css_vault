import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          codemirror: [
            '@uiw/react-codemirror',
            '@codemirror/lang-html',
            '@codemirror/lang-css',
            '@codemirror/lang-javascript',
            '@codemirror/theme-one-dark',
            '@codemirror/view',
            '@codemirror/state',
          ],
          utilities: ['prismjs', 'jszip', 'lucide-react', 'framer-motion'],
        },
      },
    },
  },
});
