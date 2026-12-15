/// <reference types="vite/client" />
import { grain } from '@grainular/grains';
import { html, on } from '@grainular/nord';
import { Button, button, createPopover } from '@grainular/runes';

const Preview = () => {
    const theme = grain('runes');
    const saveLabel = grain('Save changes');
    const favorite = grain(false);
    const info = createPopover('theme-info');
    return html`<div class="runes-demo">
        <label
            >Live preview
            <select
                aria-label="Preview theme"
                ${on('change', (event) => theme.set((event.currentTarget as HTMLSelectElement).value))}
            >
                <option value="runes">Runes</option>
                <option value="aurora">Aurora</option>
                <option value="headless">Headless</option>
            </select>
        </label>
        <section data-runes-theme="${theme}">
            <article>
                <h3>Actions</h3>
                <div>
                    ${Button({ children: html`${saveLabel}`, onClick: () => saveLabel.set('Saved ✓') })}
                    ${Button({ children: 'Cancel', style: 'outline', variant: 'neutral', onClick: () => saveLabel.set('Save changes') })}
                    ${Button({ children: 'Delete', style: 'ghost', variant: 'danger', disabled: true })}
                </div>
                <h3>Sizes</h3>
                <div>
                    ${Button({ children: 'Small', size: 'sm', style: 'outline' })}
                    ${Button({ children: 'Medium', style: 'outline' })}
                    ${Button({ children: 'Large', size: 'lg', style: 'outline' })}
                </div>
                <h3>Native controls</h3>
                <div>
                    <button type="button" ${button({ variant: 'neutral' })} ${info.trigger()}>Theme details</button>
                    <div ${info.content()}>
                        <strong>Current theme · ${theme}</strong>
                        <p>Change the theme in the preview to restyle the same controls.</p>
                        <button type="button" ${button({ size: 'sm' })} ${info.close()}>Close</button>
                    </div>
                    ${Button({ shape: 'icon', variant: 'neutral', style: 'ghost', label: 'Toggle favorite', children: html`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2 15 9 22 9 16.5 14 18.5 21 12 17 5.5 21 7.5 14 2 9 9 9Z" /></svg>`, pressed: favorite, onClick: () => favorite.update((value) => !value) })}
                </div>
            </article>
        </section>
    </div>`;
};
export default Preview;
