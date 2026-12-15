import { derived, grain } from '@grainular/grains';
import { html, on, $render } from '@grainular/nord';
import { Button } from '@grainular/runes';
import { previewFor, type PlaygroundConfig } from './preview';
import { environment, readValues, source, type Values } from './examples';

const labels: Record<string, string> = { sm: 'Small', md: 'Medium', lg: 'Large' };
const syntaxKey = 'runes.example.syntax';
const prefersTags = () => {
    try {
        return typeof window !== 'undefined' && localStorage.getItem(syntaxKey) === 'nord';
    } catch {
        return false;
    }
};

export default function Playground({ name, playground }: { name: string; playground: PlaygroundConfig }) {
    const preview = previewFor(name, playground);
    const query = new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search);
    const props = grain(readValues(preview.fields, query));
    const settings = grain(readValues(environment, query));
    const code = grain(false);
    const tags = grain(prefersTags());
    const status = grain('');
    const theme = derived(settings, (v) => String(v.theme));
    const mode = derived(settings, (v) => String(v.mode));
    const snippet = () => source(name, preview.example(props()).props, tags(), theme());
    const output = grain(snippet());
    const refresh = () => {
        output.set(snippet());
        status.set('');
    };

    const controls = (fields: typeof preview.fields, values: typeof props) =>
        html`${Object.entries(fields).map(([key, field]) => {
            const update = (event: Event) => {
                const input = event.currentTarget as HTMLInputElement;
                const value =
                    input.type === 'checkbox'
                        ? input.checked
                        : input.type === 'range'
                          ? input.valueAsNumber
                          : input.value;
                values.update((previous) => ({ ...previous, [key]: value }));
                refresh();
            };
            const value = values()[key];
            if ('min' in field)
                return html`<label class="lab-range"
                    >${field.label}
                    <input
                        type="range"
                        name="${key}"
                        min="${field.min}"
                        max="${field.max}"
                        value="${value}"
                        ${on('input', update)}
                    />
                    <span>${derived(values, (current) => String(current[key]))}</span>
                </label>`;
            if (typeof value === 'boolean')
                return html`<label class="check"
                    >${field.label} <input type="checkbox" name="${key}" checked="${value}" ${on('change', update)}
                /></label>`;
            return html`<label
                >${field.label}
                ${
                    'options' in field && field.options
                        ? html`<select name="${key}" ${on('change', update)}>
                              ${field.options.map((option) => html`<option value="${option}" selected="${option === value}">${labels[option] ?? option[0]!.toUpperCase() + option.slice(1)}</option>`)}
                          </select>`
                        : html`<input
                              name="${key}"
                              type="text"
                              maxlength="120"
                              value="${value}"
                              ${on('input', update)}
                          />`
                }
            </label>`;
        })}`;
    const form = () =>
        html`<div class="lab-environment">${controls(environment, settings)}</div>
            <div class="lab-fields">${controls(preview.fields, props)}</div>`;
    const fields = grain(form());
    const reset = () => {
        props.set(readValues(preview.fields));
        settings.set(readValues(environment));
        fields.set(form());
        refresh();
    };
    const share = () => {
        const url = new URL(location.href);
        const values: Values = { ...settings(), ...props() };
        for (const [key, value] of Object.entries(values)) url.searchParams.set(key, String(value));
        return url.href;
    };
    const copy = async (text: string, message: string) => {
        try {
            await navigator.clipboard.writeText(text);
            status.set(message);
        } catch {
            status.set('Clipboard unavailable');
        }
    };
    const expand = async (event: MouseEvent) => {
        const root = (event.currentTarget as HTMLElement).closest('.runes-lab')!;
        try {
            if (document.fullscreenElement) await document.exitFullscreen();
            else await root.requestFullscreen();
        } catch {
            status.set('Fullscreen unavailable');
        }
    };
    const changeSyntax = (event: Event) => {
        const syntax = (event.currentTarget as HTMLSelectElement).value;
        tags.set(syntax === 'nord');
        try {
            localStorage.setItem(syntaxKey, syntax);
        } catch {
            /* Storage is optional. */
        }
        refresh();
    };
    return html`<section class="runes-lab" aria-label="Component playground" data-runes-theme="runes">
        <div class="lab-tools">
            ${Button({ children: 'Preview', size: 'sm', style: 'ghost', pressed: derived(code, (v) => !v), onClick: () => code.set(false) })}
            ${Button({ children: 'Code', size: 'sm', style: 'ghost', pressed: code, onClick: () => code.set(true) })}
            <span class="lab-space"></span>
            <button type="button" ${on('click', reset)}>Reset</button>
            <button type="button" ${on('click', () => copy(share(), 'Link copied'))}>Copy link</button>
            <button type="button" aria-label="Toggle fullscreen" title="Toggle fullscreen" ${on('click', expand)}>
                ⛶
            </button>
        </div>
        <div class="lab-body">
            <div class="lab-stage">
                <div class="lab-canvas" hidden="${code}" data-runes-theme="${theme}" data-theme="${mode}">
                    ${$render(derived(props, (v) => preview.example(v).render()))}
                </div>
                <div class="lab-code" hidden="${derived(code, (v) => !v)}">
                    <div class="lab-tools">
                        <select aria-label="Example syntax" ${on('change', changeSyntax)}>
                            <option value="ts">TypeScript</option>
                            <option value="nord" selected="${tags()}">.nord · experimental</option>
                        </select>
                        <span class="lab-space"></span>
                        <button type="button" ${on('click', () => copy(output(), 'Code copied'))}>Copy code</button>
                    </div>
                    <pre tabindex="0"><code>${output}</code></pre>
                </div>
                <output role="status">${status}</output>
            </div>
            <div class="lab-controls">${$render(fields)}</div>
        </div>
    </section>`;
}
