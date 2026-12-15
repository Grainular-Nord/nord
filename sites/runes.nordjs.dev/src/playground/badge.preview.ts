import { Badge } from '@grainular/runes';
import { appearance, definePreview } from './examples.ts';

export default definePreview(
    {
        children: { label: 'Label', initial: 'Draft' },
        variant: { ...appearance.variant, initial: 'neutral' },
        style: { label: 'Style', initial: 'soft', options: ['soft', 'solid', 'outline'] },
        size: appearance.size,
        shape: { label: 'Shape', initial: 'default', options: ['default', 'pill'] },
    },
    (values) => values,
    Badge,
);
