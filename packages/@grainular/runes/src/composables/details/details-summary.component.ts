import { html, type PropsWithChildren } from '@grainular/nord';

export const DetailsSummary = ({ children }: PropsWithChildren) =>
    html`<summary data-part="summary">${children}</summary>`;
