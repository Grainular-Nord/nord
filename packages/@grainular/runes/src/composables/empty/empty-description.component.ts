import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const EmptyDescription = ({ children, ...rest }: PropsWithChildren) =>
    html`<div data-part="description" ${attr(rest)}>${children}</div>`;
