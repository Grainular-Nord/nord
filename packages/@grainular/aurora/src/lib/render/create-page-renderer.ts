import { renderToString } from '@grainular/nord';
import { $pageMeta, App, context, withPageData } from '@grainular/aurora/runtime';
import type { AppProps } from '../../runtime/app';
import type { createSsgRuntime } from '../../runtime/lib/create-ssg-runtime';
import type { AuroraPageConfig, AuroraStaticPage } from '../config/config';
import type { ContentPage } from '../content/resolve-content-routes';

type PageRendererOptions = Pick<AppProps, 'layouts' | 'slots'> & {
    runtime: ReturnType<typeof createSsgRuntime>;
    document: AuroraPageConfig;
    generatedAt: string;
};

type RenderPage = Pick<ContentPage, 'path' | 'meta' | 'content'> &
    Pick<AuroraStaticPage, 'data' | 'fileName' | 'status'> & {
        linkPath?: string;
    };

export const createPageRenderer = ({ runtime, document, generatedAt, layouts, slots }: PageRendererOptions) => {
    const publicUrl = (target: string) => {
        if (!runtime.deploymentRoot) return;
        return new URL(target.replace(/^\//, ''), runtime.deploymentRoot).href;
    };

    return ({ path, linkPath = path, meta, content, data, fileName, status }: RenderPage) => {
        const site = runtime.resolveSiteConfig(path, linkPath);
        const title = [meta.title, site.title].filter(Boolean).join(' | ');
        const description = meta.description ?? site.description;
        const social = {
            siteName: site.title,
            url: publicUrl(path),
            image: site.image && (publicUrl(site.image) ?? site.image),
        };

        let lastUpdated: string | undefined;
        if (meta.lastUpdated === true) lastUpdated = generatedAt;

        context.set(site);
        // Markdown directives and layout slots can read data while creating their fragments.
        return withPageData({ data: data ?? {}, path }, () => ({
            path,
            data,
            fileName,
            markup: renderToString(() => App({ meta, content: content(), lastUpdated, layouts, slots })),
            head: $pageMeta({ ...meta, title, description, ...document }, social).render(),
            language: document.language ?? 'en',
            status,
        }));
    };
};
