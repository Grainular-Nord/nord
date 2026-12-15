import { variants } from '../../core/variants.helper';
import type { ButtonVariants } from './button.types';

export const button = variants<ButtonVariants>('button', { variant: 'primary', style: 'solid', size: 'md' });
