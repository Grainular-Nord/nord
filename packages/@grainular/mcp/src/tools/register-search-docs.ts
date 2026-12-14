import type { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod';
import { listPages } from '../docs/list-pages.ts';
import type { Page } from '../docs/page.types.ts';
import { searchPages } from '../docs/search-pages.ts';
import { textResult } from './text-result.ts';
import { READ_ONLY } from './tool.constants.ts';

export const registerSearchDocs = (server: McpServer, pages: Page[]) =>
    server.registerTool(
        'search_docs',
        {
            title: 'Search the Nørd documentation',
            description:
                'Find documentation sections, examples and recommended patterns for Nørd and its ecosystem packages ' +
                '(Router, Forms, Resource, Silo, Styled, Custom Elements, Aurora).',
            inputSchema: z.object({
                query: z.string().describe('Keywords, e.g. "keyed list rendering"'),
                limit: z.number().int().min(1).max(10).default(5),
            }),
            annotations: READ_ONLY,
        },
        async ({ query, limit }) => {
            const sections = searchPages({ pages, query, limit });
            if (!sections.length) return textResult(`No matches. Available pages:\n${listPages(pages)}`);

            const results = sections.map(({ path, content }) => `Source: ${path}\n\n${content}`);
            return textResult(results.join('\n\n---\n\n'));
        },
    );
