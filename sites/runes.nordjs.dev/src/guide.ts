import { readData } from '@grainular/aurora/runtime';
import type { ComponentPage as Page } from './pages';

export const currentComponent = () =>
    readData<Page>('component', {
        '~standard': {
            validate: (value: unknown) =>
                typeof value === 'object' &&
                value !== null &&
                'slug' in value &&
                typeof value.slug === 'string' &&
                'name' in value &&
                typeof value.name === 'string' &&
                'category' in value &&
                typeof value.category === 'string'
                    ? { value: value as Page }
                    : { issues: [{ message: 'Expected a Runes component page' }] },
        },
    });
