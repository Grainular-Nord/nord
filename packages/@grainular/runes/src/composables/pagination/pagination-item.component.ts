import { attr, html } from '@grainular/nord';
import { button } from '../../primitives/buttons/button.directive';
import type { PaginationItemProps } from './pagination.types';

export const PaginationItem = ({ href, current, children, ...rest }: PaginationItemProps) => {
    const appearance = button({ variant: 'neutral', style: current ? 'outline' : 'ghost', size: 'sm' });
    const page =
        href === undefined
            ? html`<span aria-current="page" ${appearance}>${children}</span>`
            : html`<a ${attr({ href, 'aria-current': current ? 'page' : undefined })} ${appearance}>${children}</a>`;
    return html`<li data-part="item" ${attr(rest)}>${page}</li>`;
};
