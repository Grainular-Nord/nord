import { originalPositionFor, TraceMap } from '@jridgewell/trace-mapping';
import { describe, expect, it } from 'vitest';
import { createLocator } from '../src/output';
import { transform } from '../src/transform';

const run = (source: string) => transform(source, { filename: 'app.nord' })?.code ?? source;

describe('transform', () => {
    it('turns a component tag into a call with props and children', () => {
        expect(run('html`<Card title="Hi" count=${n} open data-id="1">\n  <p>Body</p>\n</Card>`')).toBe(
            'html`${Card({ title: "Hi", count: n, open: true, "data-id": "1", children: html`<p>Body</p>` })}`',
        );
    });

    it('passes a single component through and groups siblings in source order', () => {
        expect(run('html`<Card> <Header><Title /></Header>\n  <ui.Body /> </Card>`')).toBe(
            'html`${Card({ children: [Header({ children: Title({}) }), ui.Body({})] })}`',
        );
    });

    it('keeps mixed children in a template', () => {
        for (const gap of [' text ', '<hr />', '${space}', '<!-- gap -->']) {
            expect(run('html`<A><B />' + gap + '<C /></A>`')).toBe(
                'html`${A({ children: html`${B({})}' + gap + '${C({})}` })}`',
            );
        }
        expect(run('html`<A><div><B /></div></A>`')).toBe('html`${A({ children: html`<div>${B({})}</div>` })}`');
    });

    it('supports self closing and dotted tags', () => {
        expect(run('html`<Logo /><ui.Icon name="x"/><Card a="1">t</Card><Card></Card>`')).toBe(
            'html`${Logo({})}${ui.Icon({ name: "x" })}${Card({ a: "1", children: html`t` })}${Card({})}`',
        );
    });

    it('handles nesting, spreads, mixed values and interpolated children', () => {
        expect(run('html`<A ...${rest} id="a-${id}"><A>${render}</A><!-- <B> --></A>`')).toBe(
            'html`${A({ ...rest, id: `a-${id}`, children: html`${A({ children: render })}<!-- <B> -->` })}`',
        );
    });

    it('transforms templates nested in interpolations', () => {
        expect(run('html`<ul>${list.map((x) => html`<Item value=${x} />`)}</ul>`')).toBe(
            'html`<ul>${list.map((x) => html`${Item({ value: x })}`)}</ul>`',
        );
    });

    it('passes a lone quoted interpolation as the value itself', () => {
        const { code } = transform('html`<A a="${x}" b="n ${y}" />`;', { filename: '/app.nord' })!;

        expect(code).toContain('A({ a: x, b: `n ${y}` })');
    });

    it('decodes entities in quoted props', () => {
        expect(run('html`<A label="a &amp; &#98;"/>`')).toBe('html`${A({ label: "a & b" })}`');
    });

    it('finds templates written with whitespace after the tag function', () => {
        expect(run('html `<Card />`')).toBe('html `${Card({})}`');
    });

    it('decodes entities the same way next to interpolations', () => {
        expect(run('html`<A t="x &amp; ${n}" />`')).toBe('html`${A({ t: `x & ${n}` })}`');
        // Decoded characters must not turn into template syntax
        expect(run('html`<A t="&#96;&#36;&#123;a} ${n}" />`')).toBe('html`${A({ t: `\\`\\$\\{a} ${n}` })}`');
    });

    it('is not confused by braces in comments inside of interpolations', () => {
        expect(run('html`<A a=${n /* } */} b="${/* ${ */ n}" />`')).toBe('html`${A({ a: n /* } */, b: /* ${ */ n })}`');
    });

    it('parenthesizes comma expressions', () => {
        expect(run('html`<A a=${x, y} ...${z, rest} />`')).toBe('html`${A({ a: (x, y), ...(z, rest) })}`');
    });

    it('reads whole component names', () => {
        expect(run('html`<Card$View /><_ui.Card /><$ui.Card /><Ünit /><my-element.x></my-element.x>`')).toBe(
            'html`${Card$View({})}${_ui.Card({})}${$ui.Card({})}${Ünit({})}<my-element.x></my-element.x>`',
        );
    });

    it.each(['Card-Row', 'ui.123', 'Card.foo-bar', 'Card:x'])('rejects the component name %s', (name) => {
        expect(() => run(`html\`<${name} />\``)).toThrow(`Invalid component name ${name}`);
    });

    it('keeps names which objects inherit out of entities', () => {
        expect(run('html`<A t="&constructor; &toString; ${n}" />`')).toBe(
            'html`${A({ t: `&constructor; &toString; ${n}` })}`',
        );
    });

    it('refers to the imports of code which does not parse, but not to types', () => {
        const source = [
            "import Card, { Logo, type Props } from './a.nord';",
            "import * as ui from './ui';",
            "import type { Theme } from './theme';",
            'const a = `',
        ].join('\n');

        expect(transform(`${source}\nhtml\`<p></p>\``, { filename: 'a.nord', typecheck: true })?.code).toContain(
            'void [Card, Logo, ui];\n',
        );
    });

    it('decodes all entities a browser knows', () => {
        expect(run('html`<A t="&copy; &hellip;" u="&euro; ${n}" />`')).toBe('html`${A({ t: "© …", u: `€ ${n}` })}`');
    });

    it('leaves plain templates and other strings alone', () => {
        expect(transform('html`<div title="<Card>">${x}</div>`', { filename: 'a.nord' })).toBeNull();
        expect(transform('const a = `<Card/>`; html``', { filename: 'a.nord' })).toBeNull();
    });

    it.each([
        ['html`<${Card} />`', 'is not supported'],
        ['html`<${a ? B : C}>x<//>`', 'is not supported'],
        ['html`<A>`', 'Missing closing tag'],
        ['html`<A></B>`', 'Expected a closing tag for A'],
        ['html`<B/></A>`', 'Unexpected closing tag'],
        ['html`<A x=1 />`', 'must be quoted'],
        ['html`<A ${ref(r)} />`', 'Directives'],
        ['html`<A children="x">y</A>`', 'set twice'],
    ])('rejects %s', (source, message) => {
        expect(() => run(source)).toThrow(message);
    });

    it('maps generated positions back to the source', () => {
        const source = 'const a = html`\n    <Card\n        count=${value} />`;';
        const result = transform(source, { filename: 'app.nord' })!;
        const generated = createLocator(result.code)(result.code.indexOf('value'));
        const position = originalPositionFor(new TraceMap(result.createMap()), {
            line: generated.line + 1,
            column: generated.column,
        });

        expect([position.line, position.column]).toEqual([3, 16]);
    });

    it('copies plain quoted values, so editors can work inside of them', () => {
        expect(run("html`<A size='large' />`")).toBe("html`${A({ size: 'large' })}`");
    });
});
