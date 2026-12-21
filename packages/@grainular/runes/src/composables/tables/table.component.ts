import { attr, html } from '@grainular/nord';
import type { TableProps } from './table.types';

export const Table = ({ children, ...rest }: TableProps) =>
    html`<table data-rune="table" ${attr(rest)}>
        ${children}
    </table>`;
