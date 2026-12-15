import { html, type PropsWithChildren } from '@grainular/nord';
import { button } from '../../primitives/buttons/button.directive';
import type { ButtonOptions } from '../../primitives/buttons/button.types';
import { createPopover } from './popover.factory';

export type PopoverProps = PropsWithChildren<{ id: string; trigger: string; appearance?: ButtonOptions }>;

export const Popover = ({ id, trigger, appearance, children }: PopoverProps) => {
    const popover = createPopover(id);
    return html`<button type="button" ${button(appearance)} ${popover.trigger()}>${trigger}</button>
        <div ${popover.content()}>${children}</div>`;
};
