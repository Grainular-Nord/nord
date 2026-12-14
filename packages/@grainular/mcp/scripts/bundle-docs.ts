// Copies the documentation site's Markdown into the package, so the server works offline.
import { cp, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../../../../sites/docs.nordjs.dev/docs', import.meta.url));
const target = fileURLToPath(new URL('../docs', import.meta.url));

// Site-only pages that carry no information about Nørd itself.
const excluded = ['404.md', 'llms.md', 'mcp.md'];

await rm(target, { recursive: true, force: true });
await cp(source, target, {
    recursive: true,
    filter: (path) => !excluded.some((name) => path.endsWith(name)),
});
