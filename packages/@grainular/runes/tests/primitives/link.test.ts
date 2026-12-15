// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Link, link } from '../../src';
import { render } from '../helpers/render';

it('renders a native anchor with its destination and escaped text', () => {
    const host = render(() => Link({ href: '/docs?a=1&b=2', children: 'Docs <home>' }));
    const anchor = host.querySelector('a')!;
    expect(anchor.getAttribute('href')).toBe('/docs?a=1&b=2');
    expect(anchor.textContent).toBe('Docs <home>');
    expect(anchor.hasAttribute('aria-current')).toBe(false);
    expect({ ...anchor.dataset }).toEqual({ rune: 'link', variant: 'primary', underline: 'always' });
});

it('shares appearance between component and directive', () => {
    const options = { variant: 'neutral', underline: 'hover' } as const;
    const host = render(
        () => html`${Link({ href: '/a', children: 'A', ...options })}<a href="/b" ${link(options)}>B</a>`,
    );
    const [first, second] = host.querySelectorAll('a');
    expect({ ...first.dataset }).toEqual({ ...second.dataset });
});

it('marks the current page and follows reactive changes', () => {
    const current = grain<'page' | 'false'>('page');
    const host = document.createElement('div');
    const dispose = mount(() => Link({ href: '/guide', current, children: 'Guide' }), { to: host });
    const anchor = host.querySelector('a')!;
    expect(anchor.getAttribute('aria-current')).toBe('page');
    current.set('false');
    expect(anchor.getAttribute('aria-current')).toBe('false');
    host.replaceChildren();
    dispose();
});
