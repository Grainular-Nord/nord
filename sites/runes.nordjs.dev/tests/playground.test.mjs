import { globSync, readFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderToString } from '@grainular/nord';
import { transform } from '@grainular/preprocessor';
import { parse } from 'yaml';
import { previewFor } from '../src/playground/preview.ts';
import { componentPages } from '../src/pages.ts';
import { resolveTheme } from '../src/theme.ts';
import { source, readValues } from '../src/playground/examples.ts';

async function renderExample(code) {
    // Resolve workspace imports before loading an in-memory example module.
    const resolved = code.replace(
        /from '(@grainular\/[a-z]+)'/g,
        (_, name) => "from '" + import.meta.resolve(name) + "'",
    );
    const { Example } = await import('data:text/javascript,' + encodeURIComponent(resolved));
    return renderToString(Example).trim();
}

test('Markdown alone defines a page and duplicate routes fail discovery', (t) => {
    const root = mkdtempSync(join(tmpdir(), 'runes-pages-'));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    function add(category) {
        const domain = join(root, category, 'labels');
        mkdirSync(domain, { recursive: true });
        writeFileSync(join(domain, 'test-label.md'), '## Usage');
    }
    add('primitives');
    assert.deepEqual(componentPages(root), [{ name: 'TestLabel', category: 'Primitives', slug: 'test-label' }]);
    add('core');
    assert.throws(() => componentPages(root), /Duplicate Runes component slug: test-label/);
});

function configFor(slug) {
    const [file] = globSync('../../packages/@grainular/runes/src/*/*/' + slug + '.md');
    const frontmatter = readFileSync(file, 'utf8').split(/^---\s*$/m)[1];
    return parse(frontmatter)?.playground;
}

test('invalid playground definitions identify the component and field', () => {
    assert.throws(() => previewFor('UnknownRune', { fields: {} }), /Missing Runes component export: UnknownRune/);
    const size = { label: 'Size', initial: 'xl', options: ['sm', 'md'] };
    assert.throws(() => previewFor('Spinner', { fields: { size } }), /Spinner: invalid playground field size/);
});

test('the guide controls icon labels, optional link attributes and grouped popover props', () => {
    const button = previewFor('Button', configFor('button'));
    const icon = button.example({ ...readValues(button.fields), shape: 'icon', children: '  ' });
    assert.equal(icon.props.label, 'Save changes');
    assert.equal(icon.props.children, '✓');
    const link = previewFor('Link', configFor('link'));
    assert.equal(link.example({ current: true }).props.current, 'page');
    assert.ok(!('current' in link.example({ current: false }).props));
    const popover = previewFor('Popover', configFor('popover'));
    const { props } = popover.example(readValues(popover.fields), 'gallery-id');
    assert.equal(props.id, 'gallery-id');
    assert.equal(props.appearance.variant, 'primary');
    assert.ok(!('variant' in props));
});

test('progress links preserve zero, reject invalid values and omit the value when indeterminate', () => {
    const preview = previewFor('Progress', configFor('progress'));
    const props = (query) => preview.example(readValues(preview.fields, new URLSearchParams(query))).props;
    assert.equal(props('value=0').value, 0);
    assert.equal(props('value=100').value, 100);
    for (const value of ['-1', '101', 'NaN', '']) assert.equal(props('value=' + value).value, 65);
    const unknown = props('value=42&indeterminate=true');
    assert.ok(!('value' in unknown));
    assert.ok(!('indeterminate' in unknown));
    assert.equal(unknown.max, 100);
});

test('nested Card tags preserve explicit parts without an additional content wrapper', async () => {
    const children = [
        { component: 'CardHeader', props: { children: 'Report' } },
        { component: 'CardContent', props: { children: 'March' } },
    ];
    const ts = source('Card', {}, false, 'headless', children);
    const tags = source('Card', {}, true, 'headless', children);
    const compiled = transform(tags, { filename: 'example.nord' }).code;
    const rendered = await renderExample(compiled);
    assert.equal(rendered, await renderExample(ts));
    assert.equal(rendered.match(/data-part="content"/g)?.length, 1);
});

test('clearing the Card footer removes the slot from preview and source', () => {
    const preview = previewFor('Card', configFor('card'));
    const example = preview.example({ ...readValues(preview.fields), footer: '' });
    assert.ok(!('footer' in example.slots));
    assert.doesNotMatch(renderToString(example.render), /<footer/);
    assert.ok(!('footer' in example.props));
});

for (const { name, slug } of componentPages()) {
    const config = configFor(slug);
    if (!config) continue;
    const preview = previewFor(name, config);
    test(name + ' renders identically in both syntaxes and the preview', async () => {
        const text = 'Save "${amount}" & <more> `';
        for (const query of [
            new URLSearchParams(),
            new URLSearchParams({ indeterminate: 'true' }),
            new URLSearchParams({ orientation: 'vertical' }),
            new URLSearchParams({
                children: text,
                content: text,
                trigger: text,
                footer: text,
                label: text,
                disabled: 'true',
                shape: 'icon',
                variant: 'danger',
                size: 'lg',
            }),
        ]) {
            const example = preview.example(readValues(preview.fields, query));
            const expected = renderToString(example.render).trim();
            const ts = source(name, example.props, false, 'headless', config.children, example.slots);
            const tags = source(name, example.props, true, 'headless', config.children, example.slots);
            const compiled = transform(tags, { filename: 'example.nord' }).code;
            assert.equal(await renderExample(ts), expected);
            // Indentation between nested component tags becomes a whitespace text node.
            const actual = await renderExample(compiled);
            const normalize = (html) => (config.children ? html.replace(/>\s+</g, '><') : html);
            assert.equal(normalize(actual), normalize(expected));
        }
    });
}
test('shared themes override the saved preference only for supported themes', () => {
    assert.equal(resolveTheme('headless', 'aurora'), 'headless');
    assert.equal(resolveTheme('unknown', 'aurora'), 'aurora');
    assert.equal(resolveTheme(null, 'aurora'), 'aurora');
    assert.equal(resolveTheme(null, 'unknown'), 'runes');
});
