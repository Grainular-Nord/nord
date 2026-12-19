import { html, mounted } from '@grainular/nord';
import { avatar } from './avatar.directive';
import type { AvatarProps } from './avatar.types';

const showWhenLoaded = mounted<HTMLImageElement>((image) => {
    const fallback = image.previousElementSibling as HTMLElement;
    const show = () => {
        image.hidden = false;
        fallback.hidden = true;
    };
    image.addEventListener('load', show);
    // A cached image may have loaded before mounting or hydration.
    if (image.complete && image.naturalWidth > 0) show();
    return () => image.removeEventListener('load', show);
});

export const Avatar = ({ label, src, fallback, size }: AvatarProps) =>
    html`<span ${avatar({ size })} role="img" aria-label="${label}">
        <span data-part="fallback" aria-hidden="true">${fallback}</span>
        ${src?.trim() ? html`<img data-part="image" alt="" hidden src="${src}" ${showWhenLoaded} />` : null}
    </span>`;
