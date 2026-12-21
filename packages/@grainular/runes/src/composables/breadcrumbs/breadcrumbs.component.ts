import { attr, html } from '@grainular/nord';
import type { BreadcrumbsProps } from './breadcrumbs.types';

export const Breadcrumbs = ({ label, children, ...rest }: BreadcrumbsProps) =>
    html`<nav data-rune="breadcrumbs" aria-label="${label?.trim() || 'Breadcrumb'}" ${attr(rest)}>
        <ol data-part="list">
            ${children}
        </ol>
    </nav>`;
