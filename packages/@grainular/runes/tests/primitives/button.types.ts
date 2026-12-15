import { html } from '@grainular/nord';
import { Button, button } from '../../src';

const children = html`<svg aria-hidden="true"></svg>`;
Button({ children: 'Save' });
Button({ shape: 'default', children: 'Save' });
Button({ shape: 'icon', label: 'Save', children });
button({ shape: 'icon', label: 'Save' });
// @ts-expect-error Icon-only buttons require an accessible name.
Button({ shape: 'icon', children });
// @ts-expect-error The directive enforces the same label contract.
button({ shape: 'icon' });
// @ts-expect-error An undefined label cannot name the button.
Button({ shape: 'icon', label: undefined, children });
