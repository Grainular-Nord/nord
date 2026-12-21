import { attr, html } from '@grainular/nord';
import { optionalEventHandler } from '../../core/optional-event.directive';
import type { DetailsProps } from './details.types';

export const Details = ({ children, onToggle, style = 'outline', ...rest }: DetailsProps) => {
    const toggle = optionalEventHandler(
        'toggle',
        onToggle && ((event) => onToggle((event.currentTarget as HTMLDetailsElement).open)),
    );
    return html`<details data-rune="details" data-style="${style}" ${attr(rest)} ${toggle}>${children}</details>`;
};
