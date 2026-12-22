import { expect, it } from 'vitest';
import { arrowTarget } from '../../src/core/arrow-navigation.helper';

it('steps through a row, wraps at the ends and jumps with Home and End', () => {
    const from = (current: number, rtl = false) => ({ current, count: 3, rtl });
    expect(arrowTarget('ArrowRight', from(0))).toBe(1);
    expect(arrowTarget('ArrowRight', from(2))).toBe(0);
    expect(arrowTarget('ArrowLeft', from(0))).toBe(2);
    expect(arrowTarget('ArrowRight', from(0, true))).toBe(2);
    expect(arrowTarget('ArrowLeft', from(2, true))).toBe(0);
    expect(arrowTarget('Home', from(2))).toBe(0);
    expect(arrowTarget('End', from(0))).toBe(2);
    expect(arrowTarget('Enter', from(1))).toBeUndefined();
});
