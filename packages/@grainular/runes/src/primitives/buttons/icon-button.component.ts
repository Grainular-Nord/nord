import type { ComponentFragment } from '@grainular/nord';
import type { Binding } from '../../core/binding.types';
import type { Action } from './button.types';
import { renderButton } from './render-button.helper';
import { iconButton } from './icon-button.directive';

export type IconButtonProps = Action & { label: Binding<string>; icon: ComponentFragment };

export const IconButton = (props: IconButtonProps) => renderButton(props, iconButton(props), props.icon, props.label);
