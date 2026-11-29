import rehypeStringify from 'rehype-stringify';
import remarkDirective from 'remark-directive';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { type PluggableList, unified } from 'unified';
import 'vfile-matter';
import { matter } from 'vfile-matter';
import type { NodeData } from '..';
import { collectHeadings, type MarkdownHeading } from './collect-headings';
import { createOutputFile } from './create-output-file';
import { remarkPluginComponents } from './remark-plugin-components';

type MarkdownOptions = {
    code: string;
    components: Map<string, string>;
    remarkPlugins: PluggableList;
    rehypePlugins: PluggableList;
    deferContent: boolean;
};

export const parseMarkdown = async ({
    code,
    components,
    remarkPlugins,
    rehypePlugins,
    deferContent,
}: MarkdownOptions) => {
    const headings: MarkdownHeading[] = [];
    const nodes = new Map<string, NodeData>();
    const processor = unified()
        .use(remarkParse)
        .use(remarkGfm)
        // Frontmatter
        .use(remarkFrontmatter, ['yaml'])
        .use(() => (_, file) => matter(file))

        // Custom directives
        .use(remarkDirective)
        .use(remarkPlugins)
        .use(remarkPluginComponents(components, nodes, rehypePlugins))

        // Other plugins
        .use(remarkRehype)
        .use(rehypePlugins)
        .use(collectHeadings(headings))
        .use(rehypeStringify);

    const { data, value } = await processor.process(code);
    const frontmatter = (data.matter ?? {}) as Record<string, unknown>;
    const meta = { ...frontmatter, headings };

    return {
        code: createOutputFile({ content: String(value), meta, components, nodes, deferContent }),
        map: null,
    };
};
