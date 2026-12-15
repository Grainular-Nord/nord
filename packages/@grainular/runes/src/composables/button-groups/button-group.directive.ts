import { attr } from '@grainular/nord';
import { variantAttributes } from '../../core/variants.helper';
import type { ButtonGroupOptions, ButtonGroupVariants } from './button-group.types';

const appearance = variantAttributes<ButtonGroupVariants>('button-group', { orientation: 'horizontal' });

export const buttonGroup = ({ label, ...options }: ButtonGroupOptions = {}) => {
    const attributes = appearance(options);
    if (label?.trim()) {
        attributes.role = 'group';
        attributes['aria-label'] = label;
    }
    return attr(attributes);
};
