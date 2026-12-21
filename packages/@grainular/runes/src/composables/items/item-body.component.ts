import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const ItemBody = ({ children, ...rest }: PropsWithChildren) =>
    html`<div data-part="body" ${attr(rest)}>${children}</div>`;
