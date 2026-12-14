import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { connect } from '../fixtures/connect.ts';

describe('documentation', async () => {
    const call = await connect();

    it('answers a question with the page that explains it', async () => {
        const { text } = await call('search_docs', { query: 'keyed $each list' });

        expect(text).toContain('Source: /structs/lists');
    });

    it('covers the ecosystem packages', async () => {
        const { text } = await call('search_docs', { query: 'form validation' });

        expect(text).toMatch(/^Source: \/ecosystem\/forms/);
    });

    it('returns a page by the path a search names', async () => {
        const { text } = await call('get_doc', { path: '/structs/lists' });

        expect(text).toContain('# Lists');
    });

    it('lists the pages when asked for one that does not exist', async () => {
        const { text, isError } = await call('get_doc', { path: '/nope' });

        expect(isError).toBe(true);
        expect(text).toContain('/structs/lists');
    });

    // A shell comment looks like a heading, and splitting there would cut the example in half.
    it('keeps code examples whole', async () => {
        const callFixture = await connect(fileURLToPath(new URL('../fixtures/pages', import.meta.url)));
        const { text } = await callFixture('search_docs', { query: 'install' });

        expect(text).toContain('# or with another package manager\nbun add @grainular/nord\n```');
    });
});
