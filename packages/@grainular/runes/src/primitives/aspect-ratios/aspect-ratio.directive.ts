import { attr, syncReactive } from '@grainular/nord';
import type { AspectRatioOptions, Ratio } from './aspect-ratio.types';

function ratioStyle(ratio: Ratio) {
    const [width, height = 1, ...extra] = String(ratio).split('/').map(Number);
    const valid =
        extra.length === 0 &&
        width !== undefined &&
        Number.isFinite(width) &&
        width > 0 &&
        Number.isFinite(height) &&
        height > 0;
    return 'aspect-ratio: ' + (valid ? width + ' / ' + height : '1 / 1');
}

export const aspectRatio = ({ ratio = 1 }: AspectRatioOptions = {}) =>
    attr({
        'data-rune': 'aspect-ratio',
        style:
            typeof ratio === 'function'
                ? syncReactive({
                      get: () => ratioStyle(ratio()),
                      subscribe: (notify) => ratio.subscribe(notify) ?? (() => {}),
                  })
                : ratioStyle(ratio),
    });
