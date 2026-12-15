import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderToString } from '@grainular/nord';
import { transform } from '@grainular/preprocessor';
import { previews, source, readValues, environment } from '../src/playground/examples.ts';

async function renderExample(code) {
    // Resolve workspace imports before loading an in-memory example module.
    const resolved = code.replace(
        /from '(@grainular\/[a-z]+)'/g,
        (_, name) => "from '" + import.meta.resolve(name) + "'",
    );
    const { Example } = await import('data:text/javascript,' + encodeURIComponent(resolved));
    return renderToString(Example).trim();
}

for (const [name, preview] of Object.entries(previews)) {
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
