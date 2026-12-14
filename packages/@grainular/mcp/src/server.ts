import { McpServer } from '@modelcontextprotocol/server';
import type { Page } from './docs/page.types.ts';
import { registerGetApi } from './tools/register-get-api.ts';
import { registerGetDoc } from './tools/register-get-doc.ts';
import { registerSearchDocs } from './tools/register-search-docs.ts';

type ServerOptions = {
    pages: Page[];
    /** Project directory used to look up installed packages. */
    root: string;
    version: string;
};

// Sent to the client on connect, so an agent knows when to reach for the tools.
const instructions =
    'Nørd (@grainular/nord) is a small UI framework with its own APIs; do not assume React or Lit semantics. ' +
    'Use search_docs before writing Nørd code, also for routing, forms, data fetching, stores and styling, ' +
    'and get_api to confirm signatures against the installed version.';

export const createServer = ({ pages, root, version }: ServerOptions) => {
    const server = new McpServer({ name: '@grainular/mcp', version }, { instructions });

    registerSearchDocs(server, pages);
    registerGetDoc(server, pages);
    registerGetApi(server, root);

    return server;
};
