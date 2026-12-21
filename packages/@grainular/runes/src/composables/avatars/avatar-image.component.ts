import { attr, html, mounted } from '@grainular/nord';
import type { AvatarImageProps } from './avatar.types';

const showWhenLoaded = mounted<HTMLImageElement>((image) => {
    const fallback = image.parentElement?.querySelector<HTMLElement>(':scope > [data-part="fallback"]');
    const display = (loaded: boolean) => {
        image.hidden = !loaded;
        if (fallback) fallback.hidden = loaded;
    };
    const show = () => display(true);
    const hide = () => display(false);
    image.addEventListener('load', show);
    image.addEventListener('error', hide);
    if (image.complete) display(image.naturalWidth > 0);
    return () => {
        image.removeEventListener('load', show);
        image.removeEventListener('error', hide);
    };
});

export const AvatarImage = ({ src, ...rest }: AvatarImageProps) =>
    html`<img data-part="image" alt="" hidden src="${src}" ${showWhenLoaded} ${attr(rest)} />`;
