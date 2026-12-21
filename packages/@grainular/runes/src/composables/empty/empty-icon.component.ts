import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const EmptyIcon = ({ children, ...rest }: PropsWithChildren) =>
    html`<span data-part="icon" aria-hidden="true" ${attr(rest)}>${children}</span>`;
