import { attr, html } from '@grainular/nord';
import { progress } from './progress.directive';
import type { ProgressProps } from './progress.types';

export const Progress = ({ label, value, max, ...appearance }: ProgressProps) =>
    html`<progress ${attr({ 'aria-label': label, value, max })} ${progress(appearance)}></progress>`;
