import { attr } from '@grainular/nord';
import { variantAttributes } from '../../core/variants.helper';
import type { ScrollAreaOptions, ScrollAreaVariants } from './scroll-area.types';

const appearance = variantAttributes<ScrollAreaVariants>('scroll-area', { axis: 'y' });

export const scrollArea = ({ label, ...options }: ScrollAreaOptions = {}) => {
    const attributes = appearance(options);
    if (label?.trim()) {
        attributes.role = 'region';
        attributes['aria-label'] = label;
        attributes.tabindex = 0;
    }
    return attr(attributes);
};
