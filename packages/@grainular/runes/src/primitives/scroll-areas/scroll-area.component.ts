import { html } from '@grainular/nord';
import { scrollArea } from './scroll-area.directive';
import type { ScrollAreaProps } from './scroll-area.types';

export const ScrollArea = (props: ScrollAreaProps) => html`<div ${scrollArea(props)}>${props.children}</div>`;
