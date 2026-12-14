import { $each, html } from '@grainular/nord';
import './ecosystem-popover.css';

export type EcosystemItem = {
    description: string;
    href: string;
    name: string;
};

type EcosystemPopoverProps = {
    items: EcosystemItem[];
};

export const EcosystemPopover = ({ items }: EcosystemPopoverProps) => html`
    <div class="nord-ecosystem">
        <button type="button" class="nord-ecosystem-trigger" popovertarget="nord-ecosystem-popover">Ecosystem</button>
        <div id="nord-ecosystem-popover" class="nord-ecosystem-popover" popover="auto">
            <a class="nord-ecosystem-label" href="/ecosystem">All packages</a>
            <ul>
                ${$each(() => items)
                    .$withKey((item) => item.href)
                    .$as(
                        (item) => html`
                            <li>
                                <a href="${item.href}">
                                    <strong>${item.name}</strong>
                                    <span>${item.description}</span>
                                </a>
                            </li>
                        `,
                    )}
            </ul>
        </div>
    </div>
`;
