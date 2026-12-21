import { attr, html } from '@grainular/nord';
import type { TableProps } from './table.types';

export const TableRow = ({ children, ...rest }: TableProps) =>
    html`<tr data-part="row" ${attr(rest)}>
        ${children}
    </tr>`;
