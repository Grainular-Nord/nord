import type { Plugin } from 'vite';
import type { ResolvedAuroraConfig } from '../config/resolve-config';
import { renderStaticPages, type RenderedStaticPages } from '../render/render-static-pages';
import { createClientEntry } from '../virtual/client-entry';
import { AURORA_CLIENT_ENTRY } from './constants';
import { createIndexHtml } from './create-index-html';
import { devPageMiddleware } from './dev-page-middleware';
import { previewPageMiddleware } from './preview-page-middleware';

export const pluginAuroraCore = (config: ResolvedAuroraConfig) => {
    const resolvedClientEntry = `\0${AURORA_CLIENT_ENTRY}`;
    let base = '/';
    let command: 'build' | 'serve' = 'serve';
    let rendered: RenderedStaticPages | undefined;

    const plugin: Plugin = {
        name: 'aurora-core',
        config() {
            return {
                appType: 'custom',
                build: { rollupOptions: { input: AURORA_CLIENT_ENTRY } },
            };
        },
        configResolved(vite) {
            base = vite.base;
            command = vite.command;
        },
        async buildStart() {
            if (command === 'build') rendered = await renderStaticPages(config, base);
        },
        generateBundle(_options, bundle) {
            if (!rendered?.pages.length) return;

            const entry = Object.values(bundle).find((output) => output.type === 'chunk' && output.isEntry);
            if (!entry) this.error('Could not find the Aurora client entry.');

            const stylesheets = Object.values(bundle)
                .filter((output) => output.type === 'asset' && output.fileName.endsWith('.css'))
                .map((output) => output.fileName);

            for (const page of rendered.pages) {
                const fileName =
                    page.fileName ?? (page.path === '/' ? 'index.html' : `${page.path.slice(1)}/index.html`);
                const depth = fileName.split('/').length - 1;
                const assetUrl = (fileName: string) =>
                    base === './' || base === '' ? `${'../'.repeat(depth)}${fileName}` : `${base}${fileName}`;

                this.emitFile({
                    type: 'asset',
                    fileName,
                    source: createIndexHtml(
                        assetUrl(entry.fileName),
                        page,
                        stylesheets.map((stylesheet) => assetUrl(stylesheet)),
                    ),
                });
            }
        },
        resolveId(id) {
            if (id === AURORA_CLIENT_ENTRY) return resolvedClientEntry;
        },
        load(id) {
            if (id === resolvedClientEntry) return createClientEntry(config);
        },
        configureServer(server) {
            server.middlewares.use(devPageMiddleware(server, base));
        },
        configurePreviewServer(server) {
            server.middlewares.use(previewPageMiddleware(server, base));
        },
    };

    return { plugin, getGeneratedContent: () => rendered?.generatedContent ?? [] };
};
