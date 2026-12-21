import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const CardHeader = ({ children, ...rest }: PropsWithChildren) =>
    html`<header data-part="header" ${attr(rest)}>${children}</header>`;
