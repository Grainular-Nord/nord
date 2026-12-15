import { html, type PropsWithChildren } from '@grainular/nord';
import { tag } from './tag.directive';
import type { TagOptions } from './tag.types';

export type TagProps = PropsWithChildren<TagOptions>;

export const Tag = (props: TagProps) => html`<span ${tag(props)}>${props.children}</span>`;
