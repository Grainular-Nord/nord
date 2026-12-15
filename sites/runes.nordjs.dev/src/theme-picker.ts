import { html, on } from '@grainular/nord';
import { selectTheme, theme, themes } from './theme';

export default () =>
    html`<select
        class="runes-theme-picker"
        aria-label="Component theme"
        title="Component theme"
        ${on('change', (event) => selectTheme((event.currentTarget as HTMLSelectElement).value))}
    >
        ${themes.map((value) => html`<option value="${value}" selected="${theme() === value}">${value.charAt(0).toUpperCase() + value.slice(1)}</option>`)}
    </select>`;
