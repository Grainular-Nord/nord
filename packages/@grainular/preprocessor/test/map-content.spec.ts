import { describe, expect, it } from 'vitest';
import { mapContent } from '../src/map-content';

const source = 'import { Card } from \'./card.nord\';\nexport const v = () => html`<Card title="a">x</Card>`;\n';

describe('mapContent', () => {
    const { text, mappings } = mapContent('/app.nord', source);

    it('maps copied code to identical text', () => {
        for (const [virtual, length, original, originalLength, kind] of mappings) {
            if (kind !== 0) continue;
            expect(text.slice(virtual, virtual + length)).toBe(source.slice(original, original + originalLength));
        }
    });

    it('enables editor features for copied code only', () => {
        expect(mappings.every(([, , , , kind, features]) => (kind === 0) === (features !== 0))).toBe(true);
    });

    it('reports broken markup as a diagnostic on the original source', () => {
        const result = mapContent('/app.nord', 'html`<Card>`;');

        expect(result.diagnostics[0].start).toBe(5);
    });

    // Without this, editors do not suggest imports for what is being typed
    it('adds an empty span where copied code ends', () => {
        const code = 'html`<Car/>`;';
        const { mappings } = mapContent('/app.nord', code);
        const end = code.indexOf('/>');

        expect(mappings.some(([, length, origin, , kind]) => kind === 0 && length === 0 && origin === end)).toBe(true);
    });

    describe('while typing', () => {
        const other = 'export const b = html`<Kept a=${1} />`;';
        const states = {
            'a lone name': 'html`<Cou`',
            'an open tag': 'html`<div><Counter</div>`',
            'an attribute': 'html`<Counter so`',
            'a missing value': 'html`<Counter a=`',
            'an open quote': 'html`<Counter a="x`',
            'no closing tag': 'html`<Counter><p></p>`',
            'a half typed closing tag': 'html`<Counter></Coun`',
            'a lone closing tag': 'html`</Counter>`',
        };

        it.each(Object.entries(states))('keeps transforming the file with %s', (_, typed) => {
            const result = mapContent('/app.nord', `export const a = ${typed};\n${other}`);

            expect(result.diagnostics?.length).toBeGreaterThan(0);
            expect(result.text).toMatch(/\(Kept\)\(\{ a/);
        });

        it.each(['const a = ;\nhtml`<Counter />`;', 'html`<Counter />', '/* \nhtml`<Counter />`;'])(
            'keeps components referenced while %j does not parse',
            (code) => {
                const source = `import { Counter } from './counter';\n${code}`;

                expect(mapContent('/app.nord', source).text).toMatch(/^void \[Counter\];\n/);
            },
        );
    });
});
