import { html, type PropsWithChildren } from '@grainular/nord';

export const ItemContent = ({ children }: PropsWithChildren) => html`<div data-part="content">${children}</div>`;
