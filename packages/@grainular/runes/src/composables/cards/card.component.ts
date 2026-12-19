import { html } from '@grainular/nord';
import { hasSlot } from '../../core/slot.helper';
import { card } from './card.directive';
import type { CardProps } from './card.types';

// Slots that are not provided render nothing, so the card has no empty padded regions.
export const Card = ({ media, header, children, footer }: CardProps) =>
    html`<article ${card()}>
        ${hasSlot(media) ? html`<div data-part="media">${media}</div>` : null}
        ${hasSlot(header) ? html`<header data-part="header">${header}</header>` : null}
        ${hasSlot(children) ? html`<div data-part="content">${children}</div>` : null}
        ${hasSlot(footer) ? html`<footer data-part="footer">${footer}</footer>` : null}
    </article>`;
