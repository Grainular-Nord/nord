// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Separator, separator } from '../../src';
import { render } from '../helpers/render';

it('renders a horizontal thematic break between siblings by default', () => {
    const host = render(
        () =>
            html`<p>First</p>
                ${Separator()}
                <p>Second</p>`,
    );
    const rule = host.querySelector('p + hr')!;
    expect(rule.nextElementSibling?.textContent).toBe('Second');
    expect(rule.getAttribute('data-rune')).toBe('separator');
    expect(rule.getAttribute('aria-orientation')).toBe('horizontal');
    expect(rule.hasAttribute('role')).toBe(false);
});

it('preserves existing attributes on a vertical rule', () => {
    const host = render(() => html`<hr class="divider" ${separator({ orientation: 'vertical' })} />`);
    const rule = host.querySelector('hr.divider')!;
    expect(rule.getAttribute('aria-orientation')).toBe('vertical');
    expect(rule.getAttribute('data-rune')).toBe('separator');
});

it('updates the orientation in place for both APIs', () => {
    const orientation = grain<'horizontal' | 'vertical'>('vertical');
    const host = document.createElement('div');
    const dispose = mount(
        () =>
            html`${Separator({ orientation })}
                <hr ${separator({ orientation })} />`,
        { to: host },
    );
    const rules = [...host.querySelectorAll('hr')];
    expect(rules).toHaveLength(2);
    for (const rule of rules) expect(rule.getAttribute('aria-orientation')).toBe('vertical');
    orientation.set('horizontal');
    for (const rule of rules) expect(rule.getAttribute('aria-orientation')).toBe('horizontal');
    host.replaceChildren();
    dispose();
});
