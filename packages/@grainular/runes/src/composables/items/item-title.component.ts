import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const ItemTitle = ({ children, ...rest }: PropsWithChildren) =>
    html`<div data-part="title" ${attr(rest)}>${children}</div>`;
