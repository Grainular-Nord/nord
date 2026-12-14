import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

// Runs the compiler as a project would, with the built content mapper
const compiler = join(dirname(createRequire(import.meta.url).resolve('typescript-next/package.json')), 'bin/tsc');
const project = resolve(import.meta.dirname, 'fixture');
const check = (...options: string[]) => {
    const { stdout } = spawnSync(
        process.execPath,
        [compiler, '--runExternalCode', '--pretty', 'false', '-p', 'tsconfig.json', ...options],
        { cwd: project, encoding: 'utf8' },
    );

    return { stdout, errors: [...stdout.matchAll(/^(\S+)\((\d+),(\d+)\): error TS(\d+)/gm)] };
};

describe.each([
    ['strict', []],
    ['relaxed', ['--strict', 'false', '--strictFunctionTypes', 'false']],
])('tsc with the content mapper, %s', (_, options) => {
    const { stdout, errors } = check(...options);

    it('accepts valid component tags', () => {
        expect(errors.filter(([, file]) => file !== 'invalid.nord')).toEqual([]);
    });

    it('reports prop errors at their position in the source', () => {
        const found = errors.map(([, , line, column, code]) => `${line}:${column} TS${code}`);

        expect(found).toMatchInlineSnapshot(`
          [
            "6:10 TS2345",
            "7:25 TS2322",
            "8:25 TS2353",
            "9:10 TS2554",
            "10:10 TS2345",
            "11:16 TS2322",
            "12:10 TS2304",
            "14:14 TS2322",
            "17:32 TS2345",
            "21:30 TS2349",
          ]
        `);
    });

    it('says why a component which takes a value cannot be used as a tag', () => {
        expect(stdout).toContain('Tags pass a props object, take ({ name }) instead of a value');
    });
});
