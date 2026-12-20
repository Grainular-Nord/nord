import { html } from '@grainular/nord';
import type { CardProps } from './card.types';

export const Card = ({ children }: CardProps) => html`<article data-rune="card">${children}</article>`;
