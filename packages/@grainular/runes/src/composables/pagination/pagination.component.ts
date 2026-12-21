import { attr, html } from '@grainular/nord';
import type { PaginationProps } from './pagination.types';

export const Pagination = ({ label, children, ...rest }: PaginationProps) =>
    html`<nav data-rune="pagination" aria-label="${label?.trim() || 'Pagination'}" ${attr(rest)}>
        <ul data-part="list">
            ${children}
        </ul>
    </nav>`;
