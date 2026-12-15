import { variants } from '../../core/variants.helper';
import type { PillVariants } from './pill.types';

export const pill = variants<PillVariants>('pill', { variant: 'neutral', style: 'soft', size: 'md' });
