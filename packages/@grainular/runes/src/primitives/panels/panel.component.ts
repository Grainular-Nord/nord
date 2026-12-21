import { attr, html } from '@grainular/nord';
import { panel } from './panel.directive';
import type { PanelProps } from './panel.types';

export const Panel = ({ padding, children, ...rest }: PanelProps) =>
    html`<div ${panel({ padding })} ${attr(rest)}>${children}</div>`;
