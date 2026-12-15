import { globSync } from 'node:fs';
import { basename, join } from 'node:path';

const categories = ['primitives', 'core', 'composables', 'interactables'];
const capitalize = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

export function componentPages(root = join(process.cwd(), '../../packages/@grainular/runes/src')) {
    const seen = new Set<string>();
    return categories.flatMap((category) =>
        globSync(category + '/*/*.md', { cwd: root })
            .map((file) => {
                const slug = basename(file, '.md');
                if (seen.has(slug)) throw new Error('Duplicate Runes component slug: ' + slug);
                seen.add(slug);
                return {
                    slug,
                    name: slug.split('-').map(capitalize).join(''),
                    category: category === 'core' ? 'Helpers' : capitalize(category),
                };
            })
            .sort((a, b) => a.name.localeCompare(b.name)),
    );
}

export type ComponentPage = ReturnType<typeof componentPages>[number];

export function navigation() {
    const pages = componentPages();
    return [...new Set(pages.map((page) => page.category))].map((label) => ({
        label,
        children: pages
            .filter((page) => page.category === label)
            .map(({ name, slug }) => ({ label: name, path: '/' + slug })),
    }));
}
