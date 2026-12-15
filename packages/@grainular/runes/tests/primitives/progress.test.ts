// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { Progress, progress } from '../../src';
import { render } from '../helpers/render';

it('leaves progress indeterminate until a value is supplied', () => {
    const bar = render(() => Progress({ label: 'Upload "draft"' })).querySelector('progress')!;
    expect(bar.getAttribute('aria-label')).toBe('Upload "draft"');
    expect(bar.position).toBe(-1);
    expect(bar.hasAttribute('max')).toBe(false);
    expect({ ...bar.dataset }).toEqual({ rune: 'progress', variant: 'primary', size: 'md' });
});

it('preserves zero and the native fractional scale', () => {
    for (const value of [0, 0.25, 1]) {
        const bar = render(() => Progress({ label: 'Upload', value })).querySelector('progress')!;
        expect(bar.position).toBe(value);
    }
});

it('shares appearance with an author-labelled native progress element', () => {
    const options = { size: 'lg', variant: 'success' } as const;
    const host = render(
        () =>
            html`${Progress({ ...options, label: 'Upload', value: 3, max: 4 })}
                <label>Upload <progress value="3" max="4" ${progress(options)}></progress></label>`,
    );
    const [component, native] = host.querySelectorAll('progress');
    expect(component.position).toBe(0.75);
    expect(native.position).toBe(component.position);
    expect({ ...native.dataset }).toEqual({ ...component.dataset, variant: 'success', size: 'lg' });
});

it('switches between known and unknown amounts in place', () => {
    const value = grain<number | undefined>(undefined);
    const max = grain(10);
    const label = grain('Preparing');
    const host = document.createElement('div');
    const dispose = mount(() => Progress({ value, max, label }), { to: host });
    const bar = host.querySelector('progress')!;
    expect(bar.position).toBe(-1);
    label.set('Uploading');
    value.set(5);
    expect(bar.getAttribute('aria-label')).toBe('Uploading');
    expect(bar.position).toBe(0.5);
    max.set(20);
    expect(bar.position).toBe(0.25);
    value.set(undefined);
    expect(bar.hasAttribute('value')).toBe(false);
    host.replaceChildren();
    dispose();
});
