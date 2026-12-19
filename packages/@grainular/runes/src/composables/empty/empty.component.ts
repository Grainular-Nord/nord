import { html } from '@grainular/nord';
import { hasSlot } from '../../core/slot.helper';
import { empty } from './empty.directive';
import type { EmptyProps } from './empty.types';

export const Empty = ({ icon, title, actions, children }: EmptyProps) =>
    html`<div ${empty()}>
        ${hasSlot(icon) ? html`<span data-part="icon" aria-hidden="true">${icon}</span>` : null}
        ${hasSlot(title) ? html`<div data-part="title">${title}</div>` : null}
        ${hasSlot(children) ? html`<div data-part="content">${children}</div>` : null}
        ${hasSlot(actions) ? html`<div data-part="actions">${actions}</div>` : null}
    </div>`;
