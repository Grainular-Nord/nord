// @vitest-environment jsdom
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Pagination, PaginationItem, PaginationPrevious, PaginationNext, PaginationEllipsis } from '../../src';
import { render } from '../helpers/render';

it('preserves destinations and renders one non-interactive current page', () => {
    const host = render(() =>
        Pagination({
            children: [
                PaginationPrevious({ href: '?q=runes&page=1' }),
                PaginationItem({ href: '?q=runes&page=1', children: '1' }),
                PaginationItem({ current: true, children: '2' }),
                PaginationEllipsis(),
                PaginationItem({ href: '?q=runes&page=10', children: '10' }),
                PaginationNext({ href: '?q=runes&page=3' }),
            ],
        }),
    );
    const list = host.querySelector('nav[data-rune="pagination"][aria-label="Pagination"] > ul')!;
    expect([...list.children].map((node) => node.getAttribute('data-part'))).toEqual([
        'previous',
        'item',
        'item',
        'ellipsis',
        'item',
        'next',
    ]);
    expect([...list.querySelectorAll('a')].map((a) => a.getAttribute('href'))).toEqual([
        '?q=runes&page=1',
        '?q=runes&page=1',
        '?q=runes&page=10',
        '?q=runes&page=3',
    ]);
    expect(list.querySelector('a[rel="prev"]')?.textContent?.trim()).toBe('Previous');
    expect(list.querySelector('a[rel="next"]')?.textContent?.trim()).toBe('Next');
    expect(list.querySelectorAll('[aria-current]')).toHaveLength(1);
    expect(list.querySelector('span[aria-current="page"]')?.textContent).toBe('2');
    expect(list.querySelector('[data-part="ellipsis"][aria-hidden="true"]')?.textContent).toBe('…');
});

it('allows linked current pages and omits unavailable directions', () => {
    const host = render(() =>
        Pagination({
            label: 'Archive',
            children: [
                PaginationItem({ children: '1', current: true, href: '/archive' }),
                PaginationNext({ href: '/archive/2', children: 'Older posts' }),
            ],
        }),
    );
    expect(host.querySelector('nav')?.getAttribute('aria-label')).toBe('Archive');
    expect(host.querySelector('a[aria-current="page"]')?.getAttribute('href')).toBe('/archive');
    expect(host.querySelector('[data-part="previous"]')).toBeNull();
    expect(host.querySelector('[rel="next"]')?.textContent?.trim()).toBe('Older posts');
    const end = render(() =>
        Pagination({ children: PaginationPrevious({ href: '/archive/1', children: 'Newer posts' }) }),
    );
    expect(end.querySelectorAll('li')).toHaveLength(1);
    expect(end.querySelector('[rel="prev"]')?.textContent?.trim()).toBe('Newer posts');
});

it('mounts explicit parts directly in the list and keeps custom labels', () => {
    const host = document.createElement('div');
    const dispose = mount(
        () =>
            Pagination({
                children: [
                    PaginationPrevious({ href: '/1', children: html`<b>Back</b>` }),
                    PaginationItem({ href: '/1', children: '1' }),
                    PaginationEllipsis(),
                    PaginationItem({ current: true, children: '3' }),
                    PaginationNext({ href: '/4' }),
                ],
            }),
        { to: host },
    );
    try {
        expect(host.querySelectorAll('ul > li')).toHaveLength(5);
        expect(host.querySelector('a[rel="prev"] > b')?.textContent).toBe('Back');
        expect(host.querySelector('span[aria-current="page"]')?.textContent).toBe('3');
        expect(host.querySelectorAll('a[href]')).toHaveLength(3);
        expect(host.querySelector('a[rel="next"]')?.textContent?.trim()).toBe('Next');
    } finally {
        dispose();
    }
});
