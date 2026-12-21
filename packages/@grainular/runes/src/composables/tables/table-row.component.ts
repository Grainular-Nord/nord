import { html } from '@grainular/nord';
import type { TableProps } from './table.types';

export const TableRow = ({ children }: TableProps) =>
    html`<tr data-part="row">
        ${children}
    </tr>`;
