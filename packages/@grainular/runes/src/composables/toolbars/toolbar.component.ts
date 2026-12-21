import { attr, html } from '@grainular/nord';
import type { ToolbarProps } from './toolbar.types';

export const Toolbar = ({ label, orientation = 'horizontal', style = 'outline', children, ...rest }: ToolbarProps) =>
    html`<div
        data-rune="toolbar"
        data-style="${style}"
        role="group"
        aria-label="${label}"
        data-orientation="${orientation}"
        ${attr(rest)}
    >
        ${children}
    </div>`;
