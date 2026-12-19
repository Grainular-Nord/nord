// @vitest-environment jsdom
import { html } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Item, item } from '../../src';
import { render } from '../helpers/render';

it('omits empty optional slots and keeps the title as text', () => {
    const host = render(() => Item({ title: 'Draft <v2>', media: [], children: '', actions: [] }));
    const row = host.querySelector('[data-rune="item"]')!;
    expect(row.querySelector('[data-part="title"]')?.textContent).toBe('Draft <v2>');
    expect(row.querySelectorAll('[data-part]')).toHaveLength(2);
});

it('keeps media accessible and the title link separate from actions', () => {
    const host = render(() =>
        Item({
            media: html`<img src="/avatar.png" alt="Editor" />`,
            title: html`<a href="/draft">Draft</a>`,
            children: 'Updated yesterday',
            actions: [html`<button>Edit</button>`, html`<button>Delete</button>`],
        }),
    );
    expect(host.querySelector('img')?.closest('[aria-hidden]')).toBeNull();
    expect(host.querySelector('[data-part="content"]')?.textContent).toBe('Updated yesterday');
    expect(host.querySelectorAll('[data-part="actions"] > button')).toHaveLength(2);
    expect(host.querySelector('a button')).toBeNull();
});

it('preserves native list markup on a directive host', () => {
    const host = render(
        () =>
            html`<ul>
                <li ${item()}>Draft</li>
            </ul>`,
    );
    expect(host.querySelector('ul > li[data-rune="item"]')?.textContent).toBe('Draft');
});
