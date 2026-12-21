import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const AvatarFallback = ({ children, ...rest }: PropsWithChildren) =>
    html`<span data-part="fallback" aria-hidden="true" ${attr(rest)}>${children}</span>`;
