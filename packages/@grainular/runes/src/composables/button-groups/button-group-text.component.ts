import { html, type PropsWithChildren } from '@grainular/nord';

export const ButtonGroupText = ({ children }: PropsWithChildren) => html`<span data-part="text">${children}</span>`;
