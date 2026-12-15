import { attr, html, on, type Fragment, type PropsWithChildren } from '@grainular/nord';
import type { Binding } from '../../core/binding.types';
import type { Action } from './button.types';

export const renderButton = (
    { type = 'button', disabled, pressed, onClick }: Action,
    directive: Fragment,
    children: PropsWithChildren['children'],
    label?: Binding<string>,
) => {
    const events = onClick ? on('click', onClick) : attr({});
    return html`<button
        ${attr({ type, disabled, 'aria-pressed': pressed, 'aria-label': label })}
        ${directive}
        ${events}
    >
        ${children}
    </button>`;
};
