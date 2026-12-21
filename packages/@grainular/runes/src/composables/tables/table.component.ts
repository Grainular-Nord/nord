import { html } from '@grainular/nord';
import type { TableProps } from './table.types';

export const Table = ({ children }: TableProps) =>
    html`<table data-rune="table">
        ${children}
    </table>`;
