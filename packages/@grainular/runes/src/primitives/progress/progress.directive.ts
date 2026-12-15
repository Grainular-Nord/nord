import { variants } from '../../core/variants.helper';
import type { ProgressVariants } from './progress.types';

export const progress = variants<ProgressVariants>('progress', { variant: 'primary', size: 'md' });
