import type { ComponentFragment } from '@grainular/nord';
import type { AuroraPageMeta } from '../config/config';
import type { AuroraContentEntry } from './content-loader';
import { createPageLoader, type ImportContentLoader } from './create-page-loader';

export type ContentPage = {
    path: string;
    source: string;
    meta: AuroraPageMeta & { loader?: string };
    content: () => ComponentFragment;
};

type PageEntry = { page: ContentPage; path?: string; entry?: AuroraContentEntry };

const slugDirectory = '[...]';

const applyEntry = ({ page, path = page.path, entry }: PageEntry) => ({
    ...page,
    path,
    meta: { ...page.meta, ...entry?.meta },
    data: entry?.data,
});

const isValidSlug = (slug: unknown): slug is string =>
    typeof slug === 'string' &&
    slug.split('/').every((segment) => segment && segment !== '.' && segment !== '..' && !/[?#\\%]/.test(segment));

const expandPage = (loadEntries: ReturnType<typeof createPageLoader>) => async (page: ContentPage) => {
    const { path, source, meta } = page;
    const segments = path.split('/');
    const slugPosition = segments.indexOf(slugDirectory);
    if (slugPosition !== segments.lastIndexOf(slugDirectory)) {
        throw new Error(`Page ${source} may contain only one [...] directory.`);
    }

    const dynamic = slugPosition >= 0;
    if (!dynamic && meta.loader === undefined) return [applyEntry({ page })];

    const loaded = await loadEntries({ source, loader: meta.loader });
    if (!dynamic && !Array.isArray(loaded)) return [applyEntry({ page, entry: loaded })];

    const entries = Array.isArray(loaded) ? loaded : [loaded];
    const routeForSlug = dynamic
        ? (slug: string) => segments.with(slugPosition, slug).join('/')
        : (slug: string) => `${path.replace(/\/$/, '')}/${slug}`;

    return entries.map((entry) => {
        const slug = entry?.slug;
        if (!isValidSlug(slug)) throw new Error(`Invalid slug in loader for ${source}: ${String(slug)}`);

        return applyEntry({ page, path: routeForSlug(slug), entry });
    });
};

export const resolveContentRoutes = async (pages: ContentPage[], importLoader: ImportContentLoader) => {
    const loadEntries = createPageLoader(importLoader);
    const expanded = await Promise.all(pages.map(expandPage(loadEntries)));
    const routes = expanded.flat();

    // Check routes in source order so collision errors are independent of loader timing.
    const sourcesByPath = new Map([['/404', '404.html']]);
    for (const { path, source } of routes) {
        const previous = sourcesByPath.get(path);
        if (previous !== undefined) throw new Error(`Duplicate route ${path} from ${source} and ${previous}`);
        sourcesByPath.set(path, source);
    }

    return routes;
};
