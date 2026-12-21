import { html } from '@grainular/nord';
import type { ToolbarGroupProps } from './toolbar.types';

export const ToolbarGroup = ({ children, label }: ToolbarGroupProps) =>
    html`<div data-part="group" role="group" aria-label="${label}">${children}</div>`;
