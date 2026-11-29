import type { NodeData } from '..';
import { escapeHtmlString } from './escape-html-string';

type OutputOptions = {
    content: string;
    meta: Record<string, unknown>;
    components: Map<string, string>;
    nodes: Map<string, NodeData>;
    deferContent: boolean;
};

export const createOutputFile = ({ content, meta, components, nodes, deferContent }: OutputOptions) => {
    const componentEntries = Array.from(components, ([id, path]) => `import { ${id} } from "${path}";\n`);

    let template = escapeHtmlString(content);
    // Parent directives are inserted before their nested child markers are
    // expanded, so nested component expressions remain inside the parent.
    for (const [key, { name, props, children }] of Array.from(nodes).reverse()) {
        const insert = `\${${name}({...${props}, children: html\`${children}\`})}`;
        template = template.replace(`{{${key}}}`, insert);
    }

    // A page generator may need to set up per-page context before components run.
    const fragment = `html\`${template}\``;
    const contentExport = deferContent ? `() => ${fragment}` : fragment;

    return `
import { html } from "@grainular/nord";

// Registered components
${componentEntries.join('')}

// Content (Frontmatter & Fragment)
export const meta = ${JSON.stringify(meta)};
export const content = ${contentExport};
`;
};
