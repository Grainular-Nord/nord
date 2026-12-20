import { html, type PropsWithChildren } from '@grainular/nord';

export const EmptyContent = ({ children }: PropsWithChildren) => html`<div data-part="content">${children}</div>`;
