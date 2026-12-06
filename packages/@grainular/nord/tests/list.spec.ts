import { grain } from '@grainular/grains';
import { beforeEach, describe, expect, test } from 'vitest';
import { $each, html, mount, renderToString } from '../src';
import { setup } from './setup';

describe('[Nørd Runtime] Lists', () => {
    beforeEach(() => setup());

    test('should inline render a static list directly in the template', async () => {
        // Setup test items
        const items = [1, 2, 3];
        const List = () => {
            return html`<ul>
                ${items.map((value) => html`<li>Test ${value}</li>`)}
            </ul>`;
        };

        await mount(List, { to: document.querySelector('#app') });

        // Assert that the list was rendered correctly
        const listElement = document.querySelector('#app')?.firstElementChild;
        expect(listElement?.tagName).toBe('UL');

        // Assert that the correct amount of children is present
        expect(listElement?.childElementCount).toBe(3);
        expect(Array.from(listElement?.children ?? [])).toBeInstanceOf(Array);

        // Assert the individual elements
        expect(listElement?.children.item(0)?.tagName).toBe('LI');
        expect(listElement?.children.item(0)?.textContent).toBe('Test 1');

        expect(listElement?.children.item(1)?.tagName).toBe('LI');
        expect(listElement?.children.item(1)?.textContent).toBe('Test 2');

        expect(listElement?.children.item(2)?.tagName).toBe('LI');
        expect(listElement?.children.item(2)?.textContent).toBe('Test 3');
    });

    test('should create and render a list of static items', async () => {
        // Setup the list items and component
        const items = [{ name: 'Test 1' }, { name: 'Test 2' }, { name: 'Test 3' }];
        const List = () => {
            return html`<ul>
                ${$each(() => items).$as((item) => {
                    return html`<li>${item.name}</li>`;
                })}
            </ul>`;
        };

        await mount(List, { to: document.querySelector('#app') });

        // Assert that the list was rendered correctly
        const listElement = document.querySelector('#app')?.firstElementChild;
        expect(listElement?.tagName).toBe('UL');

        // Assert that the correct amount of children is present
        expect(listElement?.childElementCount).toBe(3);
        expect(Array.from(listElement?.children ?? [])).toBeInstanceOf(Array);

        // Assert the individual elements
        expect(listElement?.children.item(0)?.tagName).toBe('LI');
        expect(listElement?.children.item(0)?.textContent).toBe('Test 1');

        expect(listElement?.children.item(1)?.tagName).toBe('LI');
        expect(listElement?.children.item(1)?.textContent).toBe('Test 2');

        expect(listElement?.children.item(2)?.tagName).toBe('LI');
        expect(listElement?.children.item(2)?.textContent).toBe('Test 3');
    });

    test('should create and render a list of dynamic items', async () => {
        // Setup the list items and component
        const items = grain([{ name: 'Test 1' }, { name: 'Test 2' }, { name: 'Test 3' }]);
        const List = () => {
            return html`<ul>
                ${$each(items).$as((item) => {
                    return html`<li>${item.name}</li>`;
                })}
            </ul>`;
        };

        await mount(List, { to: document.querySelector('#app') });

        // Assert that the list was rendered correctly
        const listElement = document.querySelector('#app')?.firstElementChild;
        expect(listElement?.tagName).toBe('UL');

        // Assert that the correct amount of children is present
        expect(listElement?.childElementCount).toBe(3);
        expect(Array.from(listElement?.children ?? [])).toBeInstanceOf(Array);

        // Assert the individual elements
        expect(listElement?.children.item(0)?.tagName).toBe('LI');
        expect(listElement?.children.item(0)?.textContent).toBe('Test 1');

        expect(listElement?.children.item(1)?.tagName).toBe('LI');
        expect(listElement?.children.item(1)?.textContent).toBe('Test 2');

        expect(listElement?.children.item(2)?.tagName).toBe('LI');
        expect(listElement?.children.item(2)?.textContent).toBe('Test 3');
    });

    test('should create, render and update a list of dynamic items', async () => {
        // Setup the list items and component
        const items = grain([{ name: 'Test 1' }]);
        const List = () => {
            return html`<ul>
                ${$each(items).$as((item) => {
                    return html`<li>${item.name}</li>`;
                })}
            </ul>`;
        };

        await mount(List, { to: document.querySelector('#app') });

        // Assert that the list was rendered correctly
        const listElement = document.querySelector('#app')?.firstElementChild;
        expect(listElement?.tagName).toBe('UL');

        // Assert that the correct amount of children is present
        expect(listElement?.childElementCount).toBe(1);
        expect(Array.from(listElement?.children ?? [])).toBeInstanceOf(Array);
        const firstElement = listElement?.children.item(0);
        // Assert the individual elements
        expect(listElement?.children.item(0)?.tagName).toBe('LI');
        expect(listElement?.children.item(0)?.textContent).toBe('Test 1');

        // Add an item to the list
        items.update((current) => [...current, { name: 'Test 2' }]);
        await Promise.resolve();

        // Assert that the correct amount of children is present
        expect(listElement?.childElementCount).toBe(2);
        expect(Array.from(listElement?.children ?? [])).toBeInstanceOf(Array);

        // Assert node stability
        expect(firstElement).toBe(listElement?.children.item(0));
        expect(firstElement).not.toBe(listElement?.children.item(1));

        // Assert the individual elements
        expect(listElement?.children.item(0)?.tagName).toBe('LI');
        expect(listElement?.children.item(0)?.textContent).toBe('Test 1');
        expect(listElement?.children.item(1)?.tagName).toBe('LI');
        expect(listElement?.children.item(1)?.textContent).toBe('Test 2');
    });

    test('should not update on mutation', async () => {
        // Setup the list items and component
        const items = grain([{ name: 'Test 1' }]);
        const List = () => {
            return html`<ul>
                ${$each(items).$as((item) => {
                    return html`<li>${item.name}</li>`;
                })}
            </ul>`;
        };

        await mount(List, { to: document.querySelector('#app') });

        // Assert that the list was rendered correctly
        const listElement = document.querySelector('#app')?.firstElementChild;
        expect(listElement?.tagName).toBe('UL');

        // Assert that the correct amount of children is present
        expect(listElement?.childElementCount).toBe(1);
        expect(Array.from(listElement?.children ?? [])).toBeInstanceOf(Array);

        // Assert the individual elements
        expect(listElement?.children.item(0)?.tagName).toBe('LI');
        expect(listElement?.children.item(0)?.textContent).toBe('Test 1');

        // Add an item to the list
        items.update((current) => {
            current[0].name = 'Test 2';
            return current;
        });
        await Promise.resolve();

        // Assert that the correct amount of children is present
        expect(listElement?.childElementCount).toBe(1);
        expect(Array.from(listElement?.children ?? [])).toBeInstanceOf(Array);

        // Assert the individual elements
        expect(listElement?.children.item(0)?.tagName).toBe('LI');
        expect(listElement?.children.item(0)?.textContent).toBe('Test 1');
    });

    test('should reorder items without recreating nodes', async () => {
        const a = { id: 1, name: 'A' };
        const b = { id: 2, name: 'B' };
        const c = { id: 3, name: 'C' };

        const items = grain([a, b, c]);

        const List = () => html`
            <ul>
                ${$each(items)
                    .$withKey((item) => item.id)
                    .$as((item) => html`<li>${item.name}</li>`)}
            </ul>
        `;

        await mount(List, { to: document.querySelector('#app') });

        const list = document.querySelector('ul');
        const [aEl, bEl, cEl] = Array.from(list?.children ?? []);

        items.set([c, a, b]);
        await Promise.resolve();

        const [cEl2, aEl2, bEl2] = Array.from(list?.children ?? []);

        expect(aEl2).toBe(aEl);
        expect(bEl2).toBe(bEl);
        expect(cEl2).toBe(cEl);
    });

    test('should remove nodes when items are deleted', async () => {
        const items = grain([
            { id: 1, name: 'A' },
            { id: 2, name: 'B' },
            { id: 3, name: 'C' },
        ]);

        const List = () => html`
            <ul>
                ${$each(items)
                    .$withKey((i) => i.id)
                    .$as((i) => html`<li>${i.name}</li>`)}
            </ul>
        `;

        await mount(List, { to: document.querySelector('#app') });

        const list = document.querySelector('ul');
        const [, b] = Array.from(list?.children ?? []);

        items.set([
            { id: 1, name: 'A' },
            { id: 3, name: 'C' },
        ]);
        await Promise.resolve();

        expect(list?.childElementCount).toBe(2);
        expect(Array.from(list?.children ?? [])).not.toContain(b);
    });

    test('should remove all nodes when list becomes empty', async () => {
        const items = grain([{ name: 'A' }]);

        const List = () => html`
            <ul>
                ${$each(items).$as((i) => html`<li>${i.name}</li>`)}
            </ul>
        `;

        await mount(List, { to: document.querySelector('#app') });

        const list = document.querySelector('ul');
        expect(list?.childElementCount).toBe(1);

        items.set([]);

        expect(list?.childElementCount).toBe(0);
    });

    test('should render an empty fallback and replace it when items are added', async () => {
        const items = grain<string[]>([]);

        const List = () => html`
            <ul>
                ${$each(items)
                    .$as((item) => html`<li>${item}</li>`)
                    .$empty(() => html`<li class="empty">Nothing here.</li>`)}
            </ul>
        `;

        await mount(List, { to: document.querySelector('#app') });

        const list = document.querySelector('ul');
        expect(list?.textContent?.trim()).toBe('Nothing here.');
        expect(list?.querySelector('.empty')).not.toBeNull();

        items.set(['A', 'B']);
        await Promise.resolve();

        expect(list?.querySelector('.empty')).toBeNull();
        expect(Array.from(list?.children ?? []).map((node) => node.textContent)).toEqual(['A', 'B']);
    });

    test('should restore the empty fallback when all items are removed', async () => {
        const items = grain(['A']);

        const List = () => html`
            <ul>
                ${$each(items)
                    .$as((item) => html`<li>${item}</li>`)
                    .$empty(() => html`<li class="empty">Nothing here.</li>`)}
            </ul>
        `;

        await mount(List, { to: document.querySelector('#app') });
        items.set([]);
        await Promise.resolve();

        const list = document.querySelector('ul');
        expect(list?.textContent?.trim()).toBe('Nothing here.');
        expect(list?.childElementCount).toBe(1);
    });

    test('should render the empty fallback in a static snapshot', () => {
        const List = () => html`
            <ul>
                ${$each(() => [])
                    .$as((item: string) => html`<li>${item}</li>`)
                    .$empty(() => html`<li>Nothing here.</li>`)}
            </ul>
        `;

        expect(renderToString(List)).toContain('<li>Nothing here.</li>');
    });

    test('should replace node when identity changes', async () => {
        const items = grain([{ name: 'A' }]);

        const List = () => html`
            <ul>
                ${$each(items).$as((i) => html`<li>${i.name}</li>`)}
            </ul>
        `;

        await mount(List, { to: document.querySelector('#app') });

        const list = document.querySelector('ul');
        const first = list?.children[0];

        items.set([{ name: 'B' }]);
        await Promise.resolve();

        const next = list?.children[0];

        expect(next).not.toBe(first);
        expect(next?.textContent).toBe('B');
    });

    test('$each updates when used as first top-level node of a hydrated fragment', async () => {
        const items = grain([
            { id: 1, title: 'A' },
            { id: 2, title: 'B' },
        ]);

        const List = () => html`
            ${$each(items)
                .$withKey((item) => item.id)
                .$as((item) => html`<div>${item.title}</div>`)}
        `;

        await mount(List, { to: document.querySelector('#app') });
        expect(document.querySelector('#app')?.textContent.trim()).toBe('AB');

        expect(() => {
            items.set([
                { id: 2, title: 'B' },
                { id: 1, title: 'A' },
            ]);
        }).not.toThrow();
        await Promise.resolve();

        expect(document.querySelector('#app')?.textContent.trim()).toBe('BA');
    });
});
