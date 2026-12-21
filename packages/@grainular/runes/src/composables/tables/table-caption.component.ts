import { attr, html } from '@grainular/nord';
import type { TableProps } from './table.types';

export const TableCaption = ({ children, ...rest }: TableProps) =>
    html`<caption data-part="caption" ${attr(rest)}>
        ${children}
    </caption>`;
