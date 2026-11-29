import type { PluggableList } from 'unified';
import type { Plugin } from 'vite';
import { parseMarkdown } from './lib/parse-markdown';

export type ComponentDefinition = { identifier: string; importPath: string };
export type NodeData = { name: string; props: string; children: string };
type PluginOptions = {
    components: ComponentDefinition[];
    remarkPlugins?: PluggableList;
    rehypePlugins?: PluggableList;
    transforms?: ((code: string, id: string) => string | Promise<string>)[];
    /** Export content as a factory so the caller can set up page context before rendering. */
    deferContent?: boolean;
};
export const nordMarkdown = ({
    components,
    remarkPlugins = [],
    rehypePlugins = [],
    transforms = [],
    deferContent = false,
}: PluginOptions): Plugin => {
    const componentMap = new Map(components.map(({ identifier, importPath }) => [identifier, importPath]));

    return {
        name: 'nord-markdown',
        enforce: 'pre',
        transform: async (code, id) => {
            if (!id.endsWith('.md')) return;

            // Each transform receives the output of the previous one.
            let transformed = code;
            for (const fn of transforms) {
                transformed = await fn(transformed, id);
            }

            return parseMarkdown({
                code: transformed,
                components: componentMap,
                remarkPlugins,
                rehypePlugins,
                deferContent,
            });
        },
    };
};
