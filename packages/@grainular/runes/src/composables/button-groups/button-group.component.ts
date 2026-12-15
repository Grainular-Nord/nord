import { html } from '@grainular/nord';
import { buttonGroup } from './button-group.directive';
import type { ButtonGroupProps } from './button-group.types';

export const ButtonGroup = (props: ButtonGroupProps) => html`<div ${buttonGroup(props)}>${props.children}</div>`;
