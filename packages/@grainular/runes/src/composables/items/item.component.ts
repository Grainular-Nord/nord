import { html } from '@grainular/nord';
import type { ItemProps } from './item.types';

export const Item = ({ children }: ItemProps) => html`<div data-rune="item">${children}</div>`;
