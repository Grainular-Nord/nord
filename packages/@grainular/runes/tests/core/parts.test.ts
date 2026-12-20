import { html } from '@grainular/nord';
import { expect, it, vi } from 'vitest';
import { parts } from '../../src/core/parts.helper';

it('passes explicit children through without building defaults', () => {
    const compose = vi.fn(() => [html`<span>Default</span>`]);
    const child = html`<span>Custom</span>`;
    for (const children of [child, [child], [], '', null]) {
        expect(parts(children, compose)).toBe(children);
    }
    expect(compose).not.toHaveBeenCalled();
});

it('keeps only the generated fragments in order', () => {
    const first = html`<span>First</span>`;
    const last = html`<span>Last</span>`;
    expect(parts(undefined, () => [false, first, undefined, '', null, last])).toEqual([first, last]);
});
