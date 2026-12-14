import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import { connect } from '../fixtures/connect.ts';

describe('signatures', async () => {
    const call = await connect();
    const manifest = new URL('../../../nord/package.json', import.meta.url);
    const nord = JSON.parse(await readFile(manifest, 'utf8'));

    it('describes an export of the installed version, with the types it refers to', async () => {
        const { text } = await call('get_api', { name: '$each' });

        expect(text).toContain(`@grainular/nord@${nord.version}: $each`);
        expect(text).toContain('export declare const $each');
        expect(text).toContain('type EachStruct<T>');
    });

    it('finds an export by its public name when it is declared under another', async () => {
        const { text } = await call('get_api', { name: 'html' });

        expect(text).toContain('html (declared as templateParser)');
        expect(text).toContain('declare const templateParser');
    });

    it('can describe every export it lists', async () => {
        const { text } = await call('get_api', {});
        const names = text.split('exports: ')[1]!.split(', ');
        const results = await Promise.all(names.map((name) => call('get_api', { name })));

        expect(names).toContain('mount');
        expect(names.filter((_, position) => results[position]!.isError)).toEqual([]);
    });

    it('rejects an export that does not exist', async () => {
        const { isError } = await call('get_api', { name: 'useState' });

        expect(isError).toBe(true);
    });

    it('says so when a package is not installed', async () => {
        const { text, isError } = await call('get_api', { package: '@grainular/absent' });

        expect(isError).toBe(true);
        expect(text).toContain('--root');
    });
});
