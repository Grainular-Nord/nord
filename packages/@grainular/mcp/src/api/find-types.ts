import { readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';

type InstalledTypes = {
    name: string;
    version: string;
    source: string;
};

/** Finds a package the way Node does: in `node_modules` of `root` or any directory above it. */
export const findTypes = async (root: string, name: string): Promise<InstalledTypes | undefined> => {
    const directory = resolve(root);
    const packageDirectory = join(directory, 'node_modules', name);
    const manifest = await readFile(join(packageDirectory, 'package.json'), 'utf8').catch(() => undefined);

    if (!manifest) {
        const parent = dirname(directory);
        return parent === directory ? undefined : findTypes(parent, name);
    }

    const { version, types } = JSON.parse(manifest);
    if (!types) return;

    return { name, version, source: await readFile(join(packageDirectory, types), 'utf8') };
};
