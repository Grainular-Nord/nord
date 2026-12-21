import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const ButtonGroupText = ({ children, ...rest }: PropsWithChildren) =>
    html`<span data-part="text" ${attr(rest)}>${children}</span>`;
