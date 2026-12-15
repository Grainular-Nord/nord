// @vitest-environment jsdom
import { html } from '@grainular/nord';
import { expect, it } from 'vitest';
import { createPopover, Popover } from '../../src/index';
import { render } from '../helpers/render';

it('wires independent popovers without client scripts', () => {
    const custom = createPopover('second');
    const host = render(
        () =>
            html`${Popover({ id: 'first', trigger: 'Open', children: 'Hello' })}
                <button ${custom.trigger()}>Show</button>
                <aside ${custom.content()}><button ${custom.close()}>Close</button></aside>`,
    );
    expect([...host.querySelectorAll('button')].map((node) => node.getAttribute('popovertarget'))).toEqual([
        'first',
        'second',
        'second',
    ]);
    expect(host.querySelectorAll('[popover="auto"]')).toHaveLength(2);
    expect(host.querySelector('#second [popovertargetaction="hide"]')).toBeTruthy();
});
