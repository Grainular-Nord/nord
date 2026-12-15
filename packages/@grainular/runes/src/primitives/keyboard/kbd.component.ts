import { html } from '@grainular/nord';
import { kbd } from './kbd.directive';
import type { KbdProps } from './kbd.types';

export const Kbd = (props: KbdProps) => html`<kbd ${kbd(props)}>${props.children}</kbd>`;
