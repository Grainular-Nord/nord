import { defineConfig } from 'vitest/config';
import { nordPreprocessor } from './src/vite.ts';

export default defineConfig({
    // Lets the runtime tests execute fixtures written with component tags
    plugins: [nordPreprocessor()],
});
