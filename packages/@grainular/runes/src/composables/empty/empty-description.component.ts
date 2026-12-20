import { html, type PropsWithChildren } from '@grainular/nord';

export const EmptyDescription = ({ children }: PropsWithChildren) =>
    html`<div data-part="description">${children}</div>`;
