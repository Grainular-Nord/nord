import { variants } from '../../core/variants.helper';
import type { DisplayVariants } from '../../core/tokens.types';

export const tag = variants<DisplayVariants>('tag', { variant: 'neutral', style: 'outline', size: 'md' });
