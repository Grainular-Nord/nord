import { attr, html } from '@grainular/nord';
import type { ToolbarGroupProps } from './toolbar.types';

export const ToolbarGroup = ({ children, label, ...rest }: ToolbarGroupProps) =>
    html`<div data-part="group" role="group" aria-label="${label}" ${attr(rest)}>${children}</div>`;
