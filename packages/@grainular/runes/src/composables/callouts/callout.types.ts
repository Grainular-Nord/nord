import type { PropsWithParts, Slot } from '../../core/children.types';
import type { Variant } from '../../core/tokens.types';
import type { VariantProps } from '../../core/variants.helper';

export type CalloutVariants = { variant: Variant };
export type CalloutAnnounce = 'off' | 'polite' | 'assertive';
export type CalloutOptions = VariantProps<CalloutVariants> & { announce?: CalloutAnnounce };
export type CalloutProps = PropsWithParts<
    CalloutOptions & {
        icon?: Slot;
        title?: Slot;
        actions?: Slot;
    }
>;
