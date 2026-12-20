import { attr, html } from '@grainular/nord';
import type { ButtonGroupProps } from './button-group.types';

export const ButtonGroup = ({ children, label, orientation = 'horizontal' }: ButtonGroupProps) => {
    const group = label?.trim() ? { role: 'group', 'aria-label': label } : {};
    return html`<div data-rune="button-group" data-orientation="${orientation}" ${attr(group)}>${children}</div>`;
};
