import { variants } from '../../core/variants.helper';
import type { DisplayVariants } from '../../core/tokens.types';

export const pill = variants<DisplayVariants>('pill', { variant: 'neutral', style: 'soft', size: 'md' });
