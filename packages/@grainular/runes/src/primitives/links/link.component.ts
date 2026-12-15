import { attr, html } from '@grainular/nord';
import { link } from './link.directive';
import type { LinkProps } from './link.types';

export const Link = (props: LinkProps) => html`<a ${attr({ href: props.href })} ${link(props)}>${props.children}</a>`;
