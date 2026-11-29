import { readFile } from 'node:fs/promises';
import type { ResolvedNavigationItem } from '../config/resolve-config';
import type { RenderedStaticPages } from '../render/render-static-pages';
import { readFrontmatterValue, stripFrontmatter } from './frontmatter';

type LlmsPagesOptions = {
    routes: RenderedStaticPages['generatedContent'];
    navigation: ResolvedNavigationItem[];
};

export const loadLlmsPages = async ({ routes, navigation }: LlmsPagesOptions) => {
    const pages = await Promise.all(
        routes.map(async ({ path, source, meta, data }) => {
            const markdown = await readFile(source, 'utf8');
            if (readFrontmatterValue(markdown, 'llms') === 'false') return;

            // Dynamic pages share one Markdown template across every generated
            // route; its body alone would read identically for each entry, so
            // the loader's own data stands in for the entry-specific content.
            const body = stripFrontmatter(markdown);
            const content = data ? `${body}\n\n\`\`\`json\n${JSON.stringify(data, null, 2)}\n\`\`\`` : body;

            return {
                content,
                description: meta.description ?? readFrontmatterValue(markdown, 'description'),
                label: meta.title ?? readFrontmatterValue(markdown, 'title') ?? path,
                path,
            };
        }),
    );

    const order = new Map<string, number>();
    const visit = (items: ResolvedNavigationItem[]) => {
        for (const item of items) {
            if (item.path) order.set(item.path, order.size);
            visit(item.children);
        }
    };

    visit(navigation);

    return pages
        .filter((page) => page !== undefined)
        .sort((left, right) => (order.get(left.path) ?? Infinity) - (order.get(right.path) ?? Infinity));
};
