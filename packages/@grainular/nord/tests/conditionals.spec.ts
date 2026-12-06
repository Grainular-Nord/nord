import { grain } from '@grainular/grains';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { $if, $switch, html, mount, on, renderToString } from '../src';
import { setup } from './setup';

/**
 * We test our conditional rendering here in
 * this test suite. $if and $switch are used
 * to conditionally render values / templates
 */
describe('[Nørd Runtime] Conditionals', () => {
    beforeEach(() => setup());

    test('should render based on a boolean', async () => {
        const App = () => {
            return html`${$if(() => true).$then(() => html`Is True`)}`;
        };
        await mount(App, { to: document.querySelector('#app') });

        expect(renderToString(App)).toBe('Is True');
        expect(document.querySelector('#app')?.textContent).toBe('Is True');
    });

    test('should render negative based on a boolean', async () => {
        const App = () => {
            return html`${$if(() => false)
                .$then(() => html`Is True`)
                .$else(() => html`Is False`)}`;
        };
        await mount(App, { to: document.querySelector('#app') });

        expect(renderToString(App)).toBe('Is False');
        expect(document.querySelector('#app')?.textContent).toBe('Is False');
    });

    test('should update based on a boolean subscribable', async () => {
        const bool = grain(true);
        const App = () => {
            return html`${$if(bool)
                .$then(() => html`Is True`)
                .$else(() => html`Is False`)}`;
        };
        await mount(App, { to: document.querySelector('#app') });

        expect(renderToString(App)).toBe('Is True');
        expect(document.querySelector('#app')?.textContent).toBe('Is True');

        bool.set(false);
        expect(renderToString(App)).toBe('Is False');
        expect(document.querySelector('#app')?.textContent).toBe('Is False');
    });

    test('should update mount and unmount nodes using the lifecycle observer', async () => {
        const bool = grain(true);
        const handler = vi.fn(() => {});
        const App = () => {
            return html`${$if(bool).$then(() => {
                return html`<button ${on('click', () => handler())}>Is True</button>`;
            })}`;
        };
        await mount(App, { to: document.querySelector('#app') });

        expect(renderToString(App)).toBe('<button >Is True</button>');
        expect(document.querySelector('#app')?.firstElementChild?.tagName).toBe('BUTTON');
        (document.querySelector('#app > button') as HTMLButtonElement).click();
        expect(handler).toBeCalled();

        bool.set(false);
        expect(renderToString(App)).toBe('');
        expect(document.querySelector('#app')?.textContent).toBe('');
    });

    test('should render the correct case based on a static value', async () => {
        const App = () =>
            html`${$switch(() => 2)
                .$case(1, () => html`Case 1`)
                .$case(2, () => html`Case 2`)
                .$default(() => html`Default`)}`;

        await mount(App, { to: document.querySelector('#app') });

        expect(renderToString(App)).toBe('Case 2');
        expect(document.querySelector('#app')?.textContent).toBe('Case 2');
    });

    test('should render default if no cases match', async () => {
        const App = () =>
            html`${$switch(() => 3)
                .$case(1, () => html`Case 1`)
                .$case(2, () => html`Case 2`)
                .$default(() => html`Default`)}`;

        await mount(App, { to: document.querySelector('#app') });

        expect(renderToString(App)).toBe('Default');
        expect(document.querySelector('#app')?.textContent).toBe('Default');
    });

    test('should update when a grain changes', async () => {
        const val = grain(1);
        const App = () =>
            html`${$switch(val)
                .$case(1, () => html`Case 1`)
                .$case(2, () => html`Case 2`)
                .$default(() => html`Default`)}`;

        await mount(App, { to: document.querySelector('#app') });

        expect(renderToString(App)).toBe('Case 1');
        expect(document.querySelector('#app')?.textContent).toBe('Case 1');

        val.set(2);
        expect(renderToString(App)).toBe('Case 2');
        expect(document.querySelector('#app')?.textContent).toBe('Case 2');

        val.set(99);
        expect(renderToString(App)).toBe('Default');
        expect(document.querySelector('#app')?.textContent).toBe('Default');
    });

    test('should mount and unmount nodes correctly with event handlers', async () => {
        const val = grain(1);
        const handler = vi.fn(() => {});
        const App = () =>
            html`${$switch(val)
                .$case(1, () => html`<button ${on('click', () => handler())}>One</button>`)
                .$case(2, () => html`<button ${on('click', () => handler())}>Two</button>`)
                .$default(() => html`Default`)}`;

        await mount(App, { to: document.querySelector('#app') });

        const button1 = document.querySelector('button') as HTMLButtonElement;
        expect(button1.textContent).toBe('One');
        button1.click();
        expect(handler).toBeCalled();

        val.set(2);
        // New button is freshly mounted; its `on` directive attaches on the
        // observer's next microtask, not synchronously with the struct swap.
        await Promise.resolve();
        const button2 = document.querySelector('button') as HTMLButtonElement;
        expect(button2.textContent).toBe('Two');
        button2.click();
        expect(handler).toBeCalledTimes(2);

        val.set(99);
        expect(document.querySelector('button')).toBeNull();
        expect(document.querySelector('#app')?.textContent).toBe('Default');
    });
});
