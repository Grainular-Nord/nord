import { attr } from '@grainular/nord';
import { variantAttributes } from '../../core/variants.helper';
import type { ButtonOptions, ButtonVariants } from './button.types';

const appearance = variantAttributes<ButtonVariants>('button', { variant: 'primary', style: 'solid', size: 'md' });

export const button = (options: ButtonOptions = {}) => {
    const attributes = appearance(options);
    attributes['data-shape'] = options.shape ?? 'default';
    if (options.label !== undefined) attributes['aria-label'] = options.label;
    return attr(attributes);
};
