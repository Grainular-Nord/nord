import { html } from '@grainular/nord';
import { aspectRatio } from './aspect-ratio.directive';
import type { AspectRatioProps } from './aspect-ratio.types';

export const AspectRatio = (props: AspectRatioProps) => html`<div ${aspectRatio(props)}>${props.children}</div>`;
