// @vitest-environment jsdom
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Breadcrumbs, BreadcrumbItem, BreadcrumbSeparator } from '../../src';
import { render } from '../helpers/render';

it('renders a named navigation list with one current page and native parent links', () => {
    const host = render(() =>
        Breadcrumbs({
            children: [
                BreadcrumbItem({ href: '/', children: 'Home' }),
                BreadcrumbSeparator({ children: '/' }),
                BreadcrumbItem({ href: '/projects', children: 'Projects' }),
                BreadcrumbSeparator({ children: '/' }),
                BreadcrumbItem({ children: 'Runes' }),
            ],
        }),
    );
    const list = host.querySelector('nav[data-rune="breadcrumbs"][aria-label="Breadcrumb"] > ol')!;
    expect([...list.children].map((node) => node.tagName)).toEqual(['LI', 'LI', 'LI', 'LI', 'LI']);
    expect([...list.children].map((node) => node.textContent)).toEqual(['Home', '/', 'Projects', '/', 'Runes']);
    expect([...list.querySelectorAll('a')].map((a) => a.getAttribute('href'))).toEqual(['/', '/projects']);
    expect(list.querySelectorAll('[aria-current]')).toHaveLength(1);
    expect(list.querySelector('li:last-child > span[aria-current="page"]')?.textContent).toBe('Runes');
    expect(list.querySelectorAll('[data-part="separator"][aria-hidden="true"]')).toHaveLength(2);
});

it('marks only the last item current even if it is linked and an ancestor is plain', () => {
    const host = render(() =>
        Breadcrumbs({
            children: [
                BreadcrumbItem({ children: 'Library', current: false }),
                BreadcrumbSeparator({ children: '›' }),
                BreadcrumbItem({ children: 'A < B', href: '/books', current: true }),
            ],
            label: 'Library path',
        }),
    );
    expect(host.querySelector('nav')?.getAttribute('aria-label')).toBe('Library path');
    expect(host.querySelector('span')?.hasAttribute('aria-current')).toBe(false);
    expect(host.querySelector('a[aria-current="page"]')?.textContent).toBe('A < B');
    expect(host.querySelector('[data-part="separator"]')?.textContent).toBe('›');
});

it('uses the default label for a blank name and leaves out unsupplied dividers', () => {
    const host = render(() => Breadcrumbs({ label: ' ', children: BreadcrumbItem({ children: 'Home' }) }));
    expect(host.querySelectorAll('li')).toHaveLength(1);
    expect(host.querySelector('nav')?.getAttribute('aria-label')).toBe('Breadcrumb');
});

it('mounts explicit items and an icon separator without inserting extra parts', () => {
    const host = document.createElement('div');
    const dispose = mount(
        () =>
            Breadcrumbs({
                children: [
                    BreadcrumbItem({ children: 'Library', current: false }),
                    BreadcrumbSeparator({ children: html`<svg></svg>` }),
                    BreadcrumbItem({ children: 'Books', href: '/books', current: true }),
                ],
            }),
        { to: host },
    );
    try {
        expect(host.querySelectorAll('ol > li')).toHaveLength(3);
        expect(host.querySelector('[aria-hidden="true"] svg')).toBeTruthy();
        expect(host.querySelectorAll('[aria-current]')).toHaveLength(1);
        expect(host.querySelector('a[aria-current="page"]')?.textContent).toBe('Books');
    } finally {
        dispose();
    }
});
