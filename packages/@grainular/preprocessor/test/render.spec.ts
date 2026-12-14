import { describe, expect, it } from 'vitest';
// @ts-expect-error Only the content mapper resolves `.nord` files, which this test is not checked with
import { render } from './fixture/valid.nord';

describe('runtime', () => {
    it('renders transformed templates with the Nørd runtime', async () => {
        const output = String(await render()).replace(/<!--.*?-->|\s*\n\s*/g, '');

        expect(output).toBe(
            '<main><section><h2>Tom &amp; Jerry (2)</h2><i>nø</i><b>new</b></section><section><h2>Empty (0)</h2></section></main>',
        );
    });
});
