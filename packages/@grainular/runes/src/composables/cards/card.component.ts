import { html } from '@grainular/nord';
import { parts } from '../../core/parts.helper';
import { hasSlot } from '../../core/slot.helper';
import { CardContent } from './card-content.component';
import { CardFooter } from './card-footer.component';
import { CardHeader } from './card-header.component';
import { CardMedia } from './card-media.component';
import type { CardProps } from './card.types';

export const Card = ({ media, header, content, footer, children }: CardProps) => {
    const layout = parts(children, () => [
        hasSlot(media) && CardMedia({ children: media }),
        hasSlot(header) && CardHeader({ children: header }),
        hasSlot(content) && CardContent({ children: content }),
        hasSlot(footer) && CardFooter({ children: footer }),
    ]);
    return html`<article data-rune="card">${layout}</article>`;
};
