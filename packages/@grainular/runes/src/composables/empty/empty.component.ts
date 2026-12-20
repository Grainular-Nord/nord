import { html } from '@grainular/nord';
import type { EmptyProps } from './empty.types';

export const Empty = ({ children }: EmptyProps) => html`<div data-rune="empty">${children}</div>`;
