import { attr, html } from '@grainular/nord';
import type { EmptyProps } from './empty.types';

export const Empty = ({ children, ...rest }: EmptyProps) =>
    html`<div data-rune="empty" ${attr(rest)}>${children}</div>`;
