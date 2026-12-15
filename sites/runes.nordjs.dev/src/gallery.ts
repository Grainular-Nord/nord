import { theme } from './theme';
import { html } from '@grainular/nord';
import { previewFor, galleryRows } from './playground/preview';
import { currentComponent } from './guide';
import { readValues } from './playground/examples';

export default () => {
    const { name, playground } = currentComponent();
    if (!playground) return html``;
    const { fields, example, gallery } = previewFor(name, playground);
    const defaults = readValues(fields);
    const variants = fields.variant?.options ?? [];
    const rows = galleryRows(playground);
    if (!rows) return html``;
    const styles = fields[rows]?.options ?? [];
    return html`<div class="component-gallery" data-runes-theme="${theme}">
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
                                const values = {
                                    ...defaults,
                                    ...gallery,
                                    [rows]: style,
                                    variant,
                                };
                                return html`<td>${example(values, 'gallery-' + style + '-' + variant).render()}</td>`;
                            })}
                        </tr>`,
                )}
            </tbody>
        </table>
    </div>`;
};
