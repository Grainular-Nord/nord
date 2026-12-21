import { html } from '@grainular/nord';
import type { TableProps } from './table.types';

export const TableCaption = ({ children }: TableProps) =>
    html`<caption data-part="caption">
        ${children}
    </caption>`;
