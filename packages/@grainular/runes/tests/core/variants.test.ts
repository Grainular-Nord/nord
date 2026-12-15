// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { variants } from '../../src/core/variants.helper';
import { render } from '../helpers/render';

it('only binds declared keys and preserves reactive values and false overrides', () => {
    const badge = variants('badge', { tone: 'quiet', rounded: true });
    const tone = grain('warm');
    const props = { tone, rounded: false, children: 'Example' };
    const example = () => html`<span ${badge(props)}>Example</span>`;
    expect({ ...render(example).querySelector('span')?.dataset }).toEqual({
        rune: 'badge',
        tone: 'warm',
        rounded: 'false',
    });
    const host = document.createElement('div');
    const dispose = mount(example, { to: host });
    tone.set('cool');
    expect(host.querySelector('span')?.dataset.tone).toBe('cool');
    host.replaceChildren();
    dispose();
});
