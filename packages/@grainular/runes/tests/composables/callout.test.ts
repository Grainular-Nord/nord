// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Callout } from '../../src';
import { render } from '../helpers/render';

const parts = (host: HTMLElement) =>
    [...host.querySelectorAll('[data-part]')].map((part) => part.getAttribute('data-part'));

it('renders a static neutral callout with only the content by default', () => {
    const host = render(() => Callout({ content: 'Body' }));
    const element = host.querySelector('[data-rune="callout"]')!;
    expect(element.getAttribute('data-variant')).toBe('neutral');
    expect(element.hasAttribute('role')).toBe(false);
    expect(parts(host)).toEqual(['body', 'content']);
});

it('places icon, title, content and actions in order and hides the icon', () => {
    const host = render(() =>
        Callout({
            icon: html`<svg></svg>`,
            title: 'Title',
            content: 'Body',
            actions: [html`<button>A</button>`, html`<button>B</button>`],
        }),
    );
    expect(parts(host)).toEqual(['icon', 'body', 'title', 'content', 'actions']);
    expect(host.querySelector('[data-part="icon"]')!.getAttribute('aria-hidden')).toBe('true');
    expect(host.querySelectorAll('[data-part="actions"] button')).toHaveLength(2);
});

it('maps announce to a live region role', () => {
    const roleFor = (announce: 'off' | 'polite' | 'assertive') =>
        render(() => Callout({ announce, content: 'x' }))
            .querySelector('[data-rune="callout"]')!
            .getAttribute('role');
    expect(roleFor('off')).toBeNull();
    expect(roleFor('polite')).toBe('status');
    expect(roleFor('assertive')).toBe('alert');
});

it('updates the variant in place with named slots and explicit children', () => {
    const variant = grain<'neutral' | 'danger'>('neutral');
    const host = document.createElement('div');
    const dispose = mount(
        () => html`${Callout({ variant, content: 'x' })} ${Callout({ variant, children: 'Custom' })}`,
        { to: host },
    );
    variant.set('danger');
    const elements = [...host.querySelectorAll('[data-rune="callout"]')];
    expect(elements).toHaveLength(2);
    for (const element of elements) expect(element.getAttribute('data-variant')).toBe('danger');
    expect(host.innerHTML).not.toMatch(/&gt;/);
    host.replaceChildren();
    dispose();
});

it('skips empty lists of optional parts', () => {
    expect(parts(render(() => Callout({ content: 'Text', title: [], icon: [], actions: [] })))).toEqual([
        'body',
        'content',
    ]);
});
