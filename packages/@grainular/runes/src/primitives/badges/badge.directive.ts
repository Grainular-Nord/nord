import { variants } from '../../core/variants.helper';
import type { BadgeVariants } from './badge.types';

export const badge = variants<BadgeVariants>('badge', {
    variant: 'neutral',
    style: 'soft',
    size: 'md',
    shape: 'default',
});
