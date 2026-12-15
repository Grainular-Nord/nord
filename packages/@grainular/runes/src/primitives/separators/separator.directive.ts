import { attr } from '@grainular/nord';
import type { SeparatorOptions } from './separator.types';

export const separator = ({ orientation = 'horizontal' }: SeparatorOptions = {}) =>
    attr({ 'data-rune': 'separator', 'aria-orientation': orientation });
