// @vitest-environment jsdom
import { html } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Item, ItemMedia, ItemBody, ItemTitle, ItemContent, ItemActions } from '../../src';
import { render } from '../helpers/render';

it('keeps the title as text', () => {
    const host = render(() => Item({ children: ItemBody({ children: ItemTitle({ children: 'Draft <v2>' }) }) }));
    const row = host.querySelector('[data-rune="item"]')!;
    expect(row.querySelector('[data-part="title"]')?.textContent).toBe('Draft <v2>');
    expect(row.querySelectorAll('[data-part]')).toHaveLength(2);
});

it('keeps media accessible and the title link separate from actions', () => {
    const host = render(() =>
        Item({
            children: [
                ItemMedia({ children: html`<img src="/avatar.png" alt="Editor" />` }),
                ItemBody({
                    children: [
                        ItemTitle({ children: html`<a href="/draft">Draft</a>` }),
                        ItemContent({ children: 'Updated yesterday' }),
                    ],
                }),
                ItemActions({ children: [html`<button>Edit</button>`, html`<button>Delete</button>`] }),
            ],
        }),
    );
    expect(host.querySelector('img')?.closest('[aria-hidden]')).toBeNull();
    expect(host.querySelector('[data-part="content"]')?.textContent).toBe('Updated yesterday');
    expect(host.querySelectorAll('[data-part="actions"] > button')).toHaveLength(2);
    expect(host.querySelector('a button')).toBeNull();
});
