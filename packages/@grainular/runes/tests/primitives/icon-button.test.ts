// @vitest-environment jsdom
import { html } from '@grainular/nord';
import { expect, it } from 'vitest';
import { IconButton } from '../../src/index';
import { render } from '../helpers/render';

it('escapes the accessible name of an icon button', () => {
    const label = 'Close "window" <now>';
    const host = render(() => IconButton({ label, icon: html`<svg aria-hidden="true"></svg>` }));
    expect(host.querySelector('button')?.getAttribute('aria-label')).toBe(label);
    expect(host.querySelector('[data-rune="icon-button"] svg')).toBeTruthy();
});
