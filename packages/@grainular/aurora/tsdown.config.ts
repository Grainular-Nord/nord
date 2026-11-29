import { defineConfig } from 'tsdown';

const entry = {
    index: 'src/index.ts',
    'cli/index': 'src/cli/index.ts',
};

const runtimeEntry = {
    'runtime/index': 'src/runtime/index.ts',
};

// The ssg module shares the runtime's page-data scope with the ESM runtime
// instance Vite's SSR pipeline externalizes, so it only ships for ESM.
const esmEntry = {
    ...entry,
    ...runtimeEntry,
    ssg: 'src/lib/render/create-ssg-pages.ts',
};

const external = [
    'vite',
    '@shikijs/rehype',
    'shiki/core',
    'vite-plugin-nord-md',
    '@grainular/nord',
    '@grainular/grains',
    '@grainular/aurora/runtime',
];

export default defineConfig([
    // ESM bundle
    {
        entry: esmEntry,
        platform: 'node',
        format: ['esm'],
        outDir: 'dist/esm',
        external,
        dts: false,
        clean: true,
        sourcemap: true,
        splitting: false,
        treeshake: true,
        minify: false,
    },
    // CJS bundle
    {
        entry,
        platform: 'node',
        format: ['cjs'],
        outDir: 'dist/cjs',
        external,
        dts: false,
        clean: false,
        sourcemap: true,
        splitting: false,
        treeshake: true,
        minify: false,
    },
    // CJS runtime bundle, built on its own so it shares no commons chunk
    // with index/cli — a shared chunk would require() back into whichever
    // of the two half-initialized entries loads first, crashing at import time.
    {
        entry: runtimeEntry,
        platform: 'node',
        format: ['cjs'],
        outDir: 'dist/cjs',
        external,
        dts: false,
        clean: false,
        sourcemap: true,
        splitting: false,
        treeshake: true,
        minify: false,
    },
    // Types only
    {
        entry: esmEntry,
        outDir: 'dist/types',
        dts: { only: true },
        clean: false,
    },
]);
