import { Popover } from '@grainular/runes';
import { appearance, definePreview } from './examples.ts';

export default definePreview(
    {
        trigger: { label: 'Trigger', initial: 'About revisions' },
        children: { label: 'Content', initial: 'Saving creates a new revision.' },
        ...appearance,
    },
    ({ trigger, children, ...appearance }, id) => ({ id, trigger, children, appearance }),
    Popover,
    { trigger: 'Info' },
);
