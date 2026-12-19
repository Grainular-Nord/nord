// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Callout, callout } from '../../src';
import { render } from '../helpers/render';

const parts = (host: HTMLElement) =>
    [...host.querySelectorAll('[data-part]')].map((part) => part.getAttribute('data-part'));

it('renders a static neutral callout with only the content by default', () => {
    const host = render(() => Callout({ children: 'Body' }));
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
            children: 'Body',
            actions: [html`<button>A</button>`, html`<button>B</button>`],
        }),
    );
    expect(parts(host)).toEqual(['icon', 'body', 'title', 'content', 'actions']);
    expect(host.querySelector('[data-part="icon"]')!.getAttribute('aria-hidden')).toBe('true');
    expect(host.querySelectorAll('[data-part="actions"] button')).toHaveLength(2);
});

it('maps announce to a live region role', () => {
    const roleFor = (announce: 'off' | 'polite' | 'assertive') =>
        render(() => Callout({ announce, children: 'x' }))
            .querySelector('[data-rune="callout"]')!
            .getAttribute('role');
    expect(roleFor('off')).toBeNull();
    expect(roleFor('polite')).toBe('status');
    expect(roleFor('assertive')).toBe('alert');
});

it('updates the variant in place and leaves no stray output for the directive', () => {
    const variant = grain<'neutral' | 'danger'>('neutral');
    const host = document.createElement('div');
    const dispose = mount(
        () =>
            html`${Callout({ variant, children: 'x' })}
                <aside ${callout({ variant })}></aside>`,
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

it('preserves an existing role when announcements are omitted', () => {
    const host = document.createElement('div');
    const dispose = mount(() => html`<aside role="note" ${callout()}></aside>`, { to: host });
    expect(host.querySelector('aside')?.getAttribute('role')).toBe('note');
    dispose();
});

it('skips empty lists of optional parts', () => {
    expect(parts(render(() => Callout({ children: 'Text', title: [], icon: [], actions: [] })))).toEqual([
        'body',
        'content',
    ]);
});
