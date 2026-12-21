import { attr, html } from '@grainular/nord';
import { kbd } from './kbd.directive';
import type { KbdProps } from './kbd.types';

export const Kbd = ({ size, children, ...rest }: KbdProps) =>
    html`<kbd ${kbd({ size })} ${attr(rest)}>${children}</kbd>`;
