import { html } from '@grainular/nord';
import type { PaginationProps } from './pagination.types';

export const Pagination = ({ label, children }: PaginationProps) =>
    html`<nav data-rune="pagination" aria-label="${label?.trim() || 'Pagination'}">
        <ul data-part="list">
            ${children}
        </ul>
    </nav>`;
