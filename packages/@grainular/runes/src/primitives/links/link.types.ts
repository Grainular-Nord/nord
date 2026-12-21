import type { ComponentProps, PropsWithChildren } from '@grainular/nord';
import type { Binding } from '../../core/binding.types';
import type { Variant } from '../../core/tokens.types';
import type { VariantProps } from '../../core/variants.helper';

export type LinkVariants = { variant: Variant; underline: 'always' | 'hover' };

export type LinkOptions = VariantProps<LinkVariants> & { current?: Binding<'page' | 'false'> };

export type LinkProps = ComponentProps & PropsWithChildren<LinkOptions & { href: string }>;
