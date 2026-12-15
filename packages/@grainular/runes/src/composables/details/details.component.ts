import { html } from '@grainular/nord';
import { optionalEventHandler } from '../../core/optional-event.directive';
import { details } from './details.directive';
import type { DetailsContentProps, DetailsProps, DetailsSummaryProps } from './details.types';

export const Details = ({ children, onToggle, ...options }: DetailsProps) => {
    const toggle = optionalEventHandler(
        'toggle',
        onToggle && ((event) => onToggle((event.currentTarget as HTMLDetailsElement).open)),
    );
    return html`<details ${details(options)} ${toggle}>${children}</details>`;
};

export const DetailsSummary = ({ children }: DetailsSummaryProps) => html`<summary>${children}</summary>`;

export const DetailsContent = ({ children }: DetailsContentProps) => html`<div data-part="content">${children}</div>`;
