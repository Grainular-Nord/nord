import { existsSync } from 'node:fs';
import { resolveRelativeFile } from '../path/resolve-relative-file';
import type { AuroraContentLoader } from './content-loader';

export type ImportContentLoader = (source: string) => Promise<{ default?: AuroraContentLoader }>;

type LoaderReference = {
    source: string;
    loader?: string;
};

export const createPageLoader = (importLoader: ImportContentLoader) => {
    const loaders = new Map<string, ReturnType<AuroraContentLoader>>();

    const loadEntries = async (source: string) => {
        const { default: load } = await importLoader(source);
        if (typeof load !== 'function') throw new Error(`Loader ${source} must have a default function export.`);

        const entries = await load();
        if (!entries || typeof entries !== 'object') {
            throw new Error(`Loader ${source} must return an entry or an array of entries.`);
        }

        return entries;
    };

    return ({ source: pageSource, loader }: LoaderReference) => {
        if (typeof loader !== 'string' || !/^\.\.?\//.test(loader)) {
            throw new Error(`Page ${pageSource} must specify a relative loader path in frontmatter.`);
        }

        const source = resolveRelativeFile(pageSource, loader);
        if (!existsSync(source)) throw new Error(`Loader ${source} referenced by ${pageSource} does not exist.`);

        const pending = loaders.get(source);
        if (pending) return pending;

        // Share the pending result when several pages reference the same loader.
        const entries = loadEntries(source);
        loaders.set(source, entries);
        return entries;
    };
};
