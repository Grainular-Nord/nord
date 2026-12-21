import { attr, html } from '@grainular/nord';
import { button } from '../../primitives/buttons/button.directive';
import type { PaginationDirectionProps } from './pagination.types';

const direction =
    (part: 'previous' | 'next', rel: 'prev' | 'next', label: string) =>
    ({ href, children = label, ...rest }: PaginationDirectionProps) =>
        html`<li data-part="${part}" ${attr(rest)}>
            <a href="${href}" rel="${rel}" ${button({ variant: 'neutral', style: 'ghost', size: 'sm' })}>${children}</a>
        </li>`;

export const PaginationPrevious = direction('previous', 'prev', 'Previous');
export const PaginationNext = direction('next', 'next', 'Next');
