// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Badge, badge } from '../../src';
import { render } from '../helpers/render';

it('renders a passive category label with escaped text', () => {
    const host = render(() => Badge({ children: 'HTML <canvas>' }));
    const label = host.querySelector('span')!;
    expect(label.textContent).toBe('HTML <canvas>');
    expect(label.children).toHaveLength(0);
    expect(label.tabIndex).toBe(-1);
    expect(label.hasAttribute('role')).toBe(false);
    expect({ ...label.dataset }).toEqual({ rune: 'badge', variant: 'neutral', style: 'outline', size: 'md' });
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
    expect({ ...link.dataset }).toEqual({ rune: 'badge', variant: 'primary', style: 'soft', size: 'sm' });
    style.set('solid');
    expect(link.dataset.style).toBe('solid');
    expect(link.getAttribute('href')).toBe('/topics/css');
    host.replaceChildren();
    dispose();
});
