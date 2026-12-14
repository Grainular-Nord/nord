#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { loadPages } from './docs/load-pages.ts';
import { createServer } from './server.ts';

// `--root` covers clients that start the server outside the project they are working on.
const { values } = parseArgs({ options: { root: { type: 'string', default: process.cwd() } } });

// Both paths are relative to the bundled entry in `bin/`.
const { version } = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
const pages = await loadPages(fileURLToPath(new URL('../docs', import.meta.url)));

serveStdio(() => createServer({ pages, root: values.root, version }));
