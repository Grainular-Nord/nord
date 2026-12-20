import { html, type PropsWithChildren } from '@grainular/nord';

export const ItemDescription = ({ children }: PropsWithChildren) =>
    html`<div data-part="description">${children}</div>`;
