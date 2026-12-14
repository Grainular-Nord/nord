import { defineConfig } from 'tsdown';

export default defineConfig({
    entry: ['src/index.ts', 'src/vite.ts', 'src/content-mapper.ts'],
    platform: 'node',
    format: ['esm'],
    outDir: 'dist/esm',
    dts: true,
    clean: true,
});
