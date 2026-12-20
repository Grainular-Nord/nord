import { html, type PropsWithChildren } from '@grainular/nord';

export const AvatarFallback = ({ children }: PropsWithChildren) =>
    html`<span data-part="fallback" aria-hidden="true">${children}</span>`;
