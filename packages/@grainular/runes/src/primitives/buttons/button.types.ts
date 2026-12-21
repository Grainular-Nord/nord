import type { ComponentProps, PropsWithChildren } from '@grainular/nord';
import type { Binding } from '../../core/binding.types';
import type { Size, Style, Variant } from '../../core/tokens.types';
import type { VariantProps } from '../../core/variants.helper';

export type ButtonVariants = { variant: Variant; style: Style; size: Size };

export type ButtonOptions = VariantProps<ButtonVariants> &
    ({ shape?: 'default'; label?: Binding<string> } | { shape: 'icon'; label: Binding<string> });

export type ButtonProps = ComponentProps &
    PropsWithChildren<
        ButtonOptions & {
            type?: 'button' | 'submit' | 'reset';
            pressed?: Binding<boolean>;
            disabled?: Binding<boolean>;
            onClick?: (event: MouseEvent) => void;
        }
    >;
