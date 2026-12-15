import { attr, html, on } from '@grainular/nord';
import { button } from './button.directive';
import type { ButtonProps } from './button.types';

export const Button = (props: ButtonProps) => {
    const { type = 'button', disabled, pressed, onClick, children } = props;
    const events = onClick ? on('click', onClick) : attr({});
    return html`<button ${attr({ type, disabled, 'aria-pressed': pressed })} ${button(props)} ${events}>
        ${children}
    </button>`;
};
