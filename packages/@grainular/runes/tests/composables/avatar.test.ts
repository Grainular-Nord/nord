// @vitest-environment jsdom
import { html, mount } from '@grainular/nord';
import { expect, it, vi } from 'vitest';
import { Avatar, avatar } from '../../src';
import { render } from '../helpers/render';

const profile = { label: 'Ada Lovelace', fallback: 'AL' };

it('shows a named fallback without making an empty image request', () => {
    const host = render(() => Avatar({ ...profile, src: ' ' }));
    const root = host.querySelector('[data-rune="avatar"][role="img"]')!;
    expect(root.getAttribute('aria-label')).toBe(profile.label);
    expect(root.getAttribute('data-size')).toBe('md');
    expect(root.querySelector('img')).toBeNull();
    expect(root.querySelector('[aria-hidden="true"]')?.textContent).toBe('AL');
});

it('keeps the fallback on failure and swaps only the loaded avatar', async () => {
    const host = document.body.appendChild(document.createElement('div'));
    const dispose = mount(
        () => html`${Avatar({ ...profile, src: '/a.jpg' })}${Avatar({ ...profile, src: '/b.jpg' })}`,
        { to: host },
    );
    try {
        await new Promise((resolve) => setTimeout(resolve, 0));
        const [first, second] = host.querySelectorAll('img');
        const [a, b] = host.querySelectorAll<HTMLElement>('[data-part="fallback"]');
        expect(first.hidden).toBe(true);
        expect(first.alt).toBe('');
        first.dispatchEvent(new Event('error'));
        second.dispatchEvent(new Event('load'));
        expect([a.hidden, first.hidden, b.hidden, second.hidden]).toEqual([false, true, true, false]);
    } finally {
        dispose();
        host.remove();
    }
});

it('recognizes images loaded before mount', async () => {
    const host = document.body.appendChild(document.createElement('div'));
    vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true);
    vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(64);
    try {
        const dispose = mount(() => Avatar({ ...profile, src: '/cached.jpg' }), { to: host });
        try {
            await vi.waitFor(() => expect(host.querySelector('img')?.hidden).toBe(false));
        } finally {
            dispose();
        }
    } finally {
        vi.restoreAllMocks();
        host.remove();
    }
});

it('accepts icon fragments and custom directive hosts', () => {
    const host = render(
        () =>
            html`${Avatar({ label: 'Guest', fallback: html`<svg></svg>` })}
                <div ${avatar({ size: 'sm' })}>AL</div>`,
    );
    expect(host.querySelector('[data-part="fallback"] svg')).toBeTruthy();
    expect(host.querySelector('div[data-rune="avatar"][data-size="sm"]')).toBeTruthy();
});
