import { Spinner } from '@grainular/runes';
import { appearance, definePreview } from './examples.ts';

export default definePreview(
    {
        label: { label: 'Label', initial: 'Saving changes' },
        variant: appearance.variant,
        size: appearance.size,
    },
    (values) => values,
    Spinner,
);
