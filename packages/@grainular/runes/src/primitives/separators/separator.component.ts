import { attr, html } from '@grainular/nord';
import { separator } from './separator.directive';
import type { SeparatorProps } from './separator.types';

export const Separator = ({ orientation, ...rest }: SeparatorProps = {}) =>
    html`<hr ${separator({ orientation })} ${attr(rest)} />`;
