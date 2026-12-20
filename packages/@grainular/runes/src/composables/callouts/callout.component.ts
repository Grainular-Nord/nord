import { attr, html } from '@grainular/nord';
import { partList, parts } from '../../core/parts.helper';
import { hasSlot } from '../../core/slot.helper';
import { CalloutActions } from './callout-actions.component';
import { CalloutBody } from './callout-body.component';
import { CalloutContent } from './callout-content.component';
import { CalloutIcon } from './callout-icon.component';
import { CalloutTitle } from './callout-title.component';
import type { CalloutAnnounce, CalloutProps } from './callout.types';

const roles: Record<CalloutAnnounce, string | undefined> = { off: undefined, polite: 'status', assertive: 'alert' };

export const Callout = ({
    icon,
    title,
    content = null,
    actions,
    children,
    variant = 'neutral',
    announce = 'off',
}: CalloutProps) => {
    const layout = parts(children, () => [
        hasSlot(icon) && CalloutIcon({ children: icon }),
        CalloutBody({
            children: partList(
                hasSlot(title) && CalloutTitle({ children: title }),
                CalloutContent({ children: content }),
                hasSlot(actions) && CalloutActions({ children: actions }),
            ),
        }),
    ]);
    return html`<div data-rune="callout" data-variant="${variant}" ${attr({ role: roles[announce] })}>${layout}</div>`;
};
