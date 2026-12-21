import { attr, html } from '@grainular/nord';
import type { TableHeaderCellProps } from './table.types';

export const TableHeaderCell = ({ children, colSpan, rowSpan, scope }: TableHeaderCellProps) =>
    html`<th data-part="header-cell" ${attr({ scope, colspan: colSpan, rowspan: rowSpan })}>${children}</th>`;
