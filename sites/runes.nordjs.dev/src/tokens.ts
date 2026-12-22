import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Token = { name: string; value: string; theme?: string };

function declarations(file: string, theme?: string): Token[] {
    const css = readFileSync(join(process.cwd(), '../../packages/@grainular/runes/themes', file + '.css'), 'utf8');
    return [...css.matchAll(/(--runes-[\w-]+): ([^;]+);/g)].map(([, name, value]) => ({
        name: name!,
        value: value!,
        theme,
    }));
}

// A property belongs to the component it is named after, so `--runes-card-padding` is listed on the Card page.
export function componentTokens(slug: string, slugs: string[]) {
    const longer = slugs.filter((other) => other.startsWith(slug + '-'));
    const named = (name: string, component: string) => name.startsWith(`--runes-${component}-`);

    return [...declarations('definitions'), ...declarations('runes', 'Runes'), ...declarations('aurora', 'Aurora')]
        .filter(({ name }) => named(name, slug) && !longer.some((other) => named(name, other)))
        .sort((a, b) => a.name.localeCompare(b.name));
}
