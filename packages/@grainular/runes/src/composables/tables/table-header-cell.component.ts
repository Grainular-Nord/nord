import { attr, html } from '@grainular/nord';
import type { TableHeaderCellProps } from './table.types';

export const TableHeaderCell = ({ children, ...rest }: TableHeaderCellProps) =>
    html`<th data-part="header-cell" ${attr(rest)}>${children}</th>`;
