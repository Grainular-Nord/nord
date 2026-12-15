import type { Preview } from './examples';

const modules = import.meta.glob<Preview>('./*.preview.ts', {
    eager: true,
    import: 'default',
});

export const previewFor = (slug: string) => modules['./' + slug + '.preview.ts'];
