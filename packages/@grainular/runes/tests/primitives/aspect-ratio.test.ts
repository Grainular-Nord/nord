// @vitest-environment jsdom
import { grain } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import { AspectRatio, aspectRatio, type Ratio } from '../../src';
import { render } from '../helpers/render';

it('renders a square by default and falls back to one for an invalid ratio', () => {
    const host = render(
        () =>
            html`${AspectRatio({ children: 'Preview' })}
                <figure ${aspectRatio({ ratio: '16 / 0' })}></figure>`,
    );
    const boxes = host.querySelectorAll<HTMLElement>('[data-rune="aspect-ratio"]');
    expect([...boxes].map((box) => box.style.aspectRatio)).toEqual(['1 / 1', '1 / 1']);
    expect(boxes[0]?.textContent).toBe('Preview');
});

it('updates the inline ratio on an existing element when its binding changes', () => {
    const ratio = grain<Ratio>('16 / 9');
    const host = document.createElement('div');
    const dispose = mount(() => html`<figure ${aspectRatio({ ratio })}></figure>`, { to: host });
    const box = host.querySelector('figure')!;
    try {
        expect(box.style.aspectRatio).toBe('16 / 9');
        ratio.set('4 / 3');
        expect(host.querySelector('figure')).toBe(box);
        expect(box.style.aspectRatio).toBe('4 / 3');
    } finally {
        dispose();
    }
});
