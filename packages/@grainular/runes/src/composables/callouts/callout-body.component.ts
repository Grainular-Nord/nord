import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const CalloutBody = ({ children, ...rest }: PropsWithChildren) =>
    html`<div data-part="body" ${attr(rest)}>${children}</div>`;
