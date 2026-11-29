import {
    builtInLayouts,
    createSsgRuntime,
    DefaultNotFoundContent,
    NotFound,
    parseConfig,
    renderComponentHost,
} from '@grainular/aurora/runtime';
import type { AuroraConfig, AuroraLayoutProps, AuroraPageMeta, AuroraSlots } from '../config/config';
import type { ImportContentLoader } from '../content/create-page-loader';
import { resolveContentRoutes, type ContentPage } from '../content/resolve-content-routes';
import { createPageRenderer } from './create-page-renderer';

type Options = {
    config: AuroraConfig;
    base: string;
    sourcePages: ContentPage[];
    notFoundMeta: AuroraPageMeta;
    notFoundContent: ContentPage['content'] | null;
    importLoader: ImportContentLoader;
};

const resolveSlots = async (definitions: AuroraSlots = {}, namespace: string) => {
    const entries = await Promise.all(
        Object.entries(definitions).map(async ([key, { client, host, component }]) => {
            const { default: render } = await component();
            // Layouts can share slot names, but each client host needs a distinct identifier.
            const name = `${namespace}:${key}`;
            return [
                key,
                (props: Record<string, unknown>) => renderComponentHost({ name, client, host }, render, props),
            ] as const;
        }),
    );

    return Object.fromEntries(entries);
};

const resolveLayouts = async (definitions: NonNullable<AuroraConfig['layouts']>) => {
    const layouts = await Promise.all(
        definitions.map(async ({ layout, name, slots }) => {
            const { default: render } = await layout();
            const resolvedSlots = await resolveSlots(slots, name);
            return [name, (props: AuroraLayoutProps) => render({ ...props, slots: resolvedSlots })] as const;
        }),
    );

    return new Map(layouts);
};

export const createSsgPages = async ({
    config,
    base,
    sourcePages,
    notFoundMeta,
    notFoundContent,
    importLoader,
}: Options) => {
    const { navigation, page: document, search, site } = parseConfig(config);
    const runtime = createSsgRuntime({ navigation, search, site }, base);
    const generatedAt = new Date().toISOString();

    // Content, layouts and slots resolve independently of one another.
    const [contentRoutes, layouts, slots] = await Promise.all([
        resolveContentRoutes(sourcePages, importLoader),
        resolveLayouts([...builtInLayouts, ...(config.layouts ?? [])]),
        resolveSlots(config.slots, 'app'),
    ]);
    const renderPage = createPageRenderer({ runtime, document, generatedAt, layouts, slots });

    const contentPages = contentRoutes.map(renderPage);
    const notFound = renderPage({
        path: '/404',
        linkPath: '/',
        fileName: '404.html',
        status: 404,
        meta: {
            title: 'Page not found',
            description: 'The requested page could not be found.',
            layout: 'page',
            robots: 'noindex',
            ...notFoundMeta,
        },
        content: () =>
            NotFound({ home: runtime.routeHref('/', '/'), children: notFoundContent?.() ?? DefaultNotFoundContent() }),
    });

    return {
        pages: [...contentPages, notFound],
        generatedContent: contentRoutes.map(({ path, source, meta, data }) => ({ path, source, meta, data })),
    };
};
