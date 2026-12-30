import { grain } from '@grainular/grains';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { $render, html, mount, mounted, on } from '../src';
import { setup } from './setup';

describe('[Nørd Runtime] Mount disposal', () => {
    beforeEach(() => setup());

    test('removes the mounted roots and runs cleanup once, before returning', async () => {
        const target = document.querySelector('#app')!;
        const cleanup = vi.fn();
        const click = vi.fn();
        const App = () => html`Text<button ${mounted(() => cleanup)} ${on('click', click)}>Go</button>`;
        const dispose = mount(App, { to: target });
        const button = target.querySelector('button')!;
        const sibling = target.appendChild(document.createElement('aside'));
        await Promise.resolve();

        button.click();
        dispose();
        expect(Array.from(target.childNodes)).toEqual([sibling]);
        expect(cleanup).toHaveBeenCalledTimes(1);
        button.click();
        expect(click).toHaveBeenCalledTimes(1);

        dispose();
        expect(cleanup).toHaveBeenCalledTimes(1);
    });

    test('leaves a newer application in the same target intact', () => {
        const target = document.querySelector('#app')!;
        const dispose = mount(() => html`<p>First</p>`, { to: target });
        const disposeNext = mount(() => html`<p>Second</p>`, { to: target });

        dispose();
        expect(target.innerHTML).toBe('<p>Second</p>');
        disposeNext();
        expect(target.childNodes).toHaveLength(0);
    });

    test('removes roots transferred out of a document fragment', () => {
        const fragment = document.createDocumentFragment();
        const dispose = mount(() => html`<span>One</span><span>Two</span>`, { to: fragment });
        document.body.append(fragment);
        expect(document.querySelectorAll('span')).toHaveLength(2);

        dispose();
        expect(document.querySelectorAll('span')).toHaveLength(0);
        expect(document.querySelector('#app')).not.toBeNull();
    });

    test('cleans up a reactive root after its content changes', () => {
        const target = document.querySelector('#app')!;
        const view = grain(html`<p>First</p>`);
        const dispose = mount(() => html`${$render(view)}`, { to: target });
        view.set(html`<p>Second</p>`);
        expect(target.textContent).toBe('Second');

        dispose();
        expect(target.childNodes).toHaveLength(0);
        view.set(html`<p>Third</p>`);
        expect(target.childNodes).toHaveLength(0);
    });
});
