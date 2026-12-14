import { type Plugin, transformWithOxc } from 'vite';
import { createLocator } from './output.ts';
import { transform } from './transform.ts';
import { TransformError } from './transform-error.ts';

/** Builds `.nord` files, which may use component tags in their `html` templates. */
export const nordPreprocessor = (): Plugin => ({
    name: 'nord-preprocessor',
    enforce: 'pre',
    async transform(code, id) {
        const [filename] = id.split('?');
        if (!filename.endsWith('.nord')) return null;

        try {
            const result = transform(code, { filename });
            // Vite does not know the extension, so the types have to be stripped here
            return await transformWithOxc(result?.code ?? code, filename, { lang: 'ts' }, result?.createMap());
        } catch (error) {
            if (!(error instanceof TransformError)) throw error;
            const { line, column } = createLocator(code)(error.offset);
            this.error({ message: error.message, id: filename, loc: { line: line + 1, column } });
        }
    },
});
