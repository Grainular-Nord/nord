import { html, type PropsWithChildren } from '@grainular/nord';

export const BreadcrumbSeparator = ({ children = '/' }: Partial<PropsWithChildren> = {}) =>
    html`<li data-part="separator" role="presentation" aria-hidden="true">${children}</li>`;
