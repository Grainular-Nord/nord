// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Spinner } from '../../src';
import { render } from '../helpers/render';

it('renders a status with a hidden ring and a default label', () => {
    const host = render(() => Spinner());
    const status = host.querySelector('span')!;
    expect(status.getAttribute('role')).toBe('status');
    expect({ ...status.dataset }).toEqual({ rune: 'spinner', variant: 'primary', size: 'md' });
    expect(status.querySelector('[data-part="ring"]')!.getAttribute('aria-hidden')).toBe('true');
    expect(status.querySelector('[data-part="label"]')!.textContent).toBe('Loading');
});

it('escapes a custom label and applies appearance', () => {
    const host = render(() => Spinner({ label: 'Saving <draft>', variant: 'danger', size: 'lg' }));
    const status = host.querySelector('span')!;
    expect(status.textContent).toBe('Saving <draft>');
    expect(status.children[1].children).toHaveLength(0);
    expect(status.dataset).toMatchObject({ variant: 'danger', size: 'lg' });
});

it('updates the label and size in place', () => {
    const label = grain('Saving');
    const size = grain<'sm' | 'lg'>('sm');
    const host = document.createElement('div');
    const dispose = mount(() => Spinner({ label, size }), { to: host });
    const status = host.querySelector('span')!;
    label.set('Saved');
    size.set('lg');
    expect(status.querySelector('[data-part="label"]')!.textContent).toBe('Saved');
    expect(status.dataset.size).toBe('lg');
    host.replaceChildren();
    dispose();
});
