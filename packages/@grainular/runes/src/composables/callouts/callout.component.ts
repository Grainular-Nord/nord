import { html } from '@grainular/nord';
import { hasSlot } from '../../core/slot.helper';
import { callout } from './callout.directive';
import type { CalloutProps } from './callout.types';

export const Callout = ({ icon, title, actions, children, ...options }: CalloutProps) =>
    html`<div ${callout(options)}>
        ${hasSlot(icon) ? html`<span data-part="icon" aria-hidden="true">${icon}</span>` : null}
        <div data-part="body">
            ${hasSlot(title) ? html`<div data-part="title">${title}</div>` : null}
            <div data-part="content">${children}</div>
            ${hasSlot(actions) ? html`<div data-part="actions">${actions}</div>` : null}
        </div>
    </div>`;
