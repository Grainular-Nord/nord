import { html } from '@grainular/nord';
import { card } from './card.directive';
import type { CardProps } from './card.types';

// Slots that are not provided render nothing, so the card has no empty padded regions.
export const Card = ({ media, header, children, footer }: CardProps) =>
    html`<article ${card()}>
        ${media ? html`<div data-part="media">${media}</div>` : null}
        ${header ? html`<header data-part="header">${header}</header>` : null}
        ${children ? html`<div data-part="content">${children}</div>` : null}
        ${footer ? html`<footer data-part="footer">${footer}</footer>` : null}
    </article>`;
