import { html } from '@grainular/nord';
import type { Token } from './tokens';

export const tokensHeading = { level: 2, id: 'tokens', label: 'Tokens' };

export const TokenTable = (tokens: Token[]) =>
    html`<section class="component-tokens" data-aurora-content>
        <h2 id="tokens"><a class="aurora-heading-link" href="#tokens">Tokens</a></h2>
        <p>
            Set these custom properties on the component or any element around it. See <a href="/themes">Themes</a> for
            the shared ones.
        </p>
        <table>
            <thead>
                <tr>
                    <th>Property</th>
                    <th>Default</th>
                </tr>
            </thead>
            <tbody>
                ${tokens.map(
                    ({ name, value, theme }) =>
                        html`<tr>
                            <td><code>${name}</code></td>
                            <td><code>${value}</code> ${theme ? `(${theme})` : ''}</td>
                        </tr>`,
                )}
            </tbody>
        </table>
    </section>`;
