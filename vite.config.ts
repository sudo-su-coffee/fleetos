import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';

const ignoreMissingPlugin = () => {
  return {
    name: 'ignore-missing',
    enforce: 'pre' as const,
    resolveId(source: any, importer: any) {
      if (!importer) return null;
      if (source.endsWith('.scss') || source.endsWith('.css') || source.endsWith('.svg')) {
        const resolvedPath = path.resolve(path.dirname(importer), source);
        if (!fs.existsSync(resolvedPath)) {
          return '\0mock-asset';
        }
      }
      return null;
    },
    load(id) {
      if (id === '\0mock-asset') {
        return 'export default ""';
      }
      return null;
    }
  };
};

export default defineConfig({
  plugins: [react(), ignoreMissingPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
