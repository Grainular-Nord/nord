// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Details, details } from '../../src';
import { render } from '../helpers/render';

const slots = { summary: 'Shipping', children: 'Two days' };

it('renders a native disclosure with summary and content slots', () => {
    const host = render(() => Details(slots));
    const element = host.querySelector('details')!;
    expect(element.getAttribute('data-rune')).toBe('details');
    expect(element.getAttribute('data-style')).toBe('outline');
    expect(element.hasAttribute('open')).toBe(false);
    expect(element.firstElementChild?.tagName).toBe('SUMMARY');
    expect(element.firstElementChild?.textContent).toBe('Shipping');
    expect(element.querySelector('[data-part="content"]')?.textContent).toBe('Two days');
});

it('accepts markup and lists of fragments in both slots', () => {
    const host = render(() =>
        Details({
            summary: [html`<b>Bold</b>`, html` text`],
            children: [html`<p>One</p>`, html`<p>Two</p>`],
        }),
    );
    expect(host.querySelector('summary > b')?.textContent).toBe('Bold');
    expect([...host.querySelectorAll('[data-part="content"] p')].map((p) => p.textContent)).toEqual(['One', 'Two']);
});

it('supports an initial open state and exclusive groups', () => {
    const host = render(
        () => html`${Details({ ...slots, open: true, name: 'faq' })}${Details({ ...slots, name: 'faq' })}`,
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
            html`${Details({ ...slots, open, style })}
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
    const dispose = mount(() => Details({ ...slots, onToggle: (open) => calls.push(open) }), { to: host });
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
    const dispose = mount(() => Details({ ...slots, open: false }), { to: host });
    const element = host.querySelector('details')!;
    expect(element.getAttributeNames().sort()).toEqual(['data-rune', 'data-style']);
    expect(host.innerHTML).not.toMatch(/&gt;/);
    expect(host.querySelector('details > summary')?.textContent).toBe('Shipping');
    host.replaceChildren();
    dispose();
});

it('preserves author-supplied open and name unless overridden', () => {
    const host = document.createElement('div');
    const dispose = mount(() => html`<details name="faq" open ${details()}><summary>Test</summary></details>`, {
        to: host,
    });
    const disclosure = host.querySelector('details')!;
    expect(disclosure.open).toBe(true);
    expect(disclosure.getAttribute('name')).toBe('faq');
    dispose();
});
