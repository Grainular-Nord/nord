import { attr, html, type ComponentProps } from '@grainular/nord';

export const ButtonGroupSeparator = (rest: ComponentProps = {}) =>
    html`<span data-part="separator" aria-hidden="true" ${attr(rest)}></span>`;
