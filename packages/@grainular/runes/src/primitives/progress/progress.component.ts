import { attr, html } from '@grainular/nord';
import { progress } from './progress.directive';
import type { ProgressProps } from './progress.types';

export const Progress = ({ variant, size, label, ...rest }: ProgressProps) =>
    html`<progress ${progress({ variant, size })} ${attr({ ...rest, 'aria-label': label })}></progress>`;
