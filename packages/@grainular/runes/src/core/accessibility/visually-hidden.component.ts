import { html, type PropsWithChildren } from '@grainular/nord';
import { visuallyHidden } from './visually-hidden.directive';

export const VisuallyHidden = ({ children }: PropsWithChildren) => html`<span ${visuallyHidden()}>${children}</span>`;
