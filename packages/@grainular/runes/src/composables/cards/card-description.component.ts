import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const CardDescription = ({ children, ...rest }: PropsWithChildren) =>
    html`<div data-part="description" ${attr(rest)}>${children}</div>`;
