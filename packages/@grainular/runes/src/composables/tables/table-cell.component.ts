import { attr, html } from '@grainular/nord';
import type { TableCellProps } from './table.types';

export const TableCell = ({ children, colSpan, rowSpan }: TableCellProps) =>
    html`<td data-part="cell" ${attr({ colspan: colSpan, rowspan: rowSpan })}>${children}</td>`;
