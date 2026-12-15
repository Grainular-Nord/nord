import { variants } from '../../core/variants.helper';
import type { ButtonVariants } from './button.types';

export const iconButton = variants<ButtonVariants>('icon-button', { variant: 'neutral', style: 'ghost', size: 'md' });
