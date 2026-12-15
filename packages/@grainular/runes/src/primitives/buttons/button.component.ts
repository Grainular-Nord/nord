import type { PropsWithChildren } from '@grainular/nord';
import type { Action } from './button.types';
import { renderButton } from './render-button.helper';
import { button } from './button.directive';

export type ButtonProps = PropsWithChildren<Action>;

export const Button = (props: ButtonProps) => renderButton(props, button(props), props.children);
