// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Pill, pill } from '../../src';
import { render } from '../helpers/render';

it('renders a passive label and escapes its text in static HTML', () => {
    const host = render(() => Pill({ children: 'Draft <v2>' }));
    const label = host.querySelector('span')!;
    expect(label.textContent).toBe('Draft <v2>');
    expect(label.children).toHaveLength(0);
    expect(label.tabIndex).toBe(-1);
    expect(label.hasAttribute('role')).toBe(false);
    expect({ ...label.dataset }).toEqual({ rune: 'pill', variant: 'neutral', style: 'soft', size: 'md' });
});

it('shares appearance between component and directive while preserving native markup', () => {
    const options = { variant: 'primary', style: 'outline', size: 'sm' } as const;
    const host = render(
        () =>
            html`${Pill({ ...options, children: html`<strong>Live</strong>` })}<abbr title="Live event" ${pill(options)}
                    >Live</abbr
                >`,
    );
    const abbr = host.querySelector('abbr')!;
    expect(abbr.title).toBe('Live event');
    expect({ ...abbr.dataset }).toEqual({ rune: 'pill', ...options });
    expect(host.querySelector('span')?.dataset).toEqual(abbr.dataset);
    expect(host.querySelector('strong')?.textContent).toBe('Live');
});

it('updates the variant and text in place', () => {
    const variant = grain<'neutral' | 'danger'>('neutral');
    const status = grain('Draft');
    const host = document.createElement('div');
    const dispose = mount(() => Pill({ variant, children: html`${status}` }), { to: host });
    const label = host.querySelector('span')!;
    variant.set('danger');
    status.set('Expired');
    expect(label.dataset.variant).toBe('danger');
    expect(label.textContent).toBe('Expired');
    host.replaceChildren();
    dispose();
});
