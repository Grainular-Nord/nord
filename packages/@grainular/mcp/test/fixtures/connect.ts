import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/client';
import { InMemoryTransport } from '@modelcontextprotocol/server';
import { loadPages } from '../../src/docs/load-pages.ts';
import { createServer } from '../../src/server.ts';

/** The documentation the package ships with. */
export const SITE_DOCS = fileURLToPath(new URL('../../../../../sites/docs.nordjs.dev/docs', import.meta.url));

/** The repository itself, a project with the Nørd packages installed. */
const REPOSITORY = fileURLToPath(new URL('../../../../../', import.meta.url));

/** Connects a real client to a real server and returns a way to call its tools. */
export const connect = async (docs = SITE_DOCS) => {
    const server = createServer({ pages: await loadPages(docs), root: REPOSITORY, version: '0.0.0' });
    const client = new Client({ name: 'test', version: '0.0.0' });
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();

    await server.connect(serverTransport);
    await client.connect(clientTransport);

    return async (name: string, args: Record<string, unknown>) => {
        const { content, isError = false } = await client.callTool({ name, arguments: args });
        const [first] = content as { text: string }[];

        return { text: first!.text, isError };
    };
};
