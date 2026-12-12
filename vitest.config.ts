import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './vitest.setup.ts',
    coverage: {
      enabled: true,
    },
    include: ['./src/**/*.test.ts', './src/**/*.test.tsx'],
    // The library's dist uses extensionless relative imports, which Node cannot resolve; let Vite process it
    server: { deps: { inline: ['@tyalau/ui'] } },
  },
})
