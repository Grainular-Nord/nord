import { attr, html, type ComponentProps } from '@grainular/nord';

export const PaginationEllipsis = (rest: ComponentProps = {}) =>
    html`<li data-part="ellipsis" aria-hidden="true" ${attr(rest)}>…</li>`;
