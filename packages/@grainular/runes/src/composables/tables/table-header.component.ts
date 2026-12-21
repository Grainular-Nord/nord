import { attr, html } from '@grainular/nord';
import type { TableProps } from './table.types';

export const TableHeader = ({ children, ...rest }: TableProps) =>
    html`<thead data-part="header" ${attr(rest)}>
        ${children}
    </thead>`;
