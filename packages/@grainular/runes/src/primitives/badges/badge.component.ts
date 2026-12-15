import { html, type PropsWithChildren } from '@grainular/nord';
import { badge } from './badge.directive';
import type { BadgeOptions } from './badge.types';

export type BadgeProps = PropsWithChildren<BadgeOptions>;

export const Badge = (props: BadgeProps) => html`<span ${badge(props)}>${props.children}</span>`;
