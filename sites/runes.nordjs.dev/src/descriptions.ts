import type { AuroraPageMeta } from '@grainular/aurora';
import type { ComponentFragment } from '@grainular/nord';

// Aurora compiles these modules on the server with the same Markdown pipeline as the guides.
type Guide = { meta: AuroraPageMeta; content: () => ComponentFragment };
const descriptions = import.meta.glob<Guide>('../../../packages/@grainular/runes/src/*/*/*.md', { eager: true });

const markdown = import.meta.glob<string>('../../../packages/@grainular/runes/src/*/*/*.md', {
    eager: true,
    query: '?raw',
    import: 'default',
});
export function guideFor(category: string, slug: string) {
    const matches = Object.keys(descriptions).filter(
        (path) => path.includes('/src/' + category.toLowerCase() + '/') && path.endsWith('/' + slug + '.md'),
    );
    const [path] = matches;
    if (!path || matches.length !== 1)
        throw new Error(`Expected one description for ${category}/${slug}, found ${matches.length}`);
    return { ...descriptions[path]!, markdown: markdown[path] };
}
