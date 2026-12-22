import { theme } from '../theme';
import { appearance } from './appearance';
import { combined, derived, grain } from '@grainular/grains';
import { html, on, $render } from '@grainular/nord';
import { createTabs } from '@grainular/runes';
import { previewFor, type PlaygroundConfig } from './preview';
import { readValues, source, type Values } from './examples';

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
    const { mode, button: appearanceButton } = appearance(query.get('mode'));
    const { selected: view, TabList, Tab, TabPanel } = createTabs(['preview', 'code']);
    const tags = grain(prefersTags());
    const status = grain('');
    const output = derived(combined([props, tags, theme]), ([values, useTags, selected]) => {
        const example = preview.example(values);
        return source(name, example.props, useTags, selected, example.children, playground.factory);
    });

    const highlighter = grain<typeof import('./highlight').highlight | null>(null);
    const loadHighlighter = async () => {
        if (highlighter()) return;
        try {
            const { highlight } = await import('./highlight');
            highlighter.set(highlight);
        } catch {
            // The plain source stays visible and copyable if the chunk fails to load.
            status.set('Syntax highlighting unavailable');
        }
    };
    view.subscribe((selected) => {
        if (selected === 'code') void loadHighlighter();
    });
    const formatted = derived(combined([output, highlighter, view]), ([text, highlight, selected]) =>
        selected === 'code' && highlight ? highlight(text) : html`${text}`,
    );

    const canvas = grain(preview.example(props()).render());
    const refresh = (values: Values) => {
        props.set(values);
        canvas.set(preview.example(values).render());
        status.set('');
    };
    const form = () =>
        html`<div class="lab-fields">
            ${Object.entries(preview.fields).map(([key, field]) => {
                const update = (event: Event) => {
                    const input = event.currentTarget as HTMLInputElement;
                    const value =
                        input.type === 'checkbox'
                            ? input.checked
                            : input.type === 'range'
                              ? input.valueAsNumber
                              : input.value;
                    refresh({ ...props(), [key]: value });
                };
                const value = props()[key];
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
                        <span>${derived(props, (current) => String(current[key]))}</span>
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
            })}
        </div>`;
    const fields = grain(form());
    // A native disclosure already changed in place. Replacing it here would lose keyboard focus.
    const syncDisclosure = (event: Event) => {
        const element = event.target;
        if (!(element instanceof HTMLDetailsElement) || element.parentElement !== event.currentTarget) return;
        if (typeof props().open !== 'boolean' || props().open === element.open) return;
        props.set({ ...props(), open: element.open });
        fields.set(form());
        status.set('');
    };
    const reset = () => {
        refresh(readValues(preview.fields));
        fields.set(form());
    };
    const share = () => {
        const url = new URL(location.href);
        const values: Values = { ...props(), theme: theme(), mode: mode() };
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
        status.set('');
    };
    return html`<section class="runes-lab" aria-label="Component playground" data-runes-theme="runes">
        <div class="lab-tools">
            ${TabList({
                label: 'View',
                class: 'lab-tabs',
                children: [Tab({ value: 'preview', children: 'Preview' }), Tab({ value: 'code', children: 'Code' })],
            })}
            <span class="lab-space"></span>
            ${appearanceButton}
            <button type="button" ${on('click', reset)}>Reset</button>
            <button
                type="button"
                class="lab-share"
                aria-label="Copy link"
                ${on('click', () => copy(share(), 'Link copied'))}
            >
                <span>Copy link</span>
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    aria-hidden="true"
                >
                    <path d="M10 14l4-4M7 10l-3 3a5 5 0 0 0 7 7l3-3M17 14l3-3a5 5 0 0 0-7-7l-3 3" />
                </svg>
            </button>
            <button type="button" aria-label="Toggle fullscreen" title="Toggle fullscreen" ${on('click', expand)}>
                ⛶
            </button>
        </div>
        <div class="lab-body">
            <div class="lab-stage">
                ${TabPanel({
                    value: 'preview',
                    children: html`<div
                        class="lab-canvas"
                        data-runes-theme="${theme}"
                        data-theme="${mode}"
                        ${on('toggle', syncDisclosure, { capture: true })}
                    >
                        ${$render(canvas)}
                    </div>`,
                })}
                ${TabPanel({
                    value: 'code',
                    class: 'lab-code',
                    children: html`<div class="lab-tools">
                            <select aria-label="Example syntax" ${on('change', changeSyntax)}>
                                <option value="ts">TypeScript</option>
                                <option value="nord" selected="${tags()}">.nord · experimental</option>
                            </select>
                            <span class="lab-space"></span>
                            <button type="button" ${on('click', () => copy(output(), 'Code copied'))}>Copy code</button>
                        </div>
                        <pre tabindex="0"><code>${$render(formatted)}</code></pre>`,
                })}
                <output role="status">${status}</output>
            </div>
            <div class="lab-controls">${$render(fields)}</div>
        </div>
    </section>`;
}
