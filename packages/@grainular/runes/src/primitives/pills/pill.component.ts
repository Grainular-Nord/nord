import { html, type PropsWithChildren } from '@grainular/nord';
import { pill } from './pill.directive';
import type { PillOptions } from './pill.types';

export type PillProps = PropsWithChildren<PillOptions>;

export const Pill = (props: PillProps) => html`<span ${pill(props)}>${props.children}</span>`;
