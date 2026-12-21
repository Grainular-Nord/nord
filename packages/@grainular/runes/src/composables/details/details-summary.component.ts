import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const DetailsSummary = ({ children, ...rest }: PropsWithChildren) =>
    html`<summary data-part="summary" ${attr(rest)}>${children}</summary>`;
