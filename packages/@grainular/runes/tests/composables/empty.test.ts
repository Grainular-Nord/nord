// @vitest-environment jsdom
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Empty, empty } from '../../src';
import { render } from '../helpers/render';

const parts = (host: HTMLElement) =>
    [...host.querySelectorAll('[data-part]')].map((part) => part.getAttribute('data-part'));

it('renders only the description by default', () => {
    const host = render(() => Empty({ children: 'Nothing here' }));
    const element = host.querySelector('[data-rune="empty"]')!;
    expect(element.getAttributeNames()).toEqual(['data-rune']);
    expect(element.hasAttribute('role')).toBe(false);
    expect(parts(host)).toEqual(['content']);
});

it('places icon, title, description and actions in order and hides the icon', () => {
    const host = render(() =>
        Empty({
            icon: html`<svg></svg>`,
            title: 'No projects',
            children: 'Create one.',
            actions: [html`<button>A</button>`, html`<button>B</button>`],
        }),
    );
    expect(parts(host)).toEqual(['icon', 'title', 'content', 'actions']);
    expect(host.querySelector('[data-part="icon"]')!.getAttribute('aria-hidden')).toBe('true');
    expect(host.querySelectorAll('[data-part="actions"] button')).toHaveLength(2);
});

it('leaves no stray output when mounted and applies the directive', () => {
    const host = document.createElement('div');
    const dispose = mount(
        () =>
            html`${Empty({ children: 'x' })}
                <section ${empty()}></section>`,
        { to: host },
    );
    expect(host.querySelectorAll('[data-rune="empty"]')).toHaveLength(2);
    expect(host.innerHTML).not.toMatch(/&gt;/);
    host.replaceChildren();
    dispose();
});

it('omits empty lists of optional parts', () => {
    expect(parts(render(() => Empty({ children: 'Text', title: [], icon: [], actions: [] })))).toEqual(['content']);
});
