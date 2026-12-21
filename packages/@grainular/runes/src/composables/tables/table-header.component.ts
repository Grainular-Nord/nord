import { html } from '@grainular/nord';
import type { TableProps } from './table.types';

export const TableHeader = ({ children }: TableProps) =>
    html`<thead data-part="header">
        ${children}
    </thead>`;
