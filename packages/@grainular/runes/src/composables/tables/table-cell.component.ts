import { attr, html } from '@grainular/nord';
import type { TableCellProps } from './table.types';

export const TableCell = ({ children, ...rest }: TableCellProps) =>
    html`<td data-part="cell" ${attr(rest)}>${children}</td>`;
