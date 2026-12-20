import { html, type PropsWithChildren } from '@grainular/nord';

export const CardDescription = ({ children }: PropsWithChildren) =>
    html`<div data-part="description">${children}</div>`;
