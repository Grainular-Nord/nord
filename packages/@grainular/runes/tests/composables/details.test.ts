// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Details, DetailsSummary, DetailsContent } from '../../src';
import { render } from '../helpers/render';

const shipping = () => [DetailsSummary({ children: 'Shipping' }), DetailsContent({ children: 'Two days' })];

it('renders a native disclosure with summary and content parts', () => {
    const host = render(() => Details({ children: shipping() }));
    const element = host.querySelector('details')!;
    expect(element.getAttribute('data-rune')).toBe('details');
    expect(element.getAttribute('data-style')).toBe('outline');
    expect(element.hasAttribute('open')).toBe(false);
    expect(element.firstElementChild?.tagName).toBe('SUMMARY');
    expect(element.firstElementChild?.textContent).toBe('Shipping');
    expect(element.querySelector('[data-part="content"]')?.textContent).toBe('Two days');
});

it('accepts markup and lists of fragments in both parts', () => {
    const host = render(() =>
        Details({
            children: [
                DetailsSummary({ children: [html`<b>Bold</b>`, html` text`] }),
                DetailsContent({ children: [html`<p>One</p>`, html`<p>Two</p>`] }),
            ],
        }),
    );
    expect(host.querySelector('summary > b')?.textContent).toBe('Bold');
    expect([...host.querySelectorAll('[data-part="content"] p')].map((p) => p.textContent)).toEqual(['One', 'Two']);
});

it('supports an initial open state and exclusive groups', () => {
    const host = render(
        () =>
            html`${Details({ children: shipping(), open: true, name: 'faq' })}${Details({ children: shipping(), name: 'faq' })}`,
    );
    const [first, second] = [...host.querySelectorAll('details')];
    expect(first!.hasAttribute('open')).toBe(true);
    expect(first!.getAttribute('name')).toBe('faq');
    expect(second!.hasAttribute('open')).toBe(false);
});

it('updates open and style in place with parts and custom markup', () => {
    const open = grain(false);
    const style = grain<'outline' | 'ghost'>('outline');
    const host = document.createElement('div');
    const dispose = mount(
        () =>
            html`${Details({ children: shipping(), open, style })}
            ${Details({ open, style, children: html`<summary>B</summary>` })}`,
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
    const dispose = mount(() => Details({ children: shipping(), onToggle: (open) => calls.push(open) }), { to: host });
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
    const dispose = mount(() => Details({ children: shipping(), open: false }), { to: host });
    const element = host.querySelector('details')!;
    expect(element.getAttributeNames().sort()).toEqual(['data-rune', 'data-style']);
    expect(host.innerHTML).not.toMatch(/&gt;/);
    expect(host.querySelector('details > summary')?.textContent).toBe('Shipping');
    host.replaceChildren();
    dispose();
});
