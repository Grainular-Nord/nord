import { html } from '@grainular/nord';
import { separator } from './separator.directive';
import type { SeparatorProps } from './separator.types';

export const Separator = (props: SeparatorProps = {}) => html`<hr ${separator(props)} />`;
