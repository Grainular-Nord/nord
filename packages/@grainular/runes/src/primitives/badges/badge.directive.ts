import { variants } from '../../core/variants.helper';
import type { DisplayVariants } from '../../core/tokens.types';

export const badge = variants<DisplayVariants>('badge', { variant: 'neutral', style: 'outline', size: 'md' });
