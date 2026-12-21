import { attr, html, type ComponentProps, type PropsWithChildren } from '@grainular/nord';
import { badge } from './badge.directive';
import type { BadgeOptions } from './badge.types';

export type BadgeProps = ComponentProps & PropsWithChildren<BadgeOptions>;

export const Badge = ({ variant, style, size, shape, children, ...rest }: BadgeProps) =>
    html`<span ${badge({ variant, style, size, shape })} ${attr(rest)}>${children}</span>`;
