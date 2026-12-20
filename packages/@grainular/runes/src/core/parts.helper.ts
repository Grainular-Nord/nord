import type { ComponentFragment } from '@grainular/nord';
import type { Slot } from './children.types';

type OptionalPart = ComponentFragment | false | '' | null | undefined;

export const partList = (...items: OptionalPart[]) => items.filter((part): part is ComponentFragment => Boolean(part));

export function parts(children: Slot | undefined, compose: () => OptionalPart[]): Slot {
    if (children !== undefined) return children;
    return partList(...compose());
}
