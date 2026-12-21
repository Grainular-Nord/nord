import { attr, html, type PropsWithChildren } from '@grainular/nord';
import { visuallyHidden } from './visually-hidden.directive';

export const VisuallyHidden = ({ children, ...rest }: PropsWithChildren) =>
    html`<span ${visuallyHidden()} ${attr(rest)}>${children}</span>`;
