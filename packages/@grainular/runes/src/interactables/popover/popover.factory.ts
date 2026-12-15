import { attr } from '@grainular/nord';

export const createPopover = (id: string) => ({
    trigger: () => attr({ popovertarget: id }),
    close: () => attr({ popovertarget: id, popovertargetaction: 'hide' }),
    content: () => attr({ id, popover: 'auto', 'data-rune': 'popover' }),
});
