import { attr, html } from '@grainular/nord';
import { parts } from '../../core/parts.helper';
import { optionalEventHandler } from '../../core/optional-event.directive';
import { DetailsContent } from './details-content.component';
import { DetailsSummary } from './details-summary.component';
import type { DetailsProps } from './details.types';

export const Details = ({
    summary = null,
    content = null,
    children,
    onToggle,
    open,
    name,
    style = 'outline',
}: DetailsProps) => {
    const toggle = optionalEventHandler(
        'toggle',
        onToggle && ((event) => onToggle((event.currentTarget as HTMLDetailsElement).open)),
    );
    const layout = parts(children, () => [
        DetailsSummary({ children: summary }),
        DetailsContent({ children: content }),
    ]);
    return html`<details data-rune="details" data-style="${style}" ${attr({ open, name })} ${toggle}>
        ${layout}
    </details>`;
};
