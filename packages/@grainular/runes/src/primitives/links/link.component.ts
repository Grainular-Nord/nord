import { attr, html } from '@grainular/nord';
import { link } from './link.directive';
import type { LinkProps } from './link.types';

export const Link = ({ variant, underline, current, children, ...rest }: LinkProps) =>
    html`<a ${link({ variant, underline, current })} ${attr(rest)}>${children}</a>`;
