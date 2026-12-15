import { attr } from '@grainular/nord';
import { variantAttributes } from '../../core/variants.helper';
import type { LinkOptions, LinkVariants } from './link.types';

const appearance = variantAttributes<LinkVariants>('link', { variant: 'primary', underline: 'always' });

export const link = (options: LinkOptions = {}) => {
    const attributes = appearance(options);
    if (options.current !== undefined) attributes['aria-current'] = options.current;
    return attr(attributes);
};
