import { html, type PropsWithChildren } from '@grainular/nord';

export const CardHeader = ({ children }: PropsWithChildren) => html`<header data-part="header">${children}</header>`;
