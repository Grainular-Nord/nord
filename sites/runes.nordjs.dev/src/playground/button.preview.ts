import { Button } from '@grainular/runes';
import { appearance, definePreview } from './examples.ts';

export default definePreview(
    {
        children: { label: 'Label', initial: 'Save changes' },
        shape: { label: 'Shape', initial: 'default', options: ['default', 'icon'] },
        ...appearance,
        disabled: { label: 'Disabled', initial: false },
    },
    ({ shape, children, ...options }) =>
        shape === 'icon'
            ? { ...options, shape, label: children.trim() || 'Save changes', children: '✓' }
            : { ...options, children },
    Button,
    { children: 'Save' },
);
