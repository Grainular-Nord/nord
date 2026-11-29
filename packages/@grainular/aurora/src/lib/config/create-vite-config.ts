import { createLogger, mergeConfig, type InlineConfig } from 'vite';
import { createAuroraPlugins } from '../plugin/create-aurora-plugins';
import type { ResolvedAuroraConfig } from './resolve-config';

type CommandOverrides = Pick<InlineConfig, 'mode' | 'preview' | 'server'>;

export const createViteConfig = (config: ResolvedAuroraConfig, overrides: CommandOverrides = {}): InlineConfig => {
    const vite: InlineConfig = mergeConfig(config.vite, overrides);

    return {
        ...vite,
        appType: 'custom',
        configFile: false,
        customLogger: vite.customLogger ?? createLogger(vite.logLevel, { prefix: '[aurora]' }),
        root: config.root,
        plugins: [...(vite.plugins ?? []), ...createAuroraPlugins(config)],
    };
};
