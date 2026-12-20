import { html, type PropsWithChildren } from '@grainular/nord';

export const CalloutIcon = ({ children }: PropsWithChildren) =>
    html`<span data-part="icon" aria-hidden="true">${children}</span>`;
