import { themeStore } from '@grainular/aurora/runtime';
import { combined, derived, grain } from '@grainular/grains';
import { html, on } from '@grainular/nord';

export function appearance(initial: string | null) {
    const override = grain<'light' | 'dark' | null>(initial === 'light' || initial === 'dark' ? initial : null);
    const mode = derived(combined([override, themeStore.theme]), ([local, page]) => local ?? page);
    const label = derived(mode, (value) =>
        value === 'dark' ? 'Switch preview to light mode' : 'Switch preview to dark mode',
    );
    const toggle = () => override.set(mode() === 'dark' ? 'light' : 'dark');
    const button = html`<button
        type="button"
        class="lab-appearance"
        aria-label="${label}"
        title="${label}"
        data-mode="${mode}"
        ${on('click', toggle)}
    >
        <svg
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            aria-hidden="true"
        >
            <g>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
            </g>
            <path d="M21 13A9 9 0 0 1 11 3a7 7 0 0 0 10 10Z" />
        </svg>
    </button>`;
    return { mode, button };
}
