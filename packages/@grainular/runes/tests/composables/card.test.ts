// @vitest-environment jsdom
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Card, CardMedia, CardHeader, CardContent, CardFooter } from '../../src';
import { render } from '../helpers/render';

const parts = (host: HTMLElement) =>
    [...host.querySelectorAll('article > [data-part]')].map((part) => part.getAttribute('data-part'));

it('preserves the supplied order', () => {
    const host = render(() =>
        Card({
            children: [
                CardMedia({ children: html`<img src="/a.jpg" alt="" />` }),
                CardHeader({ children: html`<h3>Title</h3>` }),
                CardContent({ children: 'Body' }),
                CardFooter({ children: 'Footer' }),
            ],
        }),
    );
    expect(host.querySelector('article')!.getAttribute('data-rune')).toBe('card');
    expect(parts(host)).toEqual(['media', 'header', 'content', 'footer']);
    expect(host.querySelector('header h3')?.textContent).toBe('Title');
    expect(host.querySelector('footer')?.textContent).toBe('Footer');
});

it('renders only the supplied content', () => {
    const host = render(() => Card({ children: CardContent({ children: 'Body' }) }));
    expect(parts(host)).toEqual(['content']);
    expect(host.querySelector('header, footer')).toBeNull();
});

it('accepts a list of fragments in a part and leaves no stray output when mounted', () => {
    const host = document.createElement('div');
    const dispose = mount(
        () =>
            Card({
                children: [
                    CardContent({ children: 'Body' }),
                    CardFooter({ children: [html`<button>A</button>`, html`<button>B</button>`] }),
                ],
            }),
        { to: host },
    );
    expect([...host.querySelectorAll('footer button')].map((button) => button.textContent)).toEqual(['A', 'B']);
    expect(host.innerHTML).not.toMatch(/&gt;/);
    expect(parts(host)).toEqual(['content', 'footer']);
    host.replaceChildren();
    dispose();
});

it('allows a header alone', () => {
    expect(parts(render(() => Card({ children: CardHeader({ children: 'Only' }) })))).toEqual(['header']);
});
