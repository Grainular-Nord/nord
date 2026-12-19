import { attr } from '@grainular/nord';
import { variantAttributes } from '../../core/variants.helper';
import type { CalloutAnnounce, CalloutOptions, CalloutVariants } from './callout.types';

const appearance = variantAttributes<CalloutVariants>('callout', { variant: 'neutral' });
// Static by default: only messages that appear in response to something should be announced.
const roles: Record<CalloutAnnounce, string | undefined> = { off: undefined, polite: 'status', assertive: 'alert' };

export const callout = ({ announce, ...options }: CalloutOptions = {}) =>
    attr({ ...appearance(options), ...(announce !== undefined && { role: roles[announce] }) });
