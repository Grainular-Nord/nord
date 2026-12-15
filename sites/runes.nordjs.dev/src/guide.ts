import { readData } from '@grainular/aurora/runtime';
import type { ComponentPage } from './pages';
import type { PlaygroundConfig } from './playground/preview';

type Page = ComponentPage & { playground?: PlaygroundConfig };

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
