import { html, type PropsWithChildren } from '@grainular/nord';

export const CardTitle = ({ children }: PropsWithChildren) => html`<div data-part="title">${children}</div>`;
