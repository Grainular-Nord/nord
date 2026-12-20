import { html } from '@grainular/nord';
import type { AvatarProps } from './avatar.types';

export const Avatar = ({ label, size = 'md', children }: AvatarProps) =>
    html`<span data-rune="avatar" data-size="${size}" role="img" aria-label="${label}">${children}</span>`;
