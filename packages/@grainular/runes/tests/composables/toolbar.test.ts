// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Button, ButtonGroup, Link, Toolbar, ToolbarGroup, ToolbarSeparator } from '../../src';
import { render } from '../helpers/render';

const actions = () =>
    Toolbar({
        label: 'Editor',
        children: [
            ToolbarGroup({
                label: 'History',
                children: [Button({ children: 'Undo' }), Button({ children: 'Redo', disabled: true })],
            }),
            ToolbarSeparator(),
            Link({ href: '/help', children: 'Help' }),
            ButtonGroup({ children: Button({ children: 'Save' }) }),
        ],
    });

it('names the groups and preserves native control order in static HTML', () => {
    const root = render(actions).querySelector('[data-rune="toolbar"]')!;
    expect(root.getAttribute('role')).toBe('group');
    expect(root.getAttribute('aria-label')).toBe('Editor');
    expect(root.querySelector('[data-part="group"]')?.getAttribute('aria-label')).toBe('History');
    expect(root.querySelector('[data-part="separator"]')?.getAttribute('aria-hidden')).toBe('true');
    const controls = [...root.querySelectorAll('button, a[href]')];
    expect(controls.map((control) => control.textContent?.trim())).toEqual(['Undo', 'Redo', 'Help', 'Save']);
    expect(controls[1]?.matches(':disabled')).toBe(true);
    expect(root.querySelector('[tabindex]')).toBeNull();
});

it('changes layout without overriding native or authored tab stops', () => {
    const host = document.createElement('div');
    const orientation = grain<'horizontal' | 'vertical'>('horizontal');
    const dispose = mount(
        () =>
            Toolbar({
                label: 'Actions',
                orientation,
                children: html`<button>Open</button><button tabindex="-1">Save</button>`,
            }),
        { to: host },
    );
    try {
        const root = host.querySelector<HTMLElement>('[data-rune="toolbar"]')!;
        expect(root.dataset.orientation).toBe('horizontal');
        orientation.set('vertical');
        expect(root.dataset.orientation).toBe('vertical');
        expect([...root.querySelectorAll('button')].map((button) => button.getAttribute('tabindex'))).toEqual([
            null,
            '-1',
        ]);
    } finally {
        host.replaceChildren();
        dispose();
    }
});
