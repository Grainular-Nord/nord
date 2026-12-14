import type { Page } from './page.types.ts';

export const listPages = (pages: Page[]) =>
    pages.map(({ path, title, description }) => `- ${path} — ${title}: ${description}`).join('\n');
