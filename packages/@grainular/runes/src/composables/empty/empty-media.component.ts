import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const EmptyMedia = ({ children, ...rest }: PropsWithChildren) =>
    html`<div data-part="media" ${attr(rest)}>${children}</div>`;
