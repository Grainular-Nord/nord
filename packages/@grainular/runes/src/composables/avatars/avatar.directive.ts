import { variants } from '../../core/variants.helper';
import type { AvatarVariants } from './avatar.types';

export const avatar = variants<AvatarVariants>('avatar', { size: 'md' });
