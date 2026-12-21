import { attr, html } from '@grainular/nord';
import type { TableProps } from './table.types';

export const TableBody = ({ children, ...rest }: TableProps) =>
    html`<tbody data-part="body" ${attr(rest)}>
        ${children}
    </tbody>`;
