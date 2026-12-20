import { html, type PropsWithChildren } from '@grainular/nord';

export const EmptyTitle = ({ children }: PropsWithChildren) => html`<div data-part="title">${children}</div>`;
