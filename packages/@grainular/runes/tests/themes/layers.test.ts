import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const stylesheet = (name: string) => readFileSync(new URL(`../../themes/${name}.css`, import.meta.url), 'utf8');
const properties = (css: string) => new Set([...css.matchAll(/(--runes-[\w-]+)\s*:/g)].map((match) => match[1]));
const references = (css: string) => [...css.matchAll(/var\((--runes-[\w-]+)\s*([,)])/g)];

const tokens = stylesheet('tokens');
const definitions = stylesheet('definitions');
const controls = stylesheet('controls');

it('keeps base tokens independent of definitions and out of component styles', () => {
    const base = properties(tokens);
    for (const [, name] of references(tokens)) expect(base.has(name), name).toBe(true);
    for (const [, name] of references(controls)) expect(base.has(name), name).toBe(false);
});

it.each(['runes', 'aurora'])('%s supplies definitions for all required control properties', (theme) => {
    const entry = stylesheet(theme);
    const available = properties(tokens + definitions + entry);
    for (const [, name, delimiter] of references(definitions + entry + controls)) {
        if (delimiter !== ',') expect(available.has(name), name).toBe(true);
    }
});
