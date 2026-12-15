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
    expect((link as HTMLElement).dataset).toMatchObject({ rune: 'button', ...options });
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
