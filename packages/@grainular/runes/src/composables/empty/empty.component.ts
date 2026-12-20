import { html } from '@grainular/nord';
import { parts } from '../../core/parts.helper';
import { hasSlot } from '../../core/slot.helper';
import { EmptyActions } from './empty-actions.component';
import { EmptyContent } from './empty-content.component';
import { EmptyIcon } from './empty-icon.component';
import { EmptyTitle } from './empty-title.component';
import type { EmptyProps } from './empty.types';

export const Empty = ({ icon, title, content, actions, children }: EmptyProps) => {
    const layout = parts(children, () => [
        hasSlot(icon) && EmptyIcon({ children: icon }),
        hasSlot(title) && EmptyTitle({ children: title }),
        hasSlot(content) && EmptyContent({ children: content }),
        hasSlot(actions) && EmptyActions({ children: actions }),
    ]);
    return html`<div data-rune="empty">${layout}</div>`;
};
