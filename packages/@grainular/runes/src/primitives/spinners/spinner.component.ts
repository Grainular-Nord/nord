import { attr, html } from '@grainular/nord';
import { visuallyHidden } from '../../core/accessibility/visually-hidden.directive';
import { variants } from '../../core/variants.helper';
import type { SpinnerProps, SpinnerVariants } from './spinner.types';

const appearance = variants<SpinnerVariants>('spinner', { variant: 'primary', size: 'md' });

export const Spinner = ({ label, variant, size, ...rest }: SpinnerProps = {}) =>
    html`<span role="status" ${appearance({ variant, size })} ${attr(rest)}
        ><span data-part="ring" aria-hidden="true"></span
        ><span data-part="label" ${visuallyHidden()}>${label ?? 'Loading'}</span></span
    >`;
