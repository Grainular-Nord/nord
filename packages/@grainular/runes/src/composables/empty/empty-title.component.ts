import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const EmptyTitle = ({ children, ...rest }: PropsWithChildren) =>
    html`<div data-part="title" ${attr(rest)}>${children}</div>`;
