import { html } from '@grainular/nord';
import { hasSlot } from '../../core/slot.helper';
import { item } from './item.directive';
import type { ItemProps } from './item.types';

export const Item = ({ media, title, children, actions }: ItemProps) =>
    html`<div ${item()}>
        ${hasSlot(media) ? html`<div data-part="media">${media}</div>` : null}
        <div data-part="body">
            <div data-part="title">${title}</div>
            ${hasSlot(children) ? html`<div data-part="content">${children}</div>` : null}
        </div>
        ${hasSlot(actions) ? html`<div data-part="actions">${actions}</div>` : null}
    </div>`;
