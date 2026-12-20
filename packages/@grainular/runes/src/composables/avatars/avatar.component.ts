import { html } from '@grainular/nord';
import { parts } from '../../core/parts.helper';
import { AvatarFallback } from './avatar-fallback.component';
import { AvatarImage } from './avatar-image.component';
import type { AvatarProps } from './avatar.types';

export const Avatar = ({ label, size = 'md', children, fallback = null, src }: AvatarProps) => {
    const content = parts(children, () => [
        AvatarFallback({ children: fallback }),
        src?.trim() && AvatarImage({ src }),
    ]);
    return html`<span data-rune="avatar" data-size="${size}" role="img" aria-label="${label}">${content}</span>`;
};
