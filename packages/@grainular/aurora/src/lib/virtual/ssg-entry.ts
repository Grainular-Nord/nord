import type { ResolvedAuroraConfig } from '../config/resolve-config';
import { AURORA_CONFIG_ID } from '../plugin/constants';

export const createSsgEntry = (config: ResolvedAuroraConfig, base: string) => {
    const imports = config.content
        .map(({ source }, index) => `import * as page${index} from ${JSON.stringify(source)};`)
        .join('\n');
    const pages = config.content
        .map(
            ({ path, source }, index) =>
                `{ ...${JSON.stringify({ path, source })}, meta: page${index}.meta, content: page${index}.content }`,
        )
        .join(',\n');
    const notFound = config.notFoundSource
        ? `import { meta as notFoundMeta, content as notFoundContent } from ${JSON.stringify(config.notFoundSource)};`
        : 'const notFoundMeta = {}; const notFoundContent = null;';

    return `
        import { createSsgPages } from '@grainular/aurora/ssg';
        import config from ${JSON.stringify(AURORA_CONFIG_ID)};
        ${imports}
        ${notFound}

        export const { pages, generatedContent } = await createSsgPages({
            config,
            base: ${JSON.stringify(base)},
            sourcePages: [${pages}],
            notFoundMeta,
            notFoundContent,
            importLoader: (source) => import(/* @vite-ignore */ source),
        });
    `;
};
