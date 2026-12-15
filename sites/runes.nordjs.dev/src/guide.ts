import { readData } from '@grainular/aurora/runtime';
import { catalog } from './catalog';

export const currentComponent = () =>
    readData<(typeof catalog)[number]>('component', {
        '~standard': {
            validate(value: unknown) {
                const entry = catalog.find((item) => item.name === value);
                return entry ? { value: entry } : { issues: [{ message: 'Unknown Runes component' }] };
            },
        },
    });
