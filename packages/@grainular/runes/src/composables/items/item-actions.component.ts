import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const ItemActions = ({ children, ...rest }: PropsWithChildren) =>
    html`<div data-part="actions" ${attr(rest)}>${children}</div>`;
