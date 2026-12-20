import { html } from '@grainular/nord';
import type { BreadcrumbsProps } from './breadcrumbs.types';

export const Breadcrumbs = ({ label, children }: BreadcrumbsProps) =>
    html`<nav data-rune="breadcrumbs" aria-label="${label?.trim() || 'Breadcrumb'}">
        <ol data-part="list">
            ${children}
        </ol>
    </nav>`;
