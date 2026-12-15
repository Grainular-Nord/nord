import { grain } from '@grainular/grains';

export const themes = ['runes', 'aurora', 'headless'] as const;
type Theme = (typeof themes)[number];
const key = 'runes.preview.theme';

export function resolveTheme(requested: string | null, saved: string | null) {
    return themes.find((theme) => theme === requested) ?? themes.find((theme) => theme === saved) ?? 'runes';
}

function initialTheme() {
    if (typeof window === 'undefined') return 'runes';
    const requested = new URLSearchParams(location.search).get('theme');
    try {
        return resolveTheme(requested, localStorage.getItem(key));
    } catch {
        return resolveTheme(requested, null);
    }
}

export const theme = grain<Theme>(initialTheme());

export function selectTheme(value: string) {
    const next = resolveTheme(value, null);
    theme.set(next);
    try {
        localStorage.setItem(key, next);
    } catch {
        // The current page still works without storage.
    }
    const url = new URL(location.href);
    if (url.searchParams.has('theme')) {
        url.searchParams.delete('theme');
        history.replaceState(history.state, '', url);
    }
}
