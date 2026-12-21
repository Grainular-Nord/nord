import { attr, html } from '@grainular/nord';
import type { CardProps } from './card.types';

export const Card = ({ children, ...rest }: CardProps) =>
    html`<article data-rune="card" ${attr(rest)}>${children}</article>`;
