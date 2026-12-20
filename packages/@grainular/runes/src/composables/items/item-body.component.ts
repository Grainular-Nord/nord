import { html, type PropsWithChildren } from '@grainular/nord';

export const ItemBody = ({ children }: PropsWithChildren) => html`<div data-part="body">${children}</div>`;
