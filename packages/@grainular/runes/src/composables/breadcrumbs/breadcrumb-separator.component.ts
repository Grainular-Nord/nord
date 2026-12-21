import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const BreadcrumbSeparator = ({ children = '/', ...rest }: Partial<PropsWithChildren> = {}) =>
    html`<li data-part="separator" role="presentation" aria-hidden="true" ${attr(rest)}>${children}</li>`;
