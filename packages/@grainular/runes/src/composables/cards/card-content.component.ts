import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const CardContent = ({ children, ...rest }: PropsWithChildren) =>
    html`<div data-part="content" ${attr(rest)}>${children}</div>`;
