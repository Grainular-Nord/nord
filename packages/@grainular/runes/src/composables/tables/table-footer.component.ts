import { attr, html } from '@grainular/nord';
import type { TableProps } from './table.types';

export const TableFooter = ({ children, ...rest }: TableProps) =>
    html`<tfoot data-part="footer" ${attr(rest)}>
        ${children}
    </tfoot>`;
