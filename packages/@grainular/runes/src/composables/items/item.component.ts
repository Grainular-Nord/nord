import { attr, html } from '@grainular/nord';
import type { ItemProps } from './item.types';

export const Item = ({ children, ...rest }: ItemProps) => html`<div data-rune="item" ${attr(rest)}>${children}</div>`;
