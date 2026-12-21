import { attr, html } from '@grainular/nord';
import { aspectRatio } from './aspect-ratio.directive';
import type { AspectRatioProps } from './aspect-ratio.types';

export const AspectRatio = ({ ratio, children, ...rest }: AspectRatioProps) =>
    html`<div ${aspectRatio({ ratio })} ${attr(rest)}>${children}</div>`;
