import { globSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderToString } from '@grainular/nord';
import { transform } from '@grainular/preprocessor';
import { componentPages } from '../src/pages.ts';
import { source, readValues, environment } from '../src/playground/examples.ts';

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
    add('core');
    add('primitives');
    assert.deepEqual(componentPages(root), [{ name: 'TestLabel', category: 'Primitives', slug: 'test-label' }]);
    add('composables');
    assert.throws(() => componentPages(root), /Duplicate Runes component slug: test-label/);
});

const pages = componentPages();
for (const file of globSync('*.preview.ts', { cwd: 'src/playground' })) {
    const slug = file.slice(0, -'.preview.ts'.length);
    const page = pages.find((item) => item.slug === slug);
    assert.ok(page, 'Missing Markdown for ' + file);
    const { name } = page;
    const { default: preview } = await import('../src/playground/' + slug + '.preview.ts');
    test(name + ' renders identically in both syntaxes and the preview', async () => {
        const text = 'Save "${amount}" & <more> `';
        for (const query of [
            new URLSearchParams(),
            new URLSearchParams({
                children: text,
                trigger: text,
                label: text,
                disabled: 'true',
                shape: 'icon',
                variant: 'danger',
                size: 'lg',
            }),
        ]) {
            const example = preview.example(readValues(preview.fields, query));
            const expected = renderToString(example.render).trim();
            const ts = source(name, example.props, false, 'headless');
            const tags = source(name, example.props, true, 'headless');
            const compiled = transform(tags, { filename: 'example.nord' }).code;
            assert.equal(await renderExample(ts), expected);
            assert.equal(await renderExample(compiled), expected);
        }
    });
}
test('shared URLs only set supported fields and valid theme values', () => {
    assert.deepEqual(readValues(environment, new URLSearchParams('theme=unknown&mode=dark&other=1')), {
        theme: 'runes',
        mode: 'dark',
    });
});
