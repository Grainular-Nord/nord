import { readdir, readFile } from 'node:fs/promises';
import { join, sep } from 'node:path';
import type { Page } from './page.types.ts';

const FRONTMATTER = /^---\s*\n([\s\S]*?)\n---\s*\n/;

const readValue = (frontmatter: string, key: string) =>
    frontmatter.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1]?.trim();

// Mirrors the site's routing: `structs/index.md` is served at `/structs`.
const toRoute = (file: string) =>
    `/${file
        .split(sep)
        .join('/')
        .replace(/\.md$/, '')
        .replace(/(^|\/)index$/, '')}`;

const loadPage = async (directory: string, file: string): Promise<Page> => {
    const markdown = await readFile(join(directory, file), 'utf8');
    const frontmatter = markdown.match(FRONTMATTER)?.[1] ?? '';
    const path = toRoute(file);

    return {
        path,
        title: readValue(frontmatter, 'title') ?? path,
        description: readValue(frontmatter, 'description') ?? '',
        content: markdown.replace(FRONTMATTER, '').trim(),
    };
};

export const loadPages = async (directory: string) => {
    const files = await readdir(directory, { recursive: true });
    const pages = await Promise.all(
        files.filter((file) => file.endsWith('.md')).map((file) => loadPage(directory, file)),
    );

    return pages.toSorted((left, right) => left.path.localeCompare(right.path));
};
