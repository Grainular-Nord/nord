import { attr } from '@grainular/nord';
import { variantAttributes } from '../../core/variants.helper';
import type { DetailsOptions, DetailsVariants } from './details.types';

const appearance = variantAttributes<DetailsVariants>('details', {
    style: 'outline',
});

export const details = ({ open, name, ...options }: DetailsOptions = {}) =>
    attr({
        ...appearance(options),
        ...(open !== undefined && { open }),
        ...(name !== undefined && { name }),
    });
