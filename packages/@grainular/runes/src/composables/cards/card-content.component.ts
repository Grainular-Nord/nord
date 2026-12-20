import { html, type PropsWithChildren } from '@grainular/nord';

export const CardContent = ({ children }: PropsWithChildren) => html`<div data-part="content">${children}</div>`;
