import { html, type PropsWithChildren } from '@grainular/nord';

export const EmptyIcon = ({ children }: PropsWithChildren) =>
    html`<span data-part="icon" aria-hidden="true">${children}</span>`;
