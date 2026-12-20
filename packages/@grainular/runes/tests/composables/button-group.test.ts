// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { ButtonGroup } from '../../src';
import { render } from '../helpers/render';

it('only exposes a named group when the label has text', () => {
    const root = (label?: string) => render(() => ButtonGroup({ label, children: 'Actions' })).firstElementChild!;
    expect(root().getAttribute('data-orientation')).toBe('horizontal');
    expect(root(' ').hasAttribute('role')).toBe(false);
    expect(root(' ').hasAttribute('aria-label')).toBe(false);
    const group = root('Actions');
    expect(group.getAttribute('role')).toBe('group');
    expect(group.getAttribute('aria-label')).toBe('Actions');
});

it('updates orientation on the existing group', () => {
    const orientation = grain<'horizontal' | 'vertical'>('horizontal');
    const host = document.createElement('div');
    const dispose = mount(() => ButtonGroup({ orientation, children: 'Actions' }), { to: host });
    const group = host.querySelector('[data-rune="button-group"]')!;
    orientation.set('vertical');
    expect(group.getAttribute('data-orientation')).toBe('vertical');
    dispose();
});
