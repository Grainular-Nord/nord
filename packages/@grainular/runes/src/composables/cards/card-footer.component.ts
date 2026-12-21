import { attr, html, type PropsWithChildren } from '@grainular/nord';

export const CardFooter = ({ children, ...rest }: PropsWithChildren) =>
    html`<footer data-part="footer" ${attr(rest)}>${children}</footer>`;
