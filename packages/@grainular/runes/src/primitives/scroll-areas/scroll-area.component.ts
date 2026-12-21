import { attr, html } from '@grainular/nord';
import { scrollArea } from './scroll-area.directive';
import type { ScrollAreaProps } from './scroll-area.types';

export const ScrollArea = ({ axis, label, children, ...rest }: ScrollAreaProps) =>
    html`<div ${scrollArea({ axis, label })} ${attr(rest)}>${children}</div>`;
