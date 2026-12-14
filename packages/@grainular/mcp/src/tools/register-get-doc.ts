import type { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod';
import { listPages } from '../docs/list-pages.ts';
import type { Page } from '../docs/page.types.ts';
import { errorResult } from './error-result.ts';
import { textResult } from './text-result.ts';
import { READ_ONLY } from './tool.constants.ts';

export const registerGetDoc = (server: McpServer, pages: Page[]) =>
    server.registerTool(
        'get_doc',
        {
            title: 'Read a Nørd documentation page',
            description: 'Return a full documentation page. Omit the path to list all pages.',
            inputSchema: z.object({
                path: z.string().optional().describe('Page path, e.g. "/structs/lists"'),
            }),
            annotations: READ_ONLY,
        },
        async ({ path }) => {
            if (!path) return textResult(listPages(pages));

            const page = pages.find((entry) => entry.path === path);
            if (!page) return errorResult(`Unknown page "${path}". Available pages:\n${listPages(pages)}`);

            return textResult(page.content);
        },
    );
