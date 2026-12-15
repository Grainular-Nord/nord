import { variants } from '../../core/variants.helper';
import type { KbdVariants } from './kbd.types';

export const kbd = variants<KbdVariants>('kbd', { size: 'md' });
