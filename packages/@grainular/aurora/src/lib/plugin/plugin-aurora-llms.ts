import type { Plugin } from 'vite';
import type { ResolvedAuroraConfig } from '../config/resolve-config';
import { createLlmsFull } from '../llms/create-llms-full';
import { createLlmsIndex } from '../llms/create-llms-index';
import { createLlmsPage } from '../llms/create-llms-page';
import { loadLlmsPages } from '../llms/load-llms-pages';
import type { RenderedStaticPages } from '../render/render-static-pages';

const LLMS_INDEX = 'llms.txt';
const LLMS_FULL = 'llms-full.txt';
const encoder = new TextEncoder();

type LlmsPluginOptions = {
    config: ResolvedAuroraConfig;
    getGeneratedContent: () => RenderedStaticPages['generatedContent'];
};

export const pluginAuroraLlms = ({ config, getGeneratedContent }: LlmsPluginOptions): Plugin => {
    let base = '/';

    return {
        name: 'aurora-llms',
        configResolved(vite) {
            base = vite.base;
        },
        async generateBundle() {
            const pages = await loadLlmsPages({ routes: getGeneratedContent(), navigation: config.navigationTree });
            const assets: [string, string][] = [
                [LLMS_INDEX, createLlmsIndex(config, pages, base)],
                [LLMS_FULL, createLlmsFull(pages)],
                ...pages.map(createLlmsPage),
            ];

            // Emit bytes to preserve the UTF-8 BOM in the output files.
            for (const [fileName, source] of assets) {
                this.emitFile({ type: 'asset', fileName, source: encoder.encode(`\uFEFF${source}`) });
            }
        },
    };
};
