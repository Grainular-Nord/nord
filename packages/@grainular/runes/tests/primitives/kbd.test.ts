// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Kbd, kbd } from '../../src';
import { render } from '../helpers/render';

it('displays the supplied shortcut as literal keyboard input', () => {
    const host = render(() => Kbd({ children: '⌘ + <K>' }));
    const key = host.querySelector('kbd')!;
    expect(key.textContent).toBe('⌘ + <K>');
    expect(key.children).toHaveLength(0);
    expect(key.tabIndex).toBe(-1);
    expect({ ...key.dataset }).toEqual({ rune: 'kbd', size: 'md' });
});

it('preserves nested key markup', () => {
    const host = render(() => Kbd({ children: html`<kbd>Ctrl</kbd> + <kbd>K</kbd>` }));
    expect(host.querySelectorAll('kbd > kbd')).toHaveLength(2);
    expect(host.textContent?.trim()).toBe('Ctrl + K');
});

it('updates the size of both the component and the directive in place', () => {
    const size = grain<'sm' | 'lg'>('sm');
    const host = document.createElement('div');
    const dispose = mount(() => html`${Kbd({ children: 'Esc', size })}<kbd ${kbd({ size })}>Enter</kbd>`, { to: host });
    const keys = [...host.querySelectorAll('kbd')];
    expect(keys.map((key) => key.dataset.size)).toEqual(['sm', 'sm']);
    size.set('lg');
    expect(keys.map((key) => key.dataset.size)).toEqual(['lg', 'lg']);
    host.replaceChildren();
    dispose();
});
