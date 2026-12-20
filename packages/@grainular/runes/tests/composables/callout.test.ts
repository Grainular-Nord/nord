// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Callout, CalloutIcon, CalloutBody, CalloutTitle, CalloutContent, CalloutActions } from '../../src';
import { render } from '../helpers/render';

const parts = (host: HTMLElement) =>
    [...host.querySelectorAll('[data-part]')].map((part) => part.getAttribute('data-part'));

it('renders a static neutral callout with only the content by default', () => {
    const host = render(() => Callout({ children: CalloutBody({ children: CalloutContent({ children: 'Body' }) }) }));
    const element = host.querySelector('[data-rune="callout"]')!;
    expect(element.getAttribute('data-variant')).toBe('neutral');
    expect(element.hasAttribute('role')).toBe(false);
    expect(parts(host)).toEqual(['body', 'content']);
});

it('places icon, title, content and actions in order and hides the icon', () => {
    const host = render(() =>
        Callout({
            children: [
                CalloutIcon({ children: html`<svg></svg>` }),
                CalloutBody({
                    children: [
                        CalloutTitle({ children: 'Title' }),
                        CalloutContent({ children: 'Body' }),
                        CalloutActions({ children: [html`<button>A</button>`, html`<button>B</button>`] }),
                    ],
                }),
            ],
        }),
    );
    expect(parts(host)).toEqual(['icon', 'body', 'title', 'content', 'actions']);
    expect(host.querySelector('[data-part="icon"]')!.getAttribute('aria-hidden')).toBe('true');
    expect(host.querySelectorAll('[data-part="actions"] button')).toHaveLength(2);
});

it('maps announce to a live region role', () => {
    const roleFor = (announce: 'off' | 'polite' | 'assertive') =>
        render(() => Callout({ announce, children: CalloutBody({ children: CalloutContent({ children: 'x' }) }) }))
            .querySelector('[data-rune="callout"]')!
            .getAttribute('role');
    expect(roleFor('off')).toBeNull();
    expect(roleFor('polite')).toBe('status');
    expect(roleFor('assertive')).toBe('alert');
});

it('updates the variant in place with parts and custom markup', () => {
    const variant = grain<'neutral' | 'danger'>('neutral');
    const host = document.createElement('div');
    const dispose = mount(
        () =>
            html`${Callout({ variant, children: CalloutBody({ children: CalloutContent({ children: 'x' }) }) })}
            ${Callout({ variant, children: 'Custom' })}`,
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
