// @vitest-environment jsdom
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Card, card } from '../../src';
import { render } from '../helpers/render';

const parts = (host: HTMLElement) =>
    [...host.querySelectorAll('article > [data-part]')].map((part) => part.getAttribute('data-part'));

it('places the slots in a fixed order', () => {
    const host = render(() =>
        Card({
            footer: 'Footer',
            children: 'Body',
            header: html`<h3>Title</h3>`,
            media: html`<img src="/a.jpg" alt="" />`,
        }),
    );
    expect(host.querySelector('article')!.getAttribute('data-rune')).toBe('card');
    expect(parts(host)).toEqual(['media', 'header', 'content', 'footer']);
    expect(host.querySelector('header h3')?.textContent).toBe('Title');
    expect(host.querySelector('footer')?.textContent).toBe('Footer');
});

it('renders nothing for slots that are not provided', () => {
    const host = render(() => Card({ children: 'Body' }));
    expect(parts(host)).toEqual(['content']);
    expect(host.querySelector('header, footer')).toBeNull();
});

it('accepts a list of fragments in a slot and leaves no stray output when mounted', () => {
    const host = document.createElement('div');
    const dispose = mount(
        () => Card({ children: 'Body', footer: [html`<button>A</button>`, html`<button>B</button>`] }),
        { to: host },
    );
    expect([...host.querySelectorAll('footer button')].map((button) => button.textContent)).toEqual(['A', 'B']);
    expect(host.innerHTML).not.toMatch(/&gt;/);
    expect(parts(host)).toEqual(['content', 'footer']);
    host.replaceChildren();
    dispose();
});

it('applies the directive to existing markup', () => {
    const host = render(() => html`<div class="x" ${card()}></div>`);
    expect(host.querySelector('.x')!.getAttribute('data-rune')).toBe('card');
});

it('allows a header alone and skips empty lists', () => {
    expect(parts(render(() => Card({ header: 'Only', media: [], footer: [] })))).toEqual(['header']);
});
