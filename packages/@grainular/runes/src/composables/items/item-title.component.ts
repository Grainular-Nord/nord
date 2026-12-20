import { html, type PropsWithChildren } from '@grainular/nord';

export const ItemTitle = ({ children }: PropsWithChildren) => html`<div data-part="title">${children}</div>`;
