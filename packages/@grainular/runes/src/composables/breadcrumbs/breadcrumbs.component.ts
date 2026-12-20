import { html } from '@grainular/nord';
import { parts } from '../../core/parts.helper';
import { BreadcrumbItem } from './breadcrumb-item.component';
import { BreadcrumbSeparator } from './breadcrumb-separator.component';
import type { BreadcrumbsProps } from './breadcrumbs.types';

export const Breadcrumbs = ({ label, items = [], separator = '/', children }: BreadcrumbsProps) => {
    const trail = parts(children, () =>
        items.flatMap(({ label, href }, index) => [
            index > 0 && separator && BreadcrumbSeparator({ children: separator }),
            BreadcrumbItem({ href, current: index === items.length - 1, children: label }),
        ]),
    );
    return html`<nav data-rune="breadcrumbs" aria-label="${label?.trim() || 'Breadcrumb'}">
        <ol data-part="list">
            ${trail}
        </ol>
    </nav>`;
};
