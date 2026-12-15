// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Details, details } from '../../src';
import { render } from '../helpers/render';

it('renders a native disclosure with the summary first', () => {
    const host = render(() => Details({ summary: 'Shipping', children: 'Two days' }));
    const element = host.querySelector('details')!;
    expect(element.getAttribute('data-rune')).toBe('details');
    expect(element.getAttribute('data-style')).toBe('outline');
    expect(element.hasAttribute('open')).toBe(false);
    expect(element.firstElementChild?.tagName).toBe('SUMMARY');
    expect(element.firstElementChild?.textContent).toBe('Shipping');
    expect(element.querySelector('[data-part="content"]')?.textContent?.trim()).toBe('Two days');
});

it('supports an initial open state and exclusive groups', () => {
    const host = render(
        () =>
            html`${Details({ summary: 'A', children: 'a', open: true, name: 'faq' })}${Details({ summary: 'B', children: 'b', name: 'faq' })}`,
    );
    const [first, second] = [...host.querySelectorAll('details')];
    expect(first!.hasAttribute('open')).toBe(true);
    expect(first!.getAttribute('name')).toBe('faq');
    expect(second!.hasAttribute('open')).toBe(false);
});

it('updates open and style in place for both APIs', () => {
    const open = grain(false);
    const style = grain<'outline' | 'ghost'>('outline');
    const host = document.createElement('div');
    const dispose = mount(
        () =>
            html`${Details({ summary: 'A', children: 'a', open, style })}
                <details ${details({ open, style })}><summary>B</summary></details>`,
        { to: host },
    );
    const elements = [...host.querySelectorAll('details')];
    open.set(true);
    style.set('ghost');
    for (const element of elements) {
        expect(element.hasAttribute('open')).toBe(true);
        expect(element.getAttribute('data-style')).toBe('ghost');
    }
    host.replaceChildren();
    dispose();
});

it('reports toggles through onToggle', () => {
    const calls: boolean[] = [];
    const host = document.createElement('div');
    const dispose = mount(() => Details({ summary: 'A', children: 'a', onToggle: (open) => calls.push(open) }), {
        to: host,
    });
    const element = host.querySelector('details')!;
    element.open = true;
    element.dispatchEvent(new Event('toggle'));
    element.open = false;
    element.dispatchEvent(new Event('toggle'));
    expect(calls).toEqual([true, false]);
    host.replaceChildren();
    dispose();
});

it('renders no stray output when onToggle is omitted', () => {
    const host = document.createElement('div');
    const dispose = mount(() => Details({ summary: 'A', children: 'a', open: false }), { to: host });
    const element = host.querySelector('details')!;
    expect(element.getAttributeNames().sort()).toEqual(['data-rune', 'data-style']);
    expect(host.innerHTML).not.toMatch(/&gt;|<!--[^>]*-->\s*<summary/);
    expect(host.querySelector('details > summary')?.textContent).toBe('A');
    host.replaceChildren();
    dispose();
});
