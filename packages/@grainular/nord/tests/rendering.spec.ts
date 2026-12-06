import { grain } from '@grainular/grains';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { $render, $unsafeHtml, html, mount, on, renderToString } from '../src';
import { setup } from './setup';

describe('[Nørd Runtime] Rendering', () => {
    beforeEach(() => setup());

    test('should preserve template whitespace', () => {
        const value = 'value';
        // oxfmt-ignore
        const App = () => html`<pre>first
    second
        ${value}
    fourth</pre><p>regular   whitespace</p>`;

        expect(renderToString(App)).toBe(
            '<pre>first\n    second\n        value\n    fourth</pre><p>regular   whitespace</p>',
        );
    });

    test('should not render null or undefined values', async () => {
        const App = () => html`<div>${null}${undefined}</div>`;
        await mount(App, { to: document.querySelector('#app') });

        expect(document.querySelector('#app')?.firstElementChild?.textContent).toBe('');
    });

    test('should render an initial component fragment', async () => {
        const comp = html`<div>Hello</div>`;
        const App = () => html`${$render(grain(comp))}`;

        await mount(App, { to: document.querySelector('#app') });

        expect(renderToString(App)).toBe('<div>Hello</div>');
        expect(document.querySelector('#app')?.textContent).toBe('Hello');
    });

    test('should render a fragment directly', async () => {
        const frag = html`<span>Direct</span>`;
        const App = () => html`${$render(grain(frag))}`;

        await mount(App, { to: document.querySelector('#app') });

        expect(renderToString(App)).toBe('<span>Direct</span>');
        expect(document.querySelector('#app')?.textContent).toBe('Direct');
    });

    test('should update when the subscribable changes', async () => {
        const val = grain(html`<p>One</p>`);
        const App = () => html`${$render(val)}`;

        await mount(App, { to: document.querySelector('#app') });

        expect(renderToString(App)).toBe('<p>One</p>');
        expect(document.querySelector('#app')?.textContent).toBe('One');

        val.set(html`<p>Two</p>`);
        await Promise.resolve();

        expect(renderToString(App)).toBe('<p>Two</p>');
        expect(document.querySelector('#app')?.textContent).toBe('Two');
    });

    test('should support fragments with events', async () => {
        const handler = vi.fn();
        const val = grain(html`<button ${on('click', handler)}>Click</button>`);
        const App = () => html`${$render(val)}`;

        await mount(App, { to: document.querySelector('#app') });

        const btn = document.querySelector('button');
        btn?.click();
        expect(handler).toBeCalled();

        // Update fragment
        val.set(html`<button ${on('click', handler)}>Updated</button>`);
        await Promise.resolve();

        const updatedBtn = document.querySelector('button');
        updatedBtn?.click();
        expect(handler).toBeCalledTimes(2);
    });

    test('should not render unsafe html', async () => {
        const unsafeHtml = '<div>Hello World</div>';
        const EscapedApp = () => html`${unsafeHtml}`;
        await mount(EscapedApp, { to: document.querySelector('#app') });

        expect(document.querySelector('#app')?.textContent).toBe(unsafeHtml);
    });

    test('should render unsafe html via $unsafeHtml', async () => {
        const unsafeHtml = '<div>Hello World</div>';
        const App = () => html`${$unsafeHtml(unsafeHtml)}`;
        await mount(App, { to: document.querySelector('#app') });

        expect(document.querySelector('#app')?.innerHTML).toBe(unsafeHtml);
    });
});
