import { html } from '@grainular/nord';
import type { TableProps } from './table.types';

export const TableFooter = ({ children }: TableProps) =>
    html`<tfoot data-part="footer">
        ${children}
    </tfoot>`;
