// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { mount, renderToString } from '@grainular/nord';
import { expect, it, vi } from 'vitest';
import {
    Button,
    Card,
    CardTitle,
    Link,
    PaginationPrevious,
    Table,
    TableBody,
    TableCell,
    TableRow,
    ToolbarSeparator,
    VisuallyHidden,
} from '../../src';
import { render } from '../helpers/render';

it('forwards native attributes while keeping appearance and handlers private', () => {
    const example = () =>
        Button({
            children: 'Save',
            type: 'submit',
            form: 'editor',
            name: 'action',
            value: 'save',
            class: 'save',
            'data-action': 'submit',
            'aria-describedby': 'hint',
            variant: 'neutral',
            style: 'outline',
            size: 'sm',
            pressed: false,
            onClick: vi.fn(),
        });
    const button = render(example).querySelector('button')!;
    expect(button.className).toBe('save');
    expect(button.name).toBe('action');
    expect(button.value).toBe('save');
    expect(button.getAttribute('form')).toBe('editor');
    expect(button.getAttribute('aria-describedby')).toBe('hint');
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect({ ...button.dataset }).toMatchObject({
        action: 'submit',
        rune: 'button',
        size: 'sm',
        variant: 'neutral',
        style: 'outline',
    });
    expect(button.matches('[children],[variant],[style],[size],[pressed],[onclick]')).toBe(false);
    expect(renderToString(example).match(/data-size=/gi)).toHaveLength(1);
});

it('keeps reactive attributes and native booleans in sync', () => {
    const title = grain('External');
    const hidden = grain(false);
    const example = () => Link({ children: 'Docs', href: '/docs', title, hidden, target: '_blank', rel: 'noopener' });
    const host = document.createElement('div');
    const dispose = mount(example, { to: host });
    try {
        expect(host.innerHTML).toBe(render(example).innerHTML);
        const link = host.querySelector('a')!;
        expect(link.target).toBe('_blank');
        expect(link.rel).toBe('noopener');
        expect(link.hidden).toBe(false);
        title.set('Updated');
        hidden.set(true);
        expect(link.title).toBe('Updated');
        expect(link.hidden).toBe(true);
    } finally {
        host.replaceChildren();
        dispose();
    }
});

it('scopes attributes to each part and keeps root semantics intact', () => {
    const host = render(() =>
        Card({
            id: 'report',
            'aria-labelledby': 'title',
            children: [
                CardTitle({ id: 'title', children: 'Report' }),
                VisuallyHidden({ id: 'hint', children: 'Summary' }),
                ToolbarSeparator({ class: 'divider' }),
            ],
        }),
    );
    expect(host.querySelector('article#report[aria-labelledby="title"] > #title[data-part="title"]')).toBeTruthy();
    expect(host.querySelector('#hint[data-rune="visually-hidden"]')).toBeTruthy();
    expect(host.querySelector('.divider[aria-hidden="true"]')).toBeTruthy();
    const page = render(() => PaginationPrevious({ href: '/1', id: 'previous' }));
    expect(page.querySelector('li#previous > a[href="/1"]:not([id])')).toBeTruthy();
});

it('merges native table attributes with component spans', () => {
    const host = render(() =>
        Table({
            children: TableBody({
                children: TableRow({
                    children: TableCell({
                        children: 'Total',
                        headers: 'amount',
                        colSpan: 2,
                        rowspan: 3,
                    }),
                }),
            }),
        }),
    );
    expect(host.querySelector('td[headers="amount"][colspan="2"][rowspan="3"]')).toBeTruthy();
});

it('lets Nørd escape native attribute values', () => {
    const host = render(() => Button({ children: 'Save', title: 'A "quote" & more' }));
    expect(host.querySelector('button')!.title).toBe('A "quote" & more');
});
