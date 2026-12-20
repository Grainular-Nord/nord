import type { PropsWithChildren } from '@grainular/nord';
import type { Size } from '../../core/tokens.types';
import type { VariantProps } from '../../core/variants.helper';

export type AvatarVariants = { size: Size };
export type AvatarOptions = VariantProps<AvatarVariants>;
export type AvatarImageProps = { src: string };
export type AvatarProps = PropsWithChildren<AvatarOptions & { label: string }>;
