// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it, vi } from 'vitest';
import { Button, button } from '../../src/index';
import { render } from '../helpers/render';

it('preserves native markup and shares the same appearance across APIs', () => {
    const options = { variant: 'danger', style: 'outline', size: 'sm' } as const;
    const host = render(
        () =>
            html`${Button({ ...options, children: 'Remove', disabled: true })}<a href="/remove" ${button(options)}
                    >Remove</a
                >`,
    );
    const [control, link] = host.children;
    expect(control.getAttribute('type')).toBe('button');
    expect(control.hasAttribute('disabled')).toBe(true);
    expect(link.getAttribute('href')).toBe('/remove');
    expect(link.hasAttribute('type')).toBe(false);
    expect((link as HTMLElement).dataset).toMatchObject({ rune: 'button', shape: 'default', ...options });
    expect((control as HTMLElement).dataset).toEqual((link as HTMLElement).dataset);
});

it('mounts and responds to reactive disabled state and clicks', () => {
    const onClick = vi.fn();
    const disabled = grain(true);
    const pressed = grain(false);
    const host = document.createElement('div');
    const dispose = mount(() => Button({ children: 'Save', onClick, disabled, pressed }), { to: host });
    const control = host.querySelector('button')!;
    control.click();
    expect(onClick).not.toHaveBeenCalled();
    expect(control.getAttribute('aria-pressed')).toBe('false');
    pressed.set(true);
    expect(control.getAttribute('aria-pressed')).toBe('true');
    disabled.set(false);
    control.click();
    expect(onClick).toHaveBeenCalledOnce();
    host.replaceChildren();
    dispose();
});

it('requires an accessible name for icon shapes and preserves it in static HTML', () => {
    const label = 'Close "window" <now>';
    const host = render(() => Button({ shape: 'icon', label, children: html`<svg aria-hidden="true"></svg>` }));
    const control = host.querySelector('button')!;
    expect(control.getAttribute('aria-label')).toBe(label);
    expect(control.dataset.shape).toBe('icon');
    expect(control.querySelector('svg')).toBeTruthy();
});

it('updates a reactive icon label without changing a native link or an existing accessible name', () => {
    const label = grain('Home');
    const host = document.createElement('div');
    const dispose = mount(
        () =>
            html`<a href="/" ${button({ shape: 'icon', label })}>⌂</a>
                <button aria-label="Save changes" ${button()}>Save</button>`,
        { to: host },
    );
    const link = host.querySelector('a')!;
    expect(link.getAttribute('aria-label')).toBe('Home');
    label.set('Start');
    expect(link.getAttribute('aria-label')).toBe('Start');
    expect(host.querySelector('button')?.getAttribute('aria-label')).toBe('Save changes');
    host.replaceChildren();
    dispose();
});
