import { html } from '@grainular/nord';
import type { TableProps } from './table.types';

export const TableBody = ({ children }: TableProps) =>
    html`<tbody data-part="body">
        ${children}
    </tbody>`;
