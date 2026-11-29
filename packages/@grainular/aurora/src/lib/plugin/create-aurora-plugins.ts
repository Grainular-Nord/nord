import type { PluginOption } from 'vite';
import type { ResolvedAuroraConfig } from '../config/resolve-config';
import { pluginAuroraCore } from './plugin-aurora-core';
import { pluginAuroraCss } from './plugin-aurora-css';
import { pluginAuroraLinks } from './plugin-aurora-links';
import { pluginAuroraLlms } from './plugin-aurora-llms';
import { pluginAuroraMarkdown } from './plugin-aurora-markdown';
import { pluginAuroraSearch } from './plugin-aurora-search';
import { pluginAuroraSitemap } from './plugin-aurora-sitemap';
import { pluginAuroraSsg } from './plugin-aurora-ssg';

export const createAuroraPlugins = (config: ResolvedAuroraConfig) => {
    const { plugin: core, getGeneratedContent } = pluginAuroraCore(config);

    return [
        pluginAuroraMarkdown(config),
        pluginAuroraSsg(config),
        core,
        config.llms && pluginAuroraLlms({ config, getGeneratedContent }),
        pluginAuroraLinks(),
        config.search && pluginAuroraSearch(),
        pluginAuroraSitemap(config),
        pluginAuroraCss(config),
    ] satisfies PluginOption[];
};
