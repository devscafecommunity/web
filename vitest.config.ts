import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/lib/**/*.ts', 'src/i18n/**/*.ts', 'src/data/**/*.ts'],
      // O arranque WebGL depende de um contexto gráfico real; a lógica que
      // ele usa (tamanhos, cores, Bayer) vive em dither.ts e é testada lá.
      exclude: ['src/lib/dither-runtime.ts', 'src/lib/shader.ts'],
      thresholds: { lines: 80, functions: 80, statements: 80, branches: 80 },
    },
  },
});
