import { Link } from '@grainular/runes';
import { appearance, definePreview } from './examples.ts';

export default definePreview(
    {
        children: { label: 'Label', initial: 'Getting started' },
        variant: appearance.variant,
        underline: { label: 'Underline', initial: 'always', options: ['always', 'hover'] },
        current: { label: 'Current page', initial: false },
    },
    ({ current, ...values }) => ({
        ...values,
        href: '/getting-started',
        ...(current ? { current: 'page' as const } : {}),
    }),
    Link,
    { children: 'Docs' },
);
