import { html } from '@grainular/nord';
import { callout } from './callout.directive';
import type { CalloutProps } from './callout.types';

export const Callout = ({ icon, title, actions, children, ...options }: CalloutProps) =>
    html`<div ${callout(options)}>
        ${icon ? html`<span data-part="icon" aria-hidden="true">${icon}</span>` : null}
        <div data-part="body">
            ${title ? html`<div data-part="title">${title}</div>` : null}
            <div data-part="content">${children}</div>
            ${actions ? html`<div data-part="actions">${actions}</div>` : null}
        </div>
    </div>`;
