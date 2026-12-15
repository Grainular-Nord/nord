import { html } from '@grainular/nord';
import { panel } from './panel.directive';
import type { PanelProps } from './panel.types';

export const Panel = (props: PanelProps) => html`<div ${panel(props)}>${props.children}</div>`;
