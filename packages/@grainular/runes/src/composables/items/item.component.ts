import { html } from '@grainular/nord';
import { partList, parts } from '../../core/parts.helper';
import { hasSlot } from '../../core/slot.helper';
import { ItemActions } from './item-actions.component';
import { ItemBody } from './item-body.component';
import { ItemContent } from './item-content.component';
import { ItemMedia } from './item-media.component';
import { ItemTitle } from './item-title.component';
import type { ItemProps } from './item.types';

export const Item = ({ media, title = null, content, actions, children }: ItemProps) => {
    const layout = parts(children, () => [
        hasSlot(media) && ItemMedia({ children: media }),
        ItemBody({
            children: partList(ItemTitle({ children: title }), hasSlot(content) && ItemContent({ children: content })),
        }),
        hasSlot(actions) && ItemActions({ children: actions }),
    ]);
    return html`<div data-rune="item">${layout}</div>`;
};
