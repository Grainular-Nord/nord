import { html } from '@grainular/nord';
import { optionalEventHandler } from '../../core/optional-event.directive';
import { details } from './details.directive';
import type { DetailsProps } from './details.types';

export const Details = ({ summary, children, onToggle, ...options }: DetailsProps) => {
    const toggle = optionalEventHandler(
        'toggle',
        onToggle && ((event) => onToggle((event.currentTarget as HTMLDetailsElement).open)),
    );
    return html`<details ${details(options)} ${toggle}>
        <summary>${summary}</summary>
        <div data-part="content">${children}</div>
    </details>`;
};
