import { attr, html } from '@grainular/nord';
import { optionalEventHandler } from '../../core/optional-event.directive';
import type { DetailsProps } from './details.types';

export const Details = ({ children, onToggle, open, name, style = 'outline' }: DetailsProps) => {
    const toggle = optionalEventHandler(
        'toggle',
        onToggle && ((event) => onToggle((event.currentTarget as HTMLDetailsElement).open)),
    );
    return html`<details data-rune="details" data-style="${style}" ${attr({ open, name })} ${toggle}>
        ${children}
    </details>`;
};
