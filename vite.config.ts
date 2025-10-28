/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(__dirname, 'src/main.tsx'),
      name: 'ChatAgentWidget',
      fileName: (format) => `chat-agent-widget.${format}.js`,
      formats: ['umd', 'es'],
    },
    rollupOptions: {
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'chat-agent-widget.css';
          }
          return assetInfo.name!;
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setup-test.ts'],
    include: ['./src/**/*.{test,spec}.ts', './src/**/*.{test,spec}.tsx'],
    server: {
      deps: {
        inline: ['@rimac-seguros/ride-system-components'],
      },
    },
    css: false,
    coverage: {
      provider: 'v8',
      include: ['src/**/*'],
      exclude: [
        'src/api/**/*',
        'src/toolbox/**/*',
        'src/store/**/*',
        'src/vite-env.d.ts',
        'src/main.tsx',
        'src/main-dev.tsx',
        'src/styles/*',
      ],
    },
  },
});
