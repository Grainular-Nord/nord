import { attr, html } from '@grainular/nord';
import { Link } from '../../primitives/links/link.component';
import type { BreadcrumbItemProps } from './breadcrumbs.types';

export const BreadcrumbItem = ({ children, href, current = href === undefined, ...rest }: BreadcrumbItemProps) => {
    const page = current ? 'page' : undefined;
    const content =
        href === undefined
            ? html`<span ${attr({ 'aria-current': page })}>${children}</span>`
            : Link({ href, current: page, variant: 'neutral', underline: 'hover', children });
    return html`<li data-part="item" ${attr(rest)}>${content}</li>`;
};
