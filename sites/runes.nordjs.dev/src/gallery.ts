import { html } from '@grainular/nord';
import { currentComponent } from './guide';
import { readValues } from './playground/examples';

export default () => {
    const { fields, example, name } = currentComponent();
    const defaults = readValues(fields);
    const variants = fields.variant?.options ?? [];
    const rows = fields.style ? 'style' : fields.underline ? 'underline' : 'size';
    const styles = fields[rows]?.options ?? [];
    return html`<div class="component-gallery" data-runes-theme="runes">
        <table aria-label="Styles and variants">
            <thead>
                <tr>
                    <th scope="col">${rows[0]!.toUpperCase() + rows.slice(1)}</th>
                    ${variants.map((variant) => html`<th scope="col">${variant}</th>`)}
                </tr>
            </thead>
            <tbody>
                ${styles.map(
                    (style) =>
                        html`<tr>
                            <th scope="row">${style}</th>
                            ${variants.map((variant) => {
                                const values: Record<string, string | boolean> = {
                                    ...defaults,
                                    [rows]: style,
                                    variant,
                                };
                                if (name === 'Button') values.children = 'Save';
                                if (name === 'Link') values.children = 'Docs';
                                if (name === 'Popover') values.trigger = 'Info';
                                return html`<td>${example(values, 'gallery-' + style + '-' + variant).render()}</td>`;
                            })}
                        </tr>`,
                )}
            </tbody>
        </table>
    </div>`;
};
