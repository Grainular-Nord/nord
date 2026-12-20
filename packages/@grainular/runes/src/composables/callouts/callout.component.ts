import { attr, html } from '@grainular/nord';
import type { CalloutAnnounce, CalloutProps } from './callout.types';

const roles: Record<CalloutAnnounce, string | undefined> = { off: undefined, polite: 'status', assertive: 'alert' };

export const Callout = ({ children, variant = 'neutral', announce = 'off' }: CalloutProps) =>
    html`<div data-rune="callout" data-variant="${variant}" ${attr({ role: roles[announce] })}>${children}</div>`;
