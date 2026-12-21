import { attr, html } from '@grainular/nord';
import { optionalEventHandler } from '../../core/optional-event.directive';
import { button } from './button.directive';
import type { ButtonProps } from './button.types';

export const Button = ({
    variant,
    style,
    size,
    shape,
    label,
    type = 'button',
    pressed,
    onClick,
    children,
    ...rest
}: ButtonProps) =>
    html`<button
        ${button({ variant, style, size, ...(shape === 'icon' ? { shape, label } : { label }) })}
        ${attr({ ...rest, type, 'aria-pressed': pressed ?? rest['aria-pressed'] })}
        ${optionalEventHandler('click', onClick)}
    >
        ${children}
    </button>`;
