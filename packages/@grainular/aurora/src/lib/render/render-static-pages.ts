import { createServer } from 'vite';
import type { ResolvedAuroraConfig } from '../config/resolve-config';
import { AURORA_SSG_ENTRY } from '../plugin/constants';
import { pluginAuroraMarkdown } from '../plugin/plugin-aurora-markdown';
import { pluginAuroraSsg } from '../plugin/plugin-aurora-ssg';
import type { createSsgPages } from './create-ssg-pages';

export type RenderedStaticPages = Awaited<ReturnType<typeof createSsgPages>>;

export const renderStaticPages = async (config: ResolvedAuroraConfig, base: string) => {
    const server = await createServer({
        appType: 'custom',
        base,
        configFile: false,
        logLevel: 'silent',
        plugins: [pluginAuroraMarkdown(config), pluginAuroraSsg(config)],
        root: config.root,
        server: { middlewareMode: true },
    });

    try {
        return (await server.ssrLoadModule(AURORA_SSG_ENTRY)) as RenderedStaticPages;
    } finally {
        await server.close();
    }
};
