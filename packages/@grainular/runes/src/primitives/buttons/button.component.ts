import { attr, html } from '@grainular/nord';
import { optionalEventHandler } from '../../core/optional-event.directive';
import { button } from './button.directive';
import type { ButtonProps } from './button.types';

export const Button = (props: ButtonProps) => {
    const { type = 'button', disabled, pressed, onClick, children } = props;
    return html`<button
        ${attr({ type, disabled, 'aria-pressed': pressed })}
        ${button(props)}
        ${optionalEventHandler('click', onClick)}
    >
        ${children}
    </button>`;
};
