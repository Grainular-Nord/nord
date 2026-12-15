// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Badge, badge } from '../../src';
import { render } from '../helpers/render';

it('renders a passive label with escaped text', () => {
    const host = render(() => Badge({ children: 'HTML <canvas>' }));
    const label = host.querySelector('span')!;
    expect(label.textContent).toBe('HTML <canvas>');
    expect(label.children).toHaveLength(0);
    expect(label.tabIndex).toBe(-1);
    expect(label.hasAttribute('role')).toBe(false);
    expect({ ...label.dataset }).toEqual({
        rune: 'badge',
        variant: 'neutral',
        style: 'soft',
        size: 'md',
        shape: 'default',
    });
});

it('preserves links and updates their appearance without replacing them', () => {
    const style = grain<'soft' | 'solid'>('soft');
    const host = document.createElement('div');
    const dispose = mount(
        () => html`<a href="/topics/css" ${badge({ style, variant: 'primary', size: 'sm' })}>CSS</a>`,
        {
            to: host,
        },
    );
    const link = host.querySelector('a')!;
    expect({ ...link.dataset }).toEqual({
        rune: 'badge',
        variant: 'primary',
        style: 'soft',
        size: 'sm',
        shape: 'default',
    });
    style.set('solid');
    expect(link.dataset.style).toBe('solid');
    expect(link.getAttribute('href')).toBe('/topics/css');
    host.replaceChildren();
    dispose();
});

it('switches to the pill shape reactively', () => {
    const shape = grain<'default' | 'pill'>('default');
    const host = document.createElement('div');
    const dispose = mount(() => Badge({ shape, children: 'Draft' }), { to: host });
    const label = host.querySelector('span')!;
    shape.set('pill');
    expect(label.dataset.shape).toBe('pill');
    host.replaceChildren();
    dispose();
});

it('accepts every semantic variant', () => {
    for (const variant of ['primary', 'neutral', 'danger', 'success', 'warning'] as const) {
        const host = render(() => Badge({ variant, children: variant }));
        expect(host.querySelector('span')!.dataset.variant).toBe(variant);
    }
});
